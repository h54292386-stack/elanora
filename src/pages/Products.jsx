import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaHeart, FaStar } from "react-icons/fa";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);

  const { wishlist, toggleWishlist, addToCart, cart } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    axios.get("http://localhost:4000/products").then((res) => {
      setProducts(res.data);
      setTimeout(() => setLoading(false), 10); 
    });
  }, []);

  useEffect(() => {
    if (location.state?.fromBanner) {
      const section = document.getElementById("products-section");
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }
  }, [location.state]);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  let finalProducts = filteredProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (sortBy === "low") {
    finalProducts = [...finalProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "high") {
    finalProducts = [...finalProducts].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="p-4 md:p-10 mt-[60px] min-h-screen">
      {loading ? (
         <div className="absolute top-0 right-150 mt-[150px]">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-[#C5A572] rounded-full animate-spin duration-500"></div>
         </div>


      ) : (
        <>
          <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-baseline gap-4">
            <div className="w-full md:w-60 text-gray-500">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border-2 rounded-lg border-[#b17c26] hover:border-[#C5A572]"
              >
                {categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="w-full md:w-60 text-gray-500">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border-2 rounded-lg border-[#b17c26] hover:border-[#C5A572]"
              >
                <option value="">Sort by Price</option>
                <option value="low">Low to High</option>
                <option value="high">High to Low</option>
              </select>
            </div>

            <div className="w-full md:w-auto md:ml-0">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-80 px-4 py-2 border-2 rounded-lg border-[#b17c26] hover:border-[#C5A572]"
              />
            </div>
          </div>

          <div
            id="products-section"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {finalProducts.map((item, index) => {
              const alreadyAdded = cart.some((c) => c.id === item.id);

              return (
                <motion.div
                  key={item.id}
                  className="w-full p-4 shadow-lg rounded-xl relative"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <FaHeart
                    onClick={() => {
                      toggleWishlist(item.id);
                      toast.success(
                        wishlist.includes(item.id)
                          ? "Removed from wishlist!"
                          : "Added to wishlist!",
                           {
                             closeButton: true,
                           }
                      );
                    }}
                    className={`absolute top-6 right-6 cursor-pointer  z-10 ${
                      wishlist.includes(item.id)
                        ? "text-red-500"
                        : "text-gray-400"
                    }`}
                    size={22}
                  />

                  <Link to={`/product/${item.id}`}>
                    <motion.img
                      src={item.image}
                      className="w-full h-[220px] rounded-xl object-cover"
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      whileHover={{ scale: 1.06 }}
                    />
                  </Link>

                  <h2 className="text-lg font-semibold mt-3">{item.name}</h2>
                  <p className="text-gray-600 text-sm">{item.desc}</p>

                  <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`${
                          star <= Math.round(item.rating)
                            ? "text-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex justify-between mt-4">
                    <span className="text-xl font-bold text-green-600">
                      ₹{item.price}
                    </span>

                    <button
                      onClick={() => {
                        addToCart(item);
                        toast.success("Added to cart!",
                          {
                            closeButton: true, 
                          });
                      }}
                      disabled={alreadyAdded}
                      className={`px-4 py-1 rounded text-white ${
                        alreadyAdded
                          ? "bg-gray-400 cursor-not-allowed opacity-60"
                          : "bg-[#C5A572] hover:bg-[#b89560]"
                      }`}
                    >
                      {alreadyAdded ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
