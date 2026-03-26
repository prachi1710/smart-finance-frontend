import { useEffect, useState } from "react";
import API from "../api";

export default function AIInsights({ userId }) {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    fetchInsights();
  }, [userId]);

  const fetchInsights = async () => {
    try {
      const res = await API.get(`/insights/${userId}`);
      const emotion = await API.get(`/emotion-insights/${userId}`);

      const data = res.data;
      const moodData = emotion.data;

      let generatedInsights = [];

      // Highest spending category
      if (data.length > 0) {
        const top = data.reduce((max, item) =>
          item.total > max.total ? item : max
        );

        generatedInsights.push(
          `You spend most of your money on ${top.category} (₹${top.total}).`
        );
      }

      // Mood-based insight
      if (moodData.most_common_mood) {
        generatedInsights.push(
          `Your most frequent mood while tracking expenses is "${moodData.most_common_mood}".`
        );
      }

      // Spending advice
      generatedInsights.push(
        "Consider setting spending limits for your highest categories."
      );

      setInsights(generatedInsights);
    } catch (err) {
      console.error(err);
    }
  };

  if (insights.length === 0) return null;

  return (
    <div className="mt-6 p-4 border rounded bg-purple-50">
      <h3 className="font-bold text-lg mb-2">💡 AI Insights</h3>

      {insights.map((insight, i) => (
        <p key={i}>• {insight}</p>
      ))}
    </div>
  );
}