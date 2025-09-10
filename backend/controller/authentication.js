const bcrypt = require('bcrypt');
const User = require('../models/user');

exports.signup = async (req,res) =>{
    try{
    const {name,email,password} = req.body;
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = new User({
        name:name,
        email:email,
        password:hashedPassword,
    })
    await newUser.save();
    console.log("SignUp, User created :",{email});
    return res.status(200).json({message:"user created sucessfully"});
    }catch(err){
    console.error('signUpUser: Error', error.message);
    return res.status(500).json({ error: error.message });
    }
    
}
exports.login = async (req,res) => {
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({message:"User Not found"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message:"Wrong Password"})
        }
        return res.status(200).json({message:"credential Verified"})
    }catch(error){
        console.log('')
    }
}