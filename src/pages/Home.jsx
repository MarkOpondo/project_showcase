import { useAppData } from "../context/AppProvider"
import styles from "./Home.module.css"

export default function Home() {
    const { storeInfo } = useAppData()

    // console.log(storeInfo);

    return (
        <div className={styles.Home}>
            {!storeInfo || storeInfo.length === 0
                ? (
                    <h1>Loading</h1>
                ) 
                : (
                    storeInfo.map(store => (
                        <div key={store.id}>
                            <h1 className={styles.StoreName}>{store.name}</h1>
                            <p className={styles.StoreDes}>{store.description}</p>
                        </div>                
                    ))
                )
            
            }
        </div>    
    )
}