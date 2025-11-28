import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
    const baseStyle = "uppercase tracking-wider font-bold text-sm px-6 py-3 transition-all duration-300 flex items-center justify-center";
    const variants = {
        primary: "bg-green-500 text-black hover:bg-white hover:text-black disabled:bg-gray-800 disabled:text-gray-500",
        outline: "border border-white/30 text-white hover:border-green-500 hover:text-green-500 bg-transparent",
        dark: "bg-white text-black hover:bg-green-400"
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyle} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
