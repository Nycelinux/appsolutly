import mongoose from "mongoose";
const {Schema}=mongoose;

const groupSchema=new Schema({
        groupName:{
            type:String,
            required:true
        },
        users:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }],
        groupAdmin:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
    },
    {
        timeStamp:true,
    });

const Group=mongoose.model("Group",groupSchema);
export default Group;