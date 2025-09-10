const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const UniversityAnnouncements = sequelize.define("UniversityAnnouncements", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  article_title: { type: DataTypes.STRING, allowNull: false },
  article_summary: { type: DataTypes.STRING, allowNull: false },
  article_body: { type: DataTypes.TEXT, allowNull: false },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: { model: "UniversityAnnouncementCategories", key: "id" }
  },
  university_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "Universities", key: "id" },
  },
  user_id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
},{
    timestamps: true,
    freezeTableName: true,
  });

module.exports = UniversityAnnouncements;