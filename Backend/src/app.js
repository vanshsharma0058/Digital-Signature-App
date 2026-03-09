import express from 'express';
import userRouter from './Routes/auth.route.js';
import cookieparser from "cookie-parser"
import fileRouter from './Routes/file.route.js';
import fetchRouter from './Routes/fetch.route.js';
import signatureRouter from './Routes/signature.route.js';
import cors from 'cors';
const app=express()

app.use(express.json())
app.use(cookieparser())
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use("/api/auth",userRouter)
app.use("/api/file",fileRouter)
app.use("/api/fetch",fetchRouter)
app.use("/api/signature",signatureRouter)
export default app