
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MousePointer2, Palette, RefreshCcw } from "lucide-react";

export default function GamesPage() {
  const [bubbles, setBubbles] = useState<number[]>(Array.from({ length: 12 }, (_, i) => i));
  const [poppedCount, setPoppedCount] = useState(0);

  const playPopSound = useCallback(() => {
    // Using a more reliable, high-fidelity pop sound
    const audio = new Audio("https://actions.google.com/sounds/v1/foley/beads_pop.ogg");
    audio.volume = 0.6;
    audio.play().catch(err => console.error("Audio play blocked", err));
  }, []);

  const popBubble = (id: number) => {
    playPopSound();
    setBubbles(bubbles.filter(b => b !== id));
    setPoppedCount(prev => prev + 1);
    
    if (bubbles.length === 1) {
      setTimeout(() => {
        setBubbles(Array.from({ length: 12 }, (_, i) => i));
      }, 800);
    }
  };

  const resetBubbles = () => {
    setBubbles(Array.from({ length: 12 }, (_, i) => i));
  };

  return (
    <div className="space-y-8 bg-background min-h-screen">
      <div className="pt-8">
        <h1 className="text-4xl font-black font-headline mb-2 text-blue-900 uppercase tracking-tighter">Mood Booster Zone</h1>
        <p className="text-muted-foreground font-medium italic text-lg">Interactive tools designed to delight your senses and ground your focus.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-3xl bg-card rounded-[3.5rem] overflow-hidden group text-white">
          <CardHeader className="bg-primary/30 p-10 border-b border-white/10 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline flex items-center gap-3 text-white text-3xl font-black uppercase tracking-tight">
                <MousePointer2 className="w-8 h-8" />
                Stress Bubble Pop
              </CardTitle>
              <CardDescription className="text-white/50 font-black uppercase tracking-[0.3em] text-[10px] mt-2">Total Satisfaction Points: {poppedCount}</CardDescription>
            </div>
            <Button size="icon" variant="ghost" onClick={resetBubbles} className="rounded-2xl hover:bg-white/10 text-white">
              <RefreshCcw className="w-6 h-6" />
            </Button>
          </CardHeader>
          <CardContent className="p-12">
            <div className="grid grid-cols-4 gap-8">
              {bubbles.map((b) => (
                <button
                  key={b}
                  onClick={() => popBubble(b)}
                  className="w-24 h-24 rounded-full bg-white/5 border-4 border-white/10 shadow-3xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all animate-breathing relative group"
                >
                  <div className="absolute inset-3 bg-white/20 rounded-full blur-md opacity-40 group-hover:opacity-60" />
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20" />
                  <div className="absolute top-6 right-6 w-3 h-3 bg-white/40 rounded-full" />
                </button>
              ))}
              {Array.from({ length: 12 - bubbles.length }).map((_, i) => (
                <div key={`empty-${i}`} className="w-24 h-24 rounded-full bg-transparent border-2 border-dashed border-white/5 animate-pulse" />
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic">High-Fidelity Audio Feedback Active</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-3xl bg-card rounded-[3.5rem] overflow-hidden group text-white">
          <CardHeader className="bg-accent/30 p-10 border-b border-white/10">
            <CardTitle className="font-headline flex items-center gap-3 text-white text-3xl font-black uppercase tracking-tight">
              <Palette className="w-8 h-8" />
              Color Therapy
            </CardTitle>
            <CardDescription className="text-white/50 font-black uppercase tracking-[0.3em] text-[10px] mt-2">Visual grounding for deep calm.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[400px] w-full flex overflow-hidden">
              {['#3b82f6', '#06b6d4', '#6366f1', '#a855f7', '#ec4899', '#72A63F'].map((color, i) => (
                <div 
                  key={i} 
                  className="flex-1 hover:flex-[5] transition-all duration-1000 cursor-pointer border-r border-white/5 last:border-none relative group"
                  style={{ backgroundColor: color }}
                >
                   <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
              ))}
            </div>
            <div className="p-10 text-center bg-white/5 backdrop-blur-3xl">
              <p className="text-2xl italic text-white font-medium font-headline">"Focus on the edges where colors merge. Breathe with the spectrum."</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
