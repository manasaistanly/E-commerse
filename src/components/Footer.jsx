import React from 'react';
import { Globe, User } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-2xl font-black italic mb-6">STANLY<span className="text-green-500">SUPPLY</span></h3>
                    <p className="text-gray-500 max-w-sm mb-8 text-sm leading-relaxed">
                        High-performance merchandise for the modern creator. Designed in the lab, shipped to the world.
                    </p>
                    <div className="flex gap-4">
                        <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-black hover:border-green-500 transition-all cursor-pointer">
                            <Globe size={18} />
                        </div>
                        <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-black hover:border-green-500 transition-all cursor-pointer">
                            <User size={18} />
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="font-mono text-green-500 text-xs mb-6 uppercase tracking-wider">Collections</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="hover:text-white cursor-pointer">Latest Drop</li>
                        <li className="hover:text-white cursor-pointer">Apparel</li>
                        <li className="hover:text-white cursor-pointer">Accessories</li>
                        <li className="hover:text-white cursor-pointer">Objects</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-mono text-green-500 text-xs mb-6 uppercase tracking-wider">Support</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="hover:text-white cursor-pointer">FAQ</li>
                        <li className="hover:text-white cursor-pointer">Shipping</li>
                        <li className="hover:text-white cursor-pointer">Returns</li>
                        <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-mono">
                <p>© 2024 STANLY SUPPLY. ALL RIGHTS RESERVED.</p>
                <p className="mt-2 md:mt-0">POWERED BY REACT & TAILWIND</p>
            </div>
        </footer>
    );
};

export default Footer;
