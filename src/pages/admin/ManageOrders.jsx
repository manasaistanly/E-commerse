import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('/admin/all', {
                baseURL: 'http://localhost:5000/api/orders'
            });
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="text-center">Loading orders...</div>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">All Orders</h2>
                <div className="text-sm font-mono text-gray-400">{orders.length} orders</div>
            </div>

            <div className="space-y-4">
                {orders.map((order) => (
                    <div key={order._id} className="bg-white/5 border border-white/10 p-6 rounded-lg">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="font-mono text-sm text-green-400">Order #{order._id.slice(-8)}</p>
                                <p className="text-sm text-gray-400 mt-1">Customer: {order.user?.name} ({order.user?.email})</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(order.createdAt).toLocaleString()}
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
                            <p className="text-sm font-mono text-gray-400 mb-2">Items:</p>
                            <div className="space-y-2">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span>{item.name} x {item.quantity}</span>
                                        <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-white/10 mt-4 pt-4 text-sm text-gray-400">
                            <p className="font-mono mb-1">Shipping Address:</p>
                            <p>{order.shippingAddress.name}</p>
                            <p>{order.shippingAddress.address}, {order.shippingAddress.city}</p>
                            <p>{order.shippingAddress.postalCode}</p>
                        </div>
                    </div>
                ))}

                {orders.length === 0 && (
                    <div className="text-center text-gray-400 py-12">No orders yet</div>
                )}
            </div>
        </div>
    );
};

export default ManageOrders;
