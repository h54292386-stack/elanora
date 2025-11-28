import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "sonner";

export default function Orders() {
  const { user } = useContext(AppContext);
  const [orders, setOrders] = useState([]);

  const steps = ["ordered", "pending", "shipping", "out-of-delivery", "delivered"];

  useEffect(() => {
    if (!user) return;
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/users/${user.id}`);
      setOrders(res.data.orders || []);
    } catch (error) {
      console.log(error);
    }
  };

  const cancelOrder = async (orderId) => {
  toast((t) => (
    <div>
      <p className="font-semibold mb-2">Are you sure you want to cancel this order?</p>
      <div className="flex gap-3 mt-2">
        <button
          className="px-3 py-1 bg-red-600 text-white rounded"
          onClick={async () => {
            toast.dismiss(t); 

            try {
              const res = await axios.get(`http://localhost:4000/users/${user.id}`);
              const updatedOrders = res.data.orders.map((order) =>
                order.orderId === orderId ? { ...order, status: "cancelled" } : order
              );

              await axios.patch(`http://localhost:4000/users/${user.id}`, {
                orders: updatedOrders,
              });

              setOrders(updatedOrders);
              toast.success("Order cancelled successfully!", {
                closeButton: true,
              });
            } catch (error) {
              console.log(error);
              toast.error("Failed to cancel order! Try again.", {
                closeButton: true,
              });
            }
          }}
        >
          Yes
        </button>

        <button
          className="px-3 py-1 bg-gray-500 text-white rounded"
          onClick={() => toast.dismiss(t)}
        >
          No
        </button>
      </div>
    </div>
  ), { duration: Infinity }); 
};


  const getStatusColor = (status) => {
    switch (status) {
      case "ordered":
        return "bg-yellow-600 text-white";
      case "pending":
        return "bg-blue-600 text-white";
      case "shipping":
        return "bg-purple-600 text-white";
      case "out-of-delivery":
        return "bg-orange-600 text-white";
      case "delivered":
        return "bg-green-600 text-white";
      case "cancelled":
        return "bg-red-600 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="mt-20 p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600 text-lg">No orders found.</p>
      ) : (
        <div className="space-y-10">
          {orders.map((order) => {
            const currentStepIndex = steps.indexOf(order.status);
            const isCancelled = order.status === "cancelled";

            return (
              <div key={order.orderId} className="border p-5 rounded-lg shadow">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Order #{order.orderId}</h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center justify-between w-full mt-6 mb-8">
                  {steps.map((step, index) => {
                    const completed = index <= currentStepIndex;

                    return (
                      <div key={step} className="flex flex-col items-center w-full relative">
                        <div
                          className={`w-5 h-5 rounded-full z-10 ${
                            isCancelled
                              ? "bg-red-600"
                              : completed
                              ? "bg-green-600"
                              : "bg-gray-300"
                          }`}
                        ></div>

                        <p
                          className={`text-xs mt-2 font-semibold text-center ${
                            isCancelled
                              ? "text-red-600"
                              : completed
                              ? "text-green-600"
                              : "text-gray-400"
                          }`}
                        >
                          {step.replace(/-/g, " ").replace(/(^\w|\s\w)/g, (m) => m.toUpperCase())}
                        </p>

                        {index < steps.length - 1 && (
                          <div
                            className={`absolute top-2.5 left-1/2 w-full h-1 ${
                              isCancelled
                                ? "bg-red-600"
                                : index < currentStepIndex
                                ? "bg-green-600"
                                : "bg-gray-300"
                            }`}
                          ></div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <p>
                  <strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Total:</strong> ₹{order.totalAmount}
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">Items</h3>

                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 border p-3 rounded-lg mb-2">
                    <img src={item.image} className="w-16 h-16 rounded object-cover" />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p>Price: ₹{item.price}</p>
                      <p>Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}

                {order.status !== "shipping" && order.status !== "out-of-delivery" && order.status !== "delivered" && order.status !== "cancelled" && (
                  <button
                    onClick={() => cancelOrder(order.orderId)}
                    className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded font-semibold"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
