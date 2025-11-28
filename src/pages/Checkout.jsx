import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import Toast from '../components/Toast';

const Checkout = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        postalCode: ''
    });
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);

    const { cart, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const orderData = {
                items: cart.map(item => ({
                    product: item._id,
                    name: item.name,
                    quantity: item.qty,
                    price: item.price,
                    image: item.image
                })),
                shippingAddress: formData,
                totalAmount: cartTotal
            };

            const { data } = await axios.post('/orders', orderData);

            clearCart();
            setToast({ message: 'Order placed successfully!', type: 'success' });

            setTimeout(() => {
                navigate(`/order-confirmation/${data._id}`);
            }, 1500);
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Failed to place order',
                type: 'error'
            });
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <p className="text-2xl mb-4">Your cart is empty</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-green-500 text-black px-6 py-3 font-bold rounded hover:bg-green-400"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white py-20 px-4">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-black mb-12 text-center">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Shipping Form */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-mono text-gray-400 mb-2">Full Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-mono text-gray-400 mb-2">Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-mono text-gray-400 mb-2">Address *</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-mono text-gray-400 mb-2">City *</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-mono text-gray-400 mb-2">Postal Code *</label>
                                    <input
                                        type="text"
                                        name="postalCode"
                                        value={formData.postalCode}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-500 text-black font-bold py-4 rounded hover:bg-green-400 transition-colors disabled:bg-gray-700 mt-6"
                            >
                                {loading ? 'Placing Order...' : `Place Order - $${cartTotal.toFixed(2)}`}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                        <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                            <div className="space-y-4 mb-6">
                                {cart.map((item) => (
                                    <div key={item._id} className="flex gap-4">
                                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                                        <div className="flex-1">
                                            <p className="font-bold">{item.name}</p>
                                            <p className="text-sm text-gray-400">Qty: {item.qty}</p>
                                        </div>
                                        <p className="font-mono">${(item.price * item.qty).toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-white/20 pt-4">
                                <div className="flex justify-between text-2xl font-bold">
                                    <span>Total</span>
                                    <span className="text-green-500">${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
