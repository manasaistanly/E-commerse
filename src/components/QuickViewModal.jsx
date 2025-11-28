import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';

const QuickViewModal = ({ product, onClose, onAddToCart }) => {
    if (!product) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
            <div className="bg-[#0a0a0a] border border-white/10 w-full max-w-4xl relative z-10 grid grid-cols-1 md:grid-cols-2 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
                <button
                    className="absolute top-4 right-4 z-20 bg-black/50 p-2 rounded-full hover:bg-white hover:text-black transition-colors"
                    onClick={onClose}
                >
                    <X size={20} />
                </button>

                <div className="bg-gray-900 h-64 md:h-auto relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    {/* Grid Overlay decoration */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none"
                        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-auto">
                        <span className="text-green-500 font-mono text-xs uppercase tracking-wider mb-2 block">{product.category}</span>
                        <h2 className="text-3xl md:text-4xl font-black italic uppercase mb-4 leading-none">{product.name}</h2>
                        <p className="text-2xl font-mono mb-6 border-b border-white/10 pb-6 inline-block">${product.price.toFixed(2)}</p>
                        <p className="text-gray-400 leading-relaxed mb-8 text-sm md:text-base">{product.description}</p>

                        {/* Visual Fake Sizes */}
                        {(product.category === 'Tops' || product.category === 'Outerwear') && (
                            <div className="mb-8">
                                <p className="text-xs font-bold uppercase mb-3 text-gray-500">Select Size</p>
                                <div className="flex gap-2">
                                    {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                        <button key={size} className="w-10 h-10 border border-white/20 flex items-center justify-center font-mono text-sm hover:border-green-500 hover:text-green-500 transition-colors focus:bg-green-500 focus:text-black focus:border-green-500">
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-8">
                        {product.stock ? (
                            <Button className="w-full" onClick={() => onAddToCart(product)}>
                                Add To Cart — ${product.price}
                            </Button>
                        ) : (
                            <div className="space-y-3">
                                <div className="w-full border border-red-900 bg-red-900/20 text-red-500 text-center py-3 font-mono text-sm uppercase">
                                    Currently Out of Stock
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-green-500 font-mono"
                                    />
                                    <Button variant="outline" className="px-8 whitespace-nowrap">Notify Me</Button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;
