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
  Trophy, 
  Smartphone, 
  Moon, 
  BrainCircuit, 
  Sparkles, 
  ShieldAlert,
  ArrowRight,
  MessageCircle,
  Stethoscope
} from "lucide-react";
import Link from "next/link";
import { AiMentalStateAssessmentOutput } from "@/ai/flows/ai-mental-state-assessment-flow";
import { getEmotionalSupportResponse } from "@/ai/flows/ai-emotional-support-companion-flow";
import { textToSpeech } from "@/ai/flows/tts-flow";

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
    'Normal': { icon: "😊", label: "Happy", color: "text-green-400", bg: "bg-green-500/10" },
    'Stress': { icon: "😟", label: "Concerned", color: "text-yellow-400", bg: "bg-yellow-500/10" },
    'Depression': { icon: "💬", label: "Motivational", color: "text-orange-400", bg: "bg-orange-500/10" },
    'High Risk': { icon: "❤️", label: "Supportive", color: "text-red-400", bg: "bg-red-500/10" }
  }[result?.riskLevel || 'Normal'];

  const pressureData = result ? Object.entries(result.pressureCategories).map(([name, value]) => ({ name, value })) : [
    { name: "Stress", value: 45 },
    { name: "Anxiety", value: 30 },
    { name: "Emotional", value: 55 },
    { name: "Sleep", value: 20 },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold font-headline text-primary mb-2">Hello, Zenova User</h1>
          <p className="text-muted-foreground text-lg">Your mental growth is flourishing. Here is your current state.</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-primary hover:bg-primary/80 py-2.5 px-6 rounded-full flex gap-2 text-sm border-none shadow-md">
            <Trophy className="w-4 h-4" />
            Calm Achiever
          </Badge>
          {result?.riskLevel === 'High Risk' && (
            <Badge variant="destructive" className="py-2.5 px-6 rounded-full flex gap-2 text-sm animate-pulse border-none shadow-md">
              <Stethoscope className="w-4 h-4" />
              Doctor Recommended
            </Badge>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border border-primary/10 shadow-xl bg-card rounded-[2.5rem] overflow-hidden flex flex-col">
          <CardHeader className={`${avatarStyles.bg} p-8 text-center border-b border-white/5`}>
            <div className="text-8xl mb-4 animate-bounce duration-[3s] drop-shadow-2xl">{avatarStyles.icon}</div>
            <CardTitle className={`text-2xl font-headline ${avatarStyles.color}`}>Zenova Companion</CardTitle>
            <CardDescription className="font-medium mt-1 text-white/70 uppercase tracking-widest text-[10px]">In {avatarStyles.label} Mode</CardDescription>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex flex-col justify-between text-white">
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-2xl italic text-sm text-white/90 border border-white/10 backdrop-blur-sm">
                {aiResponse || "Hi! I'm your digital friend. How are you feeling right now? You can talk to me about anything."}
              </div>
              {audioUrl && (
                <div className="bg-white/5 rounded-xl p-2 border border-white/5">
                  <audio autoPlay src={audioUrl} className="w-full h-8" controls />
                </div>
              )}
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tell me your emotions..."
                  className="flex-1 bg-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary border border-white/10 text-white placeholder:text-white/40"
                  onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                />
                <Button 
                  size="icon" 
                  onClick={handleChat} 
                  disabled={isLoading}
                  className="rounded-xl h-12 w-12 shrink-0 bg-primary hover:bg-primary/80"
                >
                  <MessageCircle className="w-5 h-5 text-white" />
                </Button>
              </div>
              <p className="text-[10px] text-center text-white/40 uppercase tracking-widest font-bold">Voice Assistant Ready</p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="border border-white/5 shadow-xl bg-card rounded-3xl group hover:border-primary/50 transition-all text-white">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-2xl group-hover:scale-110 transition-transform"><Smartphone className="w-6 h-6 text-blue-400" /></div>
                  <div>
                    <p className="text-sm text-white/50">Digital Usage</p>
                    <h3 className="text-2xl font-bold">2h 15m <span className="text-xs text-green-400 font-normal">↓ 12%</span></h3>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-white/5 shadow-xl bg-card rounded-3xl group hover:border-primary/50 transition-all text-white">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-2xl group-hover:scale-110 transition-transform"><Moon className="w-6 h-6 text-purple-400" /></div>
                  <div>
                    <p className="text-sm text-white/50">Sleep Score</p>
                    <h3 className="text-2xl font-bold">84/100 <span className="text-xs text-green-400 font-normal">↑ 8%</span></h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border border-white/5 shadow-xl bg-card rounded-[2rem] overflow-hidden text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="font-headline text-xl">Mental Pressure Detail</CardTitle>
                <CardDescription className="text-white/50">Real-time analytics from your profile</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-3 h-3 rounded-full bg-blue-400 opacity-50" />
              </div>
            </CardHeader>
            <CardContent className="h-[250px] p-0 px-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pressureData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: 'rgba(59, 130, 246, 0.1)'}}
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 25px rgba(0,0,0,0.3)', color: '#fff' }}
                  />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[12, 12, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link href="/safe-space" className="group">
          <Card className="h-full border-none shadow-2xl bg-gradient-to-br from-primary to-blue-800 rounded-[2rem] overflow-hidden relative text-white transition-all hover:-translate-y-2 hover:shadow-primary/30">
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform"><Sparkles className="w-20 h-20" /></div>
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl font-headline">Digital Safe Space</CardTitle>
              <CardDescription className="text-white/70">Enter an immersive relaxation environment</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 pt-4">
              <Button variant="secondary" className="w-full rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-md">
                Enter Beach/Forest <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/survey" className="group">
          <Card className="h-full border border-primary/10 shadow-xl bg-card rounded-[2rem] overflow-hidden flex flex-col hover:border-primary/50 transition-all text-white">
            <CardHeader>
              <CardTitle className="font-headline">Review Assessment</CardTitle>
              <CardDescription className="text-white/50">View your 20-question breakdown</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><BrainCircuit className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm font-bold">Mental State</p>
                    <p className="text-xs text-white/50">{result?.riskLevel || "Not Assessed"}</p>
                  </div>
               </div>
               <Button variant="outline" className="w-full rounded-xl border-dashed border-white/20 text-white hover:bg-white/5">Start New Survey</Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/safety" className="group">
          <Card className="h-full border border-destructive/20 shadow-xl bg-destructive/10 rounded-[2rem] overflow-hidden flex flex-col hover:bg-destructive/20 transition-all">
            <CardHeader>
              <CardTitle className="font-headline text-destructive-foreground">Safety Portal</CardTitle>
              <CardDescription className="text-white/50">Emergency contacts & reports</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive-foreground"><ShieldAlert className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm font-bold text-white">Safe Zone</p>
                    <p className="text-xs text-white/50">Always available 24/7</p>
                  </div>
               </div>
               <Button variant="destructive" className="w-full rounded-xl shadow-lg shadow-destructive/20 border-none">Access Safety Hub</Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
