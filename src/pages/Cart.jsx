import React from 'react'
import Item from '../comps/Item'
import { useCartStore } from '../store/useCartStore.js'
import Card from '../comps/Card.jsx'

export default function Cart() {
    const {cart, clearCart} = useCartStore() || {}
    return (
        <div className='flex'>
            <div className='flex-column'>
            {cart.map((item, index) => (
                <Card key={index} product={item} isInCartPage={true} />
            ))}
            </div>
            <div className='summary'>
                <h1>Order summary</h1>
                <h2>Total items: {cart.length}</h2>
                <h2>Total price: ${cart.reduce((sum, item) => sum + item.price, 0)}</h2>
                <button onClick={() => clearCart()}>Clear Cart</button>
            </div>
        </div>
    )
}
