import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "sonner";

const User = () => {
  const { user, setUser, setCart, setWishlist } = useContext(AppContext);
  const [orders, setOrders] = useState([]);

  const [showPassword, setShowPassword] = useState(false);
  const [editingPassword, setEditingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();


  useEffect(() => {
    if (!user) return;

    axios
      .get(`http://localhost:4000/users/${user.id}`)
      .then((res) => {
        setOrders(res.data.orders || []);
        setNewPassword(res.data.password);
      })
      .catch((err) => console.log(err));
  }, [user]);

  const savePassword = async () => {
    try {
      await axios.patch(`http://localhost:4000/users/${user.id}`, {
        password: newPassword,
      });

      setEditingPassword(false);
      toast.success("Password updated successfully!",
        {
          closeButton: true, 
        }
      );

    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setWishlist([]);

    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem("wishlist");

    navigate("/login");
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-gray-100 to-gray-300 py-12 px-4">
      <div className="max-w-xl mx-auto bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Your Account
        </h2>

        {user ? (
          <>
            <div className="mb-6 bg-gray-50 p-5 rounded-xl border shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Profile Information
              </h3>

              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600 font-medium">Username:</span>
                <span className="text-gray-800">{user.name}</span>
              </div>

              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600 font-medium">Email:</span>
                <span className="text-gray-800">{user.email}</span>
              </div>

              <div className="py-3">
                <label className="text-gray-600 font-medium block mb-1">
                  Password:
                </label>

                <div className="flex items-center gap-2">
                  
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={!editingPassword}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#C5A572] outline-none 
                      ${editingPassword ? "bg-white border-gray-400" : "bg-gray-200 border-gray-300"}
                    `}
                  />

                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-600 text-xl"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash /> }
                  </button>
                </div>

                {!editingPassword ? (
                  <button
                    onClick={() => setEditingPassword(true)}
                    className="mt-3 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Change Password
                  </button>
                ) : (
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={savePassword}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingPassword(false);
                        setShowPassword(false);
                      }}
                      className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {orders.length > 0 && (
              <button
                onClick={() => navigate("/orders")}
                className="w-full mt-6 bg-[#C5A572] text-white py-3 rounded-xl font-semibold hover:bg-[#b08f5f] transition"
              >
                View All Orders
              </button>
            )}

            <button
              onClick={handleLogout}
              className="w-full mt-3 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <p className="text-gray-600 text-center">You are not logged in.</p>
        )}
      </div>
    </div>
  );
};

export default User;
