"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { FaLock, FaEnvelope } from 'react-icons/fa';


type formData = {
    email: string;
    password: string;
};

const Login = () => {
        const { register, handleSubmit, formState: { errors } } = useForm<formData>();
    const [showPassword, setShowPassword] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');



        const onSubmit = async (data: formData) => {
        setError('');
        setLoading(true);
        // Simulate login
        setTimeout(() => {
            setLoading(false);
            if (data.email === 'user@example.com' && data.password === 'password') {
                // Success: redirect or show message
            } else {
                setError('Invalid email or password');
            }
        }, 1200);
    };

    return (
        <div className="h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-xl shadow-2xl p-8 mx-2">
                <h2 className="text-3xl font-bold text-center text-blue-600 mb-6 drop-shadow">Sign In</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">Email</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400">
                                <FaEnvelope />
                            </span>
                            <input
                                id="email"
                                type="email"
                                className={`w-full pl-10 pr-4 py-2 rounded-md border focus:outline-none text-gray-800 bg-white shadow-sm ${errors.email ? 'border-red-400 focus:border-red-500' : 'border-blue-200 focus:border-blue-400'}`}
                                placeholder="Enter your email"
                                {...register('email', { required: 'Email is required', pattern: { value: /.+@.+\..+/, message: 'Invalid email address' } })}
                            />
                        </div>
                        {errors.email && <span className="text-red-500 text-xs font-semibold mt-1 block">{errors.email.message}</span>}
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="password">Password</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400">
                                <FaLock />
                            </span>
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                className={`w-full pl-10 pr-10 py-2 rounded-md border focus:outline-none text-gray-800 bg-white shadow-sm ${errors.password ? 'border-red-400 focus:border-red-500' : 'border-blue-200 focus:border-blue-400'}`}
                                placeholder="Enter your password"
                                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-blue-600 text-sm focus:outline-none"
                                onClick={() => setShowPassword(v => !v)}
                                tabIndex={-1}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                        {errors.password && <span className="text-red-500 text-xs font-semibold mt-1 block">{errors.password.message}</span>}
                    </div>
                    <div className="flex items-center justify-between">
                                    <label className="flex items-center text-sm text-gray-600">
                                        <input type="checkbox" className="mr-2 accent-blue-500" /> Remember me
                                    </label>
                        <a href="#" className="text-blue-500 hover:underline text-sm font-semibold">Forgot password?</a>
                    </div>
                    {error && <div className="text-red-500 text-sm text-center font-semibold">{error}</div>}
                    <button
                        type="submit"
                        className="w-full py-2 rounded-md bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg hover:scale-[1.03] transition-transform duration-200"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
                <div className="mt-6 text-center text-gray-600">
                    Don't have an account? <a href="/register" className="text-blue-500 font-semibold hover:underline">Sign Up</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
