import { create } from "zustand";

import type {
  Note,
  NoteColor,
  NoteType,
} from "../types/note.store.type";

// ============================================================
// Types
// ============================================================

interface CreateNoteInput {
  title?: string;
  content?: string;
  type?: NoteType;
  color?: NoteColor;
  labels?: string[];
  reminder?: Note["reminder"];
}

interface UpdateNoteInput {
  title?: string;
  content?: string;
  type?: NoteType;
  color?: NoteColor;
  labels?: string[];
  reminder?: Note["reminder"];
}

interface NoteStore {
  // ==========================================================
  // State
  // ==========================================================

  notes: Note[];
  selectedNoteId: string | null;

  // ==========================================================
  // Initialization
  // ==========================================================

  initializeNotes: (notes: Note[]) => void;

  // ==========================================================
  // CRUD
  // ==========================================================

  addNote: (data?: CreateNoteInput) => string;

  updateNote: (
    id: string,
    data: UpdateNoteInput,
  ) => void;

  deleteNote: (id: string) => void;

  // ==========================================================
  // Note Actions
  // ==========================================================

  togglePin: (id: string) => void;

  archiveNote: (id: string) => void;

  restoreNote: (id: string) => void;

  moveToTrash: (id: string) => void;

  deleteForever: (id: string) => void;

  // ==========================================================
  // Labels
  // ==========================================================

  addLabel: (
    id: string,
    label: string,
  ) => void;

  removeLabel: (
    id: string,
    label: string,
  ) => void;

  // ==========================================================
  // Reminder
  // ==========================================================

  setReminder: (
    id: string,
    reminder: Note["reminder"],
  ) => void;

  removeReminder: (id: string) => void;

  completeReminder: (id: string) => void;

  // ==========================================================
  // Selection
  // ==========================================================

  setSelectedNote: (
    id: string | null,
  ) => void;

  // ==========================================================
  // Bulk Actions
  // ==========================================================

  archiveSelected: (ids: string[]) => void;

  deleteSelected: (ids: string[]) => void;

  restoreSelected: (ids: string[]) => void;

  // ==========================================================
  // Utility
  // ==========================================================

  clearTrash: () => void;

  resetNotes: () => void;

  setNotes: (notes: Note[]) => void;
}

// ============================================================
// Helpers
// ============================================================

const createId = () => {
  return crypto.randomUUID();
};

const getDefaultNote = (): Note => {
  const now = new Date();

  return {
    id: createId(),

    title: "Untitled Note",

    content: "",

    type: "text",

    color: "default",

    isPinned: false,

    isArchived: false,

    isDeleted: false,

    labels: [],

    createdAt: now,

    updatedAt: now,
  };
};

// ============================================================
// Store
// ============================================================

export const useNoteStore = create<NoteStore>(
  (set) => ({
    // ========================================================
    // Initial State
    // ========================================================

    notes: [],

    selectedNoteId: null,

    // ========================================================
    // Initialization
    // ========================================================

    initializeNotes: (notes) => {
      set({
        notes,
      });
    },

    // ========================================================
    // Create Note
    // ========================================================

    addNote: (data = {}) => {
      const baseNote = getDefaultNote();

      const newNote: Note = {
        ...baseNote,

        title:
          data.title ??
          baseNote.title,

        content:
          data.content ??
          baseNote.content,

        type:
          data.type ??
          baseNote.type,

        color:
          data.color ??
          baseNote.color,

        labels:
          data.labels ??
          baseNote.labels,

        reminder:
          data.reminder,
      };

      set((state) => ({
        notes: [
          newNote,
          ...state.notes,
        ],

        selectedNoteId:
          newNote.id,
      }));

      return newNote.id;
    },

    // ========================================================
    // Update Note
    // ========================================================

    updateNote: (id, data) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  ...data,
                  updatedAt: new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Delete Note
    // ========================================================

    deleteNote: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  isDeleted: true,
                  isArchived: false,
                  updatedAt: new Date(),
                }
              : note,
        ),

        selectedNoteId:
          state.selectedNoteId === id
            ? null
            : state.selectedNoteId,
      }));
    },

    // ========================================================
    // Toggle Pin
    // ========================================================

    togglePin: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  isPinned:
                    !note.isPinned,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Archive Note
    // ========================================================

    archiveNote: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  isArchived: true,
                  isDeleted: false,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),

        selectedNoteId:
          state.selectedNoteId === id
            ? null
            : state.selectedNoteId,
      }));
    },

    // ========================================================
    // Restore Note
    // ========================================================

    restoreNote: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  isArchived: false,
                  isDeleted: false,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Move To Trash
    // ========================================================

    moveToTrash: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  isDeleted: true,
                  isArchived: false,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),

        selectedNoteId:
          state.selectedNoteId === id
            ? null
            : state.selectedNoteId,
      }));
    },

    // ========================================================
    // Delete Forever
    // ========================================================

    deleteForever: (id) => {
      set((state) => ({
        notes: state.notes.filter(
          (note) => note.id !== id,
        ),

        selectedNoteId:
          state.selectedNoteId === id
            ? null
            : state.selectedNoteId,
      }));
    },

    // ========================================================
    // Add Label
    // ========================================================

    addLabel: (id, label) => {
      const normalizedLabel =
        label.trim();

      if (!normalizedLabel) {
        return;
      }

      set((state) => ({
        notes: state.notes.map(
          (note) => {
            if (note.id !== id) {
              return note;
            }

            if (
              note.labels.includes(
                normalizedLabel,
              )
            ) {
              return note;
            }

            return {
              ...note,

              labels: [
                ...note.labels,
                normalizedLabel,
              ],

              updatedAt:
                new Date(),
            };
          },
        ),
      }));
    },

    // ========================================================
    // Remove Label
    // ========================================================

    removeLabel: (id, label) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,

                  labels:
                    note.labels.filter(
                      (item) =>
                        item !== label,
                    ),

                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Set Reminder
    // ========================================================

    setReminder: (
      id,
      reminder,
    ) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,
                  reminder,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Remove Reminder
    // ========================================================

    removeReminder: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) =>
            note.id === id
              ? {
                  ...note,

                  reminder:
                    undefined,

                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Complete Reminder
    // ========================================================

    completeReminder: (id) => {
      set((state) => ({
        notes: state.notes.map(
          (note) => {
            if (
              note.id !== id ||
              !note.reminder
            ) {
              return note;
            }

            return {
              ...note,

              reminder: {
                ...note.reminder,
                completed: true,
              },

              updatedAt:
                new Date(),
            };
          },
        ),
      }));
    },

    // ========================================================
    // Selection
    // ========================================================

    setSelectedNote: (id) => {
      set({
        selectedNoteId: id,
      });
    },

    // ========================================================
    // Bulk Archive
    // ========================================================

    archiveSelected: (ids) => {
      const idSet = new Set(ids);

      set((state) => ({
        notes: state.notes.map(
          (note) =>
            idSet.has(note.id)
              ? {
                  ...note,
                  isArchived: true,
                  isDeleted: false,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Bulk Delete
    // ========================================================

    deleteSelected: (ids) => {
      const idSet = new Set(ids);

      set((state) => ({
        notes: state.notes.map(
          (note) =>
            idSet.has(note.id)
              ? {
                  ...note,
                  isDeleted: true,
                  isArchived: false,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Bulk Restore
    // ========================================================

    restoreSelected: (ids) => {
      const idSet = new Set(ids);

      set((state) => ({
        notes: state.notes.map(
          (note) =>
            idSet.has(note.id)
              ? {
                  ...note,
                  isDeleted: false,
                  isArchived: false,
                  updatedAt:
                    new Date(),
                }
              : note,
        ),
      }));
    },

    // ========================================================
    // Clear Trash
    // ========================================================

    clearTrash: () => {
      set((state) => ({
        notes: state.notes.filter(
          (note) => !note.isDeleted,
        ),
      }));
    },

    // ========================================================
    // Reset Notes
    // ========================================================

    resetNotes: () => {
      set({
        notes: [],
        selectedNoteId: null,
      });
    },

    // ========================================================
    // Replace Notes
    // ========================================================

    setNotes: (notes) => {
      set({
        notes,
      });
    },
  }),
);