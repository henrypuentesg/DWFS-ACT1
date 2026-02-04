import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (book) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === book.id);
      if (existingItem) {
        // Si el libro ya existe, incrementar cantidad
        return prev.map(item =>
          item.id === book.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      // Si no existe, agregarlo con cantidad 1
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const removeFromCart = (bookId) => {
    setCartItems(prev => prev.filter(item => item.id !== bookId));
  };

  const decreaseQuantity = (bookId) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === bookId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  const totalPrice = cartItems.reduce((acc, b) => acc + (b.price * (b.quantity || 1)), 0);
  const totalItems = cartItems.reduce((acc, b) => acc + (b.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        clearCart,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
