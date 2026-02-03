
const express = require('express');

//app
const app=express();


// middelware 
app.use(express.json());


//Routes
app.get("/",(req,res)=>{
    res.send("hello world");
})



module.exports=app