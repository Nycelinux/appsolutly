import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import cookieParser from 'cookie-parser';
import {BaseUri, DbUri} from "./BaseAndDBURI.js";
import postRoutes from './routes/postRoutes.js';
import userRoutes from './routes/userRoutes.js';
import categoryRoutes from "./routes/categoryRoutes.js";
import tagRoutes from "./routes/tagRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import {errorHandler, notFound} from "./errorMiddleWare.js";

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
    /*methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["Content-Type","Authorization"],*/
}));

app.use(cookieParser());

//connect to db and listen to port
const databaseConnection = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: 'Chat'
};


const connectDb = async () => {
    try {
        const connect = await mongoose.connect(DbUri(),databaseConnection);
        console.log("Server is Connected to Database");
    } catch (err) {
        console.log("Server is NOT connected to Database", err.message);
    }
};
connectDb();

app.get("/", (req, res) => {
    res.send("API is running...");
});





// routes
app.use('/tag', tagRoutes);
app.use('/post', postRoutes);
app.use('/user', userRoutes);
app.use("/category",categoryRoutes);
app.use("/chat",chatRoutes);
app.use("/message",messageRoutes);

// Error Handling middlewares
app.use(notFound);
app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log('connected with database & listening on port', process.env.PORT);
})

/*
// connect to db and listen to port
const databaseConnection = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: 'Chat'
};

mongoose.connect(DbUri(), databaseConnection)
    .then(() => {
        initDb();
        // listen for requests, parameter is port
        app.listen(process.env.PORT, () => {
            console.log('connected with database & listening on port', process.env.PORT);
        });
    })
    .catch(error => {
        console.log('Error connecting with database or port:', error);
    });

*/

