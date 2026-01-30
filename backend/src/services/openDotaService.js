import axios from "axios";

const OPENDOTA_BASE_URL = "https://api.opendota.com/api";

class OpenDotaService {
  /**
   * Get all heroes
   * @returns {Promise<Array>}
   */
  async getHeroes() {
    try {
      const response = await axios.get(`${OPENDOTA_BASE_URL}/heroes`);
      const add_image = response.data.map((hero) => {
        const heroKey = hero.name.replace("npc_dota_hero_", "");
        return {
          ...hero,
          img: `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${heroKey}.png`,
        };
      });
      console.log(`cek gambar`, add_image[0]);
      return add_image;
    } catch (error) {
      console.error("Error fetching heroes:", error.message);
      throw new Error("Gagal mengambil data heroes dari OpenDota");
    }
  }

  /**
   * Get hero stats
   * @returns {Promise<Array>} Hero statistics
   */
  async getHeroStats() {
    try {
      const response = await axios.get(`${OPENDOTA_BASE_URL}/heroStats`);
      return response.data;
    } catch (error) {
      console.error("Error fetching hero stats:", error.message);
      throw new Error("Gagal mengambil data hero stats dari OpenDota");
    }
  }
}

export default new OpenDotaService();
