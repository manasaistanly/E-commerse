import React from 'react';

const Marquee = ({ text, direction = 'left' }) => (
    <div className="relative flex overflow-x-hidden border-y border-white/20 py-3 bg-black z-10">
        <div className={`animate-marquee whitespace-nowrap py-1 font-mono text-sm uppercase tracking-widest text-green-400 ${direction === 'right' ? 'animate-marquee-reverse' : ''}`}>
            <span className="mx-4">{text}</span>
            <span className="mx-4">{text}</span>
            <span className="mx-4">{text}</span>
            <span className="mx-4">{text}</span>
        </div>
        <div className={`absolute top-0 py-4 animate-marquee2 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-green-400 ${direction === 'right' ? 'animate-marquee2-reverse' : ''}`}>
            <span className="mx-4">{text}</span>
            <span className="mx-4">{text}</span>
            <span className="mx-4">{text}</span>
            <span className="mx-4">{text}</span>
        </div>
    </div>
);

export default Marquee;
