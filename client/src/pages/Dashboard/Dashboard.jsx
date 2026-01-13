import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Calendar, Settings, LogOut, Plus, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await axios.get('/bookings');
                setBookings(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    return (
        <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto flex gap-8">
            {/* Sidebar */}
            <aside className="hidden lg:block w-64 glass-dark rounded-3xl p-6 h-fit sticky top-24">
                <div className="flex items-center space-x-3 mb-10">
                    <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center font-bold text-xl">
                        {user?.name?.charAt(0)}
                    </div>
                    <div>
                        <h3 className="font-bold text-white">{user?.name}</h3>
                        <p className="text-xs text-primary-400 capitalize">{user?.role}</p>
                    </div>
                </div>

                <nav className="space-y-4">
                    <button className="w-full flex items-center space-x-3 p-3 rounded-2xl bg-primary-600/20 text-primary-400 font-medium">
                        <LayoutDashboard className="w-5 h-5" />
                        <span>Overview</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 rounded-2xl text-gray-400 hover:bg-white/5 transition-all">
                        <Calendar className="w-5 h-5" />
                        <span>Bookings</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 rounded-2xl text-gray-400 hover:bg-white/5 transition-all">
                        <Settings className="w-5 h-5" />
                        <span>Settings</span>
                    </button>
                    <hr className="border-white/5 my-4" />
                    <button
                        onClick={logout}
                        className="w-full flex items-center space-x-3 p-3 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all font-medium"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 space-y-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    {user?.role === 'provider' && (
                        <Link to="/services/create" className="flex items-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-2xl font-bold transition-all transform hover:scale-105">
                            <Plus className="w-5 h-5" />
                            <span>Create Service</span>
                        </Link>
                    )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-dark p-6 rounded-3xl border border-white/5">
                        <p className="text-gray-400 text-sm mb-2">Total Bookings</p>
                        <h4 className="text-3xl font-bold">{bookings.length}</h4>
                    </div>
                    <div className="glass-dark p-6 rounded-3xl border border-white/5">
                        <p className="text-gray-400 text-sm mb-2">Completed</p>
                        <h4 className="text-3xl font-bold text-green-400">{bookings.filter(b => b.status === 'completed').length}</h4>
                    </div>
                    <div className="glass-dark p-6 rounded-3xl border border-white/5">
                        <p className="text-gray-400 text-sm mb-2">Pending</p>
                        <h4 className="text-3xl font-bold text-yellow-400">{bookings.filter(b => b.status === 'pending').length}</h4>
                    </div>
                </div>

                {/* Bookings List */}
                <section className="glass-dark rounded-3xl border border-white/5 overflow-hidden">
                    <div className="p-6 border-b border-white/5">
                        <h2 className="text-xl font-bold">Recent Bookings</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-gray-400 border-b border-white/5">
                                    <th className="p-6 font-medium">Service</th>
                                    <th className="p-6 font-medium">Date</th>
                                    <th className="p-6 font-medium">Status</th>
                                    <th className="p-6 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-10 text-center text-gray-500">No bookings found</td>
                                    </tr>
                                ) : (
                                    bookings.map((booking) => (
                                        <tr key={booking._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="p-6 font-medium text-white">{booking.service?.title}</td>
                                            <td className="p-6 text-gray-400">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                                            <td className="p-6">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.status === 'completed' ? 'bg-green-500/10 text-green-400' :
                                                    booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                                                        'bg-primary-500/10 text-primary-400'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="p-6">
                                                <button className="text-primary-400 hover:text-primary-300 font-medium text-sm">View Details</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
