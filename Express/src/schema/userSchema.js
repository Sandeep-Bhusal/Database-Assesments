import { Schema } from "mongoose";

export const userSchema = Schema({
    fullname: {type:String, required:[true, "fullname is required"]},
    phone: { type:Number, required:[true, "Phone number is required"] },
    email: {type:String, required:[true, "Email is required"]},
    address: {type:String, required:[true, "Address is required"]}
})

