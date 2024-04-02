import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import validator from 'validator';
import Chat from "./chatModel.js";


const schema = mongoose.Schema;

const userSchema = new schema({
        name: {
            type: String,
            requried: true,
        },
        email: {
            type: String,
            requried: true,
        },
        password: {
            type: String,
            requried: true,
        },
    },
    {
        timeStamp: true,
    }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre("save", async function (next) {
    if (!this.isModified) {
        next();
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);
export default User;