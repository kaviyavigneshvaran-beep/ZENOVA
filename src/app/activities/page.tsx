"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Wind, 
  Heart, 
  Music,
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Users,
  MoonStar,
  Activity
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
        // Ensure analysis exists to prevent runtime crashes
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
          <p className="text-white/60 mb-8">We haven't analyzed your mental state yet. Take a short survey to get your personalized report.</p>
          <Link href="/survey">
            <Button size="lg" className="rounded-2xl px-10 h-14 text-lg gap-2 shadow-lg shadow-primary/20 bg-white text-primary hover:bg-white/90">
              Start Survey
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const riskStyles = {
    'Normal': { color: "bg-green-400", label: "Healthy Mindset", text: "text-green-400", border: "border-green-400/30", iconColor: "text-green-400" },
    'Stress': { color: "bg-yellow-400", label: "Mild Stress", text: "text-yellow-400", border: "border-yellow-400/30", iconColor: "text-yellow-400" },
    'Depression': { color: "bg-orange-400", label: "Depression Warning", text: "text-orange-400", border: "border-orange-400/30", iconColor: "text-orange-400" },
    'High Risk': { color: "bg-red-500", label: "High Risk (Critical)", text: "text-red-500", border: "border-red-500/30", iconColor: "text-red-500" }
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
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center justify-between">
          <div className="flex-1 text-center md:text-left">
            <div className={`inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full border ${riskStyles.border} bg-white/5`}>
              <div className={`w-3 h-3 rounded-full ${riskStyles.color} animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.5)]`} />
              <span className={`text-sm font-black tracking-widest uppercase ${riskStyles.text}`}>{riskStyles.label}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black font-headline mb-4 tracking-tighter text-white">Your Mental Well-being Report</h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl font-medium italic">
              "{result.summary}"
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm font-bold text-accent uppercase tracking-widest">
              <ShieldCheck className="w-5 h-5" />
              Verified Analysis
            </div>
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

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="border-none shadow-2xl bg-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300 text-white">
          <CardHeader className="bg-primary/20 p-8 pb-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Wind className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-black font-headline text-white">Respiratory Reset</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <p className="text-white/60 mb-6 font-medium">A guided 2-minute respiratory reset to calm your nervous system instantly.</p>
            <Button className="w-full h-12 rounded-2xl text-lg font-black bg-white text-primary hover:bg-white/90">Start Exercise</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl bg-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300 text-white">
          <CardHeader className="bg-accent/20 p-8 pb-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-black font-headline text-white">Gratitude Flow</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <p className="text-white/60 mb-6 font-medium">Shift your focus towards positive growth by listing 3 meaningful things today.</p>
            <Button className="w-full h-12 rounded-2xl text-lg font-black bg-accent text-white hover:bg-accent/90">Begin Journaling</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl bg-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300 text-white">
          <CardHeader className="bg-blue-500/20 p-8 pb-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Music className="w-8 h-8 text-blue-400" />
            </div>
            <CardTitle className="text-2xl font-black font-headline text-white">Soundscapes</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <p className="text-white/60 mb-6 font-medium">Immerse yourself in handpicked frequencies designed to lower your cortisol levels.</p>
            <Button className="w-full h-12 rounded-2xl text-lg font-black bg-blue-400 text-white hover:bg-blue-500">Listen Now</Button>
          </CardContent>
        </Card>
      </section>

      {result.riskLevel === 'High Risk' && (
        <Card className="border-4 border-red-500/50 bg-red-500/5 rounded-[3rem] p-4 text-white">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            <CardTitle className="text-4xl font-black font-headline text-red-500 mb-2">Urgent Care Required</CardTitle>
            <CardDescription className="text-red-400/80 font-bold text-lg italic">
              "Your safety is our priority. Please reach out to these resources immediately."
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-6 justify-center pb-8">
             <Button variant="destructive" size="lg" className="h-16 rounded-[1.5rem] text-xl px-12 font-black shadow-2xl shadow-red-500/20">Call Crisis Helpline (988)</Button>
             <Link href="/safety" className="block">
               <Button variant="outline" size="lg" className="w-full h-16 rounded-[1.5rem] text-xl px-12 border-red-500 text-red-500 hover:bg-red-500/10 font-black">Visit Safety Hub</Button>
             </Link>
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