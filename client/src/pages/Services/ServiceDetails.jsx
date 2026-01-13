import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, Clock, CheckCircle, Shield, ArrowLeft, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const ServiceDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingDate, setBookingDate] = useState('');
    const [notes, setNotes] = useState('');
    const [bookingStatus, setBookingStatus] = useState(null);

    useEffect(() => {
        const fetchService = async () => {
            try {
                const res = await axios.get(`/services/${id}`);
                setService(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchService();
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            setBookingStatus('loading');
            const res = await axios.post('/bookings', {
                serviceId: id,
                bookingDate,
                notes
            });
            if (res.data.success) {
                setBookingStatus('success');
                setTimeout(() => navigate('/dashboard'), 2000);
            }
        } catch (err) {
            setBookingStatus('error');
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!service) return <div className="text-center py-20">Service not found</div>;

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
            >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Services</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left: Info */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="relative h-[400px] rounded-3xl overflow-hidden glass-dark border border-white/5">
                        {service.images?.[0] ? (
                            <img src={service.images[0]} alt={service.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-700 bg-white/5">
                                <Shield className="w-20 h-20" />
                            </div>
                        )}
                        <div className="absolute top-6 left-6 px-4 py-2 bg-primary-600 rounded-full text-sm font-bold uppercase tracking-widest shadow-lg">
                            {service.category?.name}
                        </div>
                    </div>

                    <div>
                        <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
                        <div className="flex items-center space-x-6 text-gray-400 mb-8">
                            <div className="flex items-center text-yellow-500">
                                <Star className="w-5 h-5 fill-current" />
                                <span className="ml-1 font-bold text-white">{service.averageRating || 'New'}</span>
                                <span className="ml-1">({service.totalReviews || 0} reviews)</span>
                            </div>
                            <div className="flex items-center">
                                <Clock className="w-5 h-5 mr-2" />
                                <span>Available Now</span>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold mb-4">About this service</h2>
                        <p className="text-gray-400 leading-relaxed text-lg mb-8">
                            {service.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {['Professional Equipment', 'Insured Service', 'Satisfaction Guaranteed', 'Transparent Pricing'].map((item, i) => (
                                <div key={i} className="flex items-center space-x-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <CheckCircle className="w-5 h-5 text-primary-400" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Provider Info */}
                    <div className="p-8 rounded-3xl glass-dark border border-white/5 flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-primary-600/20 flex items-center justify-center text-2xl font-bold text-primary-400">
                            {service.provider?.name?.charAt(0)}
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 mb-1">Service Provider</p>
                            <h3 className="text-xl font-bold">{service.provider?.name}</h3>
                            <p className="text-gray-400 text-sm mt-1">{service.provider?.bio || 'Experienced professional dedicated to quality service.'}</p>
                        </div>
                    </div>
                </div>

                {/* Right: Booking Card */}
                <div className="lg:col-span-1">
                    <div className="glass-dark p-8 rounded-3xl border border-white/10 sticky top-32">
                        <div className="text-3xl font-bold mb-6">
                            ${service.price}<span className="text-sm text-gray-400 font-normal"> / hour</span>
                        </div>

                        <form onSubmit={handleBooking} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 ml-1">Select Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                    <input
                                        type="date"
                                        required
                                        value={bookingDate}
                                        onChange={(e) => setBookingDate(e.target.value)}
                                        className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500 transition-all appearance-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 ml-1">Additional Notes</label>
                                <textarea
                                    placeholder="Any special requests or details?"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500 transition-all h-32 resize-none"
                                ></textarea>
                            </div>

                            {bookingStatus === 'success' ? (
                                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-400 text-center font-bold">
                                    Booking Successful! Redirecting...
                                </div>
                            ) : bookingStatus === 'error' ? (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center font-bold text-sm">
                                    Failed to book. Please try again.
                                </div>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={bookingStatus === 'loading'}
                                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-800 text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary-600/20 transform hover:scale-[1.02]"
                                >
                                    {bookingStatus === 'loading' ? 'Processing...' : 'Book Service Now'}
                                </button>
                            )}
                        </form>

                        <p className="text-center mt-6 text-sm text-gray-500">
                            No payment required yet. Pay after service completion.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetails;
