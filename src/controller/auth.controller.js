const userModel = require("../model/user.model");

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
    const user = await userModel.create({
        username,
        email,
        password,
        role
    })
}