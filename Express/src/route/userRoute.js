import {Router} from "express";
import { User } from "../schema/model.js";

export const userRoute = Router();

userRoute
.route("/")
.get(async(req, res, next)=>{
    try {
        let result = await User.find({})
        res.status(200).json({
            success: true,
            message: "User get successfull",
            data: result,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Error getting User",
            error: error.message,
        });
    }
    
})

.post(async(req, res, next)=>{

    try {
    
    let result = await User.create(req.body);

    res.status(200).json({
        success: true,
        message: "User created successfully",
        data: result,
    });
    } catch (error) {
    res.status(400).json({
        success: false,
        message: "Ramrari heryarw lekh mula",
        error: error.message,
    });
    }
})

userRoute
.route("/:id")
.get(async(req, res, next)=>{

    try {
    
    let result = await User.findById(req.params.id);
    res.status(200).json({
        success: true,
        message: "User get successfully",
        data: result,
    });
    
    } catch (error) {
    res.status(400).json({
        success: false,
        message: "Error getting User",
        error: error.message,
    });
    }
})


.patch((req, res, next)=>{
    try {
    
    let result = await User.create(req.body);

    res.status(200).json({
        success: true,
        message: "User created successfully",
        data: result,
    });
    } catch (error) {
    res.status(400).json({
        success: false,
        message: "Ramrari heryarw lekh mula",
        error: error.message,
    });
    }
})
.delete((req, res, next)=>{
    console.log(req.params);
})
