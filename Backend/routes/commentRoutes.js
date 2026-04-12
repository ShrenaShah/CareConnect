const express = require('express')
const router = express.Router()
const protect = require('../middleware/auth')
const { addComment, getComments, getUserComments, updateComment, deleteComment } = require('../controllers/commentController')

router.get('/user/my-comments', protect, getUserComments)
router.get('/:postId', getComments)
router.post('/:postId', protect, addComment)
router.put('/:id', protect, updateComment)
router.delete('/:id', protect, deleteComment)

module.exports = router
