// models/Cities.js
const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Cities = sequelizeConfig.define("Cities", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  state_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'State',
      key: 'id',
    },
  },
  country_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Country',
      key: 'id',
    },
  },
}, {
  timestamps: false,
  freezeTableName: true,
});

module.exports = Cities;