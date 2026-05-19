import { useAppData } from "../context/AppProvider"

export default function Shop() {
    const{storeInfo, coffee} = useAppData()

    console.log(storeInfo);
    return (
        <>
            <h1>Shop</h1>
        </>
    )
}