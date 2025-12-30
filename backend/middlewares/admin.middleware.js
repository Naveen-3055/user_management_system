

const jwt = require('jsonwebtoken')


const adminMiddleware = async (req,res,next)=>{
    try {
        // step 1: get the token from the cookies.
        let token = req.cookies?.token

        // step 2: check the token is present or not
        if(!token){
            return res.status(400).json({message:"token not found"})
        }

        // step 3: verify the token with present token in cookies
        let verify = await jwt.verify(token, process.env.JWT_SECRET)

        // step 4: check the token is verified or not
        if(!verify){
            return res.status(400).json({message:"token is not verified"})
        }
       console.log(verify)
        req.user = {
            email: verify.email,
            role : verify.role
        }
        console.log(req.user);
        next()
    } catch (error) {
        console.log("isAuth error", error.message)
        return res.status(500).json({message:`isAuth error ${error}`})
    }
}


const adminOnly = async (req,res,next)=>{
    if(req.user.role !== "admin"){
        return res.status(401).json({message:"access denied"})
    }
    next();
}
module.exports = {adminMiddleware,adminOnly}