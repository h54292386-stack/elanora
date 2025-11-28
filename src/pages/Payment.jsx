import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

export default function Payment() {
  const { cart, user, setCart } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const buyNowItem = location.state?.buyNowItem;
  const items = buyNowItem ? [buyNowItem] : cart;

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || item.qty),
    0
  );

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        city: user.city || "",
        address: user.address || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Required";
    if (!formData.phone) newErrors.phone = "Required";
    if (!formData.email) newErrors.email = "Required";
    if (!formData.city) newErrors.city = "Required";
    if (!formData.address) newErrors.address = "Required";

    if (paymentMethod === "card") {
      if (!formData.cardNumber) newErrors.cardNumber = "Required";
      if (!formData.expiry) newErrors.expiry = "Required";
      if (!formData.cvv) newErrors.cvv = "Required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const placeOrder = async () => {
    if (!validate()) return;
    if (!user) {
      toast.error("Please login to place an order.",
          {
           closeButton: true, 
          }
      );
      navigate("/login");
      return;
    }

    try {
      const newOrder = {
        orderId: Date.now().toString(),
        items,
        totalAmount: totalPrice,
        paymentMethod,
        shippingInfo: formData,
        status: "ordered",
        createdAt: new Date().toISOString(),
      };

      const userRes = await axios.get(`http://localhost:4000/users/${user.id}`);
      const existingOrders = userRes.data.orders || [];

      await axios.patch(`http://localhost:4000/users/${user.id}`, {
        orders: [...existingOrders, newOrder],
        cart: buyNowItem ? userRes.data.cart : [],
      });

      if (!buyNowItem) setCart([]); 

      toast.success("Order placed successfully!",            
             {
                closeButton: true, 
              });
      navigate("/Orders");
    } catch (error) {
      console.log(error);
      toast.error("Failed to place order. Try again.",              
           {
              closeButton: true, 
            });
    }
  };

  return (
    <div className="p-6 mt-20 w-full max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Payment & Checkout</h1>

      <div className="shadow p-5 rounded mb-6">
        <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>

        <div className="grid grid-cols-2 gap-4">
          {["fullName", "phone", "email", "city"].map((field) => (
            <div key={field}>
              <input
                name={field}
                type={field === "email" ? "email" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                className="border p-2 rounded w-full focus:ring-2 focus:ring-[#C5A572] outline-none"
                onChange={handleChange}
                value={formData[field]}
              />
              {errors[field] && (
                <p className="text-red-500 text-sm">{errors[field]}</p>
              )}
            </div>
          ))}
        </div>

        <div>
          <textarea
            name="address"
            rows="3"
            placeholder="Full Address"
            className="border p-2 rounded w-full mt-4 focus:ring-2 focus:ring-[#C5A572] outline-none"
            onChange={handleChange}
            value={formData.address}
          />
          {errors.address && (
            <p className="text-red-500 text-sm">{errors.address}</p>
          )}
        </div>
      </div>

      <div className="shadow p-5 rounded mb-6">
        <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            Cash on Delivery (COD)
          </label>
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
            />
            Credit / Debit Card
          </label>
        </div>

        {paymentMethod === "card" && (
          <div className="mt-4 space-y-3">
            {["cardNumber", "expiry", "cvv"].map((field) => (
              <div key={field}>
                <input
                  name={field}
                  type="text"
                  placeholder={field === "expiry" ? "MM/YY" : field.toUpperCase()}
                  className="border p-2 rounded w-full focus:ring-2 focus:ring-[#C5A572] outline-none"
                  onChange={handleChange}
                  value={formData[field]}
                />
                {errors[field] && (
                  <p className="text-red-500 text-sm">{errors[field]}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="shadow p-5 rounded mb-6">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        {items.map((item) => (
          <div key={item.id} className="flex justify-between border-b py-3">
            <span>
              {item.title || item.name} x {item.quantity || item.qty}
            </span>
            <span>₹{(item.price * (item.quantity || item.qty)).toFixed(2)}</span>
          </div>
        ))}
        <h2 className="text-2xl font-bold text-right mt-4">
          Total: ₹ {totalPrice.toFixed(2)}
        </h2>
      </div>

      <button
        onClick={placeOrder}
        className="w-full bg-[#C5A572] hover:bg-[#b89560] text-white py-3 rounded text-lg"
      >
        Place Order
      </button>
    </div>
  );
}
