const { use } = require("react");
const { User } = require("../models/user.model")
const bcrypt = require('bcrypt')

// get current user
const getCurrentUser = async (req,res)=>{
    try {
        // step 1: get the userId from the middleware
        const userId = req.userId
       
        // step 2: find the user
        const user = await User.findById(userId).select('-passsword');

        // step 3: if user is not found, return response.
        if(!user){
            return res.status(404).json({message:"user not found"})
        }

        // step 4: return user reponse.
        return res.status(200).json({message:"user found",data:user,success:true})

    } catch (error) {
        
        return res.status(500).json({message:"error in fetching user",success:false})
    }
}



// get all users
const getAllUsers = async (req,res)=>{
    try {
        // step 1: get the page number from query params.
        const page = Number(req.query.page) || 1;
        const limit = 10;
        const skip = (page - 1) * limit;

        // step 2: find all users with limit
        const users = await User.find()
        .select("-password")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

        // step 3: count total users
        const totalUsers = await User.countDocuments();

        // step 4: return the response.
        res.status(200).json({
            page,
            totalPages: Math.ceil(totalUsers / limit),
            totalUsers,
            users,
        });

    } catch (error) {
        return res.status(500).json({message:"internal server error"})
    }
}

// activate user
const activateUser = async (req,res)=>{
    try {
        // step 1: find the user and update status
        //const userId = req.user.userId
        
        const user = await User.findByIdAndUpdate(
            req.params.id,
            {Status:"active"},
            {new:true}
        ).select('-password');

        // step 2: check the user exists or not.
        if(!user){
            return res.status(400).json({message:"user not found"})
        }

        // step 3: return response
        return res.status(200).json({message:"user activated succesfully",user})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}

// deactivate user
const deactivateUser = async (req,res)=>{
     try {
        // step 1: find the user and update status
        const user = await User.findByIdAndUpdate(
            req.params.id,
            {Status:"inactive"},
            {new:true}
        ).select('-password');

        // step 2: check the user exists or not.
        if(!user){
            return res.status(400).json({message:"user not found"})
        }

        // step 3: return response
        return res.status(200).json({message:"user deactivated succesfully",user})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}

//update user

const updateUser = async (req,res)=>{
    try {
        // step 1: get data from body.
        const userId = req.userId;
        const {fullName,email} = req.body;

        // step 2: store the details in updates object.
        let updates = {};

        if(fullName)  updates.fullName = fullName;
        if(email) updates.email = email;

        // step 3: update the user
        const user = await User.findByIdAndUpdate(
            userId,
            updates,
            {new:true}
        ).select('-password')

        // step 4: return the response.
        return res.status(200).json({message:"updated succesfully",user})
    } catch (error) {
        return res.status(500).json({message:"internal server error."})
    }
}
 

const updatePassword = async (req,res)=>{
    try {
        const {currentPassword,newPassword} = req.body;

        if(!currentPassword || !newPassword){
            return req.status(400).json({message:"all feilds are required."})
        }
        const user = await User.findById(req.userId);
        console.log(user)
        const isMatch = await bcrypt.compare(currentPassword,user.password);
        if(!isMatch){
            return res.status(401).json({ message: "Current password is incorrect" });
        }

        user.password = await bcrypt.hash(newPassword,10)
        await user.save()

         res.status(200).json({ message: "Password changed successfully" });

    } catch (error) {
        res.status(500).json({message:"internal server error."})
    }
}



module.exports={getCurrentUser, getAllUsers,activateUser,deactivateUser,updateUser,updatePassword}