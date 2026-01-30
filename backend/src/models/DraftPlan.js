import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const DraftPlan = sequelize.define(
  "DraftPlan",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
    },
    name: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "draft_plans",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

DraftPlan.associate = (models) => {
  DraftPlan.hasMany(models.DraftPlanBan, {
    foreignKey: "draft_plan_id",
    as: "bans",
  });
  DraftPlan.hasMany(models.DraftPlanPreferredPick, {
    foreignKey: "draft_plan_id",
    as: "preferredPicks",
  });
};

export default DraftPlan;
