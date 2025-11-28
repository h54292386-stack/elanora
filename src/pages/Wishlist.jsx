import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { FaHeart, FaStar } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from "sonner";

export default function Wishlist() {
  const { user, wishlist, toggleWishlist, addToCart } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      alert("Please login to access your wishlist");
      navigate("/login");
    }
  }, [user, navigate]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      {wishlistProducts.length === 0 && (
        <p className="text-gray-500 text-lg">Your wishlist is empty.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlistProducts.map((item) => (
          <div
            key={item.id}
            className="w-[250px] p-4 rounded-xl shadow-lg bg-white relative"
          >
            <FaHeart
              onClick={() => toggleWishlist(item.id)}
              className="absolute top-6 right-6 text-red-500 cursor-pointer"
              size={22}
            />

            <Link to={`/product/${item.id}`}>
              <img
                src={item.image}
                className="w-full h-[220px] rounded-xl object-cover"
                alt={item.name}
              />
            </Link>

            <h2 className="text-lg font-semibold mt-3">{item.name}</h2>
            <p className="text-gray-600 text-sm">{item.desc}</p>

            <div className="flex gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <FaStar
                  key={s}
                  className={`${
                    s <= Math.round(item.rating)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <span className="text-xl font-bold text-green-600 mt-3 block">
              ₹{item.price}
            </span>

            <button
              onClick={() => {
                addToCart(item);        
                toggleWishlist(item.id); 
                toast.success("Moved to Cart!",
                 {
                    closeButton: true, 
                  }
                ); 
                navigate("/cart");      
              }}
              className="mt-4 w-full bg-[#C5A572] hover:bg-[#b89560] text-white py-2 rounded-lg  transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
