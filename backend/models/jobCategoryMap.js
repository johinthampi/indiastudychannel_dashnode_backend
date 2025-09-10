const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const JobCategoryMap = sequelize.define(
  "JobCategoryMap",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    job_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Job", // Make sure this matches your actual table name
        key: "id",
      },
      onDelete: "CASCADE", // Optional: delete mapping if job is deleted
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "JobCategories", // Make sure this matches your actual table name
        key: "id",
      },
      onDelete: "CASCADE", // Optional: delete mapping if category is deleted
    },
  },
  {
    timestamps: true,
    freezeTableName: true,
    tableName: "JobCategoryMap", // Explicit table name
  }
);

module.exports = JobCategoryMap;
