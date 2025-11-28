import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export default function AppProvider({ children }) {

   const [admin, setAdmin] = useState(null);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));

    setWishlist(userData.wishlist || []);
    setCart(userData.cart || []);
  };

  const logout = () => {
    setUser(null);
    setWishlist([]);
    setCart([]);

    localStorage.removeItem("user");
  };



  const [wishlist, setWishlist] = useState([]);

  const updateWishlistInDB = async (updatedWishlist) => {
    if (!user) return;
    await axios.patch(`http://localhost:4000/users/${user.id}`, {
      wishlist: updatedWishlist,
    });
  };

  const toggleWishlist = async (productId) => {
    if (!user) {
      alert("Please login to use wishlist");
      return;
    }

    const updated = wishlist.includes(productId)
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];

    setWishlist(updated);
    updateWishlistInDB(updated);
  };



  const [cart, setCart] = useState([]);

  const updateCartInDB = async (updatedCart) => {
    if (!user) return;
    await axios.patch(`http://localhost:4000/users/${user.id}`, {
      cart: updatedCart,
    });
  };

  const addToCart = (product, qty = 1) => {
    if (!user) {
      alert("Please login to add items to cart");
      return;
    }

    const exist = cart.find((item) => item.id === product.id);
    let updatedCart;

    if (exist) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + qty }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: qty }];
    }

    setCart(updatedCart);
    updateCartInDB(updatedCart);
  };

  const removeFromCart = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    updateCartInDB(updated);
  };

  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updated);
    updateCartInDB(updated);
  };

  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updated);
    updateCartInDB(updated);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );



  

  useEffect(() => {
    if (!user) {
      setWishlist([]);
      setCart([]);
    }
  }, [user]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        loginUser,
        logout,

        admin,
        setAdmin,

        wishlist,
        toggleWishlist,

        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        totalPrice,
        setCart,
        setWishlist,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
