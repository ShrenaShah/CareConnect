const Comment = require('../models/Comment')
const Issue = require('../models/Issue')

exports.getUserComments = async (req,res) => {
  try{
    const comments = await Comment.find({ user: req.user._id }).populate('postId', 'title').populate('user','name email').sort({ createdAt: -1 })
    return res.json(comments)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error' })
  }
}

exports.addComment = async (req,res) => {
  try{
    const { message } = req.body
    if(!message) return res.status(400).json({ message: 'Comment message is required' })
    const issue = await Issue.findById(req.params.postId)
    if(!issue) return res.status(404).json({ message: 'Issue not found' })
    const comment = await Comment.create({ postId: req.params.postId, user: req.user._id, message })
    return res.status(201).json(comment)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getComments = async (req,res) => {
  try{
    const comments = await Comment.find({ postId: req.params.postId }).populate('user','name email avatar').sort({ createdAt: -1 })
    return res.json(comments)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.updateComment = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    comment.message = message;
    await comment.save();
    return res.json(comment);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await Comment.findByIdAndDelete(req.params.id);
    return res.json({ message: 'Comment deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};
