import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function CategoryChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="p-4">No category data available</div>;
  }

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#A28CF0",
    "#FF6699",
    "#66CC99",
  ];

  // Find highest spending category
  const topCategory = data.reduce((max, item) =>
    item.total > max.total ? item : max
  );

  const totalSpending = data.reduce((sum, item) => sum + item.total, 0);
  const percent = ((topCategory.total / totalSpending) * 100).toFixed(1);

  return (
    <div className="p-4 mt-4 border rounded shadow">

      <h3 className="font-semibold mb-4 text-lg">Spending by Category</h3>

      {/* Top Category Highlight */}
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm text-gray-600">Top Spending Category</p>

        <p className="text-xl font-bold text-blue-700">
          {topCategory.category}
        </p>

        <p className="text-gray-700">
          ₹{topCategory.total} ({percent}% of spending)
        </p>
      </div>

      {/* Pie Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="total"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label={({ category, percent }) =>
              `${category} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} />

          <Legend layout="horizontal" verticalAlign="bottom" align="center" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}