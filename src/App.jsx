import React from 'react';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Payment from './pages/Payment';
import User from './pages/User';
import Orders from './pages/orders';

import NavBar from './components/NavBar';
import Footer from './components/Footer';
import { Toaster } from 'sonner';

import DashboardLayout from './pages/admin/DashboardLayout';
import DashboardHome from './pages/admin/DashboardHome';
import ProductSection from './pages/admin/ProductSection';
import UserSection from './pages/admin/UserSection';
import OrderSection from './pages/admin/OrderSection';

import UserProtectedRoute from './components/UserProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Toaster position="top-right" richColors />

      <Routes>

        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />


        <Route
          path="/home"
          element={
            <UserProtectedRoute>
              <Home />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <UserProtectedRoute>
              <Products />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <UserProtectedRoute>
              <About />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <UserProtectedRoute>
              <Contact />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/product/:id"
          element={
            <UserProtectedRoute>
              <ProductDetails />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <UserProtectedRoute>
              <Wishlist />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <UserProtectedRoute>
              <Cart />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <UserProtectedRoute>
              <Payment />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/user"
          element={
            <UserProtectedRoute>
              <User />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <UserProtectedRoute>
              <Orders />
            </UserProtectedRoute>
          }
        />


        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <DashboardLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="products" element={<ProductSection />} />
          <Route path="orders" element={<OrderSection />} />
          <Route path="users" element={<UserSection />} />
        </Route>

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
