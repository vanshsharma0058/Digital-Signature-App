import express from "express";
import { login, register, logout } from "../controllers/auth.controller.js";

const userRouter=express.Router()

userRouter.post("/register",register)
userRouter.post("/login",login)
userRouter.get("/logout",logout)
export default userRouter