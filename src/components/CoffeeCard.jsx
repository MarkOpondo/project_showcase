
export default function CoffeeCard({name, description, origin, price}) {

    return (
        <>
            <h1>{name}</h1>
            <p>{description}</p>
            <p>{origin}</p>
            <p>{price}</p>
        </>
    )
}