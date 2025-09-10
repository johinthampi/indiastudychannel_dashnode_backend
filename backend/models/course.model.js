const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Course = sequelizeConfig.define("Course", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  CourseStreamId: DataTypes.INTEGER,
  Course_Group_Id: DataTypes.INTEGER,
  Course_Category_Id: DataTypes.INTEGER,
  Course_Category_Id2: DataTypes.INTEGER,
    Course_Level_Id: DataTypes.INTEGER,
    CourseType_Id: DataTypes.INTEGER,
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: 'users', // matches your userModel table name
        key: 'id',
      }
    },
  Posted_Date: DataTypes.DATE,
  Course_Name: DataTypes.STRING,
  Page_Title: DataTypes.STRING,
  Search_Name: DataTypes.STRING,
  Course_Full_Name: DataTypes.STRING,
  Duration: DataTypes.STRING,
  Description: DataTypes.TEXT,
  Summary: DataTypes.TEXT,
  Slug: DataTypes.STRING,
  Description2: DataTypes.TEXT,
  Status: DataTypes.STRING,
  Remarks: DataTypes.STRING,
  Meta_Title: DataTypes.STRING,
  Meta_Description: DataTypes.STRING,
  Meta_Keywords: DataTypes.STRING,
}, {
  timestamps: true,
  freezeTableName: true,
});

module.exports = Course;