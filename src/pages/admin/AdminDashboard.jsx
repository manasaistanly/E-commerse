import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Package, ShoppingCart, LogOut, Plus } from 'lucide-react';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Admin Header */}
            <div className="bg-white/5 border-b border-white/10 px-6 py-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="font-black text-2xl tracking-tighter italic">
                            <span className="text-white">ADMIN</span>
                            <span className="text-green-500 ml-1">PANEL</span>
                        </h1>
                        <p className="text-sm text-gray-400 font-mono">Welcome, {user?.name}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-bold transition-colors"
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>
            </div>

            <div className="flex">
                {/* Sidebar */}
                <div className="w-64 bg-white/5 border-r border-white/10 min-h-screen p-6">
                    <nav className="space-y-2">
                        <Link
                            to="/admin/products"
                            className="flex items-center gap-3 px-4 py-3 rounded hover:bg-white/10 transition-colors"
                        >
                            <Package size={20} />
                            Manage Products
                        </Link>
                        <Link
                            to="/admin/add-product"
                            className="flex items-center gap-3 px-4 py-3 rounded hover:bg-white/10 transition-colors"
                        >
                            <Plus size={20} />
                            Add Product
                        </Link>
                        <Link
                            to="/admin/orders"
                            className="flex items-center gap-3 px-4 py-3 rounded hover:bg-white/10 transition-colors"
                        >
                            <ShoppingCart size={20} />
                            View Orders
                        </Link>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
