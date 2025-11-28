import { Link, useLocation } from 'react-router-dom';
import Elanora from '../assets/Elanora.jpg';
import { AppContext } from '../context/AppContext';
import { FiHeart } from 'react-icons/fi';
import { FaShoppingCart, FaUserCircle } from 'react-icons/fa';
import { useContext } from 'react';

export default function NavBar() {
  const { wishlist, cart } = useContext(AppContext);
  const Location = useLocation();

  const hideRoutes = ['/login', '/'];
  const isAdminRoute = Location.pathname.startsWith('/admin');

  if (hideRoutes.includes(Location.pathname) || isAdminRoute) {
    return null;
  }

  return (
    <nav className='bg-white shadow-md w-full h-[75px] fixed top-0 left-0 z-20'>
      <div className='max-w-6xl mx-auto px-4 py-4 flex justify-between items-center'>
        <Link to='/home' className='flex items-center gap-2'>
          <img src={Elanora} alt='logo' className='w-20 h-20 -mt-5 object-contain' />
        </Link>
      </div>

      <div className='flex justify-between w-[300px] mt-[-65px] ml-[600px]'>
        <Link to='/Home' className='hover:text-[#C5A572] text-gray-600'> Home</Link>
        <Link to='/Products' className='hover:text-[#C5A572] text-gray-600'> Products</Link>
        <Link to='/About' className='hover:text-[#C5A572] text-gray-600'> About</Link>
        <Link to='/Contact' className='hover:text-[#C5A572] text-gray-600'> Contact</Link>
      </div>

      <div className="flex items-center gap-6 mt-[-23px] ml-[980px]">
        <Link to="/wishlist" className="relative text-gray-500 hover:text-[#C5A572]">
          <FiHeart size={23} />
          {wishlist.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </Link>

        <Link to="/cart" className="relative text-gray-600 hover:text-[#C5A572]">
          <FaShoppingCart size={22} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

        <Link to="/user" className="text-gray-600 hover:text-[#C5A572]">
          <FaUserCircle size={26} />
        </Link>
      </div>
    </nav>
  );
}
