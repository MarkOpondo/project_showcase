import { useState, useEffect } from "react"
import { useAppData } from "../context/AppProvider"
import { useNavigate } from "react-router-dom"
import styles from "./Login.module.css"
import Button from "react-bootstrap/Button"

export default function Login(){
    const {loginAdmin, isAdmin} = useAppData()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    })

    const [error, setError] = useState(null)

    useEffect(() => {
        if (isAdmin) {
            navigate("/admin", {replace: true})
        }
    }, [isAdmin, navigate])

    const handleSubmit = (e) => {
        e.preventDefault()

        const username = formData.username.trim()
        const password = formData.password.trim()


        const success = loginAdmin(username, password)

        if(success) {
            navigate("/admin")
        }else{
            setError("Invalid Credentials")
        }
    }

    const handleChange = (e) => {
        e.preventDefault()
        setFormData(prevData => ({...prevData, [e.target.name]:e.target.value}))
    }

    return (
        <form className={styles.LoginForm} onSubmit={handleSubmit}>
            {error && <p style={{ color: "red", fontWeight: "bold"}}>{error}</p>}

            <input 
                className={styles.LoginInput}
                type="text" 
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
            />
            <input 
                className={styles.LoginInput}
                type="password" 
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
            />
            <Button variant="primary" type="submit" onClick={() => console.log("Login button clicked")}>Login</Button>
        </form>
    )
}