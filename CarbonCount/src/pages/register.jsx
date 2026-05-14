import "../styles/register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase-config";

function Register() {
  const [form, setForm] = useState({ fullname: "", email: "", password: "", confirm: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      alert("Password dan Confirm Password tidak sama!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, form.email, form.password);
      alert("Berhasil daftar! Silahkan login.");
      navigate("/"); 
    } catch (error) {
      console.error("Gagal daftar:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="register-bg">
      <div className="register-glass">
        <h1>Register to</h1>
        <span className="register-bold">CarbonCount</span>
        <p className="register-subtitle">Join the movement to reduce carbon!</p>

        <form onSubmit={handleSubmit}>
          <label className="register-label">Full Name</label>
          <input type="text" name="fullname" className="register-input" onChange={handleChange} required />

          <label className="register-label">Email Address</label>
          <input type="email" name="email" className="register-input" onChange={handleChange} required />

          <label className="register-label">Password</label>
          <input type="password" name="password" className="register-input" onChange={handleChange} required />

          <label className="register-label">Confirm Password</label>
          <input type="password" name="confirm" className="register-input" onChange={handleChange} required />

          <button type="submit" className="register-btn">Register</button>
        </form>

        <p className="register-bottom">
          Already have an account?
          <Link to="/"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
