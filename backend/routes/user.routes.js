const express = require('express');
const { verifyToken } = require('../middlewares/verifyToken.middleware');
const { getCurrentUser, updateUser, updatePassword } = require('../controllers/user.controller');

const userRouter = express.Router();

// get current user
userRouter.get('/currentuser',verifyToken,getCurrentUser);

// update user

userRouter.put('/updatedetails',verifyToken,updateUser)

// update password
userRouter.put('/change-password',verifyToken,updatePassword)


module.exports = {userRouter}