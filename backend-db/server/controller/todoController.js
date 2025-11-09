// // Without Rich Text Editor
// import { TodoModel } from "../postgres/postgres.js";

// import TodoModel from "../model/todoSchema.js";



// export const getAllTodo = async (req, res) => {
//   try {
//     const todoList = await TodoModel.findAll();
//     if (todoList.length == 0) {
//       return res.status(200).json({ error: "Todo list not Found" });
//     }

//     return res.status(200).json(todoList);
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({ error: "internal server error" });
//   }
// };

// export const addTodo = async (req, res) => {
//   console.log("this is the req body", req.body);
//   const { name } = req.body;
//   console.log("this is the name", name);
//   try {

//     await TodoModel.create({ name });
//     return res.status(201).json({ message: "todo added successfully" });

//   } catch (e) {
//     console.log(e);
//     return res.status(500).json({ error: "internal server error" });
//   }
// };


// export const updateTodo = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const [updatedCount, updatedRows] = await TodoModel.update(
//       req.body,
//       { where: { id }, returning: true }
//     );

//     if (updatedCount === 0) {
//       return res.status(404).json({ message: "todo not found" });
//     }

//     return res.status(200).json({
//       message: "updated successfully",
//       todo: updatedRows[0]
//     });
//   } catch (e) {
//     console.error(e);
//     return res.status(500).json({ error: "internal server error" });
//   }
// };

// export const deleteTodo = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const todo = await TodoModel.destroy({ where: { id } });
//     if (todo === 0) return res.status(404).json({ message: "todo not found" });
//     return res.status(200).json({ message: "deleted successfully" });
//   } catch (e) {
//     console.log(e);
//     return res.status(500).json({ error: "internal server error" });
//   }
// };




// With RichText Editor
// backend/controller/todoController.js

import { sequelize, TodoModel } from "../postgres/postgres.js"; 

// Get all todos
export const getAllTodos = async (req, res) => {
  try {
    const todos = await TodoModel.findAll();
    res.status(200).json(todos);
  } catch (error) {
    console.error("Error fetching todos:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Add todo
export const addTodo = async (req, res) => {
  try {
    console.log("Request Body:", req.body);
    const { name, details } = req.body;

    const todo = await TodoModel.create({ name, details, status: false });
    res.status(201).json(todo);
  } catch (error) {
    console.error("Error creating todo:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Update todo
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, details, status } = req.body;

    const todo = await TodoModel.findByPk(id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    if (name !== undefined) todo.name = name;
    if (details !== undefined) todo.details = details;
    if (status !== undefined) todo.status = status;

    await todo.save();
    res.status(200).json(todo);
  } catch (error) {
    console.error("Error updating todo:", error);
    res.status(500).json({ message: "Failed to update todo" });
  }
};

// Delete todo
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await TodoModel.findByPk(id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    await todo.destroy();
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("Error deleting todo:", error);
    res.status(500).json({ message: "Failed to delete todo" });
  }
};






















