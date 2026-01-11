const { Schema, mongoose } = require("mongoose");
const SingIN_logIN=require("./User");

const custom_scheme=new Schema(
    {
        userId: {
        // This is the "Pro" way to link collections
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'SingIN_logIN', // Refers to the "User" model we created above
        required: true
        },
        conversationId: { 
            type: Number, 
            required: true,
        },
        title: { 
            type: String, 
            default: "New Chat"
        },
        history:[
            {
                role:{
                    type:String,
                    enum: ['user', 'model'], 
                    required: true, 
                },
                parts:[
                    {
                        text:{type:String,},
                        functionCall: { type: Object },
                        functionResponse: { type: Object }
                    }
                ]
            }
        ]
    },
    { timestamps: true }
)

custom_scheme.index({ userId: 1, conversationId: 1 }, { unique: true });

const User=mongoose.model("mini-gpt",custom_scheme);

User.collection.dropIndex("userId_1").then(() => {
    console.log("Successfully dropped the old 'UserId_1' index.");
}).catch((err) => {
    // We ignore the error if the index doesn't exist
    if (err.codeName !== 'IndexNotFound') {
        console.log("Note: Old index UserId_1 not found or already deleted.");
    }
});

module.exports=User;