const Issue = require('../models/Issue')
const { uploadToCloudinary } = require('../utils/cloudinary')

exports.getUserIssues = async (req,res) => {
  try{
    const { page = 1, limit = 10 } = req.query
    const skip = (page - 1) * limit
    
    const issues = await Issue.find({ user: req.user._id })
      .populate('user','name email city avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
    
    const total = await Issue.countDocuments({ user: req.user._id })
    
    return res.json({
      issues,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    })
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
    if(req.file) imageUrl = await uploadToCloudinary(req.file.buffer)
    const issue = await Issue.create({ title, category, description, contact, image: imageUrl, user: req.user._id })
    return res.status(201).json(issue)
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getIssues = async (req,res) => {
  try{
    const { category, search, sort, page = 1, limit = 10 } = req.query
    let filter = {}
    if(category) filter.category = category
    if(search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }]
    
    let sortOptions = { createdAt: -1 }
    if(sort === 'most-upvoted') sortOptions = { upvotesCount: -1 }
    
    const skip = (page - 1) * limit
    
    // Using aggregate to add upvotesCount field if sorting by upvotes
    let issues;
    if (sort === 'most-upvoted') {
      issues = await Issue.aggregate([
        { $match: filter },
        { $addFields: { upvotesCount: { $size: { $ifNull: ["$upvotes", []] } } } },
        { $sort: sortOptions },
        { $skip: skip },
        { $limit: parseInt(limit) },
        {
          $lookup: {
            from: 'users',
            localField: 'user',
            foreignField: '_id',
            as: 'user'
          }
        },
        { $unwind: '$user' },
        { $project: { 'user.password': 0 } }
      ])
    } else {
      issues = await Issue.find(filter)
        .populate('user','name email city avatar')
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
    }

    const total = await Issue.countDocuments(filter)
    
    return res.json({
      issues,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    })
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.toggleUpvote = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    const index = issue.upvotes.indexOf(req.user._id);
    if (index === -1) {
      issue.upvotes.push(req.user._id);
    } else {
      issue.upvotes.splice(index, 1);
    }

    await issue.save();
    return res.json({ upvotes: issue.upvotes });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: 'Status is required' });

    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    // Only creator or admin can update status
    const isCreator = issue.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isCreator && !isAdmin) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    issue.status = status;
    await issue.save();
    return res.json(issue);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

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
      issue.image = await uploadToCloudinary(req.file.buffer)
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
