import { create } from "zustand";

interface PhoneStore {
  activePhone: string | null;
  setActivePhone: (phone: string) => void;
  clearPhone: () => void;
}

export const usePhoneStore = create<PhoneStore>()((set) => ({
  activePhone: null,
  setActivePhone: (phone) => set({ activePhone: phone }),
  clearPhone: () => set({ activePhone: null }),
}));
