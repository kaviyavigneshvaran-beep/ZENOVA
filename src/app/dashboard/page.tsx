
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area
} from "recharts";
import { 
  Trophy, 
  Smartphone, 
  Moon, 
  BrainCircuit, 
  Sparkles, 
  Volume2, 
  ShieldAlert,
  ArrowRight,
  MessageCircle,
  Stethoscope
} from "lucide-react";
import Link from "next/link";
import { AiMentalStateAssessmentOutput } from "@/ai/flows/ai-mental-state-assessment-flow";
import { getEmotionalSupportResponse } from "@/ai/flows/ai-emotional-support-companion-flow";
import { textToSpeech } from "@/ai/flows/tts-flow";

const trendData = [
  { date: "Mon", level: 30 },
  { date: "Tue", level: 45 },
  { date: "Wed", level: 40 },
  { date: "Thu", level: 55 },
  { date: "Fri", level: 35 },
  { date: "Sat", level: 25 },
  { date: "Sun", level: 20 },
];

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
      
      // Optionally speak the response
      const { media } = await textToSpeech(response);
      setAudioUrl(media);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const avatarStyles = {
    'Normal': { icon: "😊", label: "Happy", color: "text-green-500", bg: "bg-green-50" },
    'Stress': { icon: "😟", label: "Concerned", color: "text-yellow-600", bg: "bg-yellow-50" },
    'Depression': { icon: "💬", label: "Motivational", color: "text-orange-500", bg: "bg-orange-50" },
    'High Risk': { icon: "❤️", label: "Supportive", color: "text-red-500", bg: "bg-red-50" }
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
          <h1 className="text-4xl font-bold font-headline text-foreground mb-2">Hello, Zenova User</h1>
          <p className="text-muted-foreground text-lg">Your mental growth is flourishing. Here is your current state.</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-primary hover:bg-primary/80 py-2.5 px-6 rounded-full flex gap-2 text-sm">
            <Trophy className="w-4 h-4" />
            Calm Achiever
          </Badge>
          {result?.riskLevel === 'High Risk' && (
            <Badge variant="destructive" className="py-2.5 px-6 rounded-full flex gap-2 text-sm animate-pulse">
              <Stethoscope className="w-4 h-4" />
              Doctor Recommended
            </Badge>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI COMPANION AVATAR CARD */}
        <Card className="lg:col-span-1 border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
          <CardHeader className={`${avatarStyles.bg} p-8 text-center border-b`}>
            <div className="text-8xl mb-4 animate-bounce duration-[3s]">{avatarStyles.icon}</div>
            <CardTitle className={`text-2xl font-headline ${avatarStyles.color}`}>Zenova Companion</CardTitle>
            <CardDescription className="font-medium mt-1">Currently in {avatarStyles.label} Mode</CardDescription>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="p-4 bg-secondary/20 rounded-2xl italic text-sm text-muted-foreground border">
                {aiResponse || "Hi! I'm your digital friend. How are you feeling right now? You can talk to me about anything."}
              </div>
              {audioUrl && (
                <audio autoPlay src={audioUrl} className="w-full h-10" controls />
              )}
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tell me your emotions..."
                  className="flex-1 bg-secondary/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary border-none"
                  onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                />
                <Button 
                  size="icon" 
                  onClick={handleChat} 
                  disabled={isLoading}
                  className="rounded-xl h-12 w-12 shrink-0"
                >
                  <MessageCircle className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">Voice Assistant Ready</p>
            </div>
          </CardContent>
        </Card>

        {/* METRICS & CHARTS */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm bg-white rounded-3xl">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl"><Smartphone className="w-6 h-6 text-blue-500" /></div>
                  <div>
                    <p className="text-sm text-muted-foreground">Digital Usage</p>
                    <h3 className="text-2xl font-bold">2h 15m <span className="text-xs text-green-500 font-normal">↓ 12%</span></h3>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm bg-white rounded-3xl">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-50 rounded-2xl"><Moon className="w-6 h-6 text-purple-500" /></div>
                  <div>
                    <p className="text-sm text-muted-foreground">Sleep Score</p>
                    <h3 className="text-2xl font-bold">84/100 <span className="text-xs text-green-500 font-normal">↑ 8%</span></h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-xl bg-white rounded-[2rem]">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline text-xl">Mental Pressure Detail</CardTitle>
                <CardDescription>Real-time analytics from your profile</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-3 h-3 rounded-full bg-accent" />
              </div>
            </CardHeader>
            <CardContent className="h-[250px] p-0 px-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pressureData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: 'rgba(114, 166, 63, 0.05)'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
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
          <Card className="h-full border-none shadow-lg bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2rem] overflow-hidden relative text-white transition-transform hover:-translate-y-2">
            <div className="absolute top-0 right-0 p-8 opacity-20"><Sparkles className="w-20 h-20" /></div>
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl font-headline">Digital Safe Space</CardTitle>
              <CardDescription className="text-blue-100">Enter an immersive relaxation environment</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 pt-4">
              <Button variant="secondary" className="w-full rounded-xl bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-md">
                Enter Beach/Forest <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/survey" className="group">
          <Card className="h-full border-none shadow-lg bg-white rounded-[2rem] overflow-hidden flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">Review Assessment</CardTitle>
              <CardDescription>View your 20-question breakdown</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center text-primary"><BrainCircuit className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm font-bold">Mental State</p>
                    <p className="text-xs text-muted-foreground">{result?.riskLevel || "Not Assessed"}</p>
                  </div>
               </div>
               <Button variant="outline" className="w-full rounded-xl border-dashed">Start New Survey</Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/safety" className="group">
          <Card className="h-full border-none shadow-lg bg-destructive/5 rounded-[2rem] overflow-hidden flex flex-col border-2 border-destructive/10">
            <CardHeader>
              <CardTitle className="font-headline text-destructive">Safety Portal</CardTitle>
              <CardDescription>Emergency contacts & reports</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive"><ShieldAlert className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm font-bold">Safe Zone</p>
                    <p className="text-xs text-muted-foreground">Always available 24/7</p>
                  </div>
               </div>
               <Button variant="destructive" className="w-full rounded-xl shadow-lg shadow-destructive/20">Access Safety Hub</Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
