import express from 'express';
import {
    accessChat,
    fetchChats,
    fetchGroups,
    createGroupChat,
    groupExit

} from '../controller/chatController.js';

// init router
const router = express.Router();

router.route("/").post(accessChat);
router.route("/").get(fetchChats);
router.route("/createGroup").post(createGroupChat);
router.route("/fetchGroups").get(fetchGroups);
router.route("/groupExit").put(groupExit);

export default router;