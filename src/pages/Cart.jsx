import { useEffect, useState } from "react";

function Cart () {
    const [cart, setCart] = useState([])

    useEffect(()=> {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || []
        setCart(savedCart)
    
    }, [])

    const updateCart = (newCart) => {
        setCart(newCart)
        localStorage.setItem("cart",JSON.stringify(newCart))
    }
    const increaseQty = (id) => {
        const newCart = cart.map((item)=>
            item.id === id ? { ...item, quantity: item.quantity + 1} : item
        )

        updateCart(newCart)
    }

    const decreseQty = (id) => {
        const newCart = cart.map((item)=>
        item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1}
        :item 
        )
        updateCart(newCart)
   }

   const removeItem = (id) => {
    const newCart = cart.filter((item)=> item.id !== id)
    updateCart(newCart)
   }

   const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
   )
   if (cart.length === 0 ){
    return < p className="p-6">Cart is empty </p>

   }
   return (
    <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Cart</h1>
           
           
           {cart.map((item) => (
                <div key = {item.id} className="border p-4 mb-4 flex justify-between">
                    <div>
                        <h2 className="font-semibold">{item.title}</h2>
                        <p>₹ {item.price}</p>
                        <div className="mt-2 space-x-2">
                            <button
                                onClick={() => decreseQty(item.id)}
                                className="px-2 bg-gray-300"
                            >
                                -
                            </button>
                            <span>{item.quantity}</span>
                            <button
                                onClick={() => increaseQty(item.id)}
                                className="px-2 bg-gray-300"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={() => removeItem(item.id)}
                        className="px-2 bg-gray-300"
                    >
                        Remove
                    </button>
                </div>
            ))}
            <h2 className="text-xl font-bold">
                Total: ₹ {total.toFixed(2)}  
            </h2>
    </div>
   )
}

export default Cart