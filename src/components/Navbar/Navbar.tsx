import { Link, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { logout } from "../../store/authSlice";

export default function Navbar(){
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);

  function handleLogout(){
    dispatch(logout());
    navigate("/login");
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}><Link to="/">ShopList</Link></div>
      <div className={styles.links}>
        <Link to="/">Home</Link>
        {user ? <Link to="/profile">Profile</Link> : <Link to="/register">Register</Link>}
        {user ? <button className="btn btn-ghost" onClick={handleLogout}>Logout</button> : <Link to="/login" className="btn btn-primary">Login</Link>}
      </div>
    </nav>
  );
}
