import { useEffect, useState } from "react";
import API from "../api";

function Alerts({ userId }) {

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
  fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  const fetchData = async () => {

    try {

      const dashboard = await API.get(`/dashboard/${userId}`);
      const insights = await API.get(`/insights/${userId}`);

      const totalSpend = dashboard.data.total_spend;
      const budget = dashboard.data.monthly_budget;

      const categoryData = insights.data;

      let newAlerts = [];

      // Budget alert
      if (totalSpend > 0.9 * budget) {
        newAlerts.push("⚠️ You have used more than 90% of your monthly budget.");
      }

      // Category alerts
      categoryData.forEach((item) => {
        if (item.amount > 0.4 * budget) {
          newAlerts.push(`⚠️ High spending detected in ${item.category}.`);
        }
      });

      setAlerts(newAlerts);

    } catch (err) {
      console.error(err);
    }
  };

  if (alerts.length === 0) return null;

  return (
    <div className="bg-yellow-100 border border-yellow-400 p-4 rounded mb-4">

      <h3 className="font-bold mb-2">Smart Alerts</h3>

      {alerts.map((alert, index) => (
        <p key={index}>{alert}</p>
      ))}

    </div>
  );
}

export default Alerts;