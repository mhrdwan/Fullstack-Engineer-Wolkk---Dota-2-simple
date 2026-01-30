import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const DraftPlanBan = sequelize.define(
  "DraftPlanBan",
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
    },
    hero_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    note: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "draft_plan_bans",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

DraftPlanBan.associate = (models) => {
  DraftPlanBan.belongsTo(models.DraftPlan, {
    foreignKey: "draft_plan_id",
    as: "draftPlan",
  });
};

export default DraftPlanBan;
