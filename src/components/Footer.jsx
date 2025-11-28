import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const Location = useLocation();

   const hideFooter = ['/login', '/'];
  const isAdminRoute = Location.pathname.startsWith('/admin');

  if (hideFooter.includes(Location.pathname) || isAdminRoute) {
    return null;
  }


  return (
    <footer className="w-[1264px] bg-[#724100]  text-white py-8  absolute bottom-[]-60px">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-6 text-sm">

        <div>
          <h2 className="text-lg font-semibold mb-2">Elanora</h2>
          <p className="text-gray-400">
            Quality products. Fast delivery. Trusted service.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-2">Quick Links</h3>
          <ul className="space-y-1 text-gray-300">
            <li><Link to="/products" className="hover:text-[#C5A572]">Products</Link></li>
            <li><Link to="/wishlist" className="hover:text-[#C5A572]">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-[#C5A572]">Cart</Link></li>
            <li><Link to="/contact" className="hover:text-[#C5A572]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-2">Follow Us</h3>
          <div className="flex gap-4 text-2xl text-gray-300">
            <a href="#"><FaFacebook className="hover:text-[#C5A572]" /></a>
            <a href="#"><FaInstagram className="hover:text-[#C5A572]" /></a>
            <a href="#"><FaTwitter className="hover:text-[#C5A572]" /></a>
          </div>
        </div> 
      </div>

      <div className="text-center text-gray-500 text-xs mt-6">
        © {new Date().getFullYear()} Elanora. All rights reserved.
      </div>
    </footer>
  );
}
