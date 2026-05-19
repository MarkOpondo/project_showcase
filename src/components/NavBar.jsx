import { NavLink } from "react-router-dom"
import { useAppData } from "../context/AppProvider"

export default function NavBar() {
    const {isAdmin, logoutAdmin} = useAppData()
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/admin">Admin Portal</NavLink>
            {isAdmin && <button onClick={logoutAdmin}>Logout</button>}
        </nav>
    )
}