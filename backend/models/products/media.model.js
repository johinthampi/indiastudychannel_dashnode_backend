const sequelize = require("../../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Products_Media = sequelize.define("Products_Media", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  product_variant_id: DataTypes.UUID,
  media_name: DataTypes.STRING,
  filename: DataTypes.STRING,
  file_type: {
    type: DataTypes.ENUM("Image", "Video", "Document"),
    allowNull: false,
  },
  status: DataTypes.STRING,
  created_by: DataTypes.STRING,
}, {
  timestamps: true,
  paranoid: true,
  freezeTableName: true,
});

module.exports = Products_Media;
