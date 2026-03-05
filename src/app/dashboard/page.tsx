
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from "recharts";
import { 
  Smartphone, 
  Moon, 
  Sparkles, 
  MessageCircle,
  Stethoscope,
  UserCircle2,
  Heart,
  Volume2
} from "lucide-react";
import Link from "next/link";
import { AiMentalStateAssessmentOutput } from "@/ai/flows/ai-mental-state-assessment-flow";
import { getEmotionalSupportResponse } from "@/ai/flows/ai-emotional-support-companion-flow";
import { textToSpeech } from "@/ai/flows/tts-flow";

const ZenovaLogoSmall = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="4" className="text-primary" />
    <path d="M50 30L55 45H70L58 55L63 70L50 60L37 70L42 55L30 45H45L50 30Z" fill="currentColor" className="text-primary" />
  </svg>
);

const HumanlyAvatar = ({ mood }: { mood: string }) => {
  const moodColors = {
    'Happy': 'text-green-400',
    'Concerned': 'text-yellow-400',
    'Motivational': 'text-orange-400',
    'Supportive': 'text-red-400'
  }[mood] || 'text-white';

  return (
    <div className="relative inline-block">
      <UserCircle2 className={`w-32 h-32 md:w-48 md:h-48 ${moodColors} drop-shadow-2xl`} />
      <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
        <Heart className={`w-6 h-6 ${moodColors} fill-current`} />
      </div>
    </div>
  );
};

export default function DashboardPage() {
  const [result, setResult] = useState<AiMentalStateAssessmentOutput | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  useEffect(() => {
    const savedResult = localStorage.getItem("zenova_result");
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
  }, []);

  const handleChat = async () => {
    if (!chatInput.trim()) return;
    setIsLoading(true);
    try {
      const { response } = await getEmotionalSupportResponse({
        message: chatInput,
        riskLevel: result?.riskLevel
      });
      setAiResponse(response);
      setChatInput("");
      
      const { media } = await textToSpeech(response);
      setAudioUrl(media);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const avatarStyles = {
    'Normal': { label: "Happy", color: "text-green-400", bg: "bg-green-500/20", badge: "bg-green-500" },
    'Stress': { label: "Concerned", color: "text-yellow-400", bg: "bg-yellow-500/20", badge: "bg-yellow-500" },
    'Depression': { label: "Motivational", color: "text-orange-400", bg: "bg-orange-500/20", badge: "bg-orange-500" },
    'High Risk': { label: "Supportive", color: "text-red-400", bg: "bg-red-500/20", badge: "bg-red-500" }
  }[result?.riskLevel || 'Normal'];

  const pressureData = result ? Object.entries(result.pressureCategories).map(([name, value]) => ({ name, value })) : [
    { name: "Stress", value: 45 },
    { name: "Anxiety", value: 30 },
    { name: "Emotional", value: 55 },
    { name: "Sleep", value: 20 },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 bg-white/60 p-8 rounded-[3rem] backdrop-blur-md border border-white/40 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-primary/10 p-3 rounded-2xl">
            <ZenovaLogoSmall />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-4xl font-black font-headline text-primary">Zenova</h1>
              <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 rounded-full px-4 py-1">v1.2.0</Badge>
            </div>
            <p className="text-primary font-bold italic text-lg uppercase tracking-tight">"TAKE A DEEP BREATH, YOU ARE SAFE HERE"</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Badge className={`${avatarStyles.badge} py-2.5 px-6 rounded-2xl flex gap-2 text-sm border-none shadow-lg text-white font-bold`}>
            Status: {result?.riskLevel || 'Normal'}
          </Badge>
          {result?.riskLevel === 'High Risk' && (
            <Badge variant="destructive" className="py-2.5 px-6 rounded-2xl flex gap-2 text-sm animate-pulse border-none shadow-lg shadow-destructive/20 font-bold text-white">
              <Stethoscope className="w-4 h-4" />
              Priority Care
            </Badge>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden flex flex-col group transition-all duration-500">
          <CardHeader className={`${avatarStyles.bg} p-10 text-center border-b border-white/5`}>
            <div className="flex justify-center mb-6 animate-float">
              <HumanlyAvatar mood={avatarStyles.label} />
            </div>
            <CardTitle className={`text-3xl font-black font-headline text-white`}>Zenova Companion</CardTitle>
            <CardDescription className="font-bold mt-2 text-white/50 uppercase tracking-[0.2em] text-[10px]">Mood: {avatarStyles.label}</CardDescription>
          </CardHeader>
          <CardContent className="p-10 flex-1 flex flex-col justify-between text-white">
            <div className="space-y-6">
              <div className="p-6 bg-white/5 rounded-3xl italic text-lg text-white/90 border border-white/10 backdrop-blur-xl shadow-inner">
                {aiResponse || "Hi! I'm your digital companion. How is your heart feeling today?"}
              </div>
              {audioUrl && (
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center animate-pulse"><Volume2 className="w-5 h-5 text-white" /></div>
                  <audio autoPlay src={audioUrl} className="flex-1 h-8 opacity-60" controls />
                </div>
              )}
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex gap-3">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tell me anything..."
                  className="flex-1 bg-white/5 rounded-2xl px-6 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary border border-white/10 text-white placeholder:text-white/30 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                />
                <Button 
                  size="icon" 
                  onClick={handleChat} 
                  disabled={isLoading}
                  className="rounded-2xl h-14 w-14 shrink-0 bg-primary hover:scale-105 transition-transform shadow-lg shadow-primary/30"
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                 <p className="text-[10px] text-center text-white/30 uppercase tracking-[0.3em] font-black">AI Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <Card className="border-none shadow-xl bg-card rounded-[2.5rem] group hover:-translate-y-2 transition-all p-2">
              <CardContent className="pt-8 px-8">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-white/10 rounded-3xl group-hover:bg-primary transition-colors duration-300">
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white/40 uppercase tracking-widest">Digital Screentime</p>
                    <h3 className="text-4xl font-black text-white">2h 15m</h3>
                    <Badge className="bg-green-500/20 text-green-400 border-none mt-2 font-bold px-3">↓ 12% Improvement</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-xl bg-card rounded-[2.5rem] group hover:-translate-y-2 transition-all p-2">
              <CardContent className="pt-8 px-8">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-white/10 rounded-3xl group-hover:bg-accent transition-colors duration-300">
                    <Moon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white/40 uppercase tracking-widest">Rest Quality</p>
                    <h3 className="text-4xl font-black text-white">84/100</h3>
                    <Badge className="bg-blue-500/20 text-blue-400 border-none mt-2 font-bold px-3">↑ 8% Restorative</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden p-8">
            <CardHeader className="flex flex-row items-start justify-between pb-8">
              <div>
                <CardTitle className="font-black font-headline text-3xl text-white">Mental Pressure Detail</CardTitle>
                <CardDescription className="text-white/40 font-bold text-sm mt-1 uppercase tracking-widest">Real-time Analytics Breakdown</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="h-[300px] p-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pressureData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 14, fill: '#fff', opacity: 0.5, fontWeight: 700}} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: 'rgba(255, 255, 255, 0.05)'}}
                    contentStyle={{ 
                      backgroundColor: '#1a365d', 
                      borderRadius: '24px', 
                      border: 'none', 
                      boxShadow: '0 20px 50px rgba(0,0,0,0.5)', 
                      padding: '16px',
                      color: '#fff',
                      fontWeight: 800
                    }}
                  />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[16, 16, 0, 0]} barSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
