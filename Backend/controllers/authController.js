const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const genToken = (id)=> jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

exports.register = async (req,res) => {
  const { name, email, password, city } = req.body
  try{
    if(!name || !email || !password) return res.status(400).json({ message: 'Name, email, and password are required' })
    const exists = await User.findOne({ email })
    if(exists) return res.status(400).json({ message: 'User already exists' })
    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)
    const user = await User.create({ name, email, password: hash, city })
    return res.status(201).json({ 
      token: genToken(user._id), 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        city: user.city, 
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        phone: user.phone
      } 
    })
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.login = async (req,res) => {
  const { email, password } = req.body
  try{
    if(!email || !password) return res.status(400).json({ message: 'Email and password are required' })
    const user = await User.findOne({ email })
    if(!user) return res.status(400).json({ message: 'Invalid credentials' })
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) return res.status(400).json({ message: 'Invalid credentials' })
    return res.json({ 
      token: genToken(user._id), 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        city: user.city, 
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        phone: user.phone 
      } 
    })
  }catch(err){
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}
