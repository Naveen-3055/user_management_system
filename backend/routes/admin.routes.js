const express = require('express');
const { adminMiddleware, adminOnly } = require('../middlewares/admin.middleware');
const { getAllUsers, activateUser, deactivateUser } = require('../controllers/user.controller');

const adminRouter = express.Router();


// get all users 
adminRouter.get('/users',adminMiddleware,adminOnly,getAllUsers)

// activate user
adminRouter.patch('/user/:id/activate',adminMiddleware,adminOnly,activateUser)

// deactivate user

adminRouter.patch('/user/:id/deactivate',adminMiddleware,adminOnly,deactivateUser
)

module.exports = {adminRouter}