import { useAppData } from "../context/AppProvider";
import CoffeeCard from "../components/CoffeeCard";
import Search from "../components/Search";
import styles from "./Shop.module.css"

export default function Shop() {
    const {coffee, searchTerm} = useAppData()
    // console.log(coffee);

    const displayedCoffee = coffee.filter((c) => {
        if(!searchTerm || searchTerm.trim() === "") return true

        return c.name?.toLowerCase().includes(searchTerm.toLowerCase())
    }) || []

    console.log(styles, "where are the styles");

    return (
        <div className={styles.shopLayout}>
            <aside className={styles.sidebar}>
                <Search/>
            </aside>
            <main className={styles.catalogGrid}>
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