const jwt = require('jsonwebtoken')

// generate token 
const generateToken = async (userId,role)=>{
    try {
        // token generated.
        const token = await jwt.sign({userId,role},process.env.JWT_SECRET,
            {expiresIn:"3d"})
        console.log(token)
        return token;
    } catch (error) {
        console.log(error.message);
    }
}
// generate token for admin
 const genTokenAdmin = async (email,role)=>{
    try {
        let token = await jwt.sign({email,role}, process.env.JWT_SECRET, {expiresIn:"7d"} )
        return token
    } catch (error) {
        console.log("error",error);
    }
}

module.exports = {generateToken,genTokenAdmin}