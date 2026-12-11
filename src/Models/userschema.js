const mongoose = require("mongoose");
const validator = require("validator");




const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        trim:true,
        minLength:1,
        maxLength:20
    },

    lastName:{
         type:String,
        required:true,
        trim:true,
        minLength:1,
        maxLength:20
    },

    // userName:{
    //      type:String,
    //     required:true,
    //     trim:true,
    //     minLength:5,
    //     maxLength:20

    // },

    userName : {
        type : String,
        required : true,
        trim : true

    },

    emailId:{
        type:String,
        validate:{
            msg:"{VALUE} is not a valid emailId",
            validator:(info)=>{
                return validator.isEmail(info);
             }
        }
    }, 

    password:{
        type:String,
        validate:[
            (info)=>{
                return validator.isStrongPassword(info);
            },
            "{VALUE} is not a strong password",
        ]
    }
});


const user = mongoose.model("user", userSchema);

module.exports={user};