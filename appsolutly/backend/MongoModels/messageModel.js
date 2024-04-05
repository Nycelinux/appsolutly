import mongoose from 'mongoose';
const {Schema}=mongoose;

const messageModel=new Schema(
    {
        sender:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        receiver:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        content:{
          type:String,
          trim:true,
        },
        chat:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Chat"
        },
        timeStamp:{
            type: Date,
            default: Date.now
        }

    });


const Message = mongoose.model('Message', messageModel);
export default Message;