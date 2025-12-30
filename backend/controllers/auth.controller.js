const { User } = require("../models/user.model");
const validator = require('validator');
const { strongPassword } = require("../utils/passwordValidator");
const bcrypt = require('bcrypt');
const { generateToken, genTokenAdmin } = require("../utils/generate.token");

const register = async (req,res)=>{
    try {
        // step 1: get the data from the body;
        const {fullName,email,password} = req.body;

        // step 2: check the email is already exists.
        const exist_user = await User.findOne({email});
        if(exist_user){
            return res.status(400).json({message:"user already exists..."})
        }

        // step 3: validate the email and password.
         if(!validator.isEmail(email)){
             return res.status(400).json({message:`Enter valid email`})
        }
        if(!password){
            return res.status(400).json({message:"passsword is required."})
        }

        // step 4: check wheather password is strong or not.
        if(!strongPassword(password)){
            return res.status(400).json({message:"Password must be at least 8 characters long and include uppercase,lowercase,number, and special character"})
        }

        // step 5: hash the password for security purpose
        const hashedPassword = await bcrypt.hash(password,10)

        // step 6: create a user model;
        const user = await User.create({
            fullName:fullName,
            email:email,
            password:hashedPassword,
        })


        // step 7: return the user
        return res.status(201).json({message:"new user created", newUser: user, success:true})

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({message:"error in creating the user", success: false})
    }
}

const login = async (req,res)=>{
    try {
        // step 1: get the data from the body
        let {email,password} = req.body

        // step 2: find the user in db
        let user = await User.findOne({email})

        // step 3: if user not present , throw message response.
        if(!user){
             return res.status(400).json({message:`user not found`})
        }

        if(user.Status === "inactive"){
            return res.status(403).json({message:"you have blocked by admin"})
        }

        // step 4: compare the password using bcrypt.
        let isMatch = await bcrypt.compare(password, user.password)
        
        // step 5: check the  password is match or not
        if(!isMatch){
             return res.status(400).json({message:`incorrect password`})
        }

        // step 6: generate the token.
        let token = await generateToken(user._id,user.role)

        // step 7: store the token in cookies
        res.cookie("token",token,{
            httpOnly: true,
            secure: false,
            sameSite : "Strict",
            maxAge: 7*24*60*60*1000
        })

        // return the user 
        res.status(200).json({message:"login successfull", data: user, success:true})
    } catch (error) {
        res.status(500).json({message:`login error : ${error.message}`})
    }
}


const logout = async (req,res)=>{
     try {
        // clear cookie.
        res.clearCookie("token");
        return res.status(200).json({message:"logout succesfully"})
     } catch (error) {
        return res.status(500).json({message:`login error ${error.message}`})
     }
}


const adminLogin = async (req,res)=>{
    try {
        // step 1: get the data from the user
        const {email,password} = req.body;

        // step 2: if email and password are matched -> generate token
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            let token = await genTokenAdmin(email,role="admin");
            res.cookie("token",token,{
                httpOnly:true,
                secure: false,
                sameSite : "Strict",
                maxAge: 7*24*60*60*1000
            })

            let user = {
                email:process.env.ADMIN_EMAIL,
                role:"admin"
            }
            console.log(token)
             return res.status(200).json(user)
        }

        return res.status(400).json({message:"invalid credentials..."})
        
    } catch (error) {
        return res.status(500).json({message:"internval server error",
            error})
    }
}

module.exports = {register,login,logout,adminLogin}
