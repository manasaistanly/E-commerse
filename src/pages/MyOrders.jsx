import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('/orders/my-orders');
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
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

    return (
        <div className="min-h-screen bg-black text-white py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-black mb-12">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-400 mb-6">You haven't placed any orders yet</p>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-green-500 text-black px-6 py-3 font-bold rounded hover:bg-green-400"
                        >
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-green-500/30 transition-colors cursor-pointer"
                                onClick={() => navigate(`/order-confirmation/${order._id}`)}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="font-mono text-sm text-green-400">Order #{order._id.slice(-8)}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-green-500">${order.totalAmount.toFixed(2)}</p>
                                        <span className="inline-block mt-2 px-3 py-1 text-xs font-bold bg-yellow-500 text-black rounded">
                                            {order.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t border-white/10 pt-4">
                                    <p className="text-sm font-mono text-gray-400 mb-2">Items ({order.items.length}):</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                        {order.items.slice(0, 4).map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm">
                                                <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                                                <span className="truncate text-xs">{item.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {order.items.length > 4 && (
                                        <p className="text-xs text-gray-500 mt-2">+{order.items.length - 4} more items</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;
