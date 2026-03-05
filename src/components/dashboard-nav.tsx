import Link from "next/link";
import { Leaf, LayoutDashboard, ClipboardList, Gamepad2, ShieldAlert, MessageCircleHeart } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Take Survey", href: "/survey", icon: ClipboardList },
  { name: "Activities", href: "/activities", icon: MessageCircleHeart },
  { name: "Mini Games", href: "/games", icon: Gamepad2 },
  { name: "Safety Hub", href: "/safety", icon: ShieldAlert },
];

export function DashboardNav() {
  return (
    <div className="w-64 bg-white border-r border-border h-screen sticky top-0 flex flex-col p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-10 text-primary">
        <Leaf className="w-8 h-8" />
        <span className="text-2xl font-bold font-headline">Zenova</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl transition-all font-medium"
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-accent/10 rounded-2xl">
        <p className="text-xs text-accent-foreground font-semibold mb-1">STRESS LEVEL</p>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-medium">Mild (Safe Zone)</span>
        </div>
      </div>
    </div>
  );
}