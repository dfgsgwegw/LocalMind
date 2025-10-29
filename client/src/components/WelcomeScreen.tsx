import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Lock, MessageCircle, FileText, Lightbulb, BookOpen, Code, Briefcase, Heart, TrendingUp } from "lucide-react";

interface WelcomeScreenProps {
  onCreateFirstNote: () => void;
  onLoadExamples: () => void;
}

export function WelcomeScreen({ onCreateFirstNote, onLoadExamples }: WelcomeScreenProps) {
  const useCases = [
    {
      icon: BookOpen,
      title: "Personal Knowledge Base",
      description: "Store research notes, book summaries, and learning materials. Ask your AI to recall specific topics instantly.",
      example: "Store notes from 12 books on productivity, then ask: 'What habits do successful people have in common?'"
    },
    {
      icon: Code,
      title: "Developer's Code Snippets Library",
      description: "Save code snippets, solutions to bugs, and technical documentation privately.",
      example: "Keep API integration notes, then ask: 'How did I fix that authentication error with Firebase last month?'"
    },
    {
      icon: Briefcase,
      title: "Meeting Notes & Work Projects",
      description: "Encrypted work notes, client feedback, and project decisions that never leave your device.",
      example: "Document 20 client meetings, then ask: 'What features did clients request most for the mobile app?'"
    },
    {
      icon: Heart,
      title: "Health & Wellness Tracking",
      description: "Private journal for symptoms, medications, workout routines, and mental health reflections.",
      example: "Track daily mood and activities, then ask: 'What patterns do I see between my sleep and energy levels?'"
    },
    {
      icon: Lightbulb,
      title: "Creative Writing & Ideas",
      description: "Capture story ideas, character notes, and plot outlines for your creative projects.",
      example: "Save 15 character backstories, then ask: 'Which characters would create the most conflict in my story?'"
    },
    {
      icon: TrendingUp,
      title: "Investment & Finance Research",
      description: "Keep private notes on stocks, crypto, market analysis, and financial strategies.",
      example: "Document research on 10 companies, then ask: 'What are the key risks I noted about tech stocks?'"
    },
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 space-y-12">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border-2 border-primary/20">
            <Brain className="w-10 h-10 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold">Welcome to LocalMind</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your private, offline AI notebook. Write encrypted notes and chat with your own knowledge using Dobby 70B AI - all stored locally.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-center mb-8">Real-World Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, idx) => (
            <Card key={idx} className="p-6 space-y-4 hover-elevate">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                  <useCase.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-base">{useCase.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {useCase.description}
              </p>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground/80 italic">
                  <span className="font-semibold text-foreground">Example: </span>
                  {useCase.example}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Card className="p-8 bg-card/50 border-primary/20">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <MessageCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold mb-3">Ask Your AI Anything About Your Notes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div className="space-y-2">
                  <p className="font-mono bg-background/50 p-2 rounded text-xs">"What did I learn from my React course?"</p>
                  <p className="font-mono bg-background/50 p-2 rounded text-xs">"Find my notes on API security best practices"</p>
                  <p className="font-mono bg-background/50 p-2 rounded text-xs">"What were the action items from last week's meeting?"</p>
                </div>
                <div className="space-y-2">
                  <p className="font-mono bg-background/50 p-2 rounded text-xs">"List all book recommendations I've saved"</p>
                  <p className="font-mono bg-background/50 p-2 rounded text-xs">"What workout routine worked best for me?"</p>
                  <p className="font-mono bg-background/50 p-2 rounded text-xs">"Summarize my investment research on Tesla"</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={onCreateFirstNote} size="lg" data-testid="button-create-first-note">
              <FileText className="w-4 h-4 mr-2" />
              Create Your First Note
            </Button>
            <Button onClick={onLoadExamples} variant="outline" size="lg" data-testid="button-load-examples">
              Load Example Notes
            </Button>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-green-400" />
          <span>AES-256 Encrypted</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-muted-foreground/30"></div>
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-primary" />
          <span>Powered by Dobby 70B</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-muted-foreground/30"></div>
        <span>100% Offline Storage</span>
      </div>
    </div>
  );
}
