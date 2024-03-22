import mongoose from 'mongoose';

const blacklistJwtSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true,
    },
    expirationDate: {
        type: Date
    },
});

// add expirationDate before blacklistJWT creation
blacklistJwtSchema.pre('create', function (next) {
    // Retrieve the TOKEN_EXPIRATION value from the environment variables and remove the last character (d)
    const expirationDaysString = process.env.TOKEN_EXPIRATION.slice(0, -1);

    const expirationDays = parseInt(expirationDaysString);
    const expirationDate = new Date();
    // Add the expiration days to the current date to calculate the maximum expiration date of a fresh token
    expirationDate.setDate(expirationDate.getDate() + expirationDays);
    this.expirationDate = expirationDate;

    next();
});

export const BlacklistJwt = mongoose.model('blacklistJwt', blacklistJwtSchema);