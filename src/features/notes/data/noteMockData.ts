import type { Note } from "../types/note.store.type";

export const mockNotes: Note[] = [
  {
    id: "note-001",
    title: "React Project Ideas",
    content:
      "Build a modern Sticky Notes application using React, TypeScript, Tailwind CSS, shadcn/ui, and Zustand.",
    type: "text",
    color: "yellow",
    isPinned: true,
    isArchived: false,
    isDeleted: false,
    labels: ["projects", "react", "ideas"],
    createdAt: new Date("2026-08-20T09:30:00"),
    updatedAt: new Date("2026-08-24T10:15:00"),
  },

  {
    id: "note-002",
    title: "Frontend Learning Plan",
    content:
      "Improve React architecture, TypeScript, performance optimization, accessibility, testing, and advanced state management.",
    type: "text",
    color: "blue",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    labels: ["learning", "frontend"],
    createdAt: new Date("2026-08-18T11:20:00"),
    updatedAt: new Date("2026-08-23T16:45:00"),
  },

  {
    id: "note-003",
    title: "Portfolio Improvements",
    content:
      "Add project case studies, improve responsive typography, optimize images, add animations, and improve accessibility.",
    type: "text",
    color: "purple",
    isPinned: true,
    isArchived: false,
    isDeleted: false,
    labels: ["portfolio", "career", "ideas"],
    createdAt: new Date("2026-08-15T14:10:00"),
    updatedAt: new Date("2026-08-24T08:30:00"),
  },

  {
    id: "note-004",
    title: "Weekly Tasks",
    content: "Complete frontend tasks and review progress at the end of the week.",
    type: "checklist",
    color: "green",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    labels: ["work", "tasks"],
    createdAt: new Date("2026-08-22T09:00:00"),
    updatedAt: new Date("2026-08-24T09:20:00"),
    reminder: {
      date: new Date("2026-08-25T10:00:00"),
      completed: false,
    },
  },

  {
    id: "note-005",
    title: "Meeting Notes",
    content:
      "Discussed project requirements, UI improvements, API integration, and upcoming development tasks.",
    type: "text",
    color: "pink",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    labels: ["work", "meeting"],
    createdAt: new Date("2026-08-21T13:30:00"),
    updatedAt: new Date("2026-08-22T15:10:00"),
  },

  {
    id: "note-006",
    title: "Important Reminders",
    content:
      "Review project documentation and prepare the next development milestone.",
    type: "text",
    color: "orange",
    isPinned: true,
    isArchived: false,
    isDeleted: false,
    labels: ["important", "work"],
    createdAt: new Date("2026-08-19T08:45:00"),
    updatedAt: new Date("2026-08-24T07:50:00"),
    reminder: {
      date: new Date("2026-08-26T09:30:00"),
      completed: false,
    },
  },

  {
    id: "note-007",
    title: "Old Project Notes",
    content:
      "Previous project requirements and implementation notes. Keep this for future reference.",
    type: "text",
    color: "default",
    isPinned: false,
    isArchived: true,
    isDeleted: false,
    labels: ["archive", "projects"],
    createdAt: new Date("2026-07-10T10:30:00"),
    updatedAt: new Date("2026-07-25T12:00:00"),
  },

  {
    id: "note-008",
    title: "Old Shopping List",
    content:
      "Keyboard, mouse, notebook, USB cable, desk organizer, and headphones.",
    type: "checklist",
    color: "yellow",
    isPinned: false,
    isArchived: false,
    isDeleted: true,
    labels: ["personal", "shopping"],
    createdAt: new Date("2026-07-05T17:20:00"),
    updatedAt: new Date("2026-08-01T18:40:00"),
  },

  {
    id: "note-009",
    title: "Performance Optimization",
    content:
      "Investigate unnecessary React re-renders, optimize Zustand selectors, lazy load heavy components, and analyze bundle size.",
    type: "text",
    color: "blue",
    isPinned: true,
    isArchived: false,
    isDeleted: false,
    labels: ["react", "performance", "learning"],
    createdAt: new Date("2026-08-23T10:15:00"),
    updatedAt: new Date("2026-08-24T11:30:00"),
  },

  {
    id: "note-010",
    title: "Personal Goals",
    content:
      "Maintain consistent learning, build better projects, improve problem-solving skills, and work on communication.",
    type: "text",
    color: "green",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    labels: ["personal", "goals"],
    createdAt: new Date("2026-08-17T19:00:00"),
    updatedAt: new Date("2026-08-20T20:15:00"),
    reminder: {
      date: new Date("2026-08-30T08:00:00"),
      completed: false,
    },
  },

  {
    id: "note-011",
    title: "Ideas for Sticky Notes",
    content:
      "Add keyboard shortcuts, command palette, drag and drop, note history, import/export, offline support, and cloud synchronization.",
    type: "text",
    color: "purple",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    labels: ["ideas", "features"],
    createdAt: new Date("2026-08-24T12:00:00"),
    updatedAt: new Date("2026-08-24T12:30:00"),
  },

  {
    id: "note-012",
    title: "Completed Project",
    content:
      "Finalized the previous project and moved all related documentation to the archive.",
    type: "text",
    color: "default",
    isPinned: false,
    isArchived: true,
    isDeleted: false,
    labels: ["projects", "completed"],
    createdAt: new Date("2026-06-15T09:00:00"),
    updatedAt: new Date("2026-07-01T17:30:00"),
  },
];