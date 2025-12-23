import express from "express";
import userModel from "../../models/User/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config()
const router = express.Router()

router.post("/register",async (req,res)=>{
    try {
        let userInput = req.body;
        userInput.password = await bcrypt.hash(userInput.password,10)
        await userModel.insertOne(userInput)
        res.status(201).json({msg:"Registaration successfull"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error});
    }
})

router.post("/login",async (req,res)=>{
    try {
        let {email,password} = req.body;

        let user = await userModel.findOne({email})
        console.log(user);
        if(!user) return res.status(400).json({msg:"No user found"})
            
        let pass = await bcrypt.compare(password,user.password)
        if(!pass) return res.status(400).json({msg:"Invalid credentials"})
        
        let payload = {
            id:user._id,
        }
        let token = jwt.sign(payload,process.env.SEC_KEY,{expiresIn:"1d"})
        res.status(200).json({msg:"Login successfull",token})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error});   
    }
})

export default router;