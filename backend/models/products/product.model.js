const sequelize = require("../../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Product = sequelize.define("Products", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  name: DataTypes.STRING,
  status: DataTypes.STRING,
  primary_category_id: DataTypes.UUID,
  created_by: DataTypes.STRING,
  attribute_1_name: DataTypes.STRING,
  attribute_2_name: DataTypes.STRING,
  attribute_3_name: DataTypes.STRING,
}, {
  timestamps: true,
  paranoid: true,
  freezeTableName: true,
});

module.exports = Product;
