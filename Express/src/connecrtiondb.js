import mongoose from "mongoose";

export const connectiondb = () =>(
    mongoose.connect('mongodb://localhost:27017/DatabaseAssesments'),
    console.log("Database connected successfully")
)