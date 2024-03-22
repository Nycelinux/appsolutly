import express from 'express';
import {
    createCategory,
    deleteCategory,
    getCategories,
    getCategory,
    updateCategory
} from '../controller/categoryController.js';

const router = express.Router();

// GET all categories
router.get('/', getCategories);

// GET a category
router.get('/:id', getCategory);

// POST a new category
router.post('/', createCategory);

// DELETE a category
router.delete('/:id', deleteCategory);

// UPDATE a category
router.patch('/:id', updateCategory);

export default router;