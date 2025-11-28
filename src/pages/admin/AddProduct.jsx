import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Toast from '../../components/Toast';

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: '',
        description: '',
        category: 'Tops',
        stock: true
    });
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('/admin/products', formData);
            setToast({ message: 'Product added successfully!', type: 'success' });
            setTimeout(() => {
                navigate('/admin/products');
            }, 1500);
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Failed to add product',
                type: 'error'
            });
            setLoading(false);
        }
    };

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <h2 className="text-3xl font-bold mb-8">Add New Product</h2>

            <form onSubmit={handleSubmit} className="max-w-2xl bg-white/5 border border-white/10 p-8 rounded-lg">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-mono text-gray-400 mb-2">Product Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-mono text-gray-400 mb-2">Price ($) *</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                            step="0.01"
                            min="0"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-mono text-gray-400 mb-2">Image URL *</label>
                        <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                            placeholder="https://example.com/image.jpg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-mono text-gray-400 mb-2">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500 h-24"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-mono text-gray-400 mb-2">Category *</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500"
                            required
                        >
                            <option value="Tops">Tops</option>
                            <option value="Outerwear">Outerwear</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Bags">Bags</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="stock"
                            checked={formData.stock}
                            onChange={handleChange}
                            className="w-5 h-5"
                        />
                        <label className="text-sm font-mono">In Stock</label>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-green-500 text-black font-bold py-3 rounded hover:bg-green-400 transition-colors disabled:bg-gray-700"
                        >
                            {loading ? 'Adding...' : 'Add Product'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/admin/products')}
                            className="px-6 bg-white/10 border border-white/20 font-bold py-3 rounded hover:bg-white/20 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;
