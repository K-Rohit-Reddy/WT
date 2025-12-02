const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/student');
        console.log("connection successful");
    } catch (error) {
        console.log(error);
    }
};

module.exports = connectDB;
