import { useState } from "react";
import API from "../api";

export default function MoodInput({ userId }) {  // ✅ default export
  const [mood, setMood] = useState("");

  const submitMood = () => {
    if (!mood) return alert("Select a mood first!");
    API.post("/mood", { user_id: userId, mood })
      .then(() => alert("Mood saved!"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="p-4 mt-4 border rounded shadow">
      <h3 className="font-semibold mb-2">Add Today's Mood</h3>
      <select value={mood} onChange={(e) => setMood(e.target.value)} className="border p-1">
        <option value="">Select Mood</option>
        <option value="Happy">Happy</option>
        <option value="Neutral">Neutral</option>
        <option value="Stressed">Stressed</option>
        <option value="Sad">Sad</option>
      </select>
      <button
        onClick={submitMood}
        className="ml-2 px-2 py-1 bg-blue-600 text-white rounded"
      >
        Save
      </button>
    </div>
  );
}