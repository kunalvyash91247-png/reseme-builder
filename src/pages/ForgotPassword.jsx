import { useState } from "react";
import { Link } from "react-router-dom";
import { MdEmail } from "react-icons/md";

import Input from "../components/Input";
import Button from "../components/Button";

import "../css/ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = () => {
    setEmailError("");

    if (email.trim() === "") {
      setEmailError("Email is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Enter a valid email");
      return;
    }

    alert("Password reset link sent successfully.");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Forgot Password</h1>

        <Input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<MdEmail />}
          error={emailError}
        />

        {emailError && <p className="error">{emailError}</p>}

        <div onClick={handleSubmit}>
          <Button text="Send Reset Link" />
        </div>

        <p>
          <Link to="/">Back to Login</Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;