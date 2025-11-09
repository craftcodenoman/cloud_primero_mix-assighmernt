// // // Option 3: Passing parameters separately (other dialects)
// // Sequelize Documentation
// Without Rich Text
//   import { Sequelize } from "sequelize";
//   import { createUserModel } from "../model/userSchema.js";
//   import { createTodoModel } from "../model/todoSchema.js";


//   const sequelize = new Sequelize("postgres", "postgres", "12345", {
//     host: "localhost",
//     dialect: "postgres",
//   });

//   let UserModel = null;
//   let TodoModel = null
//   const connection = async () => {
//     try {
//       await sequelize.authenticate();
//       console.log(" Connection has been established successfully.");

//       UserModel = await createUserModel(sequelize);
//       TodoModel = await createTodoModel(sequelize);
//       // await sequelize.sync();
//       console.log("Database synced");
//     } catch (error) {
//       console.error(" Unable to connect to the database:", error);
//     }
//   };

//   export { connection, UserModel, TodoModel, sequelize };


// With Rich Text Editor
import { Sequelize } from "sequelize";
import { createTodoModel } from "../model/todoSchema.js";

export const sequelize = new Sequelize("postgres", "postgres", "12345", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

export const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");

    await sequelize.sync({ force: false });
    console.log("Database synchronized successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export const TodoModel = createTodoModel(sequelize);




// //With Rich Text Editor
// import { Sequelize } from "sequelize";
// import { createTodoModel } from "../model/todoSchema.js";
// import { createUserModel } from "../model/userSchema.js";

// // Initialize Sequelize
// export const sequelize = new Sequelize("postgres", "postgres", "12345", {
//   host: "localhost",
//   dialect: "postgres",
//   logging: false,
// });

// // Initialize models at module level
// export const UserModel = createUserModel(sequelize);
// export const TodoModel = createTodoModel(sequelize);

// export const connection = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log("Connection has been established successfully.");

//     await sequelize.sync({ force: false });
//     console.log("Database synchronized successfully.");
//   } catch (error) {
//     console.error("Unable to connect to the database:", error);
//   }
// };

