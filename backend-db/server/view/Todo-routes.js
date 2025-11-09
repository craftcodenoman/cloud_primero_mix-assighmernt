import express from "express";
// view/Todo-routes.js - Add middleware

import {
  addTodo,
  deleteTodo,
  getAllTodos,
  updateTodo,
} from "../controller/todoController.js";

const router = express.Router();

router.get("/getAll", getAllTodos);
router.post("/addTodo", addTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;





