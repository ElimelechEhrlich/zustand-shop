import React from 'react'
import { Router, Route, Routes } from 'react-router'
import Cart from './pages/Cart'
import Shop from './pages/Shop'
import Header from './comps/Header'

export default function App() {
  return (<div className="app">
    appdfhfghd
    <Header />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
  </div>
  )
}
