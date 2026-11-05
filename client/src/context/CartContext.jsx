import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const ITEM_PRICES = {
  paneerTaco: { name: 'Paneer Tikka Crunchy Tacos', price: 120, key: 'paneerTaco_qty' },
  chickenTaco: { name: 'Chicken Crunchy Tacos', price: 150, key: 'chickenTaco_qty' },
  cheeseTaco: { name: 'Cheese Soft Tacos', price: 130, key: 'cheeseTaco_qty' },
  cornTaco: { name: 'Corn Cheese Tacos', price: 120, key: 'cornTaco_qty' },
  veggiesTaco: { name: 'Veggies Tacos', price: 100, key: 'veggiesTaco_qty' },
  grilledChicken: { name: 'Grilled Chicken Tacos', price: 160, key: 'grilledChicken_qty' },
  coke: { name: 'Coke', price: 40, key: 'coke_qty' },
  fanta: { name: 'Fanta', price: 40, key: 'fanta_qty' },
  limca: { name: 'Limca', price: 45, key: 'limca_qty' },
};

const initialQuantities = {
  paneerTaco_qty: 0,
  chickenTaco_qty: 0,
  cheeseTaco_qty: 0,
  cornTaco_qty: 0,
  veggiesTaco_qty: 0,
  grilledChicken_qty: 0,
  coke_qty: 0,
  fanta_qty: 0,
  limca_qty: 0,
};

export const CartProvider = ({ children }) => {
  const [quantities, setQuantities] = useState(() => {
    try {
      const saved = localStorage.getItem('lts_cart');
      return saved ? JSON.parse(saved) : initialQuantities;
    } catch {
      return initialQuantities;
    }
  });

  useEffect(() => {
    localStorage.setItem('lts_cart', JSON.stringify(quantities));
  }, [quantities]);

  const setItemQty = (field, qty) => {
    setQuantities((prev) => ({
      ...prev,
      [field]: Math.max(0, parseInt(qty, 10) || 0),
    }));
  };

  const addItem = (itemId, count = 1) => {
    const key = ITEM_PRICES[itemId]?.key;
    if (!key) return;
    setQuantities((prev) => ({
      ...prev,
      [key]: (prev[key] || 0) + count,
    }));
  };

  const clearCart = () => {
    setQuantities(initialQuantities);
  };

  // Calculations
  const subtotal = Object.entries(ITEM_PRICES).reduce((sum, [_, item]) => {
    const qty = quantities[item.key] || 0;
    return sum + qty * item.price;
  }, 0);

  const gst = Number((subtotal * 0.18).toFixed(2));
  const total = Number((subtotal + gst).toFixed(2));

  const totalItemsCount = Object.values(quantities).reduce((a, b) => a + b, 0);

  return (
    <CartContext.Provider
      value={{
        quantities,
        setItemQty,
        addItem,
        clearCart,
        subtotal,
        gst,
        total,
        totalItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
