const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const AnnouncementComments = sequelize.define("AnnouncementComments", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      comment_text: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      announcement_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "UniversityAnnouncements",
          key: "id",
        },
      },
      user_id: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },
    },
    {
      timestamps: true,
      freezeTableName: true,
    }
);
  
module.exports = AnnouncementComments;