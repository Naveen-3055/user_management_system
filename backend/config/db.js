const mongoose = require('mongoose');

const connectDb = async ()=>{
    try {
        //  create connection
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB connected")
    } catch (error) {
        console.log("DB connection error",error)
    }
}

module.exports = {connectDb}