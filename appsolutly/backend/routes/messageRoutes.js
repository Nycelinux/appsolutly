import express from "express";
import {allMessages, sendMessage} from "../controller/messageController.js";
import protect from "../extraAuthorizationMiddleware.js";

const router = express.Router();

router.route("/:chatId").get(protect, allMessages);
router.route("/:chatId/send").post(protect, sendMessage);

export default router;