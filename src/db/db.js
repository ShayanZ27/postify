const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_DB_URI);

        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.error("Error connecting to MongoDB", error);
    }
}

module.exports = connectDB;

// oISvVkBYQhr2RV1C
// mongodb+srv://shayanz619_db_user:oISvVkBYQhr2RV1C@blah-blah.s9jh7ng.mongodb.net/