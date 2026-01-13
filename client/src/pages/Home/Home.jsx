import React, { useState } from 'react';
import { Search, Star, Shield, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = () => {
        navigate(`/services?search=${searchTerm}`);
    };

    const handleCategoryClick = (cat) => {
        navigate(`/services?search=${cat}`);
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center px-6 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-transparent"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600/10 rounded-full blur-[120px]"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center max-w-4xl"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Professional Services <br />
                        <span className="text-primary-400">At Your Fingertips</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        Book top-rated professionals for your home, office, or personal needs.
                        Trusted by thousands of customers.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <div className="relative w-full md:w-[500px]">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="What service do you need?"
                                className="w-full pl-12 pr-6 py-4 rounded-full bg-white/10 border border-white/20 text-white focus:outline-none focus:border-primary-500 transition-all backdrop-blur-md"
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                        <button
                            onClick={handleSearch}
                            className="w-full md:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-bold transition-all shadow-lg shadow-primary-600/20 transform hover:scale-105"
                        >
                            Search Now
                        </button>
                    </div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: Shield, title: "Verified Pros", desc: "All our service providers go through a rigorous background check." },
                        { icon: Clock, title: "Quick Booking", desc: "Book a service in less than 2 minutes with our streamlined process." },
                        { icon: Star, title: "Quality Guaranteed", desc: "If you're not satisfied with the service, we'll make it right." }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="p-8 rounded-3xl glass-dark border border-white/5"
                        >
                            <div className="w-12 h-12 bg-primary-600/20 rounded-2xl flex items-center justify-center mb-6">
                                <item.icon className="w-6 h-6 text-primary-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Popular Categories */}
            <section className="py-20 px-6 bg-black/20">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-12">Popular Categories</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {['Cleaning', 'Electrical', 'Plumbing', 'Moving'].map((cat, i) => (
                            <div
                                key={i}
                                onClick={() => handleCategoryClick(cat)}
                                className="aspect-square glass rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-primary-500 transition-all group"
                            >
                                <div className="w-20 h-20 bg-primary-600/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <TrendingUp className="text-primary-400 w-10 h-10" />
                                </div>
                                <span className="text-xl font-bold text-white">{cat}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
