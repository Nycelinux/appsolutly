import mongoose from 'mongoose';
const {Schema}=mongoose;

const PostSchema = new Schema({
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

const Post = mongoose.model('Post', PostSchema);
export default Post;