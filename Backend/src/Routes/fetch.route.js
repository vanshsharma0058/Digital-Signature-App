import express from "express";

import { isAuth } from "../middlewares/auth.middleware.js";
import { getDocument, getDocumentById } from "../controllers/fetch.controller.js";
const fetchRouter = express.Router();

fetchRouter.get("/document", isAuth, getDocument);
fetchRouter.get("/document/:id",isAuth,getDocumentById);
export default fetchRouter;
