export const BaseUri = () => {
    const {IS_DEV, DEV_BASE_URI, PRO_BASE_URI} = process.env;

    // base uri depending on dev state
    return IS_DEV ? DEV_BASE_URI : PRO_BASE_URI;
};


//used in server.js
export const DbUri = () => {
    const {IS_DEV, DEV_MONGO_URI, PRO_MONGO_URI} = process.env;
    //mongo uri depending on dev state
    return IS_DEV ? DEV_MONGO_URI : PRO_MONGO_URI;
};