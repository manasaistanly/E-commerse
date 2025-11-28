import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider, useCart } from './contexts/CartContext';
import Navigation from './components/Navigation';
import CartDrawer from './components/CartDrawer';
import PrivateRoute from './components/PrivateRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import MyOrders from './pages/MyOrders';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AddProduct from './pages/admin/AddProduct';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';

import './styles/animations.css';

// App Content (needs to be inside CartProvider)
function AppContent() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

    return (
        <div className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-black overflow-x-hidden">
            <Navigation cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Customer Routes */}
                <Route path="/checkout" element={
                    <PrivateRoute>
                        <Checkout />
                    </PrivateRoute>
                } />
                <Route path="/order-confirmation/:orderId" element={
                    <PrivateRoute>
                        <OrderConfirmation />
                    </PrivateRoute>
                } />
                <Route path="/my-orders" element={
                    <PrivateRoute>
                        <MyOrders />
                    </PrivateRoute>
                } />

                {/* Protected Admin Routes */}
                <Route path="/admin" element={
                    <PrivateRoute adminOnly={true}>
                        <AdminDashboard />
                    </PrivateRoute>
                }>
                    <Route index element={<Navigate to="/admin/products" replace />} />
                    <Route path="products" element={<ManageProducts />} />
                    <Route path="add-product" element={<AddProduct />} />
                    <Route path="orders" element={<ManageOrders />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                onRemove={removeFromCart}
                onUpdateQty={updateQuantity}
                total={cartTotal}
                count={cartCount}
            />
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <AuthProvider>
                <CartProvider>
                    <AppContent />
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}
