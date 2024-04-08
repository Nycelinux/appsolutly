import expressAsyncHandler from "express-async-handler";
import Chat from "../MongoModels/chatModel.js";
import User from "../MongoModels/userModel.js";
import Message from "../MongoModels/messageModel.js";

export const allMessages = expressAsyncHandler(async (req, res) => {
    try {
        const messages = await Message.find({ chat: req.params.chatId })
            .populate("sender", "name email")
            .populate("receiver")
            .populate("chat");
        res.json(messages);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

/*export const sendMessage = expressAsyncHandler(async (req, res) => {
    const { content, chatId } = req.body;

    if (!content || !chatId) {
        console.log("Invalid data passed into request");
        return res.sendStatus(400);
    }

    var newMessage = {
        sender: req.user._id,
        content: content,
        chat: chatId,
    };

    try {
        var message = await Message.create(newMessage);

        console.log(message);
        message = await message.populate("sender", "name pic");
        message = await message.populate("chat");
        message = await message.populate("receiver");
        message = await User.populate(message, {
            path: "chat.users",
            select: "name email",
        });

        await Chat.findByIdAndUpdate(req.body.chatId, { latestMessage: message });
        res.json(message);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});
*/

export const sendMessage = async (req, res) => {
    try {
        const { content, chatId } = req.body;
        const newMessage = await Message.create({
            sender: req.user._id,
            content,
            chat: chatId
        });

        // Update the latestMessage field of the chat with the new message
        await Chat.findByIdAndUpdate(chatId, { latestMessage: newMessage._id });

        res.status(201).json(newMessage);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
