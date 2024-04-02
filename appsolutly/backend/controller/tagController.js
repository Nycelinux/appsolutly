import Tag from '../MongoModels/tagModel.js';
import {extractUserIdFromJwtReq} from "../oldJWT/jwtHelper.js";
import Post from "../MongoModels/postModel.js";
import {validMongooseObjectId, setPagination} from "../validMoongooseObjectId.js";

/*
get all tags for user
 */
export const getTags = async (req, res) => {
    try {
        // Extract the user ID from the JWT included in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        let tags;

        // check for pagination
        if (req.query.offset && req.query.limit) {
            // Set pagination options (offset and limit) based on the request
            const {offset, limit} = setPagination(req);

            tags = await Tag.find({createdBy: userId}).skip(offset).limit(limit).sort({createdAt: -1});
        } else {
            tags = await Tag.find({createdBy: userId}).sort({createdAt: -1});
        }

        res.status(200).json(tags);
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};

/*
get a tag by id for user
 */
export const getTag = async (req, res) => {
    try {
        const {id} = req.params;
        // Check if the tag ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        // Extract the user ID from the JWT included in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const tag = await Tag.findOne({_id: id, createdBy: userId});
        // If no tag is found, return an error response
        if (!tag) {
            return res.status(400).json({error: 'No such tag'});
        }

        res.status(200).json(tag);
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};

/*
create a new tag for user
 */
export const createTag = async (req, res) => {
    try {
        // Extract the user ID from the JWT included in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {identifier} = req.body;

        // Check if the tag already exists for the current user
        const tagExists = await Tag.findOne({createdBy: userId, identifier});
        if (tagExists) {
            return res.status(400).json({error: `tag ${identifier} already exists`});
        }

        const tag = await Tag.create({identifier, createdBy: userId});

        res.status(201).json(tag);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

/*
delete a tag by id for user
 */
export const deleteTag = async (req, res) => {
    try {
        const {id} = req.params;
        // Check if the tag ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        // Extract the user ID from the JWT included in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const tag = await Tag.findOneAndDelete({_id: id, createdBy: userId});
        // If no tag is found, return an error response
        if (!tag) {
            return res.status(400).json({error: 'No such Tag'});
        }

        // Remove the deleted tag identifier from all posts of the user
        await Post.updateMany({createdBy: userId}, {$pull: {tags: tag.identifier}});

        res.status(200).json({message: 'successfully deleted'});
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};

/*
update a tag for user by id
 */
export const updateTag = async (req, res) => {
    try {
        const {id} = req.params;
        // Check if the tag ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(id)) {
            return res.status(400).json({error: 'Invalid ID'});
        }

        // Extract the user ID from the JWT included in the request
        const userId = await extractUserIdFromJwtReq(req);
        // Check if the user ID is a valid Mongoose ObjectId
        if (!validMongooseObjectId(userId)) {
            return res.status(400).json({error: userId});
        }

        const {identifier} = req.body;
        // Check if the updated tag already exists for the current user
        const tagExists = await Tag.findOne({createdBy: userId, identifier});
        if (tagExists) {
            return res.status(400).json({error: `tag ${identifier} already exists`});
        }

        const tag = await Tag.findOneAndUpdate({_id: id}, {identifier});
        // If no tag is found, return an error response
        if (!tag) {
            return res.status(400).json({error: 'No such Tag'});
        }

        // Update the identifier of the tag in all posts of user that have previous identifier
        await Post.updateMany({tags: tag.identifier, createdBy: userId}, {$set: {'tags.$': identifier}});

        res.status(200).json({message: `successfully updated tag from ${tag.identifier} to ${identifier}`});
    } catch (error) {
        res.status(400).json({error: 'error, cause ' + error.message});
    }
};