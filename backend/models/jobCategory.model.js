const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const JobCategory = sequelize.define(
  "JobCategory",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    title: { type: DataTypes.STRING },
    summary: { type: DataTypes.TEXT },
    full_description: { type: DataTypes.TEXT },
    meta_title: { type: DataTypes.STRING },
    meta_description: { type: DataTypes.STRING },
  },
  {
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = JobCategory;
