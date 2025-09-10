const sequelize = require("../../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Product_Category_mapping = sequelize.define("Product_Category_mapping", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  product_id: DataTypes.UUID,
  category_id: DataTypes.UUID,
}, {
  timestamps: true,
  paranoid: true,
  freezeTableName: true,
});

module.exports = Product_Category_mapping;
