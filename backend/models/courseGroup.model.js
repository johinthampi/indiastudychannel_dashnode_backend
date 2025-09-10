const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CourseGroup = sequelizeConfig.define("CourseGroup", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  Group_Name: DataTypes.STRING,
  Description: DataTypes.TEXT,
  Description2: DataTypes.TEXT,
  Filename: DataTypes.STRING,
  PageTitle: DataTypes.STRING,
  Meta_Title: DataTypes.STRING,
  Meta_Description: DataTypes.STRING,
  Meta_Keywords: DataTypes.STRING,
  Summary: DataTypes.TEXT
}, {
  timestamps: false,
  freezeTableName: true,
});

module.exports = CourseGroup;