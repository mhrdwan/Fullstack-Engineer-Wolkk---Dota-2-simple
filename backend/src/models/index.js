import sequelize from "../config/database.js";
import DraftPlan from "./DraftPlan.js";
import DraftPlanBan from "./DraftPlanBans.js";
import DraftPlanPreferredPick from "./DraftPlanPreferredPicks.js";

const models = {
  DraftPlan,
  DraftPlanBan,
  DraftPlanPreferredPick,
};

Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

export { sequelize, DraftPlan, DraftPlanBan, DraftPlanPreferredPick };
