const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true,
        trim: true,
        lowercase: true
    },
    password: { 
        type: String, 
        required: true 
    }
}, { timestamps: true });

const SingIN_logIN = mongoose.model("UserAccount", userSchema);

module.exports=SingIN_logIN;