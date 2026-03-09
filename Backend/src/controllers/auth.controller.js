import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function register(req,res){
const {name,email,password}=req.body

const isUserAlreadyPresent = await User.findOne({email})

if(isUserAlreadyPresent){
    return res.status(409).json({
        message:"User is already present"
    })
}

const hashPassword=await bcrypt.hash(password,10)


const user=await User.create({
    name,email,password:hashPassword
})

const token=jwt.sign(
    {id:user._id},process.env.JWT_SECRET
)

res.cookie("token",token)
return res.status(201).json({
    message:"User is created",
    id:user._id,
    username:user.name,
    email:user.email
})

}

export async function login(req,res) {
    const {email,password}=req.body
    const isUserAvailable=await User.findOne({email})
    if(!isUserAvailable){
        return res.status(404).json({message:"User is not Found"})
    }
   const isPasswordMatch=await bcrypt.compare(password,isUserAvailable.password)

    if(!isPasswordMatch){
        return res.status(401).json({message:"Invalid Credentials"})
    }
    const token=jwt.sign(
        {id:isUserAvailable._id},process.env.JWT_SECRET
    )
    res.cookie("token",token)
    return res.status(200).json({
        message:"Login Successfull",
        id:isUserAvailable._id,
        username:isUserAvailable.name,
        email:isUserAvailable.email
    })
}

export async function logout(req, res) {
    res.clearCookie("token")
    return res.status(200).json({
        message: "Logged out successfully"
    })
}