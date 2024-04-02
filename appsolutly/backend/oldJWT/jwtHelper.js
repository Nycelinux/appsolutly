import jwt from 'jsonwebtoken';
import {BlacklistJwt} from "./BlacklistedJwtModel.js";


/*Extracts  user ID from the JWT in the request header.
 return user ID as string if the token is valid, else an error message.
 */
export const extractUserIdFromJwtReq = async (req) => {
    try {
        // Check if the 'Authorization' header is present in the request.
        if (!req.headers['authorization']) {
            return 'missing authorization in request header';
        }
        // Retrieve the token from the 'Authorization' header.
        const authToken = req.headers.authorization;

        // Check if the token is blacklisted (expired).
        const blacklistedToken = await BlacklistJwt.findOne({token: authToken});
        if (blacklistedToken) {
            return 'token is expired';
        }

        // Extract the JWT from the token by removing the 'Bearer ' prefix.
        const token = authToken.split(' ')[1];
        // Verify the token and decode its payload to retrieve the user ID.
        const decodedToken = await jwt.verify(token, process.env.SECRET);

        return decodedToken._id;
    } catch (error) {
        return 'token is invalid';
    }
};



//Deletes expired entries from the JWT blacklist (interval)
const deleteExpiredBlacklistJWTs = () => {
    setInterval(async () => {
        try {
            // Find + delete expired entries from the JWTBlacklist model.
            const expiredBlacklistEntry = await BlacklistJwt.deleteMany({expirationDate: {$lte: new Date()}});

            // Log the number of deleted expired entries.
            console.log(`Deleted ${expiredBlacklistEntry.deletedCount} expired entries from the blacklist.`);
        } catch (error) {
            console.error('An error occurred while deleting expired entries:', error);
        }
    }, 60 * 60 * 1000); // interval 60 minutes
};

deleteExpiredBlacklistJWTs();

