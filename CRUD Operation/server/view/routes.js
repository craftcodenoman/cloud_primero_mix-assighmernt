import express from "express";
import {
  getAllEmp,
  addEmp,
  updateEmp,
  deleteEmp,
} from "../server/controller/userController.js";

const router = express.Router();


router.get("/getAll", getAllEmp);
router.post("/addEmp", addEmp);
router.put("/emp/:empid", updateEmp);
router.delete("/emp/:empid", deleteEmp);

export default router;
