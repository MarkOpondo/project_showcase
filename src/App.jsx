import { BrowserRouter, Routes, Route } from "react-router-dom"
import AppProvider from "./context/AppProvider"
import ProtectedRoute from "./components/ProtectedRoute"
import Layout from "./pages/Layout"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Admin from "./pages/AdminPortal"
import Login from "./pages/Login"

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path="login" element={<Login/>}/>
            <Route path="shop" element={<Shop/>}/>
            <Route element={<ProtectedRoute/>}>
              <Route path="admin" element={<Admin/>}/>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}