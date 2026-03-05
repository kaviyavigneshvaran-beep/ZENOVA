"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  Waves, 
  Trees, 
  CloudRain, 
  Moon, 
  Volume2, 
  ArrowLeft,
  Flame,
  Droplets,
  Sunrise,
  VolumeX,
  Play
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const ENVIRONMENTS = [
  { 
    id: "beach", 
    name: "Ocean Waves", 
    icon: Waves, 
    color: "from-blue-600 to-cyan-800", 
    image: "https://picsum.photos/seed/beach-zen/1920/1080",
    sound: "https://image2url.com/r2/default/audio/1772731068826-252e5f85-27d9-44ff-b925-8b7a04930f82.mp3",
    quote: "The waves are whispering peace to your soul.",
    hint: "ocean waves"
  },
  { 
    id: "forest", 
    name: "Forest Birds", 
    icon: Trees, 
    color: "from-blue-900 to-emerald-900", 
    image: "https://image2url.com/r2/default/images/1772746394678-4ba79693-9dee-42f3-87ed-ed22bc921cf1.jpg",
    sound: "https://image2url.com/r2/default/audio/1772735031693-52f0d139-0b64-46cf-aff8-8eed3219c110.mp3",
    quote: "Breathe in the ancient silence of the woods.",
    hint: "deep forest"
  },
  { 
    id: "rain", 
    name: "Rain Fall", 
    icon: CloudRain, 
    color: "from-blue-800 to-slate-900", 
    image: "https://image2url.com/r2/default/images/1772746286992-5f887177-e97b-4e41-9111-495f87428bb6.jpg",
    sound: "https://actions.google.com/sounds/v1/weather/rain_on_roof.ogg",
    quote: "Every drop washes away a small worry.",
    hint: "rainy window"
  },
  { 
    id: "night", 
    name: "Full Moon Night", 
    icon: Moon, 
    color: "from-blue-950 to-blue-900", 
    image: "https://picsum.photos/seed/night-zen/1920/1080",
    sound: "https://image2url.com/r2/default/audio/1772735710012-322f30d4-cbaa-4599-9714-4707f6612b52.mp3",
    quote: "The universe is vast, and you are exactly where you need to be.",
    hint: "full moon"
  },
  { 
    id: "fire", 
    name: "Bonfire", 
    icon: Flame, 
    color: "from-orange-900 to-red-950", 
    image: "https://image2url.com/r2/default/images/1772746479466-d5a87007-dec7-4fbe-9fb2-0d45d18ac716.jpg",
    sound: "https://image2url.com/r2/default/audio/1772736063287-38e31753-8f40-47cb-9281-3a734b5cda9d.mp3",
    quote: "Warmth for your heart, light for your path.",
    hint: "warm bonfire"
  },
  { 
    id: "water", 
    name: "Water Flow", 
    icon: Droplets, 
    color: "from-cyan-900 to-blue-900", 
    image: "https://image2url.com/r2/default/images/1772746186197-32ec451c-482c-4f00-b727-e3bcee7394c1.jpg",
    sound: "https://image2url.com/r2/default/audio/1772736419502-0c75fba1-e115-42f4-8e58-6af52c42899c.mp3",
    quote: "Let your thoughts flow like the river, moving but never staying.",
    hint: "mountain river"
  },
  { 
    id: "morning", 
    name: "Morning Bliss", 
    icon: Sunrise, 
    color: "from-amber-200 to-blue-300", 
    image: "https://picsum.photos/seed/sunrise-bliss-zen/1920/1080",
    sound: "https://image2url.com/r2/default/audio/1772736961118-a9f8defd-e1d9-497c-b4fc-cdde4335901a.mp3",
    quote: "A new beginning, a fresh breath of life.",
    hint: "beautiful sunrise"
  },
];

export default function SafeSpacePage() {
  const router = useRouter();
  const [activeEnv, setActiveEnv] = useState(ENVIRONMENTS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const userType = localStorage.getItem("zenova_user_type");
    if (!userType) {
      router.push("/");
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  useEffect(() => {
    if (audioRef.current && isAuthorized) {
      const wasPlaying = isPlaying;
      audioRef.current.pause();
      audioRef.current.src = activeEnv.sound;
      audioRef.current.load();
      if (wasPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [activeEnv.id, isAuthorized]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  if (!isAuthorized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-full" />
          <p className="text-primary font-black uppercase tracking-widest text-xs">Authenticating Safe Space Session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex flex-col bg-background">
      <audio ref={audioRef} loop preload="auto" />
      
      <div className="absolute inset-0 transition-all duration-1000">
        <Image 
          src={activeEnv.image} 
          alt={activeEnv.name} 
          fill 
          className="object-cover transition-opacity duration-1000"
          priority
          data-ai-hint={activeEnv.hint}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${activeEnv.color} opacity-40 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 p-8 flex justify-between items-center text-white">
        <Link href="/dashboard" className="flex items-center gap-2 hover:bg-white/10 px-4 py-2 rounded-xl transition-all">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-headline font-bold text-white">Exit Safe Space</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/10"
          >
            {isPlaying ? <Volume2 className="w-6 h-6 text-accent" /> : <VolumeX className="w-6 h-6 text-white" />}
          </Button>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center text-white">
        <div className="mt-16 max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h2 className="text-5xl md:text-7xl font-black font-headline mb-6 drop-shadow-2xl uppercase tracking-tighter text-white">{activeEnv.name}</h2>
          <p className="text-2xl md:text-3xl font-light italic text-white/90 drop-shadow-md">"{activeEnv.quote}"</p>
        </div>

        <div className="mt-12">
          <Button 
            size="lg" 
            onClick={togglePlay}
            className={`rounded-full px-12 h-24 text-2xl font-black shadow-2xl transition-all duration-500 scale-110 flex gap-4 uppercase tracking-widest ${
              isPlaying ? 'bg-accent text-white hover:bg-accent/90 shadow-accent/20' : 'bg-white text-primary hover:bg-white/90 animate-pulse'
            }`}
          >
            {isPlaying ? (
              <>
                <VolumeX className="w-8 h-8" />
                Pause Sound
              </>
            ) : (
              <>
                <Play className="w-8 h-8 fill-current" />
                Activate Sound
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="relative z-10 p-8 bg-card/60 backdrop-blur-3xl border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
          <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.4em]">Environmental Haven Selection</p>
          <div className="flex flex-wrap justify-center gap-4">
            {ENVIRONMENTS.map((env) => (
              <button
                key={env.id}
                onClick={() => setActiveEnv(env)}
                className={`flex items-center gap-3 px-6 py-5 rounded-2xl transition-all border ${
                  activeEnv.id === env.id 
                    ? 'bg-white text-primary border-white shadow-xl scale-105' 
                    : 'bg-white/10 text-white border-white/10 hover:bg-white/20'
                }`}
              >
                <env.icon className="w-5 h-5" />
                <span className={`font-black text-xs uppercase tracking-widest ${activeEnv.id === env.id ? 'text-primary' : 'text-white'}`}>{env.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
