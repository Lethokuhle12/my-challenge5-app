
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./AuthForm.module.css";
import { useAppDispatch, useAppSelector } from "../hooks";
import { loginUser } from "../store/authSlice";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const loading = useAppSelector(s => s.auth.loading);

  async function submit(e: React.FormEvent){
    e.preventDefault();
    try {
    
    } catch (err: any){
      alert(err.message || "Login failed");
    }
  }

  return (
    <div className="container">
      <div className={`${styles.card} card`}>
        <h2>Login</h2>
        <form onSubmit={submit} className={styles.form}>
          <label>Email
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} required />
          </label>
          <label>Password
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </label>
          <div className={styles.actions}>
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
            <Link to="/register" className="btn btn-ghost">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
