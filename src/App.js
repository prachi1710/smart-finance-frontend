import { useState } from "react";
import Dashboard from "./components/Dashboard";
import MoodInput from "./components/MoodInput";
import Forecast from "./components/Forecast";
import Login from "./components/Login";
import Register from "./components/Register";
import Alerts from "./components/Alerts";

function App() {
  const [userId, setUserId] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  // If user not logged in → show login/register
  if (!userId) {
    return (
      <>
        {showRegister ? (
          <Register
            onRegister={setUserId}
            goToLogin={() => setShowRegister(false)}
          />
        ) : (
          <Login
            onLogin={setUserId}
            goToRegister={() => setShowRegister(true)}
          />
        )}
      </>
    );
  }

  // Logged-in UI
  return (
    <div className="max-w-xl mx-auto mt-6 p-4">

      <h1 className="text-2xl font-bold mb-4">
        Smart Finance Tracker
      </h1>

      <button
        onClick={() => setUserId(null)}
        className="bg-red-500 text-white px-3 py-1 rounded mb-4"
      >
        Logout
      </button>

      <Alerts userId={userId} />

      <Dashboard userId={userId} />

      <MoodInput userId={userId} />

      <Forecast userId={userId} />

    </div>
  );
}

export default App;