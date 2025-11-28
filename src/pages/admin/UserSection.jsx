import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";

export default function UserSection() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [viewUser, setViewUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/users");
      const updatedUsers = res.data.map(u => ({
        ...u,
        status: u.status || "active",
        joinedDate: u.joinedDate || new Date().toISOString(),
      }));
      setUsers(updatedUsers);
    } catch (error) {
      toast.error("Failed to fetch users", { closeButton: true });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleBlock = async (user) => {
    try {
      const updatedUser = {
        ...user,
        status: user.status === "active" ? "blocked" : "active",
      };

      await axios.put(`http://localhost:4000/users/${user.id}`, updatedUser);
      setUsers(users.map(u => (u.id === user.id ? updatedUser : u)));
    } catch (error) {
      toast.error("Failed to update user", { closeButton: true });
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-[#6e4d2e]">Users Management</h1>

      <input
        type="text"
        placeholder=" Search user by name or email..."
        className="border p-3 mb-6 w-full max-w-lg rounded-xl shadow-sm focus:ring-2 focus:ring-[#C5A572] outline-none"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="overflow-x-auto shadow-xl rounded-2xl border border-[#e7d9c7]">
        <table className="min-w-full text-center">
          <thead className="bg-linear-to-r from-[#C5A572] to-[#b38958] text-white">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Joined Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user, i) => (
              <tr
                key={user.id}
                className={`transition ${
                  i % 2 === 0 ? "bg-[#faf4ec]" : "bg-white"
                } hover:bg-[#f3e7d9]`}
              >
                <td className="p-4 font-semibold text-[#5c442c]">{user.id}</td>
                <td className="p-4 font-semibold">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4 uppercase">{user.role || "user"}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      user.status === "active"
                        ? "bg-green-200 text-green-700"
                        : "bg-red-200 text-red-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="p-4">
                  {new Date(user.joinedDate).toLocaleDateString()}
                </td>

                <td className="p-4 flex gap-3 justify-center">
                  <button
                    onClick={() => toggleBlock(user)}
                    className={`px-4 py-2 rounded-lg text-white font-semibold shadow-md transition active:scale-95 ${
                      user.status === "active"
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {user.status === "active" ? "Block" : "Unblock"}
                  </button>

                  <button
                    onClick={() => setViewUser(user)}
                    className="px-4 py-2 rounded-lg font-semibold text-white shadow-md transition active:scale-95 bg-[#856e4c] hover:bg-[#6c5438]"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No users found 
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

     {viewUser && (
       <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">           <div className="bg-white p-6 rounded shadow-lg w-[350px]">
            <h2 className="text-xl font-semibold mb-4">User Details</h2>

            <p><strong>ID:</strong> {viewUser.id}</p>
            <p><strong>Name:</strong> {viewUser.name}</p>
            <p><strong>Email:</strong> {viewUser.email}</p>
             <p><strong>Role:</strong> {viewUser.role || "user"}</p>

             <p>
               <strong>Status:</strong>{" "}
               <span
                 className={`px-2 py-1 rounded ${
                   viewUser.status === "active" ? "bg-green-200" : "bg-red-200"
                 }`}
               >
                 {viewUser.status}
               </span>
             </p>

             <p>
               <strong>Joined:</strong>{" "}
               {new Date(viewUser.joinedDate).toLocaleString()}
             </p>

            <button
              className="mt-5 w-full bg-gray-700 text-white py-2 rounded"
              onClick={() => setViewUser(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}




