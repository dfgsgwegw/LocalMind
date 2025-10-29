import { useState, useEffect } from "react";
import { Lock, Plus, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NoteEditor } from "@/components/NoteEditor";
import { NotesList } from "@/components/NotesList";
import { ChatInterface } from "@/components/ChatInterface";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { useToast } from "@/hooks/use-toast";
import type { Note, ChatMessage } from "@shared/schema";
import { getOrCreateSessionKey, encryptText, decryptText } from "@/lib/encryption";
import { saveNote, getAllNotes, deleteNote } from "@/lib/notesDb";
import { apiRequest } from "@/lib/queryClient";

const EXAMPLE_NOTES = [
  {
    title: "2025 Personal Goals",
    content: `My goals for this year:

Health & Fitness:
- Exercise 4x per week (yoga, running, strength training)
- Drink 8 glasses of water daily
- Meal prep on Sundays
- Get 7-8 hours of sleep

Career:
- Complete React certification by March
- Ask for promotion in Q2 review
- Build 3 portfolio projects
- Network with 2 new industry connections monthly

Personal Development:
- Read 24 books (2 per month)
- Learn conversational Spanish
- Start meditation practice (10 min daily)
- Journal 3x per week

Financial:
- Save $500/month
- Pay off credit card by June
- Start emergency fund (goal: $5000)
- Track expenses weekly`,
  },
  {
    title: "Mom's Lasagna Recipe",
    content: `The best lasagna recipe from Mom - family favorite!

Ingredients:
- 1 lb ground beef
- 1 jar marinara sauce (24 oz)
- 15 oz ricotta cheese
- 2 cups shredded mozzarella
- 1/2 cup parmesan cheese
- 1 egg
- 12 lasagna noodles
- Italian seasoning, garlic, salt, pepper

Instructions:
1. Brown ground beef with garlic, add marinara
2. Cook noodles according to package
3. Mix ricotta, 1 cup mozzarella, parmesan, egg, and seasonings
4. Layer: sauce, noodles, cheese mixture, repeat 3 times
5. Top with remaining mozzarella
6. Bake at 375°F for 45 minutes, covered
7. Let rest 15 minutes before serving

Mom's tip: Make two and freeze one! Also tastes better the next day.`,
  },
  {
    title: "Book Notes: Atomic Habits",
    content: `Key takeaways from "Atomic Habits" by James Clear:

Main Ideas:
- Habits compound over time - small changes lead to remarkable results
- Focus on systems, not goals
- Identity-based habits work better than outcome-based

The 4 Laws of Behavior Change:
1. Make it Obvious - design environment for success
2. Make it Attractive - bundle habits with things you enjoy
3. Make it Easy - reduce friction, 2-minute rule
4. Make it Satisfying - track progress, reward yourself

Favorite Quote:
"You do not rise to the level of your goals. You fall to the level of your systems."

Implementation:
- Started habit stacking: after coffee → meditate 5 min
- Tracking workouts on calendar with X marks
- Removed phone from bedroom for better sleep`,
  },
  {
    title: "Q1 Team Meeting - March 15",
    content: `Quarterly planning meeting with marketing team

Attendees: Sarah, Mike, Jessica, Tom, Me

Key Discussion Points:
- Q4 campaign performed 23% above target
- New product launch scheduled for May 1st
- Budget increase approved for social media ads ($15K)

Action Items:
- Sarah: Finalize influencer partnerships by March 30
- Mike: Create launch campaign mockups by March 22
- Me: Analyze competitor positioning, report due April 1
- Jessica: Set up email automation sequences
- Tom: Coordinate with product team on messaging

Next Meeting: April 12, 2:00 PM

Notes:
- CEO wants emphasis on sustainability messaging
- Consider TikTok for younger demographic (18-25)
- Budget review meeting scheduled for end of Q2`,
  },
  {
    title: "Weekend Getaway Ideas",
    content: `Planning a summer weekend trip with Alex and Emma

Option 1: Beach House in Santa Cruz
- Cost: $300/night split 3 ways = $100 each
- Activities: surfing, bonfire, seafood restaurants
- Drive: 2 hours
- Best dates: June 15-17

Option 2: Cabin in Tahoe
- Cost: $250/night split 3 ways = $83 each
- Activities: hiking, kayaking, stargazing
- Drive: 3.5 hours
- Best dates: July 20-22

Option 3: Wine Country (Napa/Sonoma)
- Cost: Airbnb $200/night = $67 each
- Activities: wine tasting, spa, fancy dinners
- Drive: 1.5 hours
- Best dates: August 10-12

Everyone's vote: Leaning toward Option 2 (Tahoe) for hiking!

To Do:
- Check Emma's work schedule
- Book by end of month for better rates
- Plan hiking trails and pack list`,
  },
  {
    title: "App Idea: Local Farmers Market Finder",
    content: `Mobile app concept for finding local farmers markets

Problem:
- Hard to find farmers markets in new neighborhoods
- Don't know what vendors will be there
- Miss out on seasonal produce

Solution:
An app that shows nearby farmers markets with:
- Real-time vendor lists
- What's in season this week
- User reviews and photos
- Notification when favorite vendors are present
- Map with parking info

Features:
- GPS-based market discovery
- Filter by: organic, accepts EBT, pet-friendly, etc.
- Save favorite vendors
- Shopping list maker
- Recipe suggestions based on seasonal produce

Monetization Ideas:
- Vendor subscription for premium listings
- Sponsored recipes from local chefs
- Partnership with delivery services

Next Steps:
- Research similar apps (check App Store)
- Survey 20 regular market-goers
- Sketch basic wireframes
- Estimate development cost`,
  },
  {
    title: "Spanish Learning Progress",
    content: `Learning Spanish - tracking my progress

Current Level: Beginner (A2)
Started: January 2025
Goal: Conversational fluency for Barcelona trip in October

Study Routine:
- Duolingo: 20 min daily (68 day streak!)
- iTalki conversation practice: 2x per week
- Spanish podcast: "Notes in Spanish" during commute
- Netflix with Spanish subtitles: 30 min/day

Vocabulary Mastered:
- Common greetings and introductions
- Numbers, dates, time
- Food and restaurant vocabulary
- Directions and transportation
- Present tense regular verbs

Current Challenges:
- Conjugating irregular verbs (ser, estar, ir)
- Understanding native speakers at normal speed
- Remembering gender of nouns

This Week's Goals:
- Learn past tense (preterite)
- Memorize 50 new words
- Practice ordering food in Spanish (role-play)
- Watch one episode of "La Casa de Papel"

Useful Phrases I Use Daily:
- "¿Cómo se dice... en español?" (How do you say... in Spanish?)
- "Más despacio, por favor" (Slower, please)
- "No entiendo" (I don't understand)`,
  },
  {
    title: "Monthly Budget - March 2025",
    content: `Personal budget and expenses tracking

Income: $4,200/month (after tax)

Fixed Expenses:
- Rent: $1,400
- Car payment: $320
- Insurance (car + health): $280
- Phone: $65
- Utilities: $110
- Student loan: $250
Total Fixed: $2,425

Variable Expenses Budget:
- Groceries: $400
- Dining out: $200
- Gas: $150
- Entertainment: $100
- Gym membership: $45
- Subscriptions (Netflix, Spotify): $30
Total Variable: $925

Savings & Debt:
- Emergency fund: $500
- Retirement (401k): $350
Total Savings: $850

Remaining: $0 (tight but balanced!)

March Actual Spending (as of 3/15):
- Groceries: $186 (on track)
- Dining out: $127 (over by $27)
- Gas: $75 (on track)
- Entertainment: $45 (movie + concert ticket)

Notes:
- Need to cut back on coffee shops ($4/day adds up!)
- Got a $200 tax refund - adding to emergency fund
- Car insurance renewal next month - shop around for better rate?`,
  },
];

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState<string>("");
  const [showWelcome, setShowWelcome] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const session = getOrCreateSessionKey();
    setEncryptionKey(session.key);
    loadNotes();
  }, []);

  useEffect(() => {
    setShowWelcome(notes.length === 0);
  }, [notes]);

  const loadNotes = async () => {
    try {
      const allNotes = await getAllNotes();
      const session = getOrCreateSessionKey();
      
      // Decrypt notes in memory only - never store plaintext in IndexedDB
      const decryptedNotes = allNotes.map(note => {
        if (note.isEncrypted && note.encryptedContent) {
          const decryptedContent = decryptText(note.encryptedContent, session.key);
          // Reconstruct note with decrypted content (in-memory only)
          return { ...note, content: decryptedContent };
        }
        return note;
      });
      
      setNotes(decryptedNotes);
    } catch (error) {
      toast({
        title: "Error loading notes",
        description: "Failed to load your notes from local storage",
        variant: "destructive",
      });
    }
  };

  const handleSaveNote = async (title: string, content: string) => {
    setIsSaving(true);
    try {
      const session = getOrCreateSessionKey();
      const encryptedContent = encryptText(content, session.key);
      
      // Create note with encrypted content
      // Content field will be stripped before saving to IndexedDB
      const note: Note = {
        id: selectedNote?.id || `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        title,
        content, // This is kept in memory but NOT saved to IndexedDB
        encryptedContent, // Only this is saved to IndexedDB
        timestamp: Date.now(),
        isEncrypted: true,
      };

      await saveNote(note);
      await loadNotes(); // This will decrypt from IndexedDB into memory
      
      toast({
        title: "Note saved",
        description: "Your encrypted note has been saved locally",
      });
      
      // Update selected note with decrypted content (in-memory)
      setSelectedNote({ ...note, content });
    } catch (error) {
      toast({
        title: "Error saving note",
        description: "Failed to save your note",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleNewNote = () => {
    setSelectedNote(null);
    setShowWelcome(false);
  };

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note);
    setShowWelcome(false);
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      await deleteNote(noteId);
      
      // If the deleted note was selected, clear selection
      if (selectedNote?.id === noteId) {
        setSelectedNote(null);
      }
      
      await loadNotes();
      
      toast({
        title: "Note deleted",
        description: "Your note has been removed",
      });
    } catch (error) {
      toast({
        title: "Error deleting note",
        description: "Failed to delete your note",
        variant: "destructive",
      });
    }
  };

  const handleLoadExamples = async () => {
    setIsSaving(true);
    try {
      const session = getOrCreateSessionKey();
      
      for (const example of EXAMPLE_NOTES) {
        const encryptedContent = encryptText(example.content, session.key);
        // Create note - content will be stripped before IndexedDB storage
        const note: Note = {
          id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          title: example.title,
          content: example.content, // In-memory only, not saved to IndexedDB
          encryptedContent, // Only this is saved to IndexedDB
          timestamp: Date.now(),
          isEncrypted: true,
        };
        await saveNote(note);
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      await loadNotes(); // Decrypt all notes from IndexedDB into memory
      setShowWelcome(false);
      
      toast({
        title: "Example notes loaded",
        description: "Try asking about your goals, budget, recipes, or travel plans!",
      });
    } catch (error) {
      toast({
        title: "Error loading examples",
        description: "Failed to load example notes",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendMessage = async (query: string) => {
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      role: "user",
      content: query,
      timestamp: Date.now(),
    };

    setChatMessages(prev => [...prev, userMessage]);
    setIsChatLoading(true);

    try {
      const notesContext = notes.map(note => ({
        id: note.id,
        title: note.title,
        content: note.content,
      }));

      const response = await apiRequest(
        'POST',
        '/api/chat',
        { query, notes: notesContext }
      );

      const data = await response.json() as { answer: string };

      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        role: "assistant",
        content: data.answer,
        timestamp: Date.now(),
      };

      setChatMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get response from AI",
        variant: "destructive",
      });
    } finally {
      setIsChatLoading(false);
    }
  };

  if (showWelcome) {
    return (
      <div className="min-h-screen">
        <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">LocalMind</h1>
                  <p className="text-xs text-muted-foreground font-mono">Offline AI Memory Hub</p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border">
                <Lock className="w-4 h-4 text-green-400" />
                <span className="text-sm font-mono text-muted-foreground">Session Encrypted</span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <WelcomeScreen 
            onCreateFirstNote={handleNewNote}
            onLoadExamples={handleLoadExamples}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">LocalMind</h1>
                <p className="text-xs text-muted-foreground font-mono">Offline AI Memory Hub</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border">
                <Lock className="w-4 h-4 text-green-400" />
                <span className="text-sm font-mono text-muted-foreground">Session Encrypted</span>
              </div>
              <Button onClick={handleNewNote} data-testid="button-new-note">
                <Plus className="w-4 h-4 mr-2" />
                New Note
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <NoteEditor
              note={selectedNote}
              onSave={handleSaveNote}
              isSaving={isSaving}
            />
            
            <NotesList
              notes={notes}
              selectedNoteId={selectedNote?.id || null}
              onSelectNote={handleSelectNote}
              onDeleteNote={handleDeleteNote}
            />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 h-[calc(100vh-8rem)]">
              <ChatInterface
                messages={chatMessages}
                onSendMessage={handleSendMessage}
                isLoading={isChatLoading}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
