import { NavLink } from "react-router-dom"
import { useAppData } from "../context/AppProvider"

export default function NavBar() {
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/admin">Admin Portal</NavLink>
        </nav>
    )
}