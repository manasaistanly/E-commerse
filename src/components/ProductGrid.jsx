import React from 'react';
import Button from './Button';

const ProductGrid = ({ products, onProductClick }) => {
    return (
        <section className="relative py-20 px-4 md:px-12 max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold italic tracking-tighter mb-2">LATEST DROP</h2>
                    <p className="text-gray-400 font-mono text-sm">SECURE YOUR GEAR BEFORE IT'S GONE.</p>
                </div>
                <div className="flex gap-2 mt-4 md:mt-0">
                    {['ALL', 'TOPS', 'ACC.', 'BAGS'].map((cat) => (
                        <button key={cat} className="px-3 py-1 text-xs border border-white/20 hover:bg-white hover:text-black transition-all font-mono uppercase">
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
                {products.map((product) => (
                    <div key={product.id} className="group relative">
                        {/* Grid Lines Decoration */}
                        <div className="absolute -top-4 -left-4 w-4 h-4 border-l border-t border-white/20 transition-all group-hover:border-green-500"></div>
                        <div className="absolute -bottom-4 -right-4 w-4 h-4 border-r border-b border-white/20 transition-all group-hover:border-green-500"></div>

                        {/* Image Container */}
                        <div className="relative aspect-[4/5] bg-gray-900 overflow-hidden mb-6 cursor-pointer" onClick={() => onProductClick(product)}>
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                            />

                            {/* Overlay on Hover */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Button variant="dark" onClick={(e) => { e.stopPropagation(); onProductClick(product); }}>
                                    Quick View
                                </Button>
                            </div>

                            {/* Status Badges */}
                            {!product.stock && (
                                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
                                    Sold Out
                                </div>
                            )}
                            {product.stock && (
                                <div className="absolute top-4 left-4 bg-green-500 text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                                    In Stock
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold uppercase tracking-tight mb-1 group-hover:text-green-400 transition-colors cursor-pointer" onClick={() => onProductClick(product)}>
                                    {product.name}
                                </h3>
                                <p className="text-xs text-gray-500 font-mono uppercase">{product.category}</p>
                            </div>
                            <span className="font-mono text-sm">${product.price.toFixed(2)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;
