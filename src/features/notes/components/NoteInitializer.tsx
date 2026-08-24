import { useEffect } from "react";

import { mockNotes } from "../data/noteMockData";
import { useNoteStore } from "../store/note.store";

const NoteInitializer = () => {
  const notes = useNoteStore((state) => state.notes);
  const initializeNotes = useNoteStore((state) => state.initializeNotes);

  useEffect(() => {
    if (notes.length === 0) {
      initializeNotes(mockNotes);
    }
  }, [notes.length, initializeNotes]);

  return null;
};

export default NoteInitializer;
