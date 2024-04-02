import Category from '../MongoModels/categoryModel.js';
import Post from "../MongoModels/postModel.js";
import {extractUserIdFromJwtReq} from "../oldJWT/jwtHelper.js";
import {validMongooseObjectId, setPagination} from "../validMoongooseObjectId.js";

//This function retrieves categories based on the user ID

export const getCategories = async (req, res) => {
    try {
        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid ID
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        let categories;

        if (req.query.offset && req.query.limit) {
            // Set the pagination parameters (offset and limit) based on the request
            const {offset, limit} = setPagination(req);

            // Find the categories that match the filters, skip the specified number of items and limit the result
            categories = await Category.find({createdBy: userId}).skip(offset).limit(limit).sort({createdAt: -1});
        } else {
            categories = await Category.find({createdBy: userId}).sort({createdAt: -1});
        }

        res.status(200).json(categories);
    } catch (error) {
        res.status(400).json({error: 'Error occurred: ' + error.message});
    }
};

//This function retrieves a specific category based on the ID

export const getCategory = async (req, res) => {
    try {
        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid ID
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {id} = req.params;
        // Check if the category ID is a valid ID
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        // Find the category that matches the provided ID and the user who created it
        const category = await Category.find({_id: id, createdBy: userId});
        // If no category is found, return a 404 Not Found status with an error message
        if (!category) {
            return res.status(400).json({error: 'No such category'});
        }

        res.status(200).json(category);
    } catch (error) {
        res.status(400).json({error: 'Error occurred: ' + error.message});
    }
};

//This function creates a new category
export const createCategory = async (req, res) => {
    try {
        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid ID
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {identifier} = req.body;
        const categoryExists = await Category.findOne({createdBy: userId, identifier});
        // If a category with the same identifier exists, return a 400 Bad Request status with an error message
        if (categoryExists) {
            return res.status(400).json({error: `Category ${identifier} already exists`});
        }

        const category = await Category.create({identifier, createdBy: userId});

        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

//This function deletes a category for user by id

export const deleteCategory = async (req, res) => {
    try {
        const {id} = req.params;
        // Check if the category ID is a valid ID
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose Object ID
        if (!validMongooseObjectId(userId)) {
            // If the user ID is not valid, return a 400 Bad Request status with an error message
            return res.status(400).json({error: userId});
        }

        // Find the category that matches the provided ID and the user who created it, and delete it
        const category = await Category.findOneAndDelete({_id: id, createdBy: userId});
        // If no category is found or deleted, return a 400 Bad Request status with an error message
        if (!category) {
            return res.status(400).json({error: 'No such category'});
        }

        // Update all posts that belong to the deleted category to remove the category field
        await Post.updateMany({category: category.identifier, createdBy: userId}, {$unset: {category: 1}});

        res.status(200).json({message: 'Successfully deleted'});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

//update a category for user by id

export const updateCategory = async (req, res) => {
    try {
        const {id} = req.params;
        // Check if the category ID is a valid ID
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        // Extract the user ID from the JWT token in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose Object ID
        if (!validMongooseObjectId(userId)) {
            // If the user ID is not valid, return a 400 Bad Request status with an error message
            return res.status(400).json({error: userId});
        }

        const {identifier} = req.body;

        // Check if a category with the same identifier already exists for the user
        const categoryExists = await Category.findOne({createdBy: userId, identifier});
        if (categoryExists) {
            return res.status(400).json({error: `Category ${identifier} already exists`});
        }

        // Find the category that matches the provided ID and the user who created it, and update its identifier
        const category = await Category.findOneAndUpdate({_id: id, createdBy: userId}, {identifier});
        // If no category is found or updated, return a 400 Bad Request status with an error message
        if (!category) {
            return res.status(400).json({error: 'No such category'});
        }

        // Update all posts that belong to the updated category to reflect the new category identifier
        await Post.updateMany({category: category.identifier, createdBy: userId}, {$set: {category: identifier}});

        res.status(200).json({message: `Successfully updated category from ${category.identifier} to ${identifier}`});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};