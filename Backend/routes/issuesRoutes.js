const express = require('express')
const router = express.Router()
const protect = require('../middleware/auth')
const upload = require('../config/multer')
const { createIssue, getIssues, getIssueById, updateIssue, deleteIssue, getUserIssues, searchByTitle } = require('../controllers/issueController')

router.get('/', getIssues)
router.get('/user/my-posts', protect, getUserIssues)
router.get('/search', searchByTitle)
router.get('/:id', getIssueById)
router.post('/', protect, upload.single('image'), createIssue)
router.put('/:id', protect, upload.single('image'), updateIssue)
router.delete('/:id', protect, deleteIssue)

module.exports = router
