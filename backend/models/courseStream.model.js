const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CourseStream = sequelizeConfig.define("CourseStream", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  StreamName: DataTypes.STRING,
  Description: DataTypes.TEXT,
  Description2: DataTypes.TEXT,
  Filename: DataTypes.STRING,
  PageTitle: DataTypes.STRING,
  BrowserTitle: DataTypes.STRING,
  MetaKeywords: DataTypes.STRING,
  Summary: DataTypes.TEXT,
  Meta_Title: DataTypes.STRING,
  Meta_Description: DataTypes.STRING,
}, {
  timestamps: false,
  freezeTableName: true,
});

module.exports = CourseStream;