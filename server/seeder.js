const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const Service = require('./models/Service');
const User = require('./models/User');

dotenv.config();

const categories = [
    { name: 'Cleaning', icon: 'Sparkles', description: 'Home and office cleaning services' },
    { name: 'Plumbing', icon: 'Droplets', description: 'Pipe repair and installation' },
    { name: 'Electrical', icon: 'Zap', description: 'Electrical wiring and repair' },
    { name: 'Moving', icon: 'Truck', description: 'Local and long distance moving' },
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/service-booking');

        if (process.argv[2] === '-d') {
            await User.deleteMany();
            await Category.deleteMany();
            await Service.deleteMany();
            console.log('Data destroyed successfully');
            process.exit();
        }

        // Clear existing data before seeding
        await User.deleteMany();
        await Category.deleteMany();
        await Service.deleteMany();

        // 1. Create Demo Provider
        const provider = await User.create({
            name: 'John Doe Pro',
            email: 'provider@example.com',
            password: 'password123',
            role: 'provider',
            bio: 'Certified professional with over 10 years of experience in various home services.',
            specialization: 'General Contracting'
        });

        // 2. Create Categories
        const createdCategories = await Category.insertMany(categories);

        // 3. Create Services
        const services = [
            {
                title: 'Premium Home Deep Cleaning',
                description: 'Full house cleaning including windows, carpets, and kitchen appliances. We use eco-friendly products.',
                price: 80,
                category: createdCategories[0]._id,
                provider: provider._id,
                images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80']
            },
            {
                title: 'Emergency Leak Repair',
                description: 'Available 24/7 for urgent plumbing issues. Fixed price for inspection and basic repairs.',
                price: 120,
                category: createdCategories[1]._id,
                provider: provider._id,
                images: ['https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&w=800&q=80']
            },
            {
                title: 'Smart Home System Setup',
                description: 'Installation of smart lights, thermostats, and security cameras. Full integration with Alexa/Google.',
                price: 150,
                category: createdCategories[2]._id,
                provider: provider._id,
                images: ['https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80']
            },
            {
                title: 'Professional Piano & Furniture Moving',
                description: 'Safe transport of heavy and delicate items. Insurance included in all packages.',
                price: 200,
                category: createdCategories[3]._id,
                provider: provider._id,
                images: ['https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80']
            },
            {
                title: 'Gardening & Lawn Maintenance',
                description: 'Periodic lawn mowing, hedge trimming, and fertilization for a perfect garden.',
                price: 45,
                category: createdCategories[0]._id, // Using Cleaning as general maintenance
                provider: provider._id,
                images: ['https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=800&q=80']
            }
        ];

        await Service.insertMany(services);

        console.log('Demo data seeded successfully!');
        console.log('Provider Email: provider@example.com');
        console.log('Password: password123');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
