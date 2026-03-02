import React, { useEffect, useState } from 'react'
import { useCartStore } from '../store/useCartStore.js'

export default function Card({ product, isInCartPage = false }) {
  const [inCart, setInCart] = useState(false)
  const { cart, addToCart, removeFromCart } = useCartStore() || {}
  useEffect(() => {
    const itemInCart = cart.find((item) => item.id === product.id)
    if (itemInCart) {
      setInCart(true)
    } else {
      setInCart(false)
    }
  }, [cart])

  return (
    <div className={isInCartPage ? 'cartItem card' : 'productCard card'}>
      {!isInCartPage && <h3>{product.image}</h3>}
      <h3>{product.name}</h3>
      <h3>{product.category}</h3>
      {!isInCartPage && <p>{product.description}</p>}
      <h2>${product.price}</h2>
      {!isInCartPage && <span>{inCart ? 'In cart' : 'Not in cart'}</span>}
      {!isInCartPage && !inCart && <button onClick={() => addToCart(product)}>Add to Cart</button>}
      {inCart && <button onClick={() => removeFromCart(product)}>Remove from Cart</button>}
    </div>
  )
}
