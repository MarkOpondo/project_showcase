export default function Admin() {
    return(
        <form>
            <input type="text" name="coffeename" placeholder="Coffee Name"/>
            <input type="text" name="description" placeholder="Description"/>
            <input type="text" name="origin" placeholder="Origin"/>
            <input type="number" name="price" placeholder="Price"/>
            <button type="submit">Submit</button>
        </form>
    )
}