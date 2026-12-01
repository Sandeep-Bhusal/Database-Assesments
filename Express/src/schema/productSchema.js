import { Schema } from "mongoose";

export const productSchema = Schema({
    name: {type:String, required:[true, "name is required"]},
    price: { type:Number, required:[true, "Price is required"] },
    quantity: { type:Number, required:[true, "Quantity is required"] },
})
