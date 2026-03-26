import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function ForecastChart({ currentSpend, predictedSpend }) {
  const data = [
    { name: "Today", Spend: currentSpend },
    { name: "Month-End Prediction", Spend: predictedSpend },
  ];

  return (
    <div className="p-4 mt-4 border rounded shadow">
      <h3 className="font-semibold mb-2">Spending Forecast</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Spend" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}