import axios from "axios";
import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";



export default function ProductDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [qty, setQty] = useState(1);

  const navigate = useNavigate();

  const { addToCart, toggleWishlist, wishlist } = useContext(AppContext);

  const GoPayment = () => {
    navigate("/payment");
  };

  const increaseQty = () => setQty((prev) => prev + 1);
  const decreaseQty = () => qty > 1 && setQty((prev) => prev - 1);

  useEffect(() => {
    axios
      .get(`http://localhost:4000/products/${id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!data) return <h2 className="p-10">Loading...</h2>;

  return (
    <div className="flex gap-10 min-h-screen mt-[120px] ml-10">
      <img
        src={data.image}
        className="w-[350px] h-[380px] object-cover rounded-xl shadow-lg"
      />

      <div className="w-[50%]">
        <h1 className="text-3xl font-bold">{data.name}</h1>
        <p className="text-gray-600 mt-3">{data.desc}</p>

        <h2 className="text-2xl font-bold text-green-600 mt-4">₹{data.price}</h2>

        <div className="p-5">
          <h2 className="flex items-center gap-4">
            <button
              onClick={decreaseQty}
              className="bg-gray-200 px-3 py-1 rounded text-xl"
            >
              -
            </button>

            <span className="text-xl font-bold">{qty}</span>

            <button
              onClick={increaseQty}
              className="bg-gray-200 px-3 py-1 rounded text-xl"
            >
              +
            </button>
          </h2>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={GoPayment}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            Buy Now
          </button>

          <button
            onClick={() => {
              addToCart(data, qty); 
            }}
            className="bg-[#C5A572] text-white px-5 py-2 rounded-lg"
          >
            Add to Cart
          </button>

          <button
            onClick={() => {
              toggleWishlist(data.id);
            }}
            className={`px-5 py-2 rounded-lg ${
              wishlist.includes(data.id) ? "bg-red-500" : "bg-gray-300"
            }`}
          >
            {wishlist.includes(data.id) ? "♥" : "♡"} 
          </button>
        </div>
      </div>
    </div>
  );
}
