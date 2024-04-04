import express from 'express';
import {deleteUser, getUserInfo, loginUser, logoutUser, signupUser, updateUser,fetchAllUsersController} from '../controller/userController.js';
import protect from "../extraAuthorizationMiddleware.js";

const router = express.Router();

// Route for user login
router.post('/login', loginUser);

// Route for user signup
router.post('/signup', signupUser);

// Route for getting user information
router.get('/', getUserInfo);

// Route for deleting user
router.delete('/', deleteUser);

// Route for updating user information
router.patch('/', updateUser);

// Route for user logout
router.post('/logout', logoutUser);

router.get('/fetchUsers', fetchAllUsersController);//hier war protect drin!!!

export default router;