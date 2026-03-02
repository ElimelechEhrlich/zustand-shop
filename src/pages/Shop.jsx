import React from 'react'
import products from '../products.json'
import Card from '../comps/Card'

export default function Shop() {
  return (<div className="shop">
    {products.map((product, index) => (
      <Card key={product.id} product={product} />
    ))}
  </div>
  )
}
