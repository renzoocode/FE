"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import "@/styles/register.css";

export default function RegisterPage() {
  const [name, setName] = useState(""); // 🆕 Added name field
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", {
        name, // 🆕 Send name to backend
        username,
        email,
        password,
      });

      if (res.data.success) {
        setMessage("Registration successful! Redirecting to login...");
        setTimeout(() => router.push("/auth/login"), 1500);
      } else {
        setMessage(res.data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Register error:", error);
      setMessage("Something went wrong");
    }
  };
  const goToLogin = () => {
    router.push("/auth/login");
  };

  return (
    <div className="container">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        {/* 🆕 Name Field */}
        <div className="form-group">
          <label className="label">Name:</label>
          <input
            className="input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="label">Username:</label>
          <input
            className="input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="label">Email:</label>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="label">Password:</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="button" type="submit">
          Register
        </button>
      </form>

      {message && <p className="message">{message}</p>}
      <p style={{ marginTop: "15px" }}>
        Have an account?{" "}
        <button
          type="button"
          onClick={goToLogin}
          style={{
            color: "blue",
            background: "none",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          Login here
        </button>
      </p>
    </div>
  );
}
