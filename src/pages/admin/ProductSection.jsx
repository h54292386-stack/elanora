import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ProductSection() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    category: "",
    desc: "",
    rating: ""
  });

  const API = "http://localhost:4000/products";

  const loadProducts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = async () => {
    if (!form.name || !form.price || !form.image) {
      toast.error("Fill all required fields!", { closeButton: true });
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    toast.success("Product added successfully!", { closeButton: true });

    setForm({
      name: "",
      price: "",
      image: "",
      category: "",
      desc: "",
      rating: ""
    });

    loadProducts();
  };

  const updateProduct = async () => {
    await fetch(`${API}/${editProduct.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    toast.success("Product updated successfully!", { closeButton: true });

    setEditProduct(null);
    setForm({
      name: "",
      price: "",
      image: "",
      category: "",
      desc: "",
      rating: ""
    });

    loadProducts();
  };

  const deleteProduct = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    toast.success("Product deleted successfully!", { closeButton: true });
    loadProducts();
  };

  const startEdit = (product) => {
    setEditProduct(product);
    setForm(product);
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-[#6e4d2e]">
        {editProduct ? "Update Product" : "Add New Product"}
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-6 p-6 rounded-2xl shadow-lg border border-[#e7d9c7]">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name" className="p-2 border rounded focus:ring-2 focus:ring-[#C5A572] outline-none" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" className="p-2 border rounded focus:ring-2 focus:ring-[#C5A572] outline-none" />
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="p-2 border rounded focus:ring-2 focus:ring-[#C5A572] outline-none" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="p-2 border rounded focus:ring-2 focus:ring-[#C5A572] outline-none" />
        <input name="rating" value={form.rating} onChange={handleChange} placeholder="Rating (1-5)" className="p-2 border rounded focus:ring-2 focus:ring-[#C5A572] outline-none" />
        <textarea name="desc" value={form.desc} onChange={handleChange} placeholder="Description" className="p-2 border rounded col-span-2 focus:ring-2 focus:ring-[#C5A572] outline-none"></textarea>
      </div>

      {editProduct ? (
        <button onClick={updateProduct} className="px-6 py-3 bg-[#C5A572] hover:bg-[#b49360] active:scale-95 transition text-white font-semibold rounded-lg shadow-md">
          Update Product
        </button>
      ) : (
        <button onClick={addProduct} className="px-6 py-3 bg-[#C5A572] hover:bg-[#b49360] active:scale-95 transition text-white font-semibold rounded-lg shadow-md">
          Add Product
        </button>
      )}

      <h2 className="text-3xl font-bold mt-10 mb-4 text-[#6e4d2e]">All Products</h2>

      <div className="overflow-x-auto rounded-2xl">
        <table className="w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="bg-linear-to-r from-[#C5A572] to-[#b38958] text-white shadow-md">
              <th className="p-4 rounded-l-xl">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Price</th>
              <th className="p-4">Category</th>
              <th className="p-4">Rating</th>
              <th className="p-4 rounded-r-xl">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="bg-white hover:bg-[#f7efe3] transition shadow-md hover:shadow-xl rounded-xl"
              >
                <td className="p-4 rounded-l-xl">
                  <img src={p.image} className="w-20 h-20 object-cover rounded-xl shadow" />
                </td>

                <td className="p-4 font-semibold text-[#5c442c] tracking-wide">
                  {p.name}
                </td>

                <td className="p-4 font-bold text-[#7b562f] text-lg">
                  ₹{p.price}
                </td>

                <td className="p-4">
                  <span className=" py-1 text-[#604223]  text-sm font-medium">
                    {p.category}
                  </span>
                </td>
                
                <td className="p-2 text-[#604223]  text-1xl font-medium ">{p.rating}</td>

                <td className="p-4 rounded-r-xl flex gap-2 justify-center">
                  <button
                    onClick={() => startEdit(p)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md flex items-center gap-1 transition active:scale-95"
                  >
                  Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md flex items-center gap-1 transition active:scale-95"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
