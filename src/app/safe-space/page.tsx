"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Waves, 
  Trees, 
  CloudRain, 
  Moon, 
  Volume2, 
  ArrowLeft,
  Wind
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const ENVIRONMENTS = [
  { 
    id: "beach", 
    name: "Ocean Beach", 
    icon: Waves, 
    color: "from-blue-600 to-cyan-800", 
    image: "https://picsum.photos/seed/beach-zen/1920/1080",
    quote: "The waves are whispering peace to your soul."
  },
  { 
    id: "forest", 
    name: "Deep Forest", 
    icon: Trees, 
    color: "from-blue-900 to-emerald-900", 
    image: "https://picsum.photos/seed/forest-zen/1920/1080",
    quote: "Breathe in the ancient silence of the woods."
  },
  { 
    id: "rain", 
    name: "Gentle Rain", 
    icon: CloudRain, 
    color: "from-blue-800 to-slate-900", 
    image: "https://picsum.photos/seed/rain-zen/1920/1080",
    quote: "Every drop washes away a small worry."
  },
  { 
    id: "night", 
    name: "Starry Night", 
    icon: Moon, 
    color: "from-blue-950 to-blue-900", 
    image: "https://picsum.photos/seed/night-zen/1920/1080",
    quote: "The universe is vast, and you are exactly where you need to be."
  },
];

export default function SafeSpacePage() {
  const [activeEnv, setActiveEnv] = useState(ENVIRONMENTS[0]);
  const [isBreathing, setIsBreathing] = useState(false);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex flex-col">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 transition-all duration-1000">
        <Image 
          src={activeEnv.image} 
          alt={activeEnv.name} 
          fill 
          className="object-cover transition-opacity duration-1000"
          data-ai-hint="peaceful landscape"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${activeEnv.color} opacity-40 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
      </div>

      {/* Header Overlay */}
      <div className="relative z-10 p-8 flex justify-between items-center text-white">
        <Link href="/dashboard" className="flex items-center gap-2 hover:bg-white/10 px-4 py-2 rounded-xl transition-all">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-headline font-bold">Exit Safe Space</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center"><Volume2 className="w-5 h-5" /></div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center text-white">
        <div className={`transition-all duration-1000 ${isBreathing ? 'scale-150 opacity-100' : 'scale-100 opacity-80'}`}>
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-white/20 flex items-center justify-center backdrop-blur-sm relative">
             <div className="absolute inset-0 rounded-full animate-ping opacity-20 border-white" />
             <div className="animate-pulse flex flex-col items-center">
                <Wind className="w-12 h-12 mb-4" />
                <span className="text-3xl font-headline font-bold">{isBreathing ? "Exhale..." : "Inhale..."}</span>
             </div>
          </div>
        </div>

        <div className="mt-16 max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4">{activeEnv.name}</h2>
          <p className="text-xl md:text-2xl font-light italic text-white/80">"{activeEnv.quote}"</p>
        </div>

        <div className="mt-12 flex flex-col md:flex-row gap-4">
          <Button 
            size="lg" 
            onClick={() => setIsBreathing(!isBreathing)}
            className="rounded-full px-12 h-16 text-xl bg-white text-primary hover:bg-white/90"
          >
            {isBreathing ? "Stop Practice" : "Begin Breathing"}
          </Button>
        </div>
      </div>

      {/* Selector Overlay */}
      <div className="relative z-10 p-8 bg-primary/20 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em]">Select Your Haven</p>
          <div className="flex flex-wrap justify-center gap-4">
            {ENVIRONMENTS.map((env) => (
              <button
                key={env.id}
                onClick={() => setActiveEnv(env)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all border ${
                  activeEnv.id === env.id 
                    ? 'bg-white text-primary border-white shadow-xl scale-105' 
                    : 'bg-white/10 text-white border-white/10 hover:bg-white/20'
                }`}
              >
                <env.icon className="w-5 h-5" />
                <span className="font-bold">{env.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
