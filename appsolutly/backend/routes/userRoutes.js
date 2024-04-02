import express from 'express';
import {loginController, registerController, fetchAllUsersController,} from '../controller/userController.js';
import protect from "../extraAuthorizationMiddleware.js";

const router = express.Router();

router.post("/login", loginController);
router.post("/signup", registerController);
router.get("/fetchUsers", protect, fetchAllUsersController);

router.get('/fetchUsers', protect, fetchAllUsersController);

export default router;