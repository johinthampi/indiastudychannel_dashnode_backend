const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");


const Country = sequelizeConfig.define(
    "Country", {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    }, {
      timestamps: false,
      freezeTableName: true,
    });
  
    module.exports = Country;
