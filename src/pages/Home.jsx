import { useAppData } from "../context/AppProvider"

export default function Home() {
    const { storeInfo } = useAppData()

    console.log(storeInfo);

    return (
        <div>
            {!storeInfo || storeInfo.length === 0
                ? (
                    <h1>Loading</h1>
                ) 
                : (
                    storeInfo.map(store => (
                        <div key={store.id}>
                            <h1>{store.name}</h1>
                            <p>{store.description}</p>
                        </div>                
                    ))
                )
            
            }
        </div>    
    )
}