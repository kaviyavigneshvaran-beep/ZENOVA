"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Wind, 
  Heart, 
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Users,
  MoonStar,
  Activity,
  Stethoscope,
  Lock,
  PlayCircle
} from "lucide-react";
import Link from "next/link";
import { AiMentalStateAssessmentOutput } from "@/ai/flows/ai-mental-state-assessment-flow";

export default function ActivitiesPage() {
  const [result, setResult] = useState<AiMentalStateAssessmentOutput | null>(null);

  useEffect(() => {
    const savedResult = localStorage.getItem("zenova_result");
    if (savedResult) {
      try {
        const parsed = JSON.parse(savedResult);
        if (parsed && !parsed.analysis) {
          parsed.analysis = { cognitiveLoad: 0, emotionalResilience: 0, socialConnectivity: 0, sleepHygiene: 0 };
        }
        setResult(parsed);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <div className="bg-card p-12 rounded-[3rem] shadow-2xl border border-white/10 text-center max-w-md text-white">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold font-headline mb-4">Assessment Required</h2>
          <p className="text-white/60 mb-8">Take a short survey to unlock your personalized Zenova plan.</p>
          <Link href="/survey">
            <Button size="lg" className="rounded-2xl px-10 h-14 text-lg gap-2 shadow-lg bg-white text-primary hover:bg-white/90">
              Start Survey
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const riskStyles = {
    'Normal': { 
      color: "bg-green-400", 
      label: "Healthy Mindset", 
      text: "text-green-400", 
      border: "border-green-400/30", 
      respiratory: "Energy Breathing: 4 seconds in, hold for 2, 4 seconds out. Boosts clarity.",
      gratitude: "Daily Wins: List 3 small tasks you completed today."
    },
    'Stress': { 
      color: "bg-yellow-400", 
      label: "Mild Stress", 
      text: "text-yellow-400", 
      border: "border-yellow-400/30", 
      respiratory: "Box Breathing: 4 in, 4 hold, 4 out, 4 hold. Resets cortisol levels.",
      gratitude: "Physical Comforts: Acknowledge 3 things you can see, feel, and hear right now."
    },
    'Depression': { 
      color: "bg-orange-400", 
      label: "Depression Warning", 
      text: "text-orange-400", 
      border: "border-orange-400/30", 
      respiratory: "Gentle Sighs: Take a deep breath and let out a long, vocalized sigh. Releases tension.",
      gratitude: "Small Joys: Note one thing that made you smile today, no matter how small."
    },
    'High Risk': { 
      color: "bg-red-500", 
      label: "High Risk (Critical)", 
      text: "text-red-500", 
      border: "border-red-500/30", 
      respiratory: "5-4-3-2-1 Grounding: Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.",
      gratitude: "Safety Network: List 3 people or places where you feel safe and protected."
    }
  }[result.riskLevel];

  const markers = [
    { name: "Cognitive Load", value: result.analysis?.cognitiveLoad || 0, icon: BrainCircuit, color: "bg-blue-400" },
    { name: "Emotional Resilience", value: result.analysis?.emotionalResilience || 0, icon: Activity, color: "bg-accent" },
    { name: "Social Connectivity", value: result.analysis?.socialConnectivity || 0, icon: Users, color: "bg-green-400" },
    { name: "Sleep Hygiene", value: result.analysis?.sleepHygiene || 0, icon: MoonStar, color: "bg-purple-400" },
  ];

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-12">
      <header className="relative bg-card p-10 rounded-[3rem] shadow-2xl border border-white/10 overflow-hidden text-white">
        <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center justify-between">
          <div className="flex-1 text-center md:text-left">
            <div className={`inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full border ${riskStyles.border} bg-white/5`}>
              <div className={`w-3 h-3 rounded-full ${riskStyles.color} animate-pulse`} />
              <span className={`text-sm font-black tracking-widest uppercase ${riskStyles.text}`}>{riskStyles.label}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black font-headline mb-4 tracking-tighter text-white">Your Mental Well-being Report</h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl font-medium italic">
              "{result.summary}"
            </p>
          </div>
          
          <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-md min-w-[300px]">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-6">Analysis Markers</h4>
            <div className="space-y-6">
              {markers.map((m) => (
                <div key={m.name} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-2"><m.icon className="w-3 h-3 text-white/60" /> {m.name}</span>
                    <span>{Math.round(m.value)}%</span>
                  </div>
                  <Progress value={m.value} className="h-1.5 bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-2xl bg-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300 text-white flex flex-col">
          <CardHeader className="bg-primary/20 p-8 pb-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Wind className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-black font-headline text-white">Respiratory Reset</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4 flex-1 flex flex-col gap-6">
            <p className="text-white/60 font-medium">{riskStyles.respiratory}</p>
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <iframe 
                src="https://www.youtube.com/embed/4XcCWlwnmCs" 
                title="Respiratory Reset Guide"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>
            <Button className="w-full h-14 rounded-2xl text-lg font-black bg-white text-primary hover:bg-white/90 mt-auto gap-2">
              <PlayCircle className="w-5 h-5" /> Start Exercise
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl bg-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300 text-white flex flex-col">
          <CardHeader className="bg-accent/20 p-8 pb-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-black font-headline text-white">Gratitude Flow</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4 flex-1 flex flex-col gap-6">
            <p className="text-white/60 font-medium">{riskStyles.gratitude}</p>
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <iframe 
                src="https://www.youtube.com/embed/XtWOYRSr9bw" 
                title="Gratitude Flow Guide"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>
            <Button className="w-full h-14 rounded-2xl text-lg font-black bg-accent text-white hover:bg-accent/90 mt-auto gap-2">
              <PlayCircle className="w-5 h-5" /> Begin Journaling
            </Button>
          </CardContent>
        </Card>
      </section>

      {result.riskLevel === 'High Risk' && (
        <Card className="border-4 border-red-500/50 bg-red-500/5 rounded-[3rem] p-4 text-white">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            <CardTitle className="text-4xl font-black font-headline text-red-500 mb-2">Priority Care Hub</CardTitle>
            <CardDescription className="text-red-400/80 font-bold text-lg italic">
              "You are not alone. Professional help is ready for you right now."
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pb-8 max-w-2xl mx-auto">
            <div className="bg-white/5 p-8 rounded-[2rem] border border-red-500/20">
               <div className="flex items-center gap-4 mb-6">
                 <div className="p-4 bg-red-500/20 rounded-2xl"><Lock className="w-8 h-8 text-red-500" /></div>
                 <div>
                   <h4 className="text-xl font-black">Psychologist Consultant Portal</h4>
                   <p className="text-sm text-white/50">Emergency login for sexual harassment or high-risk cases.</p>
                 </div>
               </div>
               <Button className="w-full h-16 rounded-2xl bg-red-600 text-white text-xl font-black hover:bg-red-700 shadow-xl shadow-red-600/20 flex gap-3">
                 <Stethoscope className="w-6 h-6" />
                 Enter Consultant Emergency Login
               </Button>
            </div>
            
             <div className="flex flex-col md:flex-row gap-4 justify-center">
               <Button variant="outline" size="lg" className="h-16 rounded-2xl border-red-500 text-red-500 font-black px-10">Call Crisis 988</Button>
               <Link href="/safety" className="flex-1">
                 <Button variant="destructive" size="lg" className="w-full h-16 rounded-2xl font-black text-xl">Visit Safety Center</Button>
               </Link>
             </div>
          </CardContent>
        </Card>
      )}

      <div className="bg-blue-900/10 p-10 rounded-[3rem] border border-blue-200/50 text-center">
        <h3 className="text-2xl font-black font-headline mb-4 text-blue-900">Recommended Protocol</h3>
        <p className="text-blue-900/70 max-w-2xl mx-auto italic font-medium text-lg leading-relaxed mb-8">
          {result.recommendation}
        </p>
        <Link href="/dashboard">
          <Button variant="link" className="text-accent text-lg font-black uppercase tracking-[0.2em] hover:text-blue-900">Back to Dashboard <ArrowRight className="ml-2 w-5 h-5" /></Button>
        </Link>
      </div>
    </div>
  );
}
