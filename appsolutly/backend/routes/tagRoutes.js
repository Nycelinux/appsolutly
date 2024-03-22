import express from 'express';
import {
    createTag,
    deleteTag,
    getTag,
    getTags,
    updateTag} from '../controller/tagController.js';

const router = express.Router();

// GET all tags
router.get('/', getTags);

// GET a tag
router.get('/:id', getTag);

// POST a new tag
router.post('/', createTag);

// DELETE a tag
router.delete('/:id', deleteTag);

// UPDATE a tag
router.patch('/:id', updateTag);

export default router;