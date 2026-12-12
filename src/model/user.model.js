const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    role:{
        type: String,
        enum: ["User","artist"],// 2 types
        default: "User",
    }
})

const userModel = mongoose.model("user",userSchema)

modeule.exports = userModel;