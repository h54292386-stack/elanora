import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {LayoutDashboard, Package, ShoppingBag,Users,LogOut} from "lucide-react";
import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext"; 

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();
  const { setAdmin } = useContext(AppContext); 

  const menuItems = [
    { name: "Dashboard Home", path: "/admin", icon: <LayoutDashboard size={20} /> },
    { name: "Products", path: "/admin/products", icon: <Package size={20} /> },
    { name: "Orders", path: "/admin/orders", icon: <ShoppingBag size={20} /> },
    { name: "Users", path: "/admin/users", icon: <Users size={20} /> },
  ];

  const handleLogout = () => {
    setAdmin(null);
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-linear-to-br from-white to-[#f4ede5]">

      <aside
        className={`${
          open ? "w-64" : "w-20"
        } bg-white border-r border-[#e5d8c8] shadow-md p-6 transition-all duration-300 sticky top-0 h-screen flex flex-col justify-between`}
      >
        <div>
          <h1
            className={`text-2xl font-serif text-[#C5A572] tracking-wide mb-10 transition-all ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            Admin Panel
          </h1>

          <button
            onClick={() => setOpen(!open)}
            className="absolute top-6 -right-3 bg-[#C5A572] text-white w-6 h-6 rounded-full shadow-md hover:bg-[#b8935a] transition"
          >
            {open ? "<" : ">"}
          </button>

          <nav className="mt-6 flex flex-col gap-3">
            {menuItems.map((item, index) => {
              const active = pathname === item.path;

              return (
                <Link
                  key={index}
                  to={item.path}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition
                    ${active 
                      ? "bg-[#F1E8DD] text-[#C5A572] shadow-sm" 
                      : "text-gray-700 hover:bg-[#F8F1E8] hover:text-[#C5A572]"
                    }
                  `}
                >
                  <span>{item.icon}</span>
                  {open && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium text-red-500 hover:bg-red-100 transition mt-4`}
        >
          <LogOut size={20} />
          {open && <span>Logout</span>}
        </button>
      </aside>

      <main className="flex-1 p-8">
        <div className="bg-white shadow-lg rounded-2xl p-8 border border-[#e8dfd4] min-h-[80vh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
