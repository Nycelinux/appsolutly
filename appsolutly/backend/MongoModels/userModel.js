import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import validator from 'validator';
import Chat from "./chatModel.js";


const schema = mongoose.Schema;

const userSchema = new schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    home: {
        name: {
            type: String,
            default: null
        },
        latitude: {
            type: Number,
            default: null
        },
        longitude: {
            type: Number,
            default: null
        },
    },

}, {timestamps: true});

/*
 static signup method, Sign up a new user with the provided name, email, and password.
 */
userSchema.statics.signup = async function (name, email, password) {
    // Validation
    if (!name || !email || !password) {
        throw Error('All fields must be filled');
    }
    if (!validator.isEmail(email)) {
        throw Error('Email is not valid');
    }
    if (!validator.isStrongPassword(password)) {
        /*
        Strong password has:
        minLength: 12
        minLowercase: 1
        minUppercase: 1
        minNumbers: 1
        minSymbols: 1
         */
        throw Error('Password is not strong enough');
    }

    // Check if email already exists
    const exists = await this.findOne({email});
    if (exists) {
        throw Error('Email is already in use');
    }

    // Generate a salt and hash the password
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // Create the new user with hashed password
    return await this.create({name, email, password: hash});
};

/* executed before findOneAndUpdate operation, hashes the password if it is being updated and validates its strength
 and validates the email too
 */
userSchema.pre("findOneAndUpdate", async function (next) {
    const update = this.getUpdate();
    const {password, email, _id} = update;

    // check if email is valid
    if (email) {
        if (!validator.isEmail(email)) {
            throw Error('Email is not valid');
        }
        const user = await User.findOne({email});
        if (user) {
            throw Error('Email is already in use');
        }
    }

    // Check if the password is being updated
    if (password) {
        // Validate password strength
        if (!validator.isStrongPassword(password)) {
            throw Error("Password is not strong enough");
        }

        // check if new password is different from the old password
        const user = await User.findOne({_id});
        const match = await bcrypt.compare(password, user.password);
        if (match) {
            throw Error('new password cant be old password');
        }

        // Generate salt and hash the password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Update the password with the hash
        update.password = hash;
    }
    next();
});

//static login method
userSchema.statics.login = async function (email, password) {
    // Check if the email and password fields are filled
    if (!email || !password) {
        throw Error('All fields must be filled');
    }

    // Check if a user with the provided email exists
    const user = await this.findOne({email});
    if (!user) {
        throw Error('Incorrect email or password');
    }

    // Compare the provided password with the stored password hash
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        throw Error('Incorrect password or mail');
    }

    // Return the authenticated user
    return user;
};

const User = mongoose.model('User', userSchema);
export default User;