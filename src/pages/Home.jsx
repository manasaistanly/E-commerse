import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import ProductGrid from '../components/ProductGrid';
import FeaturedBanner from '../components/FeaturedBanner';
import Footer from '../components/Footer';
import QuickViewModal from '../components/QuickViewModal';
import { useCart } from '../contexts/CartContext';
import Toast from '../components/Toast';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [activeProduct, setActiveProduct] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    const { addToCart } = useCart();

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

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth) * 2 - 1;
        const y = (clientY / innerHeight) * 2 - 1;
        setMousePos({ x, y });
    };

    const handleAddToCart = (product) => {
        addToCart(product);
        setToast({ message: `${product.name} added to cart!`, type: 'success' });
        setActiveProduct(null);
    };

    return (
        <div className="bg-black min-h-screen text-white" onMouseMove={handleMouseMove}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <Hero mousePos={mousePos} />

            <Marquee text="STANLY SUPPLY — HIGH PERFORMANCE MERCH — BUILT FOR CREATORS — SHIPPING WORLDWIDE —" />

            {loading ? (
                <div className="py-20 text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500 mx-auto"></div>
                    <p className="mt-4 font-mono text-gray-400">Loading products...</p>
                </div>
            ) : (
                <ProductGrid products={products} onProductClick={setActiveProduct} />
            )}

            <Marquee direction="right" text="LIMITED EDITION — ENGINEERED FOR EXCELLENCE — STANLY SUPPLY —" />

            <FeaturedBanner />

            <Footer />

            <QuickViewModal
                product={activeProduct}
                onClose={() => setActiveProduct(null)}
                onAddToCart={handleAddToCart}
            />
        </div>
    );
};

export default Home;
