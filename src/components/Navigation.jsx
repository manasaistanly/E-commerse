import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, Search, User, LogOut, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navigation = ({ cartCount, onCartClick }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-5 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center gap-6">
        <Menu className="w-6 h-6 cursor-pointer hover:text-green-500 transition-colors" />
        {isAuthenticated && !isAdmin && (
          <Link to="/my-orders" className="text-sm font-mono hidden md:block text-gray-400 hover:text-white cursor-pointer transition-colors">
            MY ORDERS
          </Link>
        )}
        {isAdmin && (
          <Link to="/admin" className="text-sm font-mono hidden md:block text-gray-400 hover:text-green-500 cursor-pointer transition-colors flex items-center gap-2">
            <Package size={16} />
            ADMIN
          </Link>
        )}
      </div>

      <Link to="/" className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
        <div className="font-black text-2xl tracking-tighter italic flex items-center">
          <span className="text-white">STANLY</span>
          <span className="text-green-500 ml-1">SUPPLY</span>
        </div>
      </Link>

      <div className="flex items-center gap-6">
        <Search className="w-5 h-5 cursor-pointer hover:text-green-500 transition-colors" />

        {isAuthenticated ? (
          <>
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <User className="w-5 h-5" />
              <span className="text-gray-400">{user?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="hidden sm:block text-sm font-mono text-gray-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </>
        ) : (
          <Link to="/login" className="hidden sm:block text-sm font-mono text-gray-400 hover:text-green-500 transition-colors">
            LOGIN
          </Link>
        )}

        <div className="relative cursor-pointer" onClick={onCartClick}>
          <ShoppingBag className="w-5 h-5 hover:text-green-500 transition-colors" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-green-500 text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
