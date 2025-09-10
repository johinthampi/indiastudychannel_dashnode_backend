module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeConstraint("AnnouncementComments", "announcementcomments_announcement_id_fkey");

    await queryInterface.addConstraint("AnnouncementComments", {
      fields: ["announcement_id"],
      type: "foreign key",
      name: "announcementcomments_announcement_id_fkey",
      references: {
        table: "UniversityAnnouncements",
        field: "id",
      },
      onDelete: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    // optional rollback logic
  },
};