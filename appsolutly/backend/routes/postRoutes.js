import express from 'express';
import {
    getPosts,
    getPost,
    createPost,
    deletePost,
    updatePost
} from '../controller/postController.js';

// init router
const router = express.Router();

// GET all posts
router.get('/', getPosts);

// GET a post
router.get('/:id', getPost);

// POST a new post
router.post('/', createPost);

// DELETE a post
router.delete('/:id', deletePost);

// UPDATE a post
router.patch('/:id', updatePost);

export default router;