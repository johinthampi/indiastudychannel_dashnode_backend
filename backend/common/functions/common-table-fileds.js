const { DataTypes } = require("sequelize");

const CommonTableFields = () => ({
    id: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    is_featured: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
    },
    is_published: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
    },
    bottom_description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    meta_title: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    meta_description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    og_title: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    og_description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    faq_id: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    createdBy: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    deletedAt: {
        type: DataTypes.DATE,
        allowNull: true,
    },
});

module.exports = CommonTableFields;
