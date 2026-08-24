export type NoteColor =
  | "default"
  | "yellow"
  | "blue"
  | "green"
  | "pink"
  | "purple"
  | "orange";

export type NoteType =
  | "text"
  | "checklist";

export interface Note {
  id: string;

  title: string;
  content: string;

  type: NoteType;
  color: NoteColor;

  isPinned: boolean;
  isArchived: boolean;
  isDeleted: boolean;

  labels: string[];

  createdAt: Date;
  updatedAt: Date;

  reminder?: {
    date: Date;
    completed: boolean;
  };
}