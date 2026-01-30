import { create } from "zustand";
import openDotaService from "../services/openDotaService";

const useHeroStore = create((set) => ({
  daftarHeroes: [],
  loading: false,
  error: null,

  muatDaftarHeroes: async () => {
    set({ loading: true, error: null });
    try {
      const heroes = await openDotaService.getHeroes();
      set({ daftarHeroes: heroes, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },
}));

export default useHeroStore;
