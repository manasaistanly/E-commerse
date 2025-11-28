import React, { useState, useEffect } from 'react';

const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onClose, 300);
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

    return (
        <div
            className={`fixed top-20 right-6 z-[80] transition-all duration-300 ${visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                }`}
        >
            <div className={`${bgColor} text-black px-6 py-4 rounded-lg shadow-2xl font-bold flex items-center gap-3 min-w-[300px]`}>
                {type === 'success' ? '✓' : '✗'}
                <span>{message}</span>
            </div>
        </div>
    );
};

export default Toast;
