// models/CourseCollege.js
const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CourseCollege = sequelizeConfig.define("CourseCollege", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  CourseId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Course',
      key: 'id',
    },
  },
  CollegeId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'College',
      key: 'id',
    },
  },
  CourseStreamId: {
    type: DataTypes.INTEGER,
    references: {
      model: "CourseStream",
      key: "id",
    },
  },
}, {
  timestamps: true,
  freezeTableName: true,
});

module.exports = CourseCollege;