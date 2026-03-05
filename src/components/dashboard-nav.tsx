"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Leaf, 
  LayoutDashboard, 
  ClipboardList, 
  Gamepad2, 
  ShieldAlert, 
  MessageCircleHeart,
  Sparkles,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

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
    'Normal': { color: "bg-green-500", label: "Normal (Green)" },
    'Stress': { color: "bg-yellow-500", label: "Mild Stress (Yellow)" },
    'Depression': { color: "bg-orange-500", label: "Depression (Orange)" },
    'High Risk': { color: "bg-red-500", label: "High Risk (Red)" }
  }[risk || 'Normal'] || { color: "bg-gray-500", label: "Status Pending" };

  return (
    <div className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col p-6 shadow-xl z-20">
      <div className="flex items-center gap-3 mb-10 text-primary">
        <Leaf className="w-8 h-8 fill-primary/20" />
        <span className="text-2xl font-bold font-headline tracking-tight text-white">Zenova</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
              pathname === item.href 
                ? "bg-primary text-white shadow-lg shadow-primary/30" 
                : "text-muted-foreground hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-secondary/40 rounded-2xl border border-border/50 backdrop-blur-sm">
        <p className="text-[10px] text-muted-foreground font-bold mb-2 uppercase tracking-widest">Your Status</p>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${riskInfo.color} shadow-[0_0_8px_rgba(255,255,255,0.2)] animate-pulse`}></div>
          <span className="text-xs font-bold text-white">{riskInfo.label}</span>
        </div>
      </div>
    </div>
  );
}
