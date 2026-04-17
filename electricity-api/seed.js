const mongoose = require('mongoose');
const fs = require('fs');

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/electricityDB';

const seed = async () => {
    try {
        await mongoose.connect(mongoURI);
        
        const usages = JSON.parse(fs.readFileSync('./electricity_usages_en.json', 'utf-8'));
        const users = JSON.parse(fs.readFileSync('./electricity_users_en.json', 'utf-8'));

        await mongoose.connection.collection('usages').insertMany(usages);
        await mongoose.connection.collection('users').insertMany(users);

        console.log("Data Seeded!");
        process.exit();
    } catch (err) {
        console.error("Seeding failed:", err);
        process.exit(1);
    }
};

seed();