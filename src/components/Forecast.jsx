import { useEffect, useState } from "react";
import API from "../api";

function Forecast({ userId }) {
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    API.get(`/forecast/${userId}`)
      .then((res) => {
        setForecast(res.data);
      })
      .catch((err) => console.error(err));
  }, [userId]);

  if (!forecast) return <p>Loading...</p>;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold">Spending Forecast</h2>

      <p>
        Current Spend: ₹{forecast.current_spend}
      </p>

      <p>
        Predicted Month-End Spend: ₹{forecast.predicted_month_end_spend}
      </p>
    </div>
  );
}

export default Forecast;