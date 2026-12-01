import { Router } from "express";

export const firstRoute = Router();

firstRoute
.route("/")
.get((req, res, next)=>{
    // console.log("Product read sucessfully");
    res.json("this is get method of first route");
})

.post((req, res, next)=>{
    // console.log("POST request received on /");
    console.log(req.body);
    res.json("this is post method of first route");
})

.patch((req, res, next)=>{
    console.log("PATCH request received on /");
})

.delete((req, res, next)=>{
    console.log("DELETE request received on /");
})