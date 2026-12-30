import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "arise_cart";

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const [isOpen, setIsOpen] = useState(false);

  // Guest cart: kept in this browser until you add customer profiles
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage blocked: cart still works until the page reloads */
    }
  }, [items]);

  // variant is optional, e.g. "Off-white / M", once your API has sizes
  function addItem(product, variant = "") {
    const key = `${product.id}|${variant}`;
    setItems((prev) =>
        prev.some((i) => i.key === key)
            ? prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
            : [
              ...prev,
              {
                key,
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
                variant,
                qty: 1,
              },
            ]
    );
    setIsOpen(true);
  }

  const removeItem = (key) =>
      setItems((prev) => prev.filter((i) => i.key !== key));

  const setQty = (key, qty) =>
      qty < 1
          ? removeItem(key)
          : setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
      <CartContext.Provider
          value={{
            items,
            addItem,
            removeItem,
            setQty,
            subtotal,
            count,
            isOpen,
            openCart: () => setIsOpen(true),
            closeCart: () => setIsOpen(false),
          }}
      >
        {children}
      </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);