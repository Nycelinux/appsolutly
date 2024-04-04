import express from 'express';
import {
    accessChat,
    fetchChats,
    fetchGroups,
    createGroupChat,
    groupExit

} from '../controller/chatController.js';

import protect from "../extraAuthorizationMiddleware.js";

// init router
const router = express.Router();

router.route("/createChat").post(protect, accessChat);
router.route("/getChat").get(protect, fetchChats);
router.route("/createGroup").post(protect, createGroupChat);
router.route("/fetchGroups").get(protect, fetchGroups);
router.route("/groupExit").put(protect, groupExit);

export default router;