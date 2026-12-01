import { Router } from "express"; 
import { Product } from "../schema/model.js";

export const productRoute = Router();

productRoute
.route("/")
.post(async(req, res, next)=>{

    try {
    
    let result = await Product.create(req.body);

    res.status(200).json({
        success: true,
        message: "Product created successfully",
        data: result,
    });
    } catch (error) {
    res.status(400).json({
        success: false,
        message: "Error creating Product",
        error: error.message,
    });
    }
})

.get(async(req, res, next)=>{
    try {
        let result = await Product.find({})
        res.status(200).json({
            success: true,
            message: "product get successfull",
            data: result,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Error getting product",
            error: error.message,
        });
    }
    
})

productRoute
.route("/:id")
.get(async(req, res, next)=>{

    try {
    
    let result = await Product.findById(req.params.id);
    res.status(200).json({
        success: true,
        message: "Product get successfully",
        data: result,
    });
    
    } catch (error) {
    res.status(400).json({
        success: false,
        message: "Error getting Product",
        error: error.message,
    });
    }
})

.patch((req, res, next)=>{
    console.log(req.params);
    res.json("this is patch method of employee route with id");
})
.delete((req, res, next)=>{
    console.log(req.params);
    res.json("this is delete method of employee route with id");
})

