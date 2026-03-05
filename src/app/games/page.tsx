"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MousePointer2, Palette, BookOpen, Volume2 } from "lucide-react";

export default function GamesPage() {
  const [bubbles, setBubbles] = useState<number[]>(Array.from({ length: 12 }, (_, i) => i));
  const [poppedCount, setPoppedCount] = useState(0);
  const popAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload the sound
    if (popAudioRef.current) {
      popAudioRef.current.load();
    }
  }, []);

  const popBubble = (id: number) => {
    if (popAudioRef.current) {
      // Create a fresh clone for overlapping sounds
      const sound = popAudioRef.current.cloneNode() as HTMLAudioElement;
      sound.volume = 0.5;
      sound.play().catch(e => console.error("Pop sound failed", e));
    }
    setBubbles(bubbles.filter(b => b !== id));
    setPoppedCount(prev => prev + 1);
    
    if (bubbles.length === 1) {
      setTimeout(() => {
        setBubbles(Array.from({ length: 12 }, (_, i) => i));
      }, 500);
    }
  };

  return (
    <div className="space-y-8 bg-background min-h-screen">
      {/* Pop sound source */}
      <audio ref={popAudioRef} src="https://actions.google.com/sounds/v1/foley/beads_pop.ogg" preload="auto" />
      
      <div className="pt-8">
        <h1 className="text-4xl font-black font-headline mb-2 text-blue-900">Mood Booster Zone</h1>
        <p className="text-muted-foreground font-medium italic text-lg">Interactive tools designed to distract and delight with realistic feedback.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden group text-white">
          <CardHeader className="bg-primary/20 p-8 border-b border-white/5">
            <CardTitle className="font-headline flex items-center gap-2 text-white text-2xl font-black">
              <MousePointer2 className="w-6 h-6" />
              Pop-the-Stress Bubbles
            </CardTitle>
            <CardDescription className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Total Popped: {poppedCount}</CardDescription>
          </CardHeader>
          <CardContent className="p-10">
            <div className="grid grid-cols-4 gap-6">
              {bubbles.map((b) => (
                <button
                  key={b}
                  onClick={() => popBubble(b)}
                  className="w-20 h-20 rounded-full bg-white/5 border-4 border-white/10 shadow-inner flex items-center justify-center hover:scale-110 active:scale-90 transition-all animate-breathing relative group"
                >
                  <div className="absolute inset-2 bg-white/20 rounded-full blur-sm opacity-50" />
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20" />
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full" />
                </button>
              ))}
              {Array.from({ length: 12 - bubbles.length }).map((_, i) => (
                <div key={`empty-${i}`} className="w-20 h-20 rounded-full bg-transparent border-2 border-dashed border-white/5" />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden group text-white">
          <CardHeader className="bg-accent/20 p-8 border-b border-white/5">
            <CardTitle className="font-headline flex items-center gap-2 text-white text-2xl font-black">
              <Palette className="w-6 h-6" />
              Color Therapy
            </CardTitle>
            <CardDescription className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Immerse yourself in calming spectrums.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[300px] w-full flex overflow-hidden">
              {['#3b82f6', '#06b6d4', '#6366f1', '#a855f7', '#ec4899'].map((color, i) => (
                <div 
                  key={i} 
                  className="flex-1 hover:flex-[3] transition-all duration-700 cursor-pointer border-r border-white/5 last:border-none"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="p-8 text-center bg-white/5">
              <p className="text-lg italic text-white/80 font-medium">"Focus on the transitions. Breathe in blue, breathe out light."</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden text-white">
          <CardHeader className="border-b border-white/5 bg-white/5 p-8">
            <CardTitle className="font-headline flex items-center gap-2 text-white text-2xl font-black">
              <BookOpen className="w-6 h-6 text-primary" />
              Quick Journaling Challenge
            </CardTitle>
            <CardDescription className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Small prompts for a healthier mindset.</CardDescription>
          </CardHeader>
          <CardContent className="p-10">
            <div className="bg-white/5 rounded-[2.5rem] p-10 border-2 border-dashed border-white/10">
              <h4 className="text-2xl font-black mb-6 text-center text-white">"What is one thing you can control today?"</h4>
              <textarea 
                className="w-full min-h-[180px] p-6 rounded-3xl bg-white/5 border border-white/10 focus:ring-4 focus:ring-primary/20 text-white text-xl placeholder:text-white/20 resize-none transition-all"
                placeholder="Start typing your heart out..."
              ></textarea>
              <div className="mt-8 flex justify-center">
                <Button className="rounded-full px-12 h-16 text-xl font-black bg-white text-primary hover:bg-white/90 shadow-xl">Save Reflection</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
