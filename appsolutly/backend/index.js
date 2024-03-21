const express=require("express");
const app=express();
const dotenv=require("dotenv")

dotenv.config();
app.get("/",(req,res)=>{
    res.send("API is running");
});


const PORT=process.env.PORT||5000;



app.listen(PORT);
console.log("Server is listening on port 5000...");
