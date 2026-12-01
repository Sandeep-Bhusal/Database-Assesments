import { Router } from 'express';

export const employeeRoute = Router();

employeeRoute
.route("/")
.post((req, res, next)=>{
    res.json("this is post method of employee route");
})
.get((req, res, next)=>{
    res.json("this is get method of employee route");
})

employeeRoute
.route("/:id")
.get((req, res, next)=>{
    console.log(req.params);
    res.json("this is get method of employee route with id");
})
.patch((req, res, next)=>{
    console.log(req.params);
    res.json("this is patch method of employee route with id");
})
.delete((req, res, next)=>{
    console.log(req.params);
    res.json("this is delete method of employee route with id");
})