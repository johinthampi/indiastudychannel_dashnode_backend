const sequelize = require("../../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Product_Category = sequelize.define("Product_Categories", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  name: DataTypes.STRING,
  status: DataTypes.STRING,
  created_by: DataTypes.STRING,
}, {
  timestamps: true,
  paranoid: true,
  freezeTableName: true,
});

module.exports = Product_Category;
