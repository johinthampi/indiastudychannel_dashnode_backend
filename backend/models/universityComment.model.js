// models/universityComment.model.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const UniversityComment = sequelize.define("UniversityComments", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  university_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Universities',
      key: 'id'
    }
  },
  user_id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  timestamps: true,
  freezeTableName: true,
});

module.exports = UniversityComment;
