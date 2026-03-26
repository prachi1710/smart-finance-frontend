import { useState } from "react";
import API from "../api";
import "../styles/auth.css";

function Register({ onRegister, goToLogin }) {

  const [form, setForm] = useState({
    name:"",
    email:"",
    monthly_income:"",
    monthly_budget:"",
    password:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      const res = await API.post("/register", form);
      alert("Registration successful!");
      onRegister(res.data.id);
    }
    catch(err){
      console.error(err);
      alert("Registration failed");
    }
  };

  return(

    <div className="auth-container">

      <div className="auth-card">

        {/* App Header */}
        <h1 className="app-title">💰 Smart Finance Tracker</h1>
        <p className="app-tagline">
          Track expenses, monitor moods, and improve financial habits
        </p>

        <h2 className="auth-title">Create Account</h2>

        <form onSubmit={handleSubmit}>

          <input 
            name="name" 
            placeholder="Full Name" 
            onChange={handleChange} 
            required
          />

          <input 
            name="email" 
            type="email"
            placeholder="Email" 
            onChange={handleChange} 
            required
          />

          <input
            name="monthly_income"
            placeholder="Monthly Income"
            type="number"
            onChange={handleChange}
            required
          />

          <input
            name="monthly_budget"
            placeholder="Monthly Budget"
            type="number"
            onChange={handleChange}
            required
          />

          <input
            name="password"
            placeholder="Password"
            type="password"
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>

        </form>

        <p className="auth-switch">
          Already have an account?
          <span onClick={goToLogin}> Login</span>
        </p>

      </div>

    </div>
  );
}

export default Register;