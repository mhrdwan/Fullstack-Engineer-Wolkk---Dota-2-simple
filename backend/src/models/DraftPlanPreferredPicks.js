import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const DraftPlanPreferredPick = sequelize.define(
  "DraftPlanPreferredPick",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
    },
    draft_plan_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "draft_plans",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    hero_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: "Hero ID from OpenDota",
    },
    role: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: "e.g. Carry, Mid, Support",
    },
    priority: {
      type: DataTypes.ENUM("HIGH", "MEDIUM", "LOW"),
      allowNull: false,
      defaultValue: "MEDIUM",
    },
    note: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "draft_plan_preferred_picks",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      {
        unique: true,
        fields: ["draft_plan_id", "hero_id"],
        name: "unique_draft_plan_preferred_pick_hero",
      },
    ],
  },
);

DraftPlanPreferredPick.associate = (models) => {
  DraftPlanPreferredPick.belongsTo(models.DraftPlan, {
    foreignKey: "draft_plan_id",
    as: "draftPlan",
  });
};

export default DraftPlanPreferredPick;
