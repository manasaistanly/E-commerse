import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle } from 'lucide-react';

const OrderConfirmation = () => {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const { orderId } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrder();
    }, [orderId]);

    const fetchOrder = async () => {
        try {
            const { data } = await axios.get(`/orders/${orderId}`);
            setOrder(data);
        } catch (error) {
            console.error('Error fetching order:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500"></div>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <p className="text-2xl mb-4">Order not found</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-green-500 text-black px-6 py-3 font-bold rounded"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white py-20 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                    <h1 className="text-4xl font-black mb-4">Order Confirmed!</h1>
                    <p className="text-gray-400 font-mono">Order #{order._id.slice(-8)}</p>
                </div>

                {/* Order Details */}
                <div className="bg-white/5 border border-white/10 rounded-lg p-8 mb-6">
                    <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                    <div className="space-y-4 mb-6">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                    <div>
                                        <p className="font-bold">{item.name}</p>
                                        <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                                    </div>
                                </div>
                                <p className="font-mono">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-white/20 pt-4 flex justify-between text-2xl font-bold">
                        <span>Total</span>
                        <span className="text-green-500">${order.totalAmount.toFixed(2)}</span>
                    </div>
                </div>

                {/* Shipping Info */}
                <div className="bg-white/5 border border-white/10 rounded-lg p-8 mb-8">
                    <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                    <div className="text-gray-400">
                        <p>{order.shippingAddress.name}</p>
                        <p>{order.shippingAddress.email}</p>
                        <p>{order.shippingAddress.address}</p>
                        <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate('/my-orders')}
                        className="flex-1 bg-white/10 border border-white/20 text-white font-bold py-3 rounded hover:bg-white/20"
                    >
                        View My Orders
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="flex-1 bg-green-500 text-black font-bold py-3 rounded hover:bg-green-400"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;
