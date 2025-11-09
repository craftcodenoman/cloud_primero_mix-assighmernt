import express from "express";
import { upload } from "../middleware/multifiles.middleware.js";
import { uploadMultipleFiles } from "../controller/multifiles.controller.js";

const router = express.Router();

router.post("/multi-files-upload", upload.array("files", 10), uploadMultipleFiles);

export default router;
