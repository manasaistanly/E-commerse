import React, { useRef } from 'react';
import { PRODUCTS } from '../data/products';

const Hero = ({ mousePos, onMouseMove }) => {
    const heroRef = useRef(null);

    return (
        <header
            ref={heroRef}
            className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-white/10"
            onMouseMove={onMouseMove}
        >
            {/* Dynamic Background Elements */}
            <div
                className="absolute inset-0 opacity-40"
                style={{
                    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`
                }}
            />

            {/* Floating Images (Collage Effect) */}
            <div
                className="absolute top-[20%] left-[10%] w-48 h-64 md:w-64 md:h-80 bg-gray-800 rotate-[-6deg] z-10 transition-transform duration-100 ease-out shadow-2xl border border-white/20 hidden md:block"
                style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px) rotate(-6deg)` }}
            >
                <img src={PRODUCTS[0].image} alt="Hero 1" className="w-full h-full object-cover opacity-80" />
            </div>

            <div
                className="absolute bottom-[20%] right-[10%] w-56 h-72 md:w-72 md:h-96 bg-gray-800 rotate-[3deg] z-10 transition-transform duration-100 ease-out shadow-2xl border border-white/20 hidden md:block"
                style={{ transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px) rotate(3deg)` }}
            >
                <img src={PRODUCTS[3].image} alt="Hero 2" className="w-full h-full object-cover opacity-80" />
            </div>

            {/* Central Text */}
            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mix-blend-difference">
                <p className="font-mono text-green-400 text-sm md:text-base tracking-[0.3em] mb-4">APPAREL COLLECTION 001</p>
                <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter leading-[0.8] mb-6">
                    PERFORMANCE
                    <br />
                    <span className="text-outline-white text-transparent bg-clip-text stroke-white">PACK</span>
                </h1>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8">
                    <p className="text-gray-400 text-xs md:text-sm max-w-xs text-left font-mono border-l border-green-500 pl-4">
                        EXPLORE THE LATEST DROP. <br />
                        ENGINEERED IN THE LAB. <br />
                        POWERED BY STANLY.
                    </p>
                    <div className="h-px w-20 bg-white/20 hidden md:block"></div>
                    <p className="text-white text-xs tracking-widest cursor-pointer hover:text-green-500 transition-colors animate-pulse">
                        SCROLL TO EXPLORE &gt;
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Hero;
