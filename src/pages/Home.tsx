import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchLists, addList, deleteList } from "../store/listsSlice";
import styles from "./Home.module.css";
import { v4 as uuidv4 } from "uuid";

export default function Home(){
  const user = useAppSelector(s => s.auth.user)!;
  const lists = useAppSelector(s => s.lists.items);
  const loading = useAppSelector(s => s.lists.loading);
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (user) dispatch(fetchLists(user.id));
  }, [user]);

  // controlled by URL: ?q=&sort=
  const q = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "date"; // date|name

  const filtered = useMemo(() => {
    let s = lists.slice();
    if (q) s = s.filter(l => l.title.toLowerCase().includes(q.toLowerCase()));
    if (sort === "name") s.sort((a,b)=>a.title.localeCompare(b.title));
    if (sort === "date") s.sort((a,b)=> new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime());
    return s;
  }, [lists, q, sort]);

  async function handleAdd(e: React.FormEvent){
    e.preventDefault();
    if (!title.trim()) return;
    const newList = {
      id: uuidv4(),
      title: title.trim(),
      items: [],
      ownerId: user.id,
      dateCreated: new Date().toISOString(),
    };
    await dispatch(addList(newList)).unwrap();
    setTitle("");
  }

  async function handleDelete(id: string){
    if (!confirm("Delete this list?")) return;
    await dispatch(deleteList(id)).unwrap();
  }

  return (
    <div className="container">
      <div className="card">
        <div className="space-between">
          <h2>Your shopping lists</h2>
          <div className={styles.controls}>
            <input className="input" placeholder="Search..." value={q} onChange={e=> setSearchParams(prev => { prev.set("q", e.target.value); return prev; })}/>
            <select className="input" value={sort} onChange={e=> setSearchParams(prev => { prev.set("sort", e.target.value); return prev; })}>
              <option value="date">Newest</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <form onSubmit={handleAdd} style={{marginTop:12, display:"flex", gap:8}}>
          <input className="input" placeholder="New list title" value={title} onChange={e=>setTitle(e.target.value)}/>
          <button className="btn btn-primary" type="submit">Add</button>
        </form>

        <div style={{marginTop:16}}>
          {loading ? <p className="muted">Loading...</p> :
            filtered.length === 0 ? <p className="muted">No lists yet.</p> :
            <div className={styles.grid}>
              {filtered.map(l => (
                <div key={l.id} className="card" style={{padding:12}}>
                  <div className="space-between">
                    <div>
                      <h3 style={{marginBottom:6}}>{l.title}</h3>
                      <p className="muted">Items: {l.items.length}</p>
                    </div>
                    <div className={styles.cardActions}>
                      <button className="btn btn-ghost" onClick={()=> navigator.clipboard.writeText(window.location.href + `#/list/${l.id}`)}>Share</button>
                      <button className="btn" onClick={()=>handleDelete(l.id)} style={{background:"transparent", color:"var(--danger)"}}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          }
        </div>
      </div>
    </div>
  );
}
