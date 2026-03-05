"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ClipboardList, 
  Gamepad2, 
  ShieldAlert, 
  MessageCircleHeart,
  Sparkles,
  User,
  HeartPulse
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const ZenovaLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" className="text-white" />
    <path d="M50 30L55 45H70L58 55L63 70L50 60L37 70L42 55L30 45H45L50 30Z" fill="currentColor" className="text-white" />
    <path d="M40 50H25M75 50H60M50 25V40M50 75V60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-accent" />
    <circle cx="50" cy="50" r="4" fill="hsl(var(--primary))" />
  </svg>
);

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Take Survey", href: "/survey", icon: ClipboardList },
  { name: "Safe Space", href: "/safe-space", icon: Sparkles },
  { name: "Activities", href: "/activities", icon: MessageCircleHeart },
  { name: "Mini Games", href: "/games", icon: Gamepad2 },
  { name: "Safety Hub", href: "/safety", icon: ShieldAlert },
  { name: "Profile", href: "/profile", icon: User },
];

export function DashboardNav() {
  const pathname = usePathname();
  const [risk, setRisk] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("zenova_result");
    if (saved) {
      setRisk(JSON.parse(saved).riskLevel);
    }
  }, []);

  const riskInfo = {
    'Normal': { color: "bg-green-400", label: "SAFE (GREEN)" },
    'Stress': { color: "bg-yellow-400", label: "CAUTION (YELLOW)" },
    'Depression': { color: "bg-orange-400", label: "WARNING (ORANGE)" },
    'High Risk': { color: "bg-red-500", label: "URGENT (RED)" }
  }[risk || 'Normal'] || { color: "bg-gray-400", label: "CALIBRATING..." };

  return (
    <div className="w-72 bg-card border-r border-white/5 h-screen sticky top-0 flex flex-col p-8 shadow-[10px_0_50px_rgba(0,0,0,0.2)] z-30">
      <div className="flex flex-col items-center gap-4 mb-12">
        <ZenovaLogo className="w-20 h-20 drop-shadow-lg" />
        <div className="text-center">
          <span className="text-3xl font-black font-headline tracking-tighter text-white block">ZENOVA</span>
          <span className="text-[10px] font-black tracking-[0.2em] text-white/30 uppercase">AI Mental Health</span>
        </div>
      </div>

      <nav className="flex-1 space-y-3">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-black text-sm group",
              pathname === item.href 
                ? "bg-white text-primary shadow-2xl shadow-white/10 scale-105" 
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-125", pathname === item.href ? "text-primary" : "text-white/40")} />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto space-y-6">
        <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
          <p className="text-[10px] text-white/30 font-black mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
            <HeartPulse className="w-3 h-3 text-accent" />
            Biological Status
          </p>
          <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full ${riskInfo.color} shadow-[0_0_15px_rgba(255,255,255,0.1)] animate-pulse`}></div>
            <span className="text-sm font-black text-white tracking-wide">{riskInfo.label}</span>
          </div>
        </div>
        
        <p className="text-[9px] text-center text-white/20 font-black uppercase tracking-[0.4em]">
          Secure Connection • Active
        </p>
      </div>
    </div>
  );
}
