import mongoose from "mongoose";

const connectionDB = async () => {
    try {
        await mongoose.connect 
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}