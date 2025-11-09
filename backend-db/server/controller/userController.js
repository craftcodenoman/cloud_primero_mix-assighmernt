// import { UserModel } from "../postgres/postgres.js";

// import { GiPterodactylus } from "react-icons/gi";

// export const getAllEmp = async (req, res) => {
// try {
//     const users = await UserModel.findAll();
//     if (users.length == 0) {
//     return res.status(200).json({ error: "user not Found" });
//     }

//     return res.status(200).json(users);
// } catch (error) {
//     console.log(error);

//     return res.status(500).json({ error: "internal server error" });
// }
// };

// export const addEmp = async (req, res) => {
// const { name, email, designation, empid } = req.body;
// try {
//     const emp = await UserModel.findOne({ where: { empid: empid } });
//     if (emp == null) {
//     await UserModel.create(req.body);
//     return res.status(201).json({ message: "emp added successfully" });
//     }

//     return res.status(200).json({ message: "already found" });
// } catch (e) {
//     console.log(e);
//     return res.status(500).json({ error: "internal server error" });
// }
// };

// export const updateEmp = async (req, res) => {
// const { empid } = req.params;
// try {
//     const emp = await UserModel.update(req.body, { where: { empid } });

//     if (emp[0] == 0) return res.status(200).json({ message: "emp not found" });

//     return res.status(200).json({ message: "updated successfully" });
// } catch (e) {
//     console.log(e);
//     return res.status(500).json({ error: "internal server error" });
// }
// };

// export const deleteEmp = async (req, res) => {
// const { empid } = req.params;
// try {
//     const emp = await UserModel.destroy({ where: { empid } });
//     if (emp === 0) return res.status(404).json({ message: "emp not found" });
//     return res.status(200).json({ message: "deleted successfully" });
// } catch (e) {
//     console.log(e);
//     return res.status(500).json({ error: "internal server error" });
// }
// };

