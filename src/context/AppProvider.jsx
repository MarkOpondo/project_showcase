import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null)

export default function AppProvider({children}) {
    const [storeInfo, setStoreInfo] = useState(null)
    const [coffee, setCoffee] = useState([])
    const [searchTerm, setSearchTerm] = useState("")

    useEffect(() => {
        fetch("http://localhost:5000/store_info")
        .then(response => {
            if(!response) {
                throw new Error("could not fetch store information")
            }
            return response.json()
        })
        .then(data => setStoreInfo(data || null))
        .catch(error => console.log(error.message))

        fetch("http://localhost:5000/coffee")
        .then(response => {
            if(!response) {
                throw new Error("could not fetch store information")
            }
            return response.json()
        })
        .then(data => setCoffee(data || []))
        .catch(error => console.log(error.message))    
    }, [])

    return (
        <AppContext.Provider value={{ storeInfo, coffee, setCoffee ,searchTerm, setSearchTerm }}>
            {children}
        </AppContext.Provider>
    )
}

export function useAppData() {
    const context = useContext(AppContext)
    if (!context) throw new Error("useAppData must be within AppProvider")

    return context
}