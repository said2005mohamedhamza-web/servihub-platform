import React from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Menu, X, Briefcase, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const { user, logout } = useAuth();

    return (
        <nav className="fixed w-full z-50 glass border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-white">
                    <Briefcase className="w-8 h-8 text-primary-400" />
                    <span>Servi<span className="text-primary-400">Hub</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/services" className="text-gray-300 hover:text-white transition-colors">Find Services</Link>
                    {!user && (
                        <Link to="/register" className="text-gray-300 hover:text-white transition-colors">Become a Provider</Link>
                    )}

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-6">
                                <Link to="/dashboard" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                                    <LayoutDashboard className="w-5 h-5" />
                                    <span>Dashboard</span>
                                </Link>
                                <button
                                    onClick={logout}
                                    className="flex items-center space-x-2 px-4 py-2 text-red-400 hover:text-red-300 transition-colors"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Login</Link>
                                <Link to="/register" className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-full transition-all transform hover:scale-105">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass border-b border-white/10 p-6 animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col space-y-4">
                        <Link to="/services" onClick={() => setIsOpen(false)} className="text-gray-300">Find Services</Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-gray-300">Dashboard</Link>
                                <button
                                    onClick={() => { logout(); setIsOpen(false); }}
                                    className="text-left text-red-400"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setIsOpen(false)} className="text-gray-300">Login</Link>
                                <Link to="/register" onClick={() => setIsOpen(false)} className="text-center px-6 py-2 bg-primary-600 text-white rounded-full">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
