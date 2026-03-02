import React from 'react'

export default function Item( {product } ) {
  return (
    <div>
      <h3>{product.image}</h3>
      <h3>{product.name}</h3>
      <h3>{product.category}</h3>
      <p>{product.description}</p>
      <h2>${product.price}</h2>
    </div>
  )
}
