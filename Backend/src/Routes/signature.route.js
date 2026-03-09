import express from "express";
import { isAuth } from "../middlewares/auth.middleware.js";
import { addSignature, finalizeSignature } from "../controllers/signature.controller.js";

const signatureRouter = express.Router();

signatureRouter.post("/", isAuth, addSignature);
signatureRouter.post("/finalize/:documentId", isAuth, finalizeSignature);

export default signatureRouter;
