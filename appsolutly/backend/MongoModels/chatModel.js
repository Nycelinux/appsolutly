const mongoose=require("mongoose");
const {type} = require("@testing-library/user-event/dist/type");

const chatModel=mongoose.Schema({
    chatName:{type:String},
    isChatGroup:{type:Boolean},
    users:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    latestMessage:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Message"
    },
    groupAdministrator:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},
{
    timeStamp:true,
});

const Chat=mongoose.Model("Chat",chatModel);
module.exports=Chat;