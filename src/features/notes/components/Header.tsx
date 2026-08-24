import { useEffect, useState } from "react";
import {
  ArrowDownAZ,
  Check,
  Grid2X2,
  List,
  Plus,
  Search,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUIStore, type SortOption, type ViewMode } from "../store/ui.store";
import { useDebounce } from "../hooks/useDebounce";

const Header = () => {
  const searchQuery = useUIStore((state) => state.searchQuery);

  const setSearchQuery = useUIStore((state) => state.setSearchQuery);

  const viewMode = useUIStore((state) => state.viewMode);

  const setViewMode = useUIStore((state) => state.setViewMode);

  const sortBy = useUIStore((state) => state.sortBy);

  const setSortBy = useUIStore((state) => state.setSortBy);

  const [inputValue, setInputValue] = useState(searchQuery);

  const debouncedSearch = useDebounce(inputValue, 300);

  useEffect(() => {
    setSearchQuery(debouncedSearch);
  }, [debouncedSearch, setSearchQuery]);

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
  };

  const handleViewChange = (mode: ViewMode) => {
    setViewMode(mode);
  };

  const clearSearch = () => {
    setInputValue("");
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur-xl">
      <div className="flex h-16 justify-between items-center gap-3 px-4 sm:px-6">
        {/* Logo / Title */}
        <div className="hidden shrink-0 sm:block">
          <h1 className="text-lg font-semibold tracking-tight">Sticky Notes</h1>
        </div>
        {/* left part */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative min-w-0 flex-1 sm:max-w-xl">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Search notes..."
              className="h-10 rounded-xl border-muted bg-muted/40 pl-9 pr-9 shadow-none focus-visible:bg-background"
            />

            {inputValue && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={clearSearch}
                className="absolute right-1 top-1/2 size-8 -translate-y-1/2 rounded-lg"
              >
                <X className="size-4" />
                <span className="sr-only">Clear search</span>
              </Button>
            )}
          </div>

          {/* Desktop Controls */}
          <div className="hidden items-center gap-1 md:flex">
            {/* Sort */}
            <DropdownMenu>
              <DropdownMenuTrigger className="rounded-xl flex gap-1 border p-3  items-center">
                <ArrowDownAZ className="size-4" />
                <span className="text-xs" >Sort</span>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => handleSortChange("updated")}>
                  Recently updated
                  {sortBy === "updated" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => handleSortChange("created")}>
                  Recently created
                  {sortBy === "created" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => handleSortChange("title")}>
                  Title A-Z
                  {sortBy === "title" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => handleSortChange("oldest")}>
                  Oldest first
                  {sortBy === "oldest" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* View Mode */}
            <div className="ml-1 flex rounded-xl border bg-muted/40 p-1">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => handleViewChange("grid")}
                className="size-8 rounded-lg"
              >
                <Grid2X2 className="size-4" />

                <span className="sr-only">Grid view</span>
              </Button>

              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => handleViewChange("list")}
                className="size-8 rounded-lg"
              >
                <List className="size-4" />

                <span className="sr-only">List view</span>
              </Button>
            </div>

            {/* New Note */}
            <Button className="ml-2 gap-2 rounded-xl">
              <Plus className="size-4" />
              <span>New Note</span>
            </Button>
          </div>

          {/* Mobile New Note */}
          <Button size="icon" className="shrink-0 rounded-xl md:hidden">
            <Plus className="size-4" />

            <span className="sr-only">Create new note</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
