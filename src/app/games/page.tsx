"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MousePointer2, Palette, RefreshCcw } from "lucide-react";

export default function GamesPage() {

  const [bubbles, setBubbles] = useState<number[]>(Array.from({ length: 12 }, (_, i) => i));
  const [poppedCount, setPoppedCount] = useState(0);

  const popSound = useRef<HTMLAudioElement | null>(null);
  const colorSound = useRef<HTMLAudioElement | null>(null);

  /* Bubble Pop Sound */
  const playPopSound = () => {
    if (!popSound.current) {
      popSound.current = new Audio(
        "https://image2url.com/r2/default/audio/1772758652603-e73a0454-8410-480b-ad94-f424778addad.mp3"
      );
      popSound.current.volume = 0.7;
    }

    popSound.current.currentTime = 0;
    popSound.current.play().catch(() => {});
  };

  /* Color Therapy Sound */
  const playColorSound = () => {
    if (!colorSound.current) {
      colorSound.current = new Audio(
        "https://image2url.com/r2/default/audio/1772758558322-10d7aab7-2e83-4991-9413-e57d9084c188.mp3"
      );
      colorSound.current.volume = 0.6;
    }

    colorSound.current.currentTime = 0;
    colorSound.current.play().catch(() => {});
  };

  const popBubble = (id: number) => {
    playPopSound();

    const updated = bubbles.filter((b) => b !== id);
    setBubbles(updated);
    setPoppedCount((prev) => prev + 1);

    if (updated.length === 0) {
      setTimeout(() => {
        setBubbles(Array.from({ length: 12 }, (_, i) => i));
      }, 800);
    }
  };

  const resetBubbles = () => {
    setBubbles(Array.from({ length: 12 }, (_, i) => i));
  };

  const colors = [
    "#3b82f6",
    "#06b6d4",
    "#6366f1",
    "#a855f7",
    "#ec4899",
    "#72A63F"
  ];

  return (
    <div className="space-y-8 bg-background min-h-screen">

      <div className="pt-8">
        <h1 className="text-4xl font-black mb-2 text-blue-900 uppercase tracking-tighter">
          Mood Booster Zone
        </h1>
        <p className="text-muted-foreground italic text-lg">
          Interactive tools designed to delight your senses and ground your focus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Stress Bubble Pop */}
        <Card className="border-none shadow-xl bg-card rounded-[3.5rem] overflow-hidden text-white">

          <CardHeader className="bg-primary/30 p-10 border-b border-white/10 flex justify-between">

            <div>
              <CardTitle className="flex items-center gap-3 text-3xl font-black uppercase">
                <MousePointer2 className="w-8 h-8" />
                Stress Bubble Pop
              </CardTitle>

              <CardDescription className="text-white/50 uppercase tracking-[0.3em] text-[10px] mt-2">
                Total Satisfaction Points: {poppedCount}
              </CardDescription>
            </div>

            <Button
              size="icon"
              variant="ghost"
              onClick={resetBubbles}
              className="rounded-2xl hover:bg-white/10 text-white"
            >
              <RefreshCcw className="w-6 h-6" />
            </Button>

          </CardHeader>

          <CardContent className="p-12">

            <div className="grid grid-cols-4 gap-8">

              {bubbles.map((b) => (
                <button
                  key={b}
                  onClick={() => popBubble(b)}
                  className="w-24 h-24 rounded-full bg-white/5 border-4 border-white/10 flex items-center justify-center hover:scale-110 active:scale-90 transition-all relative group"
                >
                  <div className="absolute inset-3 bg-white/20 rounded-full blur-md opacity-40 group-hover:opacity-60" />
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20" />
                  <div className="absolute top-6 right-6 w-3 h-3 bg-white/40 rounded-full" />
                </button>
              ))}

              {Array.from({ length: 12 - bubbles.length }).map((_, i) => (
                <div
                  key={i}
                  className="w-24 h-24 rounded-full border-2 border-dashed border-white/5 animate-pulse"
                />
              ))}

            </div>

          </CardContent>
        </Card>


        {/* Color Therapy */}
        <Card className="border-none shadow-xl bg-card rounded-[3.5rem] overflow-hidden text-white">

          <CardHeader className="bg-accent/30 p-10 border-b border-white/10">

            <CardTitle className="flex items-center gap-3 text-3xl font-black uppercase">
              <Palette className="w-8 h-8" />
              Color Therapy
            </CardTitle>

            <CardDescription className="text-white/50 uppercase tracking-[0.3em] text-[10px] mt-2">
              Visual grounding for deep calm.
            </CardDescription>

          </CardHeader>

          <CardContent className="p-0">

            <div className="h-[400px] flex overflow-hidden">

              {colors.map((color, i) => (
                <div
                  key={i}
                  onClick={playColorSound}
                  className="flex-1 hover:flex-[5] transition-all duration-1000 cursor-pointer border-r border-white/5 last:border-none relative group"
                  style={{ backgroundColor: color }}
                >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
              ))}

            </div>

            <div className="p-10 text-center bg-white/5 backdrop-blur-3xl">
              <p className="text-2xl italic text-white font-medium">
                "Focus on the edges where colors merge. Breathe with the spectrum."
              </p>
            </div>

          </CardContent>
        </Card>

      </div>
    </div>
  );
}