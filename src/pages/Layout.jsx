import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"

export default function Layout() {
    return (
        <div>
            <NavBar/>
            <main 
                style={{
                    margin: "0", 
                    padding: "0", 
                    width: "100%",
                }}>
                <Outlet/>
            </main>
        </div>
    )
}