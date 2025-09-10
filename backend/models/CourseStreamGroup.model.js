// courseStreamGroup.model.js
const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CourseStreamGroup = sequelizeConfig.define("CourseStreamGroup", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  CourseStreamId: {
    type: DataTypes.INTEGER,
    references: {
      model: "CourseStream",
      key: "id",
    },
  },
  CourseGroupId: {
    type: DataTypes.INTEGER,
    references: {
      model: "CourseGroup",
      key: "id",
    },
  },
}, {
  timestamps: false,
  freezeTableName: true,
});

module.exports = CourseStreamGroup;