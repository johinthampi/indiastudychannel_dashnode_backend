const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CourseType = sequelizeConfig.define("CourseType", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  CourseType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  timestamps: false,
  freezeTableName: true,
});

module.exports = CourseType;