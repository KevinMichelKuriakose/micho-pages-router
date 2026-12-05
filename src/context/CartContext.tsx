import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [buyNowProduct,setBuyNowProduct] = useState<any>(null);

  useEffect(() => {
    const savedCart = localStorage.getItem("my_cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  function addToCart(product: any) {
   const updatedCart = [...cartItems, product];
    setCartItems(updatedCart);
    localStorage.setItem("my_cart", JSON.stringify(updatedCart));
  }

  function removeFromCart(index: number) {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
    localStorage.setItem("my_cart", JSON.stringify(updatedCart));
  }

  function clearCart() {
    setCartItems([]);
    localStorage.removeItem("my_cart");
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        searchText,
        setSearchText,
       buyNowProduct,
       setBuyNowProduct
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

export default CartContext;
