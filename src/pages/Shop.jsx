import { useAppData } from "../context/AppProvider";
import CoffeeCard from "../components/CoffeeCard";
import Search from "../components/Search";

export default function Shop() {
    const {coffee, searchTerm} = useAppData()
    // console.log(coffee);

    const displayedCoffee = coffee.filter((c) => {
        if(!searchTerm || searchTerm.trim() === "") return true

        return c.name?.toLowerCase().includes(searchTerm.toLowerCase())
    }) || []

    return (
        <>
            <h1>Shop</h1>
            <Search/>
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
        </>
    )
}