import apiClient from "./api";

class DraftPlanBanService {
  async tambahBan(draftPlanId, data) {
    const response = await apiClient.post(
      `/draft-plans/${draftPlanId}/bans`,
      data,
    );
    return response.data;
  }

  async hapusBan(draftPlanId, banId) {
    const response = await apiClient.delete(
      `/draft-plans/${draftPlanId}/bans/${banId}`,
    );
    return response.data;
  }
}

export default new DraftPlanBanService();
