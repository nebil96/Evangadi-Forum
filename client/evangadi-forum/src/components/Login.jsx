import React from 'react'
import classes from "./Login.module.css";
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "../axiosConfig";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

function Login({onSwitch}) {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
const [serverError, setServerError] = useState("");
  const [formData, setFormData] = useState({
  email: "",
  password: "",
});

function handleChange(e) {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
  setErrors({ ...errors, [name]: "" }); // clears only the field being edited
  setServerError("");
}

async function handleSubmit(e) {
  e.preventDefault();

  // 1. read the values
  const { email, password } = formData;
  const newErrors = {};

  // 2. validate
  if (!email.trim()) {
    newErrors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(email)) {
    newErrors.email = "Please enter a valid email address";
  }

  if (!password) {
    newErrors.password = "Password is required";
  }

  setErrors(newErrors);
  if (Object.keys(newErrors).length > 0) return; // stop if any error

  try {
  const { data } = await axios.post("/users/login", formData);
  
  localStorage.setItem("token", data.token);
  navigate("/home");
} catch (err) {
  setServerError(err.response?.data?.msg || "Something went wrong, try again later");
}
}
  return (
    <div className={classes.login}>
      <h3>Login to your account</h3>
      <p className={classes.sub}>
        Don't have an account?{" "}
        <span className={classes.link} onClick={onSwitch} >Create a new account</span>
      </p>

      <form onSubmit={handleSubmit} noValidate>
  <div className={classes.field}>
    <input
      type="email"
      name="email"
      placeholder="Email address"
      value={formData.email}
      onChange={handleChange}
      className={errors.email ? classes.inputError : ""}
    />
    {errors.email && <small className={classes.errorText}>{errors.email}</small>}
  </div>

  <div className={classes.field}>
    <input
      type="password"
      name="password"
      placeholder="Password"
      value={formData.password}
      onChange={handleChange}
      className={errors.password ? classes.inputError : ""}
    />
    {errors.password && <small className={classes.errorText}>{errors.password}</small>}
  </div>

  <span className={`${classes.link} ${classes.forgot}`}>
    Forgot password?
  </span>
{serverError && <small className={classes.errorText}>{serverError}</small>}
  <button type="submit">Login</button>
</form>
    </div>
  );
  
}

export default Login
