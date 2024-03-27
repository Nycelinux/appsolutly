import {User} from "../MongoModels/userModel.js";
import Category from "../MongoModels/categoryModel.js";
import Post from "../MongoModels/postModel.js";
import Tag from "../MongoModels/tagModel.js";
import jwt from "jsonwebtoken";
import {extractUserIdFromJwtReq} from "../jwtHelper.js";
import {BlacklistJwt} from "../BlacklistedJwtModel.js";
import {validMongooseObjectId,setPagination} from "../validMoongooseObjectId.js";
import express from "express";

// Konstante für die Ablaufdauer des Tokens in Tagen
//const TOKEN_EXPIRATION_DAYS = 5;
// Konstante für das Geheimnis
//const SECRET_KEY = " JngtiAspbng._qwejb2FDW1214w!e3fq";

// Funktion zum Erstellen eines Tokens unter Verwendung der Konstanten
const createToken = (_id) => {
    return jwt.sign({ _id }, process.env.SECRET, {
        expiresIn: process.env.TOKEN_EXPIRATION,
    });
};

/*
Logs in a user by verifying the provided email and password, and returns a JWT token by successful login.
 */
export const loginUser = async (req, res) => {
    const {email, password} = req.body;

    try {
        // verify the email and password
        const user = await User.login(email, password);
        const token = createToken(user._id);

        res.status(200).json({email, token});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

/*
Logs out a user by blacklisting the JWT token used for authentication.
 */
export const logoutUser = async (req, res) => {
    try {
        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);

        // Check if the user ID is valid
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        // Create a new entry in the JWTBlacklist collection to blacklist the token
        await BlacklistJwt.create({token: req.headers.authorization});

        res.status(200).json({message: "successful logout"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

/*
Signs up a new user by creating a new user record and returning a JWT token upon successful signup.
 */
export const signupUser = async (req, res) => {
    const {name, email, password} = req.body;

    try {
        // Create a new user
        const user = await User.signup(name, email, password);
        const token = createToken(user._id);

        res.status(201).json({email, token});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

/*
 * Retrieves the information of authenticated user
 */
export const getUserInfo = async (req, res) => {
    try {
        const userId = await extractUserIdFromJwtReq(req);
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(400).json({error: "no such user"});
        }

        const {name, email, home} = user;

        // check an extraction
        const homeName = home && home.name ? home.name : null;
        const homeLat = home && home.latitude;
        const homeLon = home && home.longitude;

        const response = {
            name,
            email,
            latitude: homeLat,
            longitude: homeLon,
            home: homeName,
        };

        res.status(200).json(response);
    } catch (error) {
        res.status(400).json({error: "error, cause" + error.message});
    }
};

/*
  Deletes the authenticated user and associated data, including posts.
 */
export const deleteUser = async (req, res) => {
    try {
        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);

        // Check if the extracted user ID is valid
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        // Find and delete user using the user ID
        const user = await User.findOneAndDelete({_id: userId});

        // Check if a user with the given ID exists
        if (!user) {
            return res.status(400).json({error: "no such user"});
        }

        // Delete associated data
        await Post.deleteMany({createdBy: userId});
        await Category.deleteMany({createdBy: userId});
        await Tag.deleteMany({createdBy: userId});

        // Extract the email from the user for response
        const {email} = user;

        res.status(200).json({message: "successfully deleted user " + email});
    } catch (error) {
        res.status(400).json({error: "no, cause" + error.message});
    }
};

/*
  Updates the authenticated user information.
 */
export const updateUser = async (req, res) => {
    const {name, email, password, home, latitude, longitude} = req.body;

    try {
        // Extract the user ID from JWT token in request
        const userId = await extractUserIdFromJwtReq(req);

        // Check if the extracted user ID is valid
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        // Define the update object
        let update = {
            _id: userId,
            name,
            email,
            password,
            "home.name": home,
            "home.latitude": latitude,
            "home.longitude": longitude
        };


        // Find and update the user using the user ID
        const user = await User.findOneAndUpdate({_id: userId}, update, {new: true});

        // Check if user with given ID exists
        if (!user) {
            return res.status(400).json({error: "no such user"});
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({error: "error, cause " + error.message});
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

        const users = await User.find(keyword).find({
            _id: {$ne: req.use._id},
        });
        res.send(users);
    }catch (error){
        console.error("fehler beim abrufen der Benutzer. Fehler: ", error);
        res.status(500).send("internal Server error!");
    }
};