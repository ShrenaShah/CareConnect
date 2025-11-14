const Issue = require('../models/Issue')
const { uploadToCloudinary } = require('../utils/cloudinary')

exports.getUserIssues = async (req,res) => {
  try{
    const issues = await Issue.find({ user: req.user._id }).populate('user','name email city').sort({ createdAt: -1 })
    return res.json(issues)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.createIssue = async (req,res) => {
  try{
    const { title, category, description, contact } = req.body
    if(!title || !category || !description || !contact) return res.status(400).json({ message: 'All fields are required' })
    let imageUrl = ''
    if(req.file) imageUrl = await uploadToCloudinary(req.file.path)
    const issue = await Issue.create({ title, category, description, contact, image: imageUrl, user: req.user._id })
    return res.status(201).json(issue)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getIssues = async (req,res) => {
  try{
    const { category, search } = req.query
    let filter = {}
    if(category) filter.category = category
    if(search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }]
    const issues = await Issue.find(filter).populate('user','name email city').sort({ createdAt: -1 })
    return res.json(issues)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Search issues by title only
exports.searchByTitle = async (req, res) => {
  try{
    const { title } = req.query
    if(!title) return res.status(400).json({ message: 'Title query parameter is required' })
    const issues = await Issue.find({ title: { $regex: title, $options: 'i' } }).populate('user','name email city').sort({ createdAt: -1 })
    return res.json(issues)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getIssueById = async (req,res) => {
  try{
    const issue = await Issue.findById(req.params.id).populate('user','name email city')
    if(!issue) return res.status(404).json({ message: 'Issue not found' })
    return res.json(issue)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.updateIssue = async (req,res) => {
  try{
    const issue = await Issue.findById(req.params.id)
    if(!issue) return res.status(404).json({ message: 'Issue not found' })
    if(issue.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' })
    if(req.file){
      issue.image = await uploadToCloudinary(req.file.path)
    }
    issue.title = req.body.title || issue.title
    issue.category = req.body.category || issue.category
    issue.description = req.body.description || issue.description
    issue.contact = req.body.contact || issue.contact
    await issue.save()
    return res.json(issue)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.deleteIssue = async (req,res) => {
  try{
    const issue = await Issue.findById(req.params.id)
    if(!issue) return res.status(404).json({ message: 'Issue not found' })
    if(issue.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' })
    await Issue.findByIdAndDelete(req.params.id)
    return res.json({ message: 'Issue removed' })
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}
