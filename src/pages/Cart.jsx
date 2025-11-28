import React, { useContext, useEffect } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Cart() {
  const { user, cart, removeFromCart, increaseQty, decreaseQty, totalPrice, setCart } =
    useContext(AppContext);

  const navigate = useNavigate();

  
  useEffect(() => {
    if (!user) {
      toast.error("Please Login to access your Cart",{ 
      closeButton: true, 
      });
      navigate("/login");
    }
  }, [user, navigate]);

  
  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:4000/users/${user.id}`)
        .then((res) => setCart(res.data.cart || []))
        .catch((err) => console.log(err));
    }
  }, [user, setCart]);

  const updateCartInDB = (updatedItem) => {
    axios.put(`http://localhost:4000/cart/${updatedItem.id}`, updatedItem);
  };

  const handleIncrease = (id) => {
    increaseQty(id);
    const item = cart.find((c) => c.id === id);
    updateCartInDB({ ...item, quantity: item.quantity + 1 });
  };

  const handleDecrease = (id) => {
    decreaseQty(id);
    const item = cart.find((c) => c.id === id);
    if (item.quantity > 1) {
      updateCartInDB({ ...item, quantity: item.quantity - 1 });
    }
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    axios.delete(`http://localhost:4000/cart/${id}`);
  };

  const GoPayment = () => navigate("/payment");

  if (!user) return null;

  
  if (cart.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-gray-500 text-lg">
          Your cart is empty
        </h2>
      </div>
    );

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8 lg:p-10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-5 text-center md:text-left">
        Your Cart
      </h2>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col ml-[250px] w-[700px] sm:flex-row items-center justify-between shadow p-4 rounded gap-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded"
            />

            <div className="w-full sm:w-1/3 text-center sm:text-left">
              <h3 className="font-semibold text-base sm:text-lg">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">₹ {item.price}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleDecrease(item.id)}
                className="px-3 py-1 bg-gray-300 rounded text-lg"
              >
                -
              </button>

              <span className="font-semibold text-lg">{item.quantity}</span>

              <button
                onClick={() => handleIncrease(item.id)}
                className="px-3 py-1 bg-gray-300 rounded text-lg"
              >
                +
              </button>
            </div>

            <p className="font-bold text-lg sm:text-xl">
              ₹ {item.price * item.quantity}
            </p>

            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-600 font-semibold text-sm sm:text-base"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-right mt-6">
        Total: ₹ {totalPrice}
      </h2>

      <div className="flex justify-center mt-6 ml-[200px]">
        <button
          onClick={GoPayment}
          className="bg-[#C5A572] hover:bg-[#b89560] w-full sm:w-[300px] md:w-[400px] lg:w-[500px] text-white h-[45px] rounded-lg transition"
        >
          Proceed Now
        </button>
      </div>
    </div>
  );
}
