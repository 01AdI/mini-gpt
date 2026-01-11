const mongoose=require("mongoose");


async function DBConnect(){
    mongoose.connect(process.env.MONGODB_URI);
    
}

module.exports= DBConnect;