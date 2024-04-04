import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import cookieParser from 'cookie-parser';
import {initDb} from "./init-db.js";
import {BaseUri, DbUri} from "./BaseAndDBURI.js";
import groupRoutes from "./routes/groupRoutes.js";
import postRoutes from './routes/postRoutes.js';
import userRoutes from './routes/userRoutes.js';
import categoryRoutes from "./routes/categoryRoutes.js";
import tagRoutes from "./routes/tagRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

// loads envs
dotenv.config({path: path.resolve(path.resolve(), "./.env")});

const app = express();

// middleware
// log request path and method
app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});
// puts req body to req object
app.use(express.json());

// app.use(cors({ origin: true }));
app.use(cors({
    origin: "*",
    methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["Content-Type","Authorization"],
}));

app.use(cookieParser());

// routes
app.use('/groups', groupRoutes);
app.use('/tag', tagRoutes);
app.use('/post', postRoutes);
app.use('/user', userRoutes);
app.use("/category",categoryRoutes);
app.use("/chat",chatRoutes);
app.use("/message",messageRoutes);


// connect to db and listen to port
const databaseConnection = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: 'Chat'
};

mongoose.connect(DbUri(), databaseConnection)
    .then(() => {
        //initDb();
        // listen for requests, parameter is port
        app.listen(process.env.PORT, () => {
            console.log('connected with database & listening on port', process.env.PORT);
        });
    })
    .catch(error => {
        console.log('Error connecting with database or port:', error);
    });















/*const express=require("express");
const app=express();
const dotenv=require("dotenv")

dotenv.config();
app.get("/",(req,res)=>{
    res.send("API is running");
});


const PORT=process.env.PORT||5000;



app.listen(PORT);
console.log("Server is listening on port 5000...");*/
