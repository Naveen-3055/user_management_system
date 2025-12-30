const mongoose = require('mongoose');
const { trim } = require('validator');

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user"
    },
    Status:{
        type:String,
        enum:["active","inactive"],
        default:"active"
    },
    lastLogin:{
        type:Date,
        default:null
    }
},{timestamps:true})

const User = mongoose.model('User',userSchema);

module.exports = {User}