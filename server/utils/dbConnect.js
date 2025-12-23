import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config();

async function dbConnect(){
    try {
        const dbUri = process.env.DBURI 
        await mongoose.connect(dbUri)
        console.log("DB connected...");
    } catch (error) {
        console.log(error);
    }
} 
dbConnect()