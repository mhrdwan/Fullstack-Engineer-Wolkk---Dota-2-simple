import { Router } from "express";
import heroRoutes from "./heroRoutes.js";
import draftPlanRoutes from "./draftPlanRoutes.js";

const router = Router();

router.use("/heroes", heroRoutes);
router.use("/draft-plans", draftPlanRoutes);

export default router;
