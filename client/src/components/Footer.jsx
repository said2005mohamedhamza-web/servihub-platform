import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="glass-dark border-t border-white/5 pt-16 pb-8 px-6 mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="space-y-4">
                    <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-white">
                        <Briefcase className="w-8 h-8 text-primary-400" />
                        <span>Servi<span className="text-primary-400">Hub</span></span>
                    </Link>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        The world's leading platform for professional services. Connecting talent with opportunity since 2026.
                    </p>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Platform</h4>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li><Link to="/services" className="hover:text-primary-400 transition-colors">Find Services</Link></li>
                        <li><Link to="/register" className="hover:text-primary-400 transition-colors">Become a Provider</Link></li>
                        <li><Link to="/services" className="hover:text-primary-400 transition-colors">Categories</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Support</h4>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li><Link to="/" className="hover:text-primary-400 transition-colors">Help Center</Link></li>
                        <li><Link to="/" className="hover:text-primary-400 transition-colors">Safety Center</Link></li>
                        <li><Link to="/" className="hover:text-primary-400 transition-colors">Community Guidelines</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                    <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest updates.</p>
                    <div className="relative">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-500 transition-all"
                        />
                        <button className="absolute right-2 top-1.2 py-2 px-4 bg-primary-600 rounded-lg text-xs font-bold mt-1.5">
                            Join
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-6">
                <p className="text-gray-500 text-xs">
                    © 2026 ServiHub. All rights reserved.
                </p>
                <div className="flex items-center space-x-6">
                    <Github className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    <Twitter className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    <Linkedin className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    <Mail className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
