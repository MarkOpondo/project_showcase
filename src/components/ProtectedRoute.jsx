import { Navigate, Outlet } from "react-router-dom";
import { useAppData } from "../context/AppProvider";

export default function ProtectedRoute({children}) {
    const {isAdmin} = useAppData()

    if(isAdmin) {
        return <Outlet/>
    }else{
        return <Navigate to="/login" replace/>
    }
}