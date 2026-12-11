const express = require("express");
const router = express.Router();
const {user} = require("../Models/userschema");
const bcrypt = require("bcrypt");
const validator = require("validator");


router.post("/signup", async(req, res)=>{
    try {
        const {firstName, lastName, userName, emailId, password} = req.body;
        if(!firstName || !lastName || !userName || !emailId || !password)
             throw new Error("All fields are compulsory");

        if(!validator.isStrongPassword(password))
            throw new Error("Please enter Strong password");

        if(!validator.isEmail(emailId))
            throw new Error("Please enter a valid emailId");

        const hashPassword = await bcrypt.hash(password, 10);
        
        const userData = await user.create({
            firstName,
            lastName,
            emailId,
            password:hashPassword
        });

        res.status(201).json({
            msg:"User signup Successfully",
            userData
        })    
    }
     catch (error) {
        res.status(400).json({
            msg:error.message
        })    
    }
});
















module.exports={userRouter:router};