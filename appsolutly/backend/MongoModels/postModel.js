import mongoose from 'mongoose';

const schema=mongoose.Schema;

const PostSchema = new schema({
    postcontent: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        default: null
    },
    tags: [{
        type: String,
        default: []
    }],
    posttitle: {
        type: String,
        required: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    }

}, {timestamps: true});

export const Post = mongoose.model('Post', PostSchema);
