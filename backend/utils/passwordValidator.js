
// password validator function.
const strongPassword = (password)=>{

    // step 1: regex expression for strong password.
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    // step 2: test the password.
    return strongPasswordRegex.test(password)

}

module.exports={strongPassword}