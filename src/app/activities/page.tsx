"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wind, 
  Heart, 
  Quote, 
  Smile, 
  StretchHorizontal, 
  Eye, 
  Keyboard, 
  Timer, 
  Moon, 
  Music,
  AlertTriangle,
  Download,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { AiMentalStateAssessmentOutput } from "@/ai/flows/ai-mental-state-assessment-flow";

export default function ActivitiesPage() {
  const [result, setResult] = useState<AiMentalStateAssessmentOutput | null>(null);

  useEffect(() => {
    const savedResult = localStorage.getItem("zenova_result");
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
  }, []);

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-border/50 text-center max-w-md">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-accent" />
          </div>
          <h2 className="text-3xl font-bold font-headline mb-4">Assessment Required</h2>
          <p className="text-muted-foreground mb-8">We haven't analyzed your mental state yet. Take a short survey to get personalized activities.</p>
          <Link href="/survey">
            <Button size="lg" className="rounded-2xl px-10 h-14 text-lg gap-2 shadow-lg shadow-primary/20">
              Start Survey
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const riskStyles = {
    'Normal': { color: "bg-green-500", label: "Healthy Mindset" },
    'Stress': { color: "bg-yellow-500", label: "Stress Detected" },
    'Depression': { color: "bg-orange-500", label: "Low Mood" },
    'High Risk': { color: "bg-red-500", label: "Immediate Support" }
  }[result.riskLevel] || { color: "bg-gray-500", label: "Processing" };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-12">
      <header className="relative bg-white p-10 rounded-[3rem] shadow-sm border border-border/50 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-4 bg-secondary/30 px-4 py-2 rounded-full border border-secondary">
              <div className={`w-3 h-3 rounded-full ${riskStyles.color} animate-pulse`} />
              <span className="text-sm font-bold tracking-wide uppercase text-secondary-foreground">{riskStyles.label}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Your Mental Well-being Report</h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">{result.summary}</p>
            
            <div className="flex flex-wrap gap-3 mt-8 justify-center md:justify-start">
              {Object.entries(result.pressureCategories).map(([cat, score]) => (
                <Badge key={cat} variant="secondary" className="px-4 py-1.5 rounded-xl bg-white border-border shadow-sm text-sm font-medium">
                  {cat}: {Math.round(score)}%
                </Badge>
              ))}
            </div>
          </div>
          
          <Button variant="outline" className="rounded-2xl h-14 px-8 border-2 border-primary text-primary font-bold hover:bg-primary/5 shrink-0 gap-2">
            <Download className="w-5 h-5" />
            Download PDF
          </Button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300">
          <CardHeader className="bg-primary/10 p-8 pb-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Wind className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline">Breathing Room</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <p className="text-muted-foreground mb-6">A guided 2-minute respiratory reset to calm your nervous system instantly.</p>
            <Button className="w-full h-12 rounded-2xl text-lg font-bold">Start Exercise</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300">
          <CardHeader className="bg-accent/20 p-8 pb-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-accent-foreground" />
            </div>
            <CardTitle className="text-2xl font-headline">Gratitude Flow</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <p className="text-muted-foreground mb-6">Shift your focus towards positive growth by listing 3 meaningful things today.</p>
            <Button variant="secondary" className="w-full h-12 rounded-2xl text-lg font-bold bg-accent text-accent-foreground">Begin Journaling</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300">
          <CardHeader className="bg-blue-50 p-8 pb-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Music className="w-8 h-8 text-blue-500" />
            </div>
            <CardTitle className="text-2xl font-headline">Soundscapes</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <p className="text-muted-foreground mb-6">Immerse yourself in handpicked frequencies designed to lower your cortisol levels.</p>
            <Button className="w-full h-12 rounded-2xl text-lg font-bold bg-blue-500 hover:bg-blue-600">Listen Now</Button>
          </CardContent>
        </Card>
      </section>

      {result.riskLevel === 'High Risk' && (
        <Card className="border-4 border-destructive/20 bg-destructive/5 rounded-[3rem] p-4">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-10 h-10 text-destructive" />
            </div>
            <CardTitle className="text-3xl font-headline text-destructive mb-2">You're Not Alone</CardTitle>
            <CardDescription className="text-destructive font-medium text-lg">
              Your assessment indicates you're in a high-stress or critical state. Please reach out for help.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-6 justify-center pb-8">
             <Button variant="destructive" size="lg" className="h-16 rounded-[1.5rem] text-xl px-12 font-bold shadow-lg shadow-destructive/20">Call Crisis Helpline (988)</Button>
             <Link href="/safety" className="block">
               <Button variant="outline" size="lg" className="w-full h-16 rounded-[1.5rem] text-xl px-12 border-destructive text-destructive hover:bg-destructive/10">Visit Safety Hub</Button>
             </Link>
          </CardContent>
        </Card>
      )}

      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl font-bold font-headline">Explore Zenova Library</h3>
          <Button variant="link" className="text-primary font-bold">View Catalog</Button>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-white p-1 rounded-[1.5rem] shadow-sm border border-border/50 mb-8 h-16 w-fit mx-auto md:mx-0 flex">
            <TabsTrigger value="all" className="rounded-xl px-8 h-full text-lg data-[state=active]:bg-primary data-[state=active]:text-white">All Solutions</TabsTrigger>
            <TabsTrigger value="mindful" className="rounded-xl px-8 h-full text-lg">Mindfulness</TabsTrigger>
            <TabsTrigger value="active" className="rounded-xl px-8 h-full text-lg">Active</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: StretchHorizontal, title: "Body Scan Meditation", desc: "A 10-minute guided relaxation through every muscle group." },
              { icon: Timer, title: "Deep Focus Session", desc: "Concentrate on one task with 25 minutes of white noise." },
              { icon: Eye, title: "Visual Grounding", desc: "The 5-4-3-2-1 technique for high-anxiety moments." },
              { icon: Keyboard, title: "Mental Download", desc: "A blank space to type and destroy your worries." },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 bg-white p-6 rounded-[2rem] border border-border/40 hover:border-primary/40 hover:shadow-lg transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <item.icon className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
                <ArrowRight className="w-6 h-6 ml-auto text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
