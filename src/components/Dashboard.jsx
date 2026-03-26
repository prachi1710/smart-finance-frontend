import { useEffect, useState } from "react";
import API from "../api";
import CategoryChart from "./CategoryChart";
import ForecastChart from "./ForecastChart";
import TransactionForm from "./TransactionForm";
import SpendingTrendChart from "./SpendingTrendChart";
import AIInsights from "./AIInsights";
import "../styles/dashboard.css";

export default function Dashboard({ userId }) {
  const [dashboard, setDashboard] = useState(null);
  const [alerts, setAlerts] = useState([]);

  // Fetch dashboard data
  const fetchDashboard = () => {
    console.log("Calling API...");

    API.get(`/dashboard/${userId}`)
      .then((res) => {
        console.log("Response:", res.data);

        const data = res.data;
        setDashboard(data);

        let newAlerts = [];

        if (data.is_over_budget) {
          newAlerts.push("⚠️ You are over your monthly budget.");
        }

        if (data.total_expense > data.income * 0.8) {
          newAlerts.push("⚠️ You have spent more than 80% of your income.");
        }

        if (data.remaining_balance < data.income * 0.2) {
          newAlerts.push("⚠️ Your remaining balance is getting low.");
        }

        if (data.category_breakdown) {
          data.category_breakdown.forEach((cat) => {
            if (cat.total > data.income * 0.4) {
              newAlerts.push(`⚠️ High spending detected in ${cat.category}.`);
            }
          });
        }

        setAlerts(newAlerts);
      })
      .catch((err) => {
        console.error("API ERROR:", err);
      });
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  if (!dashboard) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      {/* User Info */}
      <h2 className="text-2xl font-bold mb-4">
        Dashboard for {dashboard.user_name} ({dashboard.user_email})
      </h2>

      {/* Smart Alerts */}
      {alerts.length > 0 && (
        <div className="card">
          <h3>⚠ Smart Alerts</h3>
          {alerts.map((alert, i) => (
            <div key={i} className="alert">
              {alert}
            </div>
          ))}
        </div>
      )}

      {/* Financial Summary */}
      <div className="card">
        <p>
          <strong>Income:</strong> ₹{dashboard.income}
        </p>
        <p>
          <strong>Total Expense:</strong> ₹{dashboard.total_expense}
        </p>
        <p>
          <strong>Remaining Balance:</strong> ₹{dashboard.remaining_balance}
        </p>

        {/* Budget Usage */}
        <div className="mt-4">
          <p className="text-sm font-semibold mb-2">
            Budget Usage (
            {((dashboard.total_expense / dashboard.income) * 100).toFixed(1)}%)
          </p>

          <div
            style={{
              width: "100%",
              height: "20px",
              backgroundColor: "#e5e7eb",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.min(
                  (dashboard.total_expense / dashboard.income) * 100,
                  100
                )}%`,
                height: "100%",
                backgroundColor:
                  dashboard.total_expense > dashboard.income
                    ? "#ef4444"
                    : dashboard.total_expense > dashboard.income * 0.8
                    ? "#f59e0b"
                    : "#22c55e",
                transition: "width 0.5s ease",
              }}
            ></div>
          </div>

          <p className="text-sm mt-1">
            ₹{dashboard.total_expense} / ₹{dashboard.income}
          </p>
        </div>

        <p className="mt-2">
          <strong>Budget Status:</strong>{" "}
          <span
            className={
              dashboard.is_over_budget ? "text-red-600" : "text-green-600"
            }
          >
            {dashboard.is_over_budget ? "Over Budget!" : "Within Budget"}
          </span>
        </p>
      </div>

      {/* Category Breakdown Chart */}
      <div className="card">
        <h3>Spending by Category</h3>
        <CategoryChart data={dashboard.category_breakdown} />
      </div>

      {/* Forecast Chart */}
      <div className="card">
        <h3>Spending Forecast</h3>
        <ForecastChart
          currentSpend={dashboard.total_expense}
          predictedSpend={
            dashboard.predicted_month_end_spend ||
            dashboard.total_expense * 1.2
          }
        />
      </div>

      {/* AI Insights */}
      <div className="card">
        <AIInsights userId={userId} />
      </div>

      {/* Monthly Spending Trend */}
      <div className="card">
        <h3>Monthly Spending Trend</h3>
        <SpendingTrendChart userId={userId} />
      </div>

      {/* Transaction Form */}
      <div className="card">
        <h3>Add Transaction</h3>
        <TransactionForm
          userId={userId}
          onTransactionAdded={fetchDashboard}
        />
      </div>
    </div>
  );
}