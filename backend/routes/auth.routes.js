const express = require('express');
const { register, login, logout, adminLogin } = require('../controllers/auth.controller');
const { adminMiddleware, adminOnly } = require('../middlewares/admin.middleware');
const { getAllUsers, activateUser, deactivateUser, getMe } = require('../controllers/user.controller');

const authRouter = express.Router();

// signup 
authRouter.post('/signup',register)

// login
authRouter.post('/login',login)

// logout 
authRouter.get('/logout',logout)

// admin login
authRouter.post('/admin',adminLogin)







module.exports = {authRouter}