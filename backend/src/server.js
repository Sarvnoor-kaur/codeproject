import express from 'express';
import {ENV} from "./lib/env.js"
import path from "path";

const app=express()

const __dirname = path.resolve();


// app.get("/",(req,res)=>{
//     res.send("hello from backend")
// })

app.get("/health",(req,res)=>{
    res.status(200).json({message:"success from api "})
})


if(ENV.NODE_ENV==="production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))
    app.get("/{*any}",(req,res)=>{
        res.sendFile(path.resolve(__dirname,"../frontend","dist","index.html"))
    })
}

// make you app ready for deployment

app.listen(ENV.PORT,()=>{
    console.log("server is running on port 3000")
})