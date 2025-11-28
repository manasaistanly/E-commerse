import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit } from 'lucide-react';
import Toast from '../../components/Toast';

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/products');
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete "${name}"?`)) return;

        try {
            await axios.delete(`/admin/products/${id}`);
            setToast({ message: 'Product deleted successfully', type: 'success' });
            fetchProducts();
        } catch (error) {
            setToast({ message: 'Failed to delete product', type: 'error' });
        }
    };

    if (loading) {
        return <div className="text-center">Loading products...</div>;
    }

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Manage Products</h2>
                <div className="text-sm font-mono text-gray-400">{products.length} products</div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                <table className="w-full">
                    <thead className="bg-white/5 border-b border-white/10">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-mono">Image</th>
                            <th className="px-6 py-4 text-left text-sm font-mono">Name</th>
                            <th className="px-6 py-4 text-left text-sm font-mono">Category</th>
                            <th className="px-6 py-4 text-left text-sm font-mono">Price</th>
                            <th className="px-6 py-4 text-left text-sm font-mono">Stock</th>
                            <th className="px-6 py-4 text-left text-sm font-mono">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id} className="border-b border-white/10 hover:bg-white/5">
                                <td className="px-6 py-4">
                                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                                </td>
                                <td className="px-6 py-4 font-bold">{product.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-400">{product.category}</td>
                                <td className="px-6 py-4 font-mono">${product.price.toFixed(2)}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-bold rounded ${product.stock ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}>
                                        {product.stock ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleDelete(product._id, product.name)}
                                        className="text-red-500 hover:text-red-400"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {products.length === 0 && (
                    <div className="p-8 text-center text-gray-400">No products found</div>
                )}
            </div>
        </div>
    );
};

export default ManageProducts;
