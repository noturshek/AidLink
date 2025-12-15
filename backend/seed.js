const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Donation = require('./models/Donation');
const Request = require('./models/Request');
const Campaign = require('./models/Campaign');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Donation.deleteMany();
        await Request.deleteMany();
        await Campaign.deleteMany();

        const users = await User.create([
            { name: 'Admin User', email: 'admin@aidlink.com', password: 'password123', role: 'admin', city: 'Delhi', pincode: '110001' },
            { name: 'NGO SaveLives', email: 'ngo@aidlink.com', password: 'password123', role: 'ngo', city: 'Mumbai', pincode: '400001' },
            { name: 'Donor John', email: 'donor@aidlink.com', password: 'password123', role: 'donor', city: 'Bangalore', pincode: '560001' },
            { name: 'Corp TechGiant', email: 'corp@aidlink.com', password: 'password123', role: 'corporate', city: 'Hyderabad', pincode: '500001' },
        ]);

        const admin = users[0]._id;
        const ngo = users[1]._id;
        const donor = users[2]._id;
        const corp = users[3]._id;

        await Request.create({
            ngoId: ngo,
            itemType: 'Rice',
            description: 'Urgent need for 100kg rice for flood victims',
            quantity: 100,
            status: 'open',
            neededWithinDays: 7,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        });

        await Campaign.create({
            corporateId: corp,
            title: 'Kerala Flood Relief Fund',
            description: 'Matching donations for Kerala relief efforts.',
            targetAmount: 500000,
            duration: '30 days'
        });

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
