import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EncryptionBadge } from "./EncryptionBadge";
import { FileText, Trash2 } from "lucide-react";
import type { Note } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface NotesListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (note: Note) => void;
  onDeleteNote: (noteId: string) => void;
}

export function NotesList({ notes, selectedNoteId, onSelectNote, onDeleteNote }: NotesListProps) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <FileText className="w-16 h-16 text-primary/40 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No notes yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Create your first encrypted note to start building your private knowledge base
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Your Notes ({notes.length})
      </h2>
      <div className="grid grid-cols-1 gap-4">
        {notes.map((note) => (
          <Card
            key={note.id}
            onClick={() => onSelectNote(note)}
            className={`p-6 cursor-pointer transition-all hover-elevate active-elevate-2 ${
              selectedNoteId === note.id ? 'border-l-4 border-l-primary' : ''
            }`}
            data-testid={`card-note-${note.id}`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold line-clamp-1 flex-1" data-testid={`text-note-title-${note.id}`}>
                  {note.title}
                </h3>
                <div className="flex items-center gap-2">
                  <EncryptionBadge isEncrypted={note.isEncrypted} />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNote(note.id);
                    }}
                    data-testid={`button-delete-${note.id}`}
                    className="h-8 w-8"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-note-preview-${note.id}`}>
                {note.content}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground/70 font-mono">
                <span data-testid={`text-note-time-${note.id}`}>
                  {formatDistanceToNow(note.timestamp, { addSuffix: true })}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
