import { createContext, useMemo, useState } from 'react'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  function addItem(product, quantity = 1) {
    setItems((currentItems) => [...currentItems, { product, quantity }])
  }

  function removeItem(productId) {
    setItems((currentItems) => currentItems.filter((item) => item.product.id !== productId))
  }

  const value = useMemo(() => ({ items, addItem, removeItem }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
