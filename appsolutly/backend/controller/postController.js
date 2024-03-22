import {Post} from '../MongoModels/postModel';
import mongoose from 'mongoose';
import {Category} from '../MongoModels/categoryModel';
import {Tag} from '../MongoModels/tagModel';
import {extractUserIdFromJwtReq} from '../jwtHelper.js';
import {setPagination, validMongooseObjectId} from "../validMoongooseObjectID.js";
import {generatePostFilters, generatePostSearchFilter} from '../postFilter.js';


// get all posts
export const getPosts = async (req, res) => {
    // query params: category, tags, search
    try {
        // Extract the user ID from the JWT included in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }
//TODO:Change!!!!!!!!!!!!!!!!!!!
        // Generate filters based on the query parameters
        const filters = {
            createdBy: userId,
            ...generatePostFilters(req.query),
            ...generatePostSearchFilter(req.query)
        };
        // Set pagination options (offset and limit) based on the request
        const {offset, limit} = setPagination(req);

        const posts = await Post.find(filters).skip(offset).limit(limit).sort({createdAt: -1});

        res.status(200).json(posts);
    } catch (error) {
        res.status(400).json({error: 'an error occurred, ' + error.message});
    }
};

/*
get post by id for user
 */
export const getPost = async (req, res) => {
    try {
        // Extract user ID from the JWT
        const userId = await extractUserIdFromJwtReq(req);
        // Check if user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {id} = req.params;
        // Check if the post ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        const post = await Post.findOne({_id: id, createdBy: userId});
        // If no post is found, return an error response
        if (!post) {
            return res.status(400).json({error: 'No such entry'});
        }

        res.status(200).json(post);
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};

/*
create new post for user
 */
export const createPost= async (req, res) => {
    try {
        // Extract user ID from the JWT
        const userId = await extractUserIdFromJwtReq(req);
        // Check if user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {posttitle, postcontent, category, tags} = req.body;

        // check required fields
        if (!posttitle || !postcontent || !category) {
            return res.status(400).json({error: `fill out title, content and category of the post`});
        }

        // return error if more than 3 tags
        if (tags.length > 3) {
            return res.status(400).json({error: `no more than 3 tags per post`});
        }
        //  check if category exists for the current user
        if (category) {
            const categoryExists = await Category.findOne({createdBy: userId, identifier: category});
            if (!categoryExists) {
                return res.status(400).json({error: `Category '${category}' doesn't exist`});
            }
        }
        //  check if tags exist for the current user
        if (tags) {
            for (const tag of tags) {
                const tagExists = await Tag.findOne({identifier: tag, createdBy: userId});
                if (!tagExists) {
                    return res.status(400).json({error: `Tag '${tag}' doesn't exist`});
                }
            }
        }


        const post = await Post.create({posttitle, postcontent, category, tags, createdBy: userId});

        res.status(201).json(post);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

/*
delete post for user by id
 */
export const deletePost= async (req, res) => {
    try {
        // Extract user ID from the JWT
        const userId = await extractUserIdFromJwtReq(req);
        // Check if user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {id} = req.params;
        // Check if post ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'invalid ID'});
        }

        const post = await Post.findOneAndDelete({_id: id, createdBy: userId});
        // If no post is found, return an error response
        if (!post) {
            return res.status(400).json({error: 'no such Post'});
        }

        res.status(200).json({message: "successfully deleted Post"});
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};

/*
update post for user by id
 */
export const updatePost = async (req, res) => {
    try {
        const {id} = req.params;
        // Check if the post ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'invalid post id'});
        }

        // Extract user ID from the JWT
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }
        const {posttitle, postcontent,  category, tags} = req.body;

//TODO:Change possible tags per post
        // return error if more than 3 tags
        if (tags.length > 3) {
            return res.status(400).json({error: `no more than 3 tags per post`});
        }


        //  check if category exists for the current user
        if (category) {
            const categoryExists = await Category.findOne({createdBy: userId, identifier: category});
            if (!categoryExists) {
                return res.status(400).json({error: `Category '${category}' doesn't exist`});
            }
        }

        // check if tags exist for the current user
        if (tags) {
            for (const tag of tags) {
                const tagExists = await Tag.findOne({identifier: tag, createdBy: userId});
                if (!tagExists) {
                    return res.status(400).json({error: `Tag '${tag}' doesn't exist`});
                }
            }
        }
//TODO: maybe add like count
        const post = await Post.findOneAndUpdate(
            {_id: id, createdBy: userId},
            {posttitle, postcontent, category, tags},
            {new: true}
        );
        // If no post is found, return an error response
        if (!post) {
            return res.status(400).json({error: 'no such post'});
        }

        res.status(200).json(post);
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};