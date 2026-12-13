const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

async function registerUser(req,res) {
    const {username, email, password, role = "User"} = req.body; 

    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })
    if(isUserAlreadyExists){
        return res.status(409).json({ message:"User already exists"})
    }

    const hash = await bcrypt.hash(password,10)//10 is salt -> salting provide delay 

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
    })
    //jwt.sign() generates token
    const token = jwt.sign({
        id: user._id,
        role: user.role,
    },process.env.JWT_SECRET);

    res.cookie("token",token)

    res.status(201).json({
        message:"User Created Successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    })
}


module.exports = { registerUser }