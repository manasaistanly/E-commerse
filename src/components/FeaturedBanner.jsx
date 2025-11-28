import React from 'react';
import Button from './Button';

const FeaturedBanner = () => {
    return (
        <section className="py-24 px-4">
            <div className="max-w-7xl mx-auto bg-[#1a1a1a] relative overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-12 md:p-20 flex flex-col justify-center relative z-10">
                        <span className="text-green-500 font-mono text-sm mb-4">MERCHANT STORY</span>
                        <h2 className="text-4xl md:text-5xl font-black italic mb-6 leading-tight">
                            BUILT BY MERCHANTS, <br /> FOR MERCHANTS.
                        </h2>
                        <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
                            Stanly Supply is the store designed for the commerce community. Our store runs on the latest tech stack, ensuring high performance drops.
                        </p>
                        <div>
                            <Button variant="outline">Read The Story</Button>
                        </div>
                    </div>
                    <div className="relative h-96 md:h-auto overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop"
                            alt="Lifestyle"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedBanner;
