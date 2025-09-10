const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CourseLevel = sequelizeConfig.define("CourseLevel", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  Course_Level_Name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  Is_Active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: false,
  freezeTableName: true,
});

module.exports = CourseLevel;