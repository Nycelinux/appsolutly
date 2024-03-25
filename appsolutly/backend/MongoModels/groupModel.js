const mongoose=require("mongoose");

const groupModel=mongoose.Schema({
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

const Group=mongoose.Model("Group",groupModel);
module.exports=Message;