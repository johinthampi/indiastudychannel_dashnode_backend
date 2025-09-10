const sequelizeConfig = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");


    const State = sequelizeConfig.define("State", {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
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
  
    
module.exports = State;