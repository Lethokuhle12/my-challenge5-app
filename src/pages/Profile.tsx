import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { setUser } from "../store/authSlice";
import styles from "./AuthForm.module.css";

export default function Profile(){
  const user = useAppSelector(s => s.auth.user)!;
  const [form, setForm] = useState({ name: user.name, surname: user.surname, cell: user.cell, email: user.email });
  const dispatch = useAppDispatch();

  async function save(e: React.FormEvent){
    e.preventDefault();
    // For demo: update local state only. In real app PUT /users/:id
    dispatch(setUser({ ...user, ...form }));
    alert("Profile updated (local state). Implement API PUT to persist.");
  }

  return (
    <div className="container">
      <div className={`${styles.card} card`}>
        <h2>Your profile</h2>
        <form onSubmit={save} className={styles.form}>
          <label>Name<input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
          <label>Surname<input className="input" value={form.surname} onChange={e=>setForm({...form,surname:e.target.value})}/></label>
          <label>Cell<input className="input" value={form.cell} onChange={e=>setForm({...form,cell:e.target.value})}/></label>
          <label>Email<input className="input" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
          <div style={{display:"flex", justifyContent:"flex-end"}}>
            <button className="btn btn-primary" type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
