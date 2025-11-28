import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Toast from '../components/Toast';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password.length < 6) {
            setToast({ message: 'Password must be at least 6 characters', type: 'error' });
            return;
        }

        setLoading(true);
        const result = await register(name, email, password);

        if (result.success) {
            setToast({ message: 'Registration successful!', type: 'success' });
            setTimeout(() => {
                navigate('/');
            }, 1000);
        } else {
            setToast({ message: result.message, type: 'error' });
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="max-w-md w-full">
                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="font-black text-3xl tracking-tighter italic">
                        <span className="text-white">STANLY</span>
                        <span className="text-green-500 ml-1">SUPPLY</span>
                    </h1>
                    <p className="text-gray-400 font-mono text-sm mt-2">Join the community</p>
                </div>

                {/* Register Form */}
                <div className="bg-white/5 border border-white/10 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold mb-6">Create Account</h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-mono text-gray-400 mb-2">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500 transition-colors"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-mono text-gray-400 mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500 transition-colors"
                                placeholder="your@email.com"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-mono text-gray-400 mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black border border-white/20 px-4 py-3 rounded focus:outline-none focus:border-green-500 transition-colors"
                                placeholder="••••••••"
                                required
                                minLength={6}
                            />
                            <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-500 text-black font-bold py-3 rounded hover:bg-green-400 transition-colors disabled:bg-gray-700 disabled:text-gray-500"
                        >
                            {loading ? 'Creating account...' : 'Register'}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-400">
                        Already have an account?{' '}
                        <Link to="/login" className="text-green-500 hover:underline">
                            Login here
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
