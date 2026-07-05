import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";

import { MdEmail } from "react-icons/md";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

import Input from "../components/Input";
import Button from "../components/Button";

import "../css/Login.css";

function Login() {

  const navigate = useNavigate();

  // ==========================
  // States
  // ==========================

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [emailError, setEmailError] = useState("");

  const [passwordError, setPasswordError] = useState("");

  // ==========================
  // Already Logged In
  // ==========================

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {

      navigate("/dashboard", {
        replace: true,
      });

    }

  }, [navigate]);

  // ==========================
  // Login Function
  // ==========================

  const handleLogin = async () => {

    setEmailError("");

    setPasswordError("");

    let valid = true;

    // Email Validation

    if (!email.trim()) {

      setEmailError("Email is required");

      valid = false;

    }

    else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {

      setEmailError(
        "Enter a valid email address"
      );

      valid = false;

    }

    // Password Validation

    if (!password.trim()) {

      setPasswordError(
        "Password is required"
      );

      valid = false;

    }

    else if (password.length < 6) {

      setPasswordError(
        "Password must be at least 6 characters"
      );

      valid = false;

    }

    if (!valid) return;

    try {

      setLoading(true);

      const response = await axios.post(

        "http://localhost:5000/api/auth/login",

        {

          email: email.trim(),

          password,

        }

      );

      // Save JWT Token

      localStorage.setItem(

        "token",

        response.data.token

      );

      // Save User

      localStorage.setItem(

        "user",

        JSON.stringify(response.data.user)

      );

      navigate("/dashboard", {

        replace: true,

      });

    }

    catch (error) {

      alert(

        error.response?.data?.message ||

        "Login Failed"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>Login</h1>

        <p className="auth-subtitle">

          Welcome Back! Login to continue.

        </p>

        {/* ==========================
            Email
        ========================== */}

        <Input

          type="email"

          placeholder="Enter Email"

          value={email}

          onChange={(e) => setEmail(e.target.value)}

          icon={<MdEmail />}

        />

        {

          emailError && (

            <p className="error">

              {emailError}

            </p>

          )

        }

        {/* ==========================
            Password
        ========================== */}

        <div className="password-box">

          <Input

            type={

              showPassword

                ? "text"

                : "password"

            }

            placeholder="Enter Password"

            value={password}

            onChange={(e) =>

              setPassword(e.target.value)

            }

            icon={<FaLock />}

          />

          <span

            className="eye-icon"

            onClick={() =>

              setShowPassword(

                !showPassword

              )

            }

          >

            {

              showPassword

                ? <FaEyeSlash />

                : <FaEye />

            }

          </span>

        </div>

        {

          passwordError && (

            <p className="error">

              {passwordError}

            </p>

          )

        }

        {/* ==========================
            Forgot Password
        ========================== */}

        <p className="forgot-password">

          <Link to="/forgot-password">

            Forgot Password?

          </Link>

        </p>

        {/* ==========================
            Login Button
        ========================== */}

        <Button

          text={

            loading

              ? "Logging In..."

              : "Login"

          }

          onClick={handleLogin}

          disabled={loading}

        />

        {/* ==========================
            Register Link
        ========================== */}

        <p className="register-link">

          Don't have an account?{" "}

          <Link to="/register">

            Register

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;