import express from "express";
import { json } from "body-parser";
import { firstRoute } from "./src/route/firstroute.js";
import { productRoute } from "./src/route/productRoute.js";
import { userRoute } from "./src/route/userRoute.js";
import { employeeRoute } from "./src/route/employeeRoute.js";
import { connectiondb } from "./src/connecrtiondb.js";
import { jobRoute } from "./src/route/jobRoute.js";

const app = express();

app.listen(8000,()=>{
    console.log("server application is listening at port 8000");
    connectiondb();
});

app.use(json());//making backend to accept json data from frontend

app.use(firstRoute);
app.use("/product", productRoute); // localhost:8000/product
app.use("/user", userRoute); // localhost:8000/user
app.use("/employee", employeeRoute);
app.use("/job", jobRoute);
