const sequelize = require("../../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Product_Variant = sequelize.define("Product_Variants", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  product_id: DataTypes.UUID,
  brand_id: DataTypes.UUID,
  title: DataTypes.STRING,
  variant_name: DataTypes.STRING,

  attribute_1_text: DataTypes.STRING,
  attribute_2_text: DataTypes.STRING,
  attribute_3_text: DataTypes.STRING,

  attribute_1_icon: DataTypes.STRING,
  attribute_2_icon: DataTypes.STRING,
  attribute_3_icon: DataTypes.STRING,

  description: DataTypes.TEXT,
  specification: DataTypes.TEXT,
  default_price: DataTypes.DECIMAL(10, 2),

  has_gold: DataTypes.BOOLEAN,
  has_silver: DataTypes.BOOLEAN,
  has_platinum: DataTypes.BOOLEAN,

  gold_weight: DataTypes.DECIMAL(10, 2),
  silver_weight: DataTypes.DECIMAL(10, 2),
  platinum_weight: DataTypes.DECIMAL(10, 2),
  emerald_weight: DataTypes.DECIMAL(10, 2),
  total_weight: DataTypes.DECIMAL(10, 2),

  making_charges: DataTypes.DECIMAL(10, 2),
  fixed_charges: DataTypes.DECIMAL(10, 2),

  status: DataTypes.STRING,
  created_by: DataTypes.STRING,
}, {
  timestamps: true,
  paranoid: true,
  freezeTableName: true,
});

module.exports = Product_Variant;
