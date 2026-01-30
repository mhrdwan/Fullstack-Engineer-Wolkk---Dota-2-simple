"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("draft_plan_preferred_picks", {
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

      role: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: "e.g. Carry, Mid, Support",
      },

      priority: {
        type: Sequelize.ENUM("HIGH", "MEDIUM", "LOW"),
        allowNull: false,
        defaultValue: "MEDIUM",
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
      "draft_plan_preferred_picks",
      ["draft_plan_id", "hero_id"],
      {
        unique: true,
        name: "unique_draft_plan_preferred_pick_hero",
      },
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable("draft_plan_preferred_picks");
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_draft_plan_preferred_picks_priority";',
    );
  },
};
