import React from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-form-container">
        <h2 className="login-title">Sign In to Health-Link</h2>
        <form className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Enter your email" required />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>

        <div className="login-extra">
          <span>New user? <Link to="/Signup">Signup</Link></span>
          <span>Are you a doctor? <Link to="/DoctorRegistration">Register here</Link></span>
        </div>
      </div>
    </div>
  );
}

export default Login;
