import { Router } from "express";

export const jobRoute = Router();

jobRoute
.route("/") //static route
.post((req, res, next) => {
    res.json("Job created sucessfully");
})
.get((req, res, next)=>{
    res.json("Job get sucessfully");
})

jobRoute
.route("/:id") //dynamic route
.get((req, res, next)=>{
    console.log(req.params);
    res.json("Job got sucessfully with id");
})
.patch((req, res, next)=>{
    console.log(req.params);
    res.json("Job updated sucessfully with id");
})
.delete((req, res, next)=>{
    console.log(req.params);
    res.json("Job deleted sucessfully with id");
})