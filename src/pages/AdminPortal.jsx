import { useState } from "react"
import { useAppData } from "../context/AppProvider"
import CoffeeCard from "../components/CoffeeCard"
import Button from "react-bootstrap/Button"
import styles from "./AdminPortal.module.css"

export default function Admin() {
    const {setCoffee, coffee, searchTerm} = useAppData()

    const displayedCoffee = coffee.filter((c) => {
        if(!searchTerm || searchTerm.trim() === "") return true

        return c.name?.toLowerCase().includes(searchTerm.toLowerCase())
    }) || []


    const [formData, setFormData] = useState({
        name: "",
        description: "",
        origin: "",
        price: ""
    })

    const handleSubmit = e => {
        e.preventDefault()

        const newCoffee = {
            ...formData
        }

        fetch(`http://localhost:5000/coffee`, {
            method: "POST",
            headers: {
                "Content-Type" : "application/json",
            },
            body: JSON.stringify(newCoffee)
        })
        .then(response => {
            if(!response) {
                throw new Error("Could no add coffee to the store")
            }
            return response.json()
        })
        
        .then(savedCoffee => {
            setCoffee(prevCoffee => [...prevCoffee, savedCoffee])
            setFormData({
                name: "",
                description: "",
                origin: "",
                price: ""
            })
        })
        .catch(error => console.log(error.message))
    }

    const handleChange = e => {
        e.preventDefault()
        setFormData(prevData => ({...prevData, [e.target.name] : e.target.value}))
    }


    
    return(

        <div className={styles.AdminPortal}>
        <form className={styles.AdminForm} onSubmit={handleSubmit}>
            <input 
                type="text" 
                name="name" 
                value={formData.name} 
                placeholder="Coffee Name"
                onChange={handleChange}
            />
            <br />
            <br />
            <input 
                type="text" 
                name="description" 
                value={formData.description} 
                placeholder="Description"
                onChange={handleChange}
            />
            <br />
            <br />
            <input 
                type="text" 
                name="origin" 
                value={formData.origin} 
                placeholder="Origin"
                onChange={handleChange}
            />
            <br />
            <br />
            <input 
                type="number" 
                name="price" 
                value={formData.price} 
                placeholder="Price"
                onChange={handleChange}
            />
            <br />
            <br />
            <Button variant="primary" type="submit">Submit</Button>
        </form>
        <main>
            {!displayedCoffee || displayedCoffee.length === 0
                ?(<h1>No coffee available</h1>) 
                : (
                    displayedCoffee.map(c => (
                        <CoffeeCard 
                            key={c.id}
                            {...c}
                        />
                    ))
                )
            }
        </main>

        </div>
    )
}