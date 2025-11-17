import { create } from "zustand";

interface ModalState {
  isOpen: boolean;
  message: string;
  title?: string;
  onConfirm?: () => void;
  openModal: (message: string, onConfirm: () => void, title?: string) => void;
  closeModal: () => void;
}

export const useModalConfirmStore = create<ModalState>((set) => ({
  isOpen: false,
  message: "",
  title: undefined,
  onConfirm: undefined,
  openModal: (message, onConfirm, title) =>
    set({ isOpen: true, message, onConfirm, title }),
  closeModal: () => set({ isOpen: false, message: "", onConfirm: undefined }),
}));
