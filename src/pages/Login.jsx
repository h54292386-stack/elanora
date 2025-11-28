import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { AppContext } from "../context/AppContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { loginUser, setCart, setWishlist } = useContext(AppContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailInput = form.email.trim().toLowerCase();
    const passwordInput = form.password.trim();

    if (!emailInput || !passwordInput) {
      toast.error("Please fill all fields",{              
        closeButton: true, 
      });
      return;
    }

    try {
      const resUsers = await axios.get("http://localhost:4000/users");
      const users = resUsers.data.users || resUsers.data;

      const resAdmin = await axios.get("http://localhost:4000/admin");
      const admins = resAdmin.data.admin || resAdmin.data;

      let account = users.find(u => u.email.trim().toLowerCase() === emailInput);
      let isAdmin = false;

      if (!account) {
        account = admins.find(a => a.email.trim().toLowerCase() === emailInput);
        if (account) isAdmin = true;
      }

      if (!account) {
        toast.error("Invalid email or password",{              
          closeButton: true, 
        });
        return;
      }

      if (account.password !== passwordInput) {
        toast.error("Incorrect password",{              
          closeButton: true, 
        });
        return;
      }

      if (!isAdmin && account.status === "blocked") {
        toast.error("Your account has been blocked. Contact admin.",{              
          closeButton: true, 
        });
        return;
      }

      if (isAdmin || account.role === "admin") {
        localStorage.setItem("role", "admin");
      } else {
        localStorage.setItem("role", "user");
      }

      loginUser(account);
      setCart(account.cart || []);
      setWishlist(account.wishlist || []);

      toast.success(`Welcome back, ${account.name}!`,{         
       closeButton: true, 
      });

      if (localStorage.getItem("role") === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }

    } catch (error) {
      console.error(error);
      toast.error("Login failed! Please try again.",{              
        closeButton: true, 
      });
    }
  };

  return (
    <div className="relative z-50 min-h-screen flex items-center justify-center from-white to-[#f8f6f3]">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-[#e8e5e0]">
        <h2 className="text-3xl font-serif text-center text-[#C5A572] mb-2">Elanora</h2>
        <p className="text-center text-gray-500 mb-8">Welcome back</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-[#C5A572] outline-none"
            onChange={handleChange}
            value={form.email}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-[#C5A572] outline-none"
            onChange={handleChange}
            value={form.password}
          />

          <button
            type="submit"
            className="w-full bg-[#C5A572] text-white py-3 rounded-xl hover:bg-[#b49360] transition active:scale-95"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Don’t have an account?{" "}
          <Link to="/" className="text-[#C5A572] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
