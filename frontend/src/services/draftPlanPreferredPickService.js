import apiClient from "./api";

class DraftPlanPreferredPickService {
  async tambahPreferredPick(draftPlanId, data) {
    const response = await apiClient.post(
      `/draft-plans/${draftPlanId}/preferred-picks`,
      data,
    );
    return response.data;
  }

  async hapusPreferredPick(draftPlanId, pickId) {
    const response = await apiClient.delete(
      `/draft-plans/${draftPlanId}/preferred-picks/${pickId}`,
    );
    return response.data;
  }
}

export default new DraftPlanPreferredPickService();
