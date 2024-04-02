import jwt from "jsonwebtoken";
import User from "./MongoModels/userModel.js";
import asyncHandler from "express-async-handler";
import {validationResult} from "express-validator";

const protect = asyncHandler(async (req, res, next) => {
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }

    let token;
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.SECRET);
            req.user = await User.findById(decoded.id).select("-password");
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({message:"Not authorized, token failed"});
        }
    }

    if (!token) {
        res.status(401).json({message:"Not authorized, no token"});
    }
});

export default protect;
