import React from 'react'
import { useCartStore } from '../store/useCartStore'
import { Link } from 'react-router'

export default function Header() {
    const cart = useCartStore((state) => state.cart)
  return (
    <div className=' header flex'>
        <h1>Starter Store</h1>
        <div className='flex'>
            <Link className='headerButton' to="/">Shop</Link>
            <Link className='headerButton' to="/cart">Cart {cart.length}</Link>
        </div>
    </div>
  )
}
