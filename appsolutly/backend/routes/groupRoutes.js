import express from 'express';
import {
    getGroups,
    getGroup,
    createGroup,
    deleteGroup,
    updateGroup
} from '../controller/groupController.js';

// init router
const router = express.Router();

// GET all posts
router.get('/', getGroups);

// GET a post
router.get('/:id', getGroup);

// POST a new post
router.post('/', createGroup);

// DELETE a post
router.delete('/:id', deleteGroup);

// UPDATE a post
router.patch('/:id', updateGroup);

export default router;