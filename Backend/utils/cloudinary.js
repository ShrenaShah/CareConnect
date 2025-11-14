const cloudinary = require('cloudinary').v2
const fs = require('fs')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

const uploadToCloudinary = async (filePath) => {
  const res = await cloudinary.uploader.upload(filePath, { folder: 'careconnect' })
  try { fs.unlinkSync(filePath) } catch(e){}
  return res.secure_url
}

module.exports = { uploadToCloudinary }
