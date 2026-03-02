import { useEffect, useState } from "react"

function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
            fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data)
                setLoading(false)
            }) 
            .catch(()=> {
                alert("Error fetching products")
                setLoading(false)
            })
    },[])

    const addTocart = (product) => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || []

        const exists = savedCart.find((item) => item.id === product.id) 

        if (exists){
            alert("Item already in cart")
        } else {
            savedCart.push({...product, quantity: 1})
            localStorage.setItem("cart",JSON.stringify(savedCart))
            alert("added to cart")
      }

    }

    if (loading) return <p className="p-6">Loading product...</p>

    return (

    <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        <div className="grid grid-cols-1" md:grid-cols-3 gap-6>


            {products.map((item) => (
                <div key={item.id} className="border p-4 shadow">
                    <img src={item.image} className= "h-40 mx-auto" />
                    <p className="text-green-600 font-bold">₹ {item.price}</p>

                    <button
                      onClick={() => addTocart(item)}
                      className="bg-blue-500 text-white px-3 py-1 mt-2"
                    >
                        Add to cart
                    </button>
                </div>

            ))}
        </div>
    </div >
    )
}

export default Products