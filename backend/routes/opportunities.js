const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove, register, getBookmarked } = require('../controllers/opportunityController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/', getAll);
router.get('/user/bookmarked', authMiddleware, getBookmarked);
router.get('/:id', getById);
router.post('/', authMiddleware, adminMiddleware, create);
router.put('/:id', authMiddleware, adminMiddleware, update);
router.delete('/:id', authMiddleware, adminMiddleware, remove);
router.post('/:id/register', authMiddleware, register);

module.exports = router;
