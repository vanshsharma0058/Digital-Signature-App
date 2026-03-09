import express from "express";
import multer from "multer";
import { isAuth } from "../middlewares/auth.middleware.js";
import { uploadDocument } from "../controllers/upload.controller.js";

const fileRouter = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

fileRouter.post("/upload", isAuth, upload.single("file"), uploadDocument);

export default fileRouter;
