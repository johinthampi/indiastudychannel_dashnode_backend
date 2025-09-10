// models/University.model.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const University = sequelize.define(
  "Universities",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: 'users', // matches your userModel table name
        key: 'id',
      }
    },
    posted_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW, // ✅ Auto-set to current timestamp
    },
    university_name: { type: DataTypes.STRING, allowNull: false },
    title: { type: DataTypes.STRING },
    summary: { type: DataTypes.TEXT },
    full_description: { type: DataTypes.TEXT },
    bottom_description: { type: DataTypes.TEXT },
    city_id: {  // Replace the simple 'city' string field with this
      type: DataTypes.INTEGER,
      allowNull: true, // Or false if every college must have a city
      references: {
        model: 'Cities', // Reference the Cities model
        key: 'id',
      }
    },
    state_id: { type: DataTypes.INTEGER, allowNull: false },
    address: { type: DataTypes.STRING },
    pincode: { type: DataTypes.STRING },
    ranking: { type: DataTypes.INTEGER },
    meta_title: { type: DataTypes.STRING },
    meta_description: { type: DataTypes.STRING },
    is_hidden: { type: DataTypes.BOOLEAN, defaultValue: false },
    photo: {
      type: DataTypes.STRING, // Stores the photo path (e.g., '/uploads/photo.jpg')
      allowNull: true,
    },
    country_id: {
      type: DataTypes.INTEGER,
      allowNull: false, // or true depending on whether it's required
      references: {
        model: 'Country',
        key: 'id',
      }
    },
 // ✅ Newly added fields
 phone_numbers: {
  type: DataTypes.STRING, // Store as comma-separated string, or use JSON if you want an array
  allowNull: true,
    },
 
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    website: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    
  },
  {
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = University;