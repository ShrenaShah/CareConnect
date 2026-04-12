const mongoose = require('mongoose')
const dns = require('dns')

// Workaround for ISP DNS issues (e.g. Airtel/Jio) that fail to resolve SRV records
dns.setServers(['8.8.8.8', '8.8.4.4'])

const connectDB = async ()=> {
  try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')
  }catch(err){
    console.error(err)
    process.exit(1)
  }
}

module.exports = connectDB

