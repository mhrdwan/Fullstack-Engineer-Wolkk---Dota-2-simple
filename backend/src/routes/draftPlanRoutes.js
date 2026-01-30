import express from "express";
import {
  getDaftarDraftPlans,
  getDraftPlanById,
  buatDraftPlan,
  updateDraftPlan,
  hapusDraftPlan,
  tambahBan,
  hapusBan,
  tambahPreferredPick,
  hapusPreferredPick,
} from "../controllers/draftPlanController.js";

const router = express.Router();

router.get("/", getDaftarDraftPlans);
router.get("/:id", getDraftPlanById);
router.post("/", buatDraftPlan);
router.put("/:id", updateDraftPlan);
router.delete("/:id", hapusDraftPlan);

router.post("/:id/bans", tambahBan);
router.delete("/:id/bans/:banId", hapusBan);

router.post("/:id/preferred-picks", tambahPreferredPick);
router.delete("/:id/preferred-picks/:pickId", hapusPreferredPick);

export default router;
