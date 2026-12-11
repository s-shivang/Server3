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


router.post("/login", async(req, res)=>{
    try {
        const {userName, emailId, password} = req.body;

        if(!userName && !emailId)
            throw new Error("userName and emailid at least one field is required");

        if(!password)
            throw new Error("Please enter the password");

        const UserExist = await user.findOne({
            $or:[{userName}, {emailId}]
        });

        if(!userExist)
            throw new Error("No user found");

        const correctPassword = await bcrypt.compare(password, hashPassword);
        
        if(!correctPassword)
            throw new Error("Invalid Credentials");

        res.status(201).json({
            msg:"USer loggin Successfully "
        })
        
    } catch (error) {
        res.status(500).json({
            msg:error.message
        })    
    }
})















module.exports={userRouter:router};