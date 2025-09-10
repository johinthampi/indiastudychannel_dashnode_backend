const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const College = sequelize.define(
  "College",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: 'users', // matches your userModel table name
        key: 'id',
      }
    },
    university_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Universities",
        key:"id"
      }
    },
    posted_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    college_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: DataTypes.STRING,
    summary: DataTypes.TEXT,
    full_description: DataTypes.TEXT,
    bottom_description: DataTypes.TEXT,
    //city: DataTypes.STRING,
    city_id: {  // Replace the simple 'city' string field with this
      type: DataTypes.INTEGER,
      allowNull: false, // Or false if every college must have a city
      references: {
        model: 'Cities', // Reference the Cities model
        key: 'id',
      }
    },
    state_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    address: DataTypes.STRING,
    pincode: DataTypes.STRING,
    phone_numbers: DataTypes.STRING,
    email: DataTypes.STRING,
    website: DataTypes.STRING,
    ranking: DataTypes.INTEGER,
    is_hidden: {
      type: DataTypes.BOOLEAN,
      defaultValue: false, // Not hidden by default
    },
    meta_title: DataTypes.STRING,
    meta_description: DataTypes.TEXT,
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
  },
  {
    timestamps: true,
    freezeTableName: true, // Table will be named 'College' exactly, not 'Colleges'
  }
);


module.exports = College;