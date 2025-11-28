import axios from "axios";
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AppContext } from "../context/AppContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const { loginUser } = useContext(AppContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all fields",{             
       closeButton: true, 
      });
      return;
    }

    try {
      const role = form.email === "admin@gmail.com" ? "admin" : "user";

      const newUser = {
        ...form,
        role,        
        cart: [],
        wishlist: [],
        
      };

      const res = await axios.post("http://localhost:4000/users", newUser);

      toast.success("Registered successfully!",{              
        closeButton: true, 
      });
      navigate("/login");

    } catch (error) {
      console.error(error);
      toast.error("Registration failed!",{              
        closeButton: true, 
      });
    }
  };

  return (
    <div className="relative z-50 min-h-screen flex items-center ml-[400px] from-white to-[#f8f6f3]">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-[#e8e5e0]">
        <h2 className="text-3xl font-serif text-center text-[#C5A572] mb-2">
          Elanora
        </h2>
        <p className="text-center text-gray-500 mb-8">Create your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-[#C5A572] outline-none"
            onChange={handleChange}
            value={form.name}
          />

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
            Register Now
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-[#C5A572] hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
