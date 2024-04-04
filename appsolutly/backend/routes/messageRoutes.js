import express from "express";
import {allMessages, sendMessage} from "../controller/messageController.js";
import protect  from "../extraAuthorizationMiddleware.js";

const router = express.Router();

router.get("/:chatId",protect, allMessages);
router.post("/", protect, sendMessage);

export default router;