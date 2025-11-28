import React, { useEffect, useState } from "react";
import axios from "axios";
import { Eye } from "lucide-react";

export default function OrderSection() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:4000/users");
    const allOrders = [];

    res.data.forEach((user) => {
      if (user.orders && user.orders.length > 0) {
        user.orders.forEach((order) => {
          allOrders.push({
            ...order,
            userName: user.name,
            userEmail: user.email,
            userId: user.id,
          });
        });
      }
    });

    allOrders.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    setOrders(allOrders);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (order, newStatus) => {
    const userRes = await axios.get(
      `http://localhost:4000/users/${order.userId}`
    );

    const updatedOrders = userRes.data.orders.map((o) =>
      o.orderId === order.orderId ? { ...o, status: newStatus } : o
    );

    await axios.patch(`http://localhost:4000/users/${order.userId}`, {
      orders: updatedOrders,
    });

    fetchOrders();
  };

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6"> Order Management</h1>

      <div className=" rounded-2xl overflow-x-auto">
        <table className="w-full  border-separate border-spacing-y-3 ">
          <thead>
            <tr className="bg-linear-to-r from-[#C5A572] to-[#b38958] text-white shadow-md">
              <th className="p-4 rounded-l-xl">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 rounded-r-xl">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.orderId} className="bg-white hover:bg-[#f7efe3] transition shadow-md hover:shadow-xl rounded-xl">
                <td className="p-4  rounded-l-xl font-semibold">{order.orderId}</td>
                <td className="p-4">
                  {order.userName}
                  <br />
                  <span className="text-sm text-gray-500">
                    {order.userEmail}
                  </span>
                </td>

                <td className="p-4">₹{order.totalAmount}</td>
                <td className="p-4 uppercase">{order.paymentMethod}</td>
                <td className="p-4">
                  {new Date(order.createdAt).toLocaleString()}
                </td>

                <td className="p-4">
                  <select
                    className={`px-3 py-1 rounded text-black bg-[#C5A572] cursor-pointer 
                      
                    `}
                    value={order.status}
                    onChange={(e) => updateStatus(order, e.target.value)}
                  >
                    <option className="bg-blue-50" value="ordered">Ordered</option>
                    <option className="bg-blue-50" value="pending">Pending</option>
                    <option className="bg-blue-50" value="shipping">Shipped</option>
                    <option className="bg-blue-50" value="delivered">Delivered</option>
                    <option className="bg-blue-50" value="cancelled">Cancelled</option>
                  </select>
                </td>

                <td className="p-4 rounded-r-xl">
                  <button
                    onClick={() => setSelected(order)}
                    className="bg-[#856e4c] text-white px-3 py-1 rounded flex items-center gap-2"
                  >
                    <Eye size={18} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-5">
        <div className="bg-white w-full max-w-2xl p-6 rounded-lg shadow-lg max-h-[80vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-3">
              Order #{selected.orderId}
            </h2>

            <p className="mb-2">
              <strong>Customer:</strong> {selected.userName} (
              {selected.userEmail})
            </p>

            <p className="mb-2">
              <strong>Address:</strong> {selected.shippingInfo.address},{" "}
              {selected.shippingInfo.city}
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2">Items</h3>

            <div className="space-y-3">
              {selected.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-gray-100 p-3 rounded"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-16 w-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="ml-auto font-bold">₹{item.price}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-between items-center">
              <p className="text-xl font-bold">
                Total: ₹{selected.totalAmount}
              </p>

              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
