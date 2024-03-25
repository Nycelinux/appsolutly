import mongoose from 'mongoose';
const {Schema}=mongoose;


const categorySchema = new Schema({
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

const Category = mongoose.model('category', categorySchema);
export default Category;