import express from 'express';
import {deleteUser, getUserInfo, loginUser, logoutUser, signupUser, updateUser,} from '../controller/userController.js';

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

export default router;