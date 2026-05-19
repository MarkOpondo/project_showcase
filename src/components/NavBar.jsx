import { NavLink } from "react-router-dom"
import { useAppData } from "../context/AppProvider"
import styles from "./Nav.module.css"

export default function NavBar() {
    const {isAdmin, logoutAdmin} = useAppData()
    return (
        <nav className={styles.navbar}>
            <NavLink 
                to="/"
                end
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`}
            >
                Home
            </NavLink>
            <NavLink 
                to="/shop"
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`}
            >
                Shop
            </NavLink>
            <NavLink 
                to="/admin"
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`}
            >
                Admin Portal
            </NavLink>
            {isAdmin && <button className={styles.logoutBtn} onClick={logoutAdmin}>Logout</button>}
        </nav>
    )
}