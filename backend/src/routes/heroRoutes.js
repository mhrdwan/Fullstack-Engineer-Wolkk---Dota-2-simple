import express from "express";
import { getHeroes, getHeroStats } from "../controllers/heroController.js";

const router = express.Router();

router.get("/", getHeroes);

router.get("/stats", getHeroStats);

export default router;
