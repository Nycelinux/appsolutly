import mongoose from 'mongoose';

const schema = mongoose.Schema;

const categorySchema = new schema({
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

export const Category = mongoose.model('category', categorySchema);