import { Button } from "@/components/ui/button";
import type { Note } from "../types/note.store.type";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bell, MoreHorizontal, Pin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const colorStyles: Record<Note["color"], string> = {
  default: "bg-card border-border hover:border-foreground/20",
  yellow:
    "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900/60 hover:border-yellow-300 dark:hover:border-yellow-800",
  blue: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900/60 hover:border-blue-300 dark:hover:border-blue-800",
  green:
    "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900/60 hover:border-green-300 dark:hover:border-green-800",
  pink: "bg-pink-50 dark:bg-pink-950/30 border-pink-200 dark:border-pink-900/60 hover:border-pink-300 dark:hover:border-pink-800",
  purple:
    "bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-900/60 hover:border-purple-300 dark:hover:border-purple-800",
  orange:
    "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900/60 hover:border-orange-300 dark:hover:border-orange-800",
};

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const NoteCard = ({ note }: { note: Note }) => {
  return (
    <Card
      className={`group flex h-full flex-col   shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${colorStyles[note.color]}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="line-clamp-2 text-base font-semibold leading-6">
            {note.title}
          </CardTitle>

          <div className="flex shrink-0 items-center gap-1">
            {note.isPinned && (
              <Pin className="size-4 fill-current text-foreground/60" />
            )}

            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-full opacity-60 transition-opacity hover:opacity-100"
            >
              <MoreHorizontal className="size-4" />
              <span className="sr-only">Note options</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="line-clamp-5 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
          {note.content}
        </p>

        {note.labels.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {note.labels.map((label) => (
              <Badge
                key={label}
                variant="secondary"
                className="rounded-full bg-background/70 px-2.5 py-0.5 text-xs font-normal"
              >
                #{label}
              </Badge>
            ))}
          </div>
        )}

        {note.reminder && !note.reminder.completed && (
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <Bell className="size-3.5" />

            <span>Reminder: {formatDate(note.reminder.date)}</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-between border-t border-border/40 pt-3 text-xs text-muted-foreground">
        <span>{formatDate(note.updatedAt)}</span>

        {note.type === "checklist" && (
          <span className="rounded-full bg-background/60 px-2 py-1">
            Checklist
          </span>
        )}
      </CardFooter>
    </Card>
  );
};

export default NoteCard;
