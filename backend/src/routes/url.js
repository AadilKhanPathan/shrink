import { Router } from "express";
import { handleGenerateShortId } from "../controllers/url.controller.js";

const urlRouter = Router()

// api: api/url
urlRouter.post("/")