const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const ForumCategory = sequelize.define("ForumCategory", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  timestamps: false,
  freezeTableName: true
});

module.exports = ForumCategory;
