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
  Stethoscope,
  Heart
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
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 bg-white/40 p-8 rounded-[3rem] backdrop-blur-md border border-white/20">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black font-headline text-primary">Zenova Dashboard</h1>
            <Badge variant="outline" className="border-primary text-primary bg-primary/5 rounded-full px-4 py-1">v1.2.0</Badge>
          </div>
          <p className="text-foreground/70 text-lg font-medium">Welcome back. Remember: <span className="text-primary italic">"Take a deep breath, you are safe here."</span></p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-primary hover:bg-primary/80 py-2.5 px-6 rounded-2xl flex gap-2 text-sm border-none shadow-lg shadow-primary/20">
            <Trophy className="w-4 h-4" />
            Calm Achiever
          </Badge>
          {result?.riskLevel === 'High Risk' && (
            <Badge variant="destructive" className="py-2.5 px-6 rounded-2xl flex gap-2 text-sm animate-pulse border-none shadow-lg shadow-destructive/20">
              <Stethoscope className="w-4 h-4" />
              Priority Care
            </Badge>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden flex flex-col group transition-all duration-500">
          <CardHeader className={`${avatarStyles.bg} p-10 text-center border-b border-white/5`}>
            <div className="text-9xl mb-6 animate-float drop-shadow-2xl">{avatarStyles.icon}</div>
            <CardTitle className={`text-3xl font-black font-headline ${avatarStyles.color}`}>Zenova Friend</CardTitle>
            <CardDescription className="font-bold mt-2 text-white/50 uppercase tracking-[0.2em] text-[10px]">Current Mode: {avatarStyles.label}</CardDescription>
          </CardHeader>
          <CardContent className="p-10 flex-1 flex flex-col justify-between text-white">
            <div className="space-y-6">
              <div className="p-6 bg-white/5 rounded-3xl italic text-lg text-white/90 border border-white/10 backdrop-blur-xl shadow-inner">
                {aiResponse || "Hi! I'm your digital companion. How is your heart feeling today?"}
              </div>
              {audioUrl && (
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center animate-pulse"><MessageCircle className="w-5 h-5" /></div>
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
                 <p className="text-[10px] text-center text-white/30 uppercase tracking-[0.3em] font-black">AI Voice Monitoring Enabled</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <Card className="border-none shadow-xl bg-white rounded-[2.5rem] group hover:-translate-y-2 transition-all p-2">
              <CardContent className="pt-8 px-8">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-blue-100 rounded-3xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Smartphone className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-primary/40 uppercase tracking-widest">Digital Screentime</p>
                    <h3 className="text-4xl font-black text-primary">2h 15m</h3>
                    <Badge className="bg-green-100 text-green-700 border-none mt-2 font-bold px-3">↓ 12% Improvement</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-xl bg-white rounded-[2.5rem] group hover:-translate-y-2 transition-all p-2">
              <CardContent className="pt-8 px-8">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-purple-100 rounded-3xl group-hover:bg-purple-600 transition-colors duration-300">
                    <Moon className="w-8 h-8 text-purple-600 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-primary/40 uppercase tracking-widest">Rest Quality</p>
                    <h3 className="text-4xl font-black text-primary">84/100</h3>
                    <Badge className="bg-purple-100 text-purple-700 border-none mt-2 font-bold px-3">↑ 8% Restorative</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden p-8">
            <CardHeader className="flex flex-row items-start justify-between pb-8">
              <div>
                <CardTitle className="font-black font-headline text-3xl text-primary">Mental Pressure Detail</CardTitle>
                <CardDescription className="text-primary/40 font-bold text-sm mt-1">REAL-TIME ANALYTICS BREAKDOWN</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="w-4 h-4 rounded-full bg-primary" />
                <div className="w-4 h-4 rounded-full bg-accent opacity-30" />
              </div>
            </CardHeader>
            <CardContent className="h-[300px] p-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pressureData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 14, fill: '#888', fontWeight: 700}} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: 'rgba(59, 130, 246, 0.05)'}}
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      borderRadius: '24px', 
                      border: 'none', 
                      boxShadow: '0 20px 50px rgba(0,0,0,0.1)', 
                      padding: '16px',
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link href="/safe-space" className="group">
          <Card className="h-full border-none shadow-2xl bg-gradient-to-br from-primary to-accent rounded-[3rem] overflow-hidden relative text-white transition-all hover:-translate-y-4 hover:shadow-primary/40">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:rotate-12 group-hover:scale-125 transition-all duration-700"><Sparkles className="w-32 h-32" /></div>
            <CardHeader className="relative z-10 p-10">
              <CardTitle className="text-3xl font-black font-headline mb-2">Digital Haven</CardTitle>
              <CardDescription className="text-white/80 font-medium text-lg">Enter an immersive relaxation environment with Veo-3 AI video</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 pt-4 px-10 pb-10">
              <Button variant="secondary" className="w-full h-16 rounded-[1.5rem] bg-white text-primary hover:bg-white/90 text-xl font-black shadow-xl">
                Enter Haven <ArrowRight className="w-6 h-6 ml-3" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/survey" className="group">
          <Card className="h-full border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden flex flex-col hover:-translate-y-4 transition-all duration-500">
            <CardHeader className="p-10">
              <CardTitle className="font-black font-headline text-2xl text-primary">Biometric Assessment</CardTitle>
              <CardDescription className="text-primary/40 font-bold uppercase tracking-widest text-xs mt-1">Last Updated: 2h ago</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end p-10 pt-0">
               <div className="flex items-center gap-6 mb-8 bg-primary/5 p-6 rounded-[2rem]">
                  <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center text-white shadow-lg"><BrainCircuit className="w-8 h-8" /></div>
                  <div>
                    <p className="text-sm font-black text-primary/40 uppercase tracking-widest">Assessed State</p>
                    <p className="text-2xl font-black text-primary">{result?.riskLevel || "Not Analyzed"}</p>
                  </div>
               </div>
               <Button variant="outline" className="w-full h-16 rounded-[1.5rem] border-2 border-primary/20 text-primary hover:bg-primary/5 font-black text-lg">Retake Full Survey</Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/safety" className="group">
          <Card className="h-full border-none shadow-2xl bg-destructive/5 rounded-[3rem] overflow-hidden flex flex-col hover:-translate-y-4 transition-all duration-500 border-2 border-transparent hover:border-destructive/20">
            <CardHeader className="p-10">
              <CardTitle className="font-black font-headline text-2xl text-destructive">Emergency Hub</CardTitle>
              <CardDescription className="text-destructive/40 font-bold uppercase tracking-widest text-xs mt-1">24/7 Rapid Response</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end p-10 pt-0">
               <div className="flex items-center gap-6 mb-8 bg-destructive/10 p-6 rounded-[2rem]">
                  <div className="w-16 h-16 rounded-3xl bg-destructive flex items-center justify-center text-white shadow-lg"><ShieldAlert className="w-8 h-8" /></div>
                  <div>
                    <p className="text-sm font-black text-destructive/40 uppercase tracking-widest">Status</p>
                    <p className="text-2xl font-black text-destructive">Protected</p>
                  </div>
               </div>
               <Button variant="destructive" className="w-full h-16 rounded-[1.5rem] shadow-xl shadow-destructive/20 font-black text-lg">Access Safety Portal</Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
