import apiClient from "./api";

class DraftPlanService {
  async getDaftarDraftPlans(search = "") {
    const params = {};
    if (search) {
      params.search = search;
    }
    const response = await apiClient.get("/draft-plans", { params });
    return response.data;
  }

  async getDraftPlanById(id) {
    const response = await apiClient.get(`/draft-plans/${id}`);
    return response.data;
  }

  async buatDraftPlan(data) {
    const response = await apiClient.post("/draft-plans", data);
    return response.data;
  }

  async updateDraftPlan(id, data) {
    const response = await apiClient.put(`/draft-plans/${id}`, data);
    return response.data;
  }

  async hapusDraftPlan(id) {
    const response = await apiClient.delete(`/draft-plans/${id}`);
    return response.data;
  }
}

export default new DraftPlanService();
