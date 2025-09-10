// require("dotenv").config();
// const { Sequelize } = require("sequelize");

// const sequelizeConfig = new Sequelize({
//   port: process.env.DBPORT,
//   host: process.env.HOST,
//   username: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DATABASE,
//   dialect: "postgres",
// });

// module.exports = sequelizeConfig;



require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  port: process.env.DBPORT,
  host: process.env.HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DATABASE,
  dialect: "postgres",
  // Add these for better error handling
  retry: {
    max: 3,
    timeout: 30000,
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

// Test connection on startup
sequelize
  .authenticate()
  .then(() => console.log("Database connection established"))
  .catch((err) => console.error("Database connection error:", err));

module.exports = sequelize; // Export the instance directly
