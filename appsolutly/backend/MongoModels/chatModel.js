import mongoose from 'mongoose';
const {Schema}=mongoose;

const chatSchema=new Schema({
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

const Chat = mongoose.model('Chat', chatSchema);
export default Chat;