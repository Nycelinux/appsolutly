import User from "../MongoModels/userModel.js";
import Category from "../MongoModels/categoryModel.js";
import Post from "../MongoModels/postModel.js";
import Tag from "../MongoModels/tagModel.js";
import jwt from "jsonwebtoken";
import {extractUserIdFromJwtReq} from "../oldJWT/jwtHelper.js";
import {BlacklistJwt} from "../oldJWT/BlacklistedJwtModel.js";
import {validMongooseObjectId,setPagination} from "../validMoongooseObjectId.js";
import express from "express";
import expressAsyncHandler from "express-async-handler";
import {generateToken} from "../generateToken.js";


export const loginController = async (req, res) => {
    console.log(req.body);
    const { name, password } = req.body;
    try {
        const user = await User.findOne({name});

        console.log("fetched user Data", user);
        console.log(await user.matchPassword(password));
        if (user && (await user.matchPassword(password))) {
            const response = {
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token: generateToken(user._id),
            };
            console.log(response);
            res.json(response);
        } else {
            res.status(401);
            throw new Error("Invalid UserName or Password");
        }
    }catch (error){
        console.error("LOGIN error: ", error);
        res.status(500).send("internal server Fehler");
    }
};

// Registration
export const registerController = async (req, res) => {
    const { name, email, password } = req.body;

    // check for all fields
    if (!name || !email || !password) {
        res.send(400);
        throw Error("All necessary input fields have not been filled");
    }

    // pre-existing user
    const userExist = await User.findOne({ email });
    if (userExist) {
        // res.send(405);
        throw new Error("User already Exists");
    }

    // userName already Taken
    const userNameExist = await User.findOne({ name });
    if (userNameExist) {
        // res.send(406);
        throw new Error("UserName already taken");
    }
    try{
        // create an entry in the db
        const user = await User.create({ name, email, password });
        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token: generateToken(user._id),
            });
        } else {
            res.status(400);
            throw new Error("Registration Error");
        }
    }catch (error){
        console.error("LOGIN error: ", error);
        res.status(500).send("internal server Fehler");
    }
};


export const fetchAllUsersController=async(req,res)=>{
    try {

        const keyword = req.query.search ? {
            $or: [
                {name: {$regex: req.query.search, $options: "i"}},
                {email: {$regex: req.query.search, $options: "i"}},
            ],
        } : {};

        /* const users = await User.find(keyword).find({
             _id: {$ne: req.user._id},
         });
         res.send(users);
     }catch (error){
         console.error("fehler beim abrufen der Benutzer. Fehler: ", error);
         res.status(500).send("internal Server error!");
     }
 };*/
            const UserIdLoggedInUser = req.user._id;
            const users = await User.find({
                ...keyword,
                _id: {$ne: UserIdLoggedInUser}
            });
            res.send(users);
        }catch(error)   {
            console.error("Fehler beim Abrufen der Benutzer: ", error);
            res.status(500).send("internal server Fehler");
        }
    };

