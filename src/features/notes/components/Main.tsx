import { useEffect, useMemo } from "react";
import { Pin } from "lucide-react";

import NoteCard from "./NoteCard";

import { mockNotes } from "../data/noteMockData";
import { useNoteStore } from "../store/note.store";
import { useUIStore } from "../store/ui.store";

const Main = () => {
  // --------------------------------
  // Zustand - Notes
  // --------------------------------

  const notes = useNoteStore((state) => state.notes);

  const initializeNotes = useNoteStore((state) => state.initializeNotes);

  // --------------------------------
  // Zustand - UI
  // --------------------------------

  const searchQuery = useUIStore((state) => state.searchQuery);

  const sortBy = useUIStore((state) => state.sortBy);

  const viewMode = useUIStore((state) => state.viewMode);

  // --------------------------------
  // Initialize Mock Data
  // --------------------------------

  useEffect(() => {
    if (notes.length === 0) {
      initializeNotes(mockNotes);
    }
  }, [notes.length, initializeNotes]);

  // --------------------------------
  // Filter + Search + Sort
  // --------------------------------

  const activeNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let result = notes.filter((note) => !note.isDeleted && !note.isArchived);

    // Search
    if (query) {
      result = result.filter((note) => {
        const title = note.title.toLowerCase();

        const content = note.content.toLowerCase();

        const labels = note.labels.join(" ").toLowerCase();

        return (
          title.includes(query) ||
          content.includes(query) ||
          labels.includes(query)
        );
      });
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "updated":
          return b.updatedAt.getTime() - a.updatedAt.getTime();

        case "created":
          return b.createdAt.getTime() - a.createdAt.getTime();

        case "oldest":
          return a.createdAt.getTime() - b.createdAt.getTime();

        case "title":
          return a.title.localeCompare(b.title);

        default:
          return 0;
      }
    });

    return result;
  }, [notes, searchQuery, sortBy]);

  // --------------------------------
  // Pinned / Other
  // --------------------------------

  const pinnedNotes = useMemo(
    () => activeNotes.filter((note) => note.isPinned),
    [activeNotes],
  );

  const otherNotes = useMemo(
    () => activeNotes.filter((note) => !note.isPinned),
    [activeNotes],
  );

  // --------------------------------
  // Layout
  // --------------------------------

  const layoutClass =
    viewMode === "grid"
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "flex flex-col gap-3";

  return (
    <main className="h-full overflow-y-auto p-2 sm:p-4">
      <div className="mx-auto w-full max-w-7xl">
        {/* Search Result Info */}
        {searchQuery && (
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Search results for{" "}
              <span className="font-medium text-foreground">
                "{searchQuery}"
              </span>
              {" · "}
              {activeNotes.length} {activeNotes.length === 1 ? "note" : "notes"}
            </p>
          </div>
        )}

        {/* ============================== */}
        {/* PINNED */}
        {/* ============================== */}

        {pinnedNotes.length > 0 && (
          <section className="mb-10">
            <div className="mb-4 flex items-center gap-2">
              <Pin className="size-4 fill-current" />

              <h2 className="text-sm font-semibold uppercase tracking-wider">
                Pinned
              </h2>

              <span className="text-xs text-muted-foreground">
                {pinnedNotes.length}
              </span>
            </div>

            <div className={layoutClass}>
              {pinnedNotes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </section>
        )}

        {/* ============================== */}
        {/* ALL NOTES */}
        {/* ============================== */}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider">
                All Notes
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                {activeNotes.length > 0
                  ? `${activeNotes.length} ${
                      activeNotes.length === 1 ? "note" : "notes"
                    }`
                  : "No notes available"}
              </p>
            </div>
          </div>

          {otherNotes.length > 0 ? (
            <div className={layoutClass}>
              {otherNotes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-60 items-center justify-center rounded-2xl border border-dashed">
              <div className="px-4 text-center">
                <h3 className="font-medium">
                  {searchQuery ? "No notes found" : "No notes yet"}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {searchQuery
                    ? "Try searching with a different keyword."
                    : "Create your first note to get started."}
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Main;
