const { DataTypes } = require('sequelize');
const sequelize = require("../config/sequelize.config");

const Review = sequelize.define('Review', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  collegeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'College', // Use the model name, not table name here (will be resolved automatically)
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  user_id: {
    type: DataTypes.STRING, // Matches your College.user_id field type
    allowNull: false,
    references: {
      model: 'users', // Assuming your users table is named 'users'
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  timestamps: true,
  tableName: 'college_reviews',
});

module.exports = Review;
