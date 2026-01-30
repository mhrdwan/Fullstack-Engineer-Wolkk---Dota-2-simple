import { Op } from "sequelize";
import {
  DraftPlan,
  DraftPlanBan,
  DraftPlanPreferredPick,
} from "../models/index.js";

export const getDaftarDraftPlans = async (req, res, next) => {
  try {
    const { search } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const daftarPlans = await DraftPlan.findAll({
      where: whereClause,
      order: [["created_at", "DESC"]],
    });

    res.json({
      sukses: true,
      data: daftarPlans,
    });
  } catch (error) {
    next(error);
  }
};

export const getDraftPlanById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plan = await DraftPlan.findByPk(id, {
      include: [
        {
          model: DraftPlanBan,
          as: "bans",
        },
        {
          model: DraftPlanPreferredPick,
          as: "preferredPicks",
        },
      ],
    });

    if (!plan) {
      return res.status(404).json({
        sukses: false,
        pesan: "Draft plan tidak ditemukan",
      });
    }

    res.json({
      sukses: true,
      data: plan,
    });
  } catch (error) {
    next(error);
  }
};

export const buatDraftPlan = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        sukses: false,
        pesan: "Nama draft plan wajib diisi",
      });
    }

    const plan = await DraftPlan.create({
      name,
      description,
    });

    res.status(201).json({
      sukses: true,
      data: plan,
    });
  } catch (error) {
    next(error);
  }
};

export const updateDraftPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const plan = await DraftPlan.findByPk(id);

    if (!plan) {
      return res.status(404).json({
        sukses: false,
        pesan: "Draft plan tidak ditemukan",
      });
    }

    await plan.update({ name, description });

    res.json({
      sukses: true,
      data: plan,
    });
  } catch (error) {
    next(error);
  }
};

export const hapusDraftPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plan = await DraftPlan.findByPk(id);

    if (!plan) {
      return res.status(404).json({
        sukses: false,
        pesan: "Draft plan tidak ditemukan",
      });
    }

    await plan.destroy();

    res.json({
      sukses: true,
      pesan: "Draft plan berhasil dihapus",
    });
  } catch (error) {
    next(error);
  }
};

export const tambahBan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { hero_id, note } = req.body;

    const plan = await DraftPlan.findByPk(id);
    if (!plan) {
      return res.status(404).json({
        sukses: false,
        pesan: "Draft plan tidak ditemukan",
      });
    }

    const ban = await DraftPlanBan.create({
      draft_plan_id: id,
      hero_id,
      note,
    });

    res.status(201).json({
      sukses: true,
      data: ban,
    });
  } catch (error) {
    next(error);
  }
};

export const hapusBan = async (req, res, next) => {
  try {
    const { id, banId } = req.params;

    const ban = await DraftPlanBan.findOne({
      where: {
        id: banId,
        draft_plan_id: id,
      },
    });

    if (!ban) {
      return res.status(404).json({
        sukses: false,
        pesan: "Ban tidak ditemukan",
      });
    }

    await ban.destroy();

    res.json({
      sukses: true,
      pesan: "Ban berhasil dihapus",
    });
  } catch (error) {
    next(error);
  }
};

export const tambahPreferredPick = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { hero_id, role, priority, note } = req.body;

    const plan = await DraftPlan.findByPk(id);
    if (!plan) {
      return res.status(404).json({
        sukses: false,
        pesan: "Draft plan tidak ditemukan",
      });
    }

    const pick = await DraftPlanPreferredPick.create({
      draft_plan_id: id,
      hero_id,
      role,
      priority: priority || "MEDIUM",
      note,
    });

    res.status(201).json({
      sukses: true,
      data: pick,
    });
  } catch (error) {
    next(error);
  }
};

export const hapusPreferredPick = async (req, res, next) => {
  try {
    const { id, pickId } = req.params;

    const pick = await DraftPlanPreferredPick.findOne({
      where: {
        id: pickId,
        draft_plan_id: id,
      },
    });

    if (!pick) {
      return res.status(404).json({
        sukses: false,
        pesan: "Preferred pick tidak ditemukan",
      });
    }

    await pick.destroy();

    res.json({
      sukses: true,
      pesan: "Preferred pick berhasil dihapus",
    });
  } catch (error) {
    next(error);
  }
};
