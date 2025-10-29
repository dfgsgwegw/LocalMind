import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, Loader2 } from "lucide-react";
import { EncryptionBadge } from "./EncryptionBadge";
import type { Note } from "@shared/schema";

interface NoteEditorProps {
  note: Note | null;
  onSave: (title: string, content: string) => Promise<void>;
  isSaving: boolean;
}

export function NoteEditor({ note, onSave, isSaving }: NoteEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCharCount(note.content.length);
    } else {
      setTitle("");
      setContent("");
      setCharCount(0);
    }
  }, [note]);

  const handleSave = async () => {
    if (title.trim() && content.trim()) {
      await onSave(title, content);
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    setCharCount(newContent.length);
  };

  return (
    <Card className="p-8">
      <div className="space-y-6">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-2xl font-semibold bg-transparent border-none outline-none placeholder:text-muted-foreground"
          data-testid="input-note-title"
        />
        
        <Textarea
          placeholder="Start writing your thoughts..."
          value={content}
          onChange={handleContentChange}
          className="min-h-[300px] text-base resize-none border-0 focus-visible:ring-0 p-0"
          data-testid="input-note-content"
        />

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-3">
            <Button
              onClick={handleSave}
              disabled={isSaving || !title.trim() || !content.trim()}
              data-testid="button-save-note"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Note
                </>
              )}
            </Button>
            {note && <EncryptionBadge isEncrypted={note.isEncrypted} />}
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground font-mono" data-testid="text-char-count">
              {charCount} characters
            </span>
            {!isSaving && title && content && (
              <span className="text-xs text-green-400 flex items-center gap-1" data-testid="text-save-status">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Saved locally
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
