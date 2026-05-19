import  Button  from "react-bootstrap/Button"
import  Card  from "react-bootstrap/Card"
import styles from "./CoffeeCard.module.css"

export default function CoffeeCard({name, description, origin, price}) {

    return (
        <Card className={styles.Card}>
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Text>{description}</Card.Text>
                <Card.Text><strong>Origin:</strong> {origin}</Card.Text>
                <Card.Text>Price: {price}$</Card.Text>
            </Card.Body>
        </Card>
    )
}