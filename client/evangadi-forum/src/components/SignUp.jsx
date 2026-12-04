import React from 'react'
import { useState } from "react";
import classes from "./SignUp.module.css";
import axios from "../axiosConfig";
import { FaEye, FaEyeSlash } from "react-icons/fa";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;


function SignUp({onSwitch}) {
    const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    email: "",
    password: "",
});
const [showPassword, setShowPassword] = useState(false);
const [errors, setErrors] = useState({});
const [serverError, setServerError] = useState("");
const [success, setSuccess] = useState("");
    function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setServerError(" ");
    setSuccess(" ");
    }
    async function handleSubmit(e) {
    e.preventDefault();
    

    // 1. read the values
    const { username, firstname, lastname, email, password } = formData;
    const newErrors = {};

    // 2. validate
    if (!username.trim()) newErrors.username = "Username is required";
    if (!firstname.trim()) newErrors.firstname = "First name is required";
    if (!lastname.trim()) newErrors.lastname = "Last name is required";

    if (!email.trim()) {
        newErrors.email = "Email is required";
    } else if (!EMAIL_PATTERN.test(email)) {
        newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
        newErrors.password = "Password is required";
    } else if (password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // stop, nothing is sent

    // 3. only now call the server
    try {
        await axios.post("/users/register", formData);
        setSuccess("Registered successfully. Please sign in.");
        setFormData({ username: "", firstname: "", lastname: "", email: "", password: "" });
    } catch (err) {
        setServerError(err.response?.data?.msg || "Something went wrong, try again later");
    }
    }

return (
    <div className={classes.signup}>
        <h3>Join the network</h3>
        <p className={classes.sub} onClick={onSwitch} >
        Already have an account? <span className={classes.link}  onClick={onSwitch} >Sign in</span>
        </p>
<form onSubmit={handleSubmit} noValidate>
    <div className={classes.field}>
        <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
        className={errors.username ? classes.inputError : ""}
        />
        {errors.username && <small className={classes.errorText}>{errors.username}</small>}
    </div>

    <div className={classes.row}>
        <div className={classes.field}>
        <input
            type="text"
            name="firstname"
            placeholder="First name"
            value={formData.firstname}
            onChange={handleChange}
            className={errors.firstname ? classes.inputError : ""}
        />
        {errors.firstname && <small className={classes.errorText}>{errors.firstname}</small>}
        </div>
        <div className={classes.field}>
        <input
            type="text"
            name="lastname"
            placeholder="Last name"
            value={formData.lastname}
            onChange={handleChange}
            className={errors.lastname ? classes.inputError : ""}
        />
        {errors.lastname && <small className={classes.errorText}>{errors.lastname}</small>}
        </div>
    </div>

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
    <div className={classes.passwordWrap}>
        <input
        type={showPassword ? "text" : "password"}
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className={errors.password ? classes.inputError : ""}
        />
        <button
        type="button"
        className={classes.eye}
        onClick={() => setShowPassword(!showPassword)}
        aria-label="Toggle password visibility"
        >
        {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
    </div>
    {errors.password && <small className={classes.errorText}>{errors.password}</small>}
    </div>
    {serverError && <small className={classes.errorText}>{serverError}</small>}
    {success && <small className={classes.successText}>{success}</small>}
    <small>I agree to the privacy policy and terms of service.</small>
    <button type="submit">Agree and Join</button>
    </form>

    <p className={`${classes.link} ${classes.center}`}>
        Already have an account?
    </p>
    </div>
);
}

export default SignUp;