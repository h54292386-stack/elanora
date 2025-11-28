import React, { useEffect, useState } from "react";
import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import {  PieChart, Pie,  Tooltip, Cell, Legend, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid,} from "recharts";

export default function DashboardHome() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        const allOrders = data.flatMap((u) => u.orders || []);
        setOrders(allOrders);
      });

    fetch("http://localhost:4000/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  );

  const stats = [
    { title: "Total Users", value: users.length, icon: <Users size={24} /> },
    { title: "Total Products", value: products.length, icon: <Package size={24} /> },
    { title: "Total Orders", value: orders.length, icon: <ShoppingCart size={24} /> },
    { title: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: <DollarSign size={21} /> },
  ];

  const categoryRevenue = {};
  orders.forEach((order) => {
    order.items?.forEach((item) => {
      const category = item.category || "Unknown";
      const amount = Number(item.price) * Number(item.quantity || 1);
      if (!categoryRevenue[category]) categoryRevenue[category] = 0;
      categoryRevenue[category] += amount;
    });
  });

  const COLORS = [
    "#5a3c1d", "#704d28", "#6f4b25", "#8e6b3c",
    "#9c7746", "#b88a57", "#c89b59", "#d4aa6b",
    "#e8c08a", "#d9b68c", "#e7cda7", "#f5dab2",
    "#f3e3cd", "#f9efdf"
  ];

  const chartData = [
    { name: "Total Revenue", value: totalRevenue, color: COLORS[0] },
    ...Object.entries(categoryRevenue).map(([category, revenue], idx) => ({
      name: category,
      value: revenue,
      color: COLORS[idx % COLORS.length],
    }))
  ];

  const sortedChartData = [...chartData].sort(
    (a, b) => COLORS.indexOf(a.color) - COLORS.indexOf(b.color)
  );

  const dailyRevenueMap = {};
  orders.forEach((order) => {
    if (order.status !== "delivered") return; 
    const date = new Date(order.createdAt).toLocaleDateString();
    if (!dailyRevenueMap[date]) dailyRevenueMap[date] = 0;
    dailyRevenueMap[date] += Number(order.totalAmount || 0);
  });

  const dailyRevenueData = Object.entries(dailyRevenueMap)
    .sort((a, b) => new Date(a[0]) - new Date(b[0]))
    .map(([date, revenue]) => ({ date, revenue }));

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-[#5B3A1E]">Dashboard</h1>
      <p className="text-gray-500 mt-1">Welcome back</p>

      <div className="grid grid-cols-4 gap-6 mt-10">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            className="bg-linear-to-br from-white to-[#f3e5d0] shadow-md rounded-2xl p-6 border border-[#e8d8c2]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600">{item.title}</p>
                <h2 className="text-2xl font-bold text-[#704d28] mt-2">{item.value}</h2>
              </div>
              <div className="p-2 bg-[#e8d4b6] rounded-xl text-[#704d28] shadow-inner">
                {item.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold text-[#5B3A1E] mb-4">
          Revenue & Category Sales Overview
        </h2>
        <div className="bg-white border border-[#e5d6be] rounded-xl shadow-md p-6 h-[380px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={sortedChartData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={120} paddingAngle={5}>
                {sortedChartData.map((item, idx) => (
                  <Cell key={idx} fill={item.color} />
                ))}
              </Pie>
              <Legend layout="vertical" align="right" verticalAlign="middle" formatter={(v) => <span style={{ color: "#5B3A1E" }}>{v}</span>} />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold text-[#5B3A1E] mb-4">Daily Revenue Trend</h2>
        <div className="bg-white border border-[#e5d6be] rounded-xl shadow-md p-6 h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyRevenueData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="dailyRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b88a57" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#e8d8c2" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#efe2cd" strokeDasharray="4 4" />
              <XAxis dataKey="date" stroke="#704d28" />
              <YAxis stroke="#704d28" />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} contentStyle={{ backgroundColor: "#f9f5f0", borderRadius: "8px", border: "1px solid #e8d8c2" }} />
              <Line type="monotone" dataKey="revenue" stroke="url(#dailyRevenueGradient)" strokeWidth={4} dot={{ r: 5, fill: "#b88a57", stroke: "#704d28", strokeWidth: 1 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-[#5B3A1E] mb-4">Recent Orders</h2>
        <div className="bg-white border border-[#e5d6be] rounded-xl shadow-md p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#704d28] font-semibold border-b">
                <th className="py-3">Order ID</th>
                <th className="py-3">Customer</th>
                <th className="py-3">Items</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              {orders.slice(-5).reverse().map((order, idx) => (
                <tr key={idx} className="border-b">
                  <td className="py-3">#{order.orderId}</td>
                  <td className="py-3">{order.shippingInfo?.fullName}</td>
                  <td className="py-3">{order.items?.length} item(s)</td>
                  <td className="py-3">₹{order.totalAmount}</td>
                  <td className={`py-3 font-semibold ${
                    order.status === "ordered"
                      ? "text-yellow-700"
                      : order.status === "delivered"
                      ? "text-green-600"
                      : "text-blue-600"
                  }`}>
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
