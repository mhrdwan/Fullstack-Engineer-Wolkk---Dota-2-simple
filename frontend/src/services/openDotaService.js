import apiClient from "./api";

class OpenDotaService {
  async getHeroes() {
    const response = await apiClient.get("/heroes");
    return response.data.data;
  }

  async getHeroStats() {
    const response = await apiClient.get("/heroes/stats");
    return response.data.data;
  }
}

export default new OpenDotaService();
