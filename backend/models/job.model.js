const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const Job = sequelize.define(
  "Job",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: { model: "users", key: "id" },
    },
    posted_date: { type: DataTypes.DATE, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    summary: { type: DataTypes.TEXT },
    full_description: { type: DataTypes.TEXT },
    bottom_description: { type: DataTypes.TEXT },
    company_name: { type: DataTypes.STRING },
    company_website: { type: DataTypes.STRING },
    website: { type: DataTypes.STRING },
    application_email: { type: DataTypes.STRING },
    city_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Cities",
        key: "id",
      },
    },
    state_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "State",
        key: "id",
      },
    },
    country_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Country",
        key: "id",
      },
    },
    address: { type: DataTypes.STRING },
    pincode: { type: DataTypes.STRING },
    source: { type: DataTypes.STRING },
    last_date_to_apply: { type: DataTypes.DATE },
    skills_required: { type: DataTypes.STRING },
    experience_required: { type: DataTypes.STRING },
    minimum_education: { type: DataTypes.STRING },
    meta_title: { type: DataTypes.STRING },
    meta_description: { type: DataTypes.STRING },
    is_hidden: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    
  },
  {
    timestamps: true,
    deletedAt: "deletedAt",  
    freezeTableName: true,
    paranoid: true, // This enables soft deletion
  }
);

module.exports = Job;

// ✅ Add this field:
    // job_category_id: {
    //   type: DataTypes.INTEGER,
    //   allowNull: true, // or false if you want it mandatory
    //   references: {
    //     model: "JobCategory", // This should match the JobCategory table name
    //     key: "id",
    //   },
    // },