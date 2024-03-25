import mongoose from 'mongoose';
const {Schema}=mongoose;


const tagSchema = new Schema({
    identifier: {
        type: String,
        required: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'user'
    }
}, {timestamps: true});

const Tag = mongoose.model('tag', tagSchema);
export default Tag;