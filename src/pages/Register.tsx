
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AuthForm.module.css";
import { useAppDispatch } from "../hooks";
import { registerUser } from "../store/authSlice";

export default function Register(){
  const [form, setForm] = useState({ name:"", surname:"", cell:"", email:"", password:"" });
  const dispatch = useAppDispatch();
  const nav = useNavigate();

  async function submit(e: React.FormEvent){
    e.preventDefault();
    try {
      await dispatch(registerUser(form)).unwrap();
      alert("Registered. You will be logged in.");
      nav("/");
    } catch(err:any){
      alert(err.message || "Registration failed");
    }
  }

  return (
    <div className="container">
      <div className={`${styles.card} card`}>
        <h2>Create account</h2>
        <form onSubmit={submit} className={styles.form}>
          <label>Name<input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label>
          <label>Surname<input className="input" value={form.surname} onChange={e=>setForm({...form,surname:e.target.value})} required/></label>
          <label>Cell<input className="input" value={form.cell} onChange={e=>setForm({...form,cell:e.target.value})} required/></label>
          <label>Email<input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></label>
          <label>Password<input className="input" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/></label>
          <div style={{display:"flex", justifyContent:"flex-end", gap:10}}>
            <button className="btn btn-primary" type="submit">Register</button>
          </div>
        </form>
      </div>
    </div>
  );
}
