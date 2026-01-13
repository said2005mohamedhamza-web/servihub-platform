import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, Star, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const ServicesList = () => {
    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [servicesRes, categoriesRes] = await Promise.all([
                    axios.get(`/services?search=${search}&category=${category}`),
                    axios.get('/categories')
                ]);
                setServices(servicesRes.data.data);
                setCategories(categoriesRes.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [search, category]);

    return (
        <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Explore Services</h1>
                    <p className="text-gray-400">Find the best professionals for your needs</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search services..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-12 pr-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500 w-full sm:w-64"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="pl-12 pr-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500 appearance-none w-full sm:w-48"
                        >
                            <option value="">All Categories</option>
                            {categories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {services.length === 0 ? (
                        <div className="col-span-full text-center py-20 text-gray-500">
                            No services found matching your criteria.
                        </div>
                    ) : (
                        services.map((service, index) => (
                            <motion.div
                                key={service._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="glass-dark rounded-3xl overflow-hidden border border-white/5 group"
                            >
                                <div className="relative h-48 bg-white/5 overflow-hidden">
                                    {service.images?.[0] ? (
                                        <img
                                            src={service.images[0]}
                                            alt={service.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?q=80&w=600';
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-700 bg-white/5">
                                            <Briefcase className="w-12 h-12" />
                                        </div>
                                    )}
                                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                        {service.category?.name || 'Service'}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors uppercase">{service.title}</h3>
                                        <div className="flex items-center text-yellow-500">
                                            <Star className="w-4 h-4 fill-current" />
                                            <span className="ml-1 text-sm font-bold">{service.averageRating || 'New'}</span>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 text-sm mb-6 line-clamp-2">{service.description}</p>

                                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-8 h-8 rounded-full bg-primary-600/20 flex items-center justify-center text-xs font-bold">
                                                {service.provider?.name?.charAt(0)}
                                            </div>
                                            <span className="text-sm text-gray-300">{service.provider?.name}</span>
                                        </div>
                                        <div className="text-xl font-bold text-white">
                                            ${service.price}<span className="text-xs text-gray-400 font-normal">/hr</span>
                                        </div>
                                    </div>

                                    <Link
                                        to={`/services/${service._id}`}
                                        className="w-full mt-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary-600 hover:border-primary-600 transition-all font-bold text-center block"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default ServicesList;
