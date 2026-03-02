import {create} from 'zustand'

const myCallback = (set) => {return{
  cart: [],
  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
  removeFromCart: (item) =>
    set((state) => ({ cart: state.cart.filter((i) => i !== item) })),
}}
export const useCartStore = create(myCallback)