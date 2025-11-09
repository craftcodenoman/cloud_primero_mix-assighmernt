// import { Sequelize } from 'sequelize';
// import { connection} from '/postgres/postgres.js';

// // Option 1: Passing a connection URI
// const sequelize = new Sequelize('sqlite::memory:') // Example for sqlite
// const sequelize = new Sequelize('postgres://user:pass@example.com:5432/dbname') // Example for postgres

// // Option 2: Passing parameters separately (sqlite)
// const sequelize = new Sequelize({
//   dialect: 'sqlite',
//   storage: 'path/to/database.sqlite'
// });

import { Sequelize } from "sequelize";
import { createUserModel } from "../model/userSchema.js";

const sequelize = new Sequelize("database", "username", "password", {
  host: "localhost",
  dialect: "postgres",
});

let UserModel = null;

const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log(" Connection has been established successfully.");

    UserModel = await createUserModel(sequelize);

    await sequelize.sync();
    console.log("Database synced");
  } catch (error) {
    console.error(" Unable to connect to the database:", error);
  }
};

export { connection, UserModel };
