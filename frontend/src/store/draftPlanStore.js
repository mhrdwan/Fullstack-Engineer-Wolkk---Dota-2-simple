import { create } from "zustand";
import draftPlanService from "../services/draftPlanService";

const useDraftPlanStore = create((set) => ({
  daftarPlans: [],
  loading: false,
  error: null,

  muatDaftarPlans: async (search = "") => {
    set({ loading: true, error: null });
    try {
      const response = await draftPlanService.getDaftarDraftPlans(search);
      set({ daftarPlans: response.data || [], loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  buatDraftPlan: async (data) => {
    set({ loading: true, error: null });
    try {
      const response = await draftPlanService.buatDraftPlan(data);
      set((state) => ({
        daftarPlans: [...state.daftarPlans, response.data],
        loading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  updateDraftPlan: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const response = await draftPlanService.updateDraftPlan(id, data);
      set((state) => ({
        daftarPlans: state.daftarPlans.map((plan) =>
          plan.id === id ? response.data : plan,
        ),
        loading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  hapusDraftPlan: async (id) => {
    set({ loading: true, error: null });
    try {
      await draftPlanService.hapusDraftPlan(id);
      set((state) => ({
        daftarPlans: state.daftarPlans.filter((plan) => plan.id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },
}));

export default useDraftPlanStore;
