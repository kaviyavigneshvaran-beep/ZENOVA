"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, MousePointer2, Palette, BookOpen } from "lucide-react";

export default function GamesPage() {
  const [bubbles, setBubbles] = useState<number[]>(Array.from({ length: 12 }, (_, i) => i));
  const [poppedCount, setPoppedCount] = useState(0);

  const popBubble = (id: number) => {
    setBubbles(bubbles.filter(b => b !== id));
    setPoppedCount(prev => prev + 1);
    if (bubbles.length === 1) {
      setTimeout(() => {
        setBubbles(Array.from({ length: 12 }, (_, i) => i));
      }, 500);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline mb-2">Mood Booster Zone</h1>
        <p className="text-muted-foreground">Interactive tools designed to distract and delight.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-md bg-white overflow-hidden">
          <CardHeader className="bg-primary text-white">
            <CardTitle className="font-headline flex items-center gap-2">
              <MousePointer2 className="w-5 h-5" />
              Pop-the-Stress Bubbles
            </CardTitle>
            <CardDescription className="text-white/80">Satisfying bubble pop sounds for instant relief. (Popped: {poppedCount})</CardDescription>
          </CardHeader>
          <CardContent className="p-10">
            <div className="grid grid-cols-4 gap-6">
              {bubbles.map((b) => (
                <button
                  key={b}
                  onClick={() => popBubble(b)}
                  className="w-16 h-16 rounded-full bg-primary/20 border-4 border-primary/10 shadow-inner flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-breathing"
                  style={{ animationDelay: `${b * 0.2}s` }}
                >
                  <div className="w-6 h-6 rounded-full bg-white/40 blur-sm" />
                </button>
              ))}
              {Array.from({ length: 12 - bubbles.length }).map((_, i) => (
                <div key={`empty-${i}`} className="w-16 h-16 rounded-full bg-transparent border-2 border-dashed border-primary/5" />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white overflow-hidden">
          <CardHeader className="bg-accent text-accent-foreground">
            <CardTitle className="font-headline flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Color Therapy Screen
            </CardTitle>
            <CardDescription className="text-accent-foreground/80">Immerse yourself in calming spectrums.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[300px] w-full flex overflow-hidden">
              {['#72A63F', '#D1D147', '#3F72A6', '#A63F72', '#723FA6'].map((color, i) => (
                <div 
                  key={i} 
                  className="flex-1 hover:flex-[2] transition-all duration-500 cursor-pointer"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="p-6 text-center">
              <p className="text-sm italic text-muted-foreground">"Focus on the transitions between colors. Breathe in blue, breathe out red."</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-none shadow-md bg-white overflow-hidden">
          <CardHeader className="border-b bg-secondary/20">
            <CardTitle className="font-headline flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Quick Journaling Challenge
            </CardTitle>
            <CardDescription>Small prompts for a healthier mindset.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="bg-background rounded-3xl p-8 border-2 border-dashed border-primary/20">
              <h4 className="text-xl font-bold mb-4 text-center">Prompt: "What is one thing you can control today?"</h4>
              <textarea 
                className="w-full min-h-[150px] p-4 rounded-2xl bg-white border-none focus:ring-2 focus:ring-primary shadow-sm resize-none"
                placeholder="Start typing your heart out..."
              ></textarea>
              <div className="mt-4 flex justify-end">
                <Button className="rounded-xl px-8">Save Reflection</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}