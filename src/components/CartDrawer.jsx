import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import Button from './Button';
import { useAuth } from '../contexts/AuthContext';

const CartDrawer = ({ isOpen, onClose, cart, onRemove, onUpdateQty, total, count }) => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const handleCheckout = () => {
        if (!isAuthenticated) {
            navigate('/login');
        } else {
            navigate('/checkout');
        }
        onClose();
    };

    return (
        <div className={`fixed inset-0 z-[60] pointer-events-none ${isOpen ? 'pointer-events-auto' : ''}`}>
            <div
                className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />
            <div
                className={`absolute top-0 right-0 h-full w-full md:w-[450px] bg-[#0a0a0a] border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black">
                    <h2 className="text-xl font-bold italic">YOUR CART ({count})</h2>
                    <button onClick={onClose} className="hover:text-green-500">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                            <ShoppingBag size={48} className="text-gray-700" />
                            <p className="text-gray-500 font-mono">Your cart is empty.</p>
                            <Button variant="outline" onClick={onClose}>Start Shopping</Button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item._id} className="flex gap-4">
                                <div className="w-24 h-32 bg-gray-800 overflow-hidden shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between py-1">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-sm uppercase">{item.name}</h3>
                                            <button onClick={() => onRemove(item._id)} className="text-gray-500 hover:text-red-500">
                                                <X size={16} />
                                            </button>
                                        </div>
                                        <p className="text-xs text-gray-500 font-mono mt-1">${item.price}</p>
                                    </div>
                                    <div className="flex items-center gap-3 bg-white/5 w-max px-2 py-1">
                                        <button onClick={() => onUpdateQty(item._id, -1)} className="hover:text-green-500"><Minus size={14} /></button>
                                        <span className="font-mono text-xs w-4 text-center">{item.qty}</span>
                                        <button onClick={() => onUpdateQty(item._id, 1)} className="hover:text-green-500"><Plus size={14} /></button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="p-6 border-t border-white/10 bg-black">
                        <div className="flex justify-between items-center mb-4 font-mono text-sm">
                            <span className="text-gray-400">SUBTOTAL</span>
                            <span className="text-xl font-bold text-green-500">${total.toFixed(2)}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mb-4 text-center">SHIPPING & TAXES CALCULATED AT CHECKOUT</p>
                        <Button className="w-full" onClick={handleCheckout}>
                            Checkout <ArrowRight size={16} className="ml-2" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;
