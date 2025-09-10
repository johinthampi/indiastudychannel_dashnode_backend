const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const UniversityAnnouncementCategories = sequelize.define("UniversityAnnouncementCategories", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  category_name:{ type: DataTypes.STRING, allowNull: false },
  // announcement_id: {
  //   type: DataTypes.INTEGER,
  //   allowNull: false,
  //   references:{model:"UniversityAnnouncements",key:"id"}
  // }
}, {
  timestamps: true,
  freezeTableName:true,
})

module.exports = UniversityAnnouncementCategories;