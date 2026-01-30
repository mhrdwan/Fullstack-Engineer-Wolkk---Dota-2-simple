"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("draft_plan_bans", {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.literal("gen_random_uuid()"),
      },

      draft_plan_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "draft_plans",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      hero_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        comment: "Hero ID from OpenDota",
      },

      note: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("now"),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("now"),
      },
    });

    await queryInterface.addIndex(
      "draft_plan_bans",
      ["draft_plan_id", "hero_id"],
      {
        unique: true,
        name: "unique_draft_plan_ban_hero",
      },
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable("draft_plan_bans");
  },
};
