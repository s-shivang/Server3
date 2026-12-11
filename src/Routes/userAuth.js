const express = require("express");
const router = express.Router();
const {user} = require("../Models/userschema");
const bcrypt = require("bcrypt");
const validator = require("validator");
const jwt = require("jsonwebtoken");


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
            userName,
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
            msg:error.message + "hiiii"
        })    
    }
});


router.post("/login", async(req, res)=>{
    try {
        const {userName, emailId , password}= req.body;

        if(!userName && !emailId)
            throw new Error("userName and emailId atleast one field is reuired");

        if(!password)
            throw new Error("password is reuired");

        const userFound = await user.findOne({
            $or:[{userName}, {emailId}]
        });

        if(!userFound)
            throw new Error("User not found");

        const matchPassword = await bcrypt.comapre(password, userFound.password);

        if(!matchPassword)
        throw new Error("Invalid Credential");

        const token = jwt.sign({id:userFound._id}, process.env.JWT_secret);

        res
        .status(200)
        .cookies("token", token)
        .json({
            msg:"User login successfully"
        });
       
    } 
    catch (error) {
        res.status(500).json({
            msg:"error.message"
        });    
    }
});















module.exports={userRouter:router};