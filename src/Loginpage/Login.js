import React, { useState } from 'react';
import './Login.css'; 

const Login = () => {
  
  return (
    <div className="login-container">
    <h2>Login</h2>
    <form >
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
          />
        </div>
        <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
        />
        </div>
        <div className="form-group remember-me">
          <input type="checkbox" id="rememberMe"/>
          <label htmlFor="rememberMe" >Remember me</label>
        </div>
        <div className="signup-link">
          <p>Don't have an account?  <a href='#'> Signup</a></p>
         
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;