const CommonTableFields = require("../../common/functions/common-table-fileds");
const sequelizeConfig = require("../../config/sequelize.config");
const { DataTypes } = require("sequelize");

const eventModel = sequelizeConfig.define(
  "event",
  {
    event_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    event_type: {
      type: DataTypes.ENUM('Standard', 'Custom HTML', 'External Link'),
      allowNull: false,
    },
    event_mode: {
      type: DataTypes.ENUM('Online', 'Physical'),
      allowNull: false,
    },
    event_format: {
      type: DataTypes.ENUM('Workshop', 'CTF', 'Workshop CTF'),
      allowNull: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    summary: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    event_venue: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    why_participate: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    is_free: {
      type: DataTypes.ENUM('Free', 'Paid'),
      allowNull: false,
    },
    max_ticket_count: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ticket_cost: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ctf_sub_domain: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ctf_api_key: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ctf_format: {
      type: DataTypes.ENUM('Team', 'Solo'),
      allowNull: false,
    },
    ctf_team_size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    event_start_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    event_end_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    key_benefits: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    speakers: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    faq: {
      type: DataTypes.TEXT,
      allowNull: true,
    },


    // common
    ...CommonTableFields()
  },
  {
    timestamps: true,
    freezeTableName: true,
    paranoid: true,
  }
);

module.exports = eventModel;
