import openDotaService from "../services/openDotaService.js";

/**
 * Get all heroes
 */
export const getHeroes = async (req, res, next) => {
  try {
    const heroes = await openDotaService.getHeroes();

    res.json({
      sukses: true,
      data: heroes,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get hero stats
 */
export const getHeroStats = async (req, res, next) => {
  try {
    const heroStats = await openDotaService.getHeroStats();

    res.json({
      sukses: true,
      data: heroStats,
    });
  } catch (error) {
    next(error);
  }
};
