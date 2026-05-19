import { useAppData } from "../context/AppProvider"

export default function Search() {
    const {searchTerm, setSearchTerm} = useAppData()

    const handleChange = e => {
        setSearchTerm(e.target.value)
    }

    return (
        <>
            <input 
                type="text" 
                name="search" 
                placeholder="Search"
                value={searchTerm}
                onChange={handleChange}
            />
        </>
    )
}