import mongoose from "mongoose";

/*get pagination values from request
 with parameter req to extract respective query params
 returns {{offset: number, limit: number}} pagination values
 */
    export const setPagination = (req) => {
    let {offset, limit} = req.query;

    // Check if offset is not provided, set it to 0 by default
    if (!offset) {
        offset = 0;
    }

    // Check if limit is not provided, set it to 10 by default
    if (!limit) {
        limit = 10;
    }

    return {offset, limit};
};

/*check for valid mongo object id with parameter id
 returns {boolean} if it's a valid mongoose id*/
    export const validMongooseObjectId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};




