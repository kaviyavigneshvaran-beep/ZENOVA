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
  Download
} from "lucide-react";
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
      <div className="flex flex-col items-center justify-center h-96">
        <AlertTriangle className="w-12 h-12 text-accent mb-4" />
        <h2 className="text-2xl font-bold font-headline">No Assessment Found</h2>
        <p className="text-muted-foreground mb-6">Complete a survey to see your personalized recommendations.</p>
        <Button onClick={() => window.location.href = '/survey'}>Start Survey</Button>
      </div>
    );
  }

  const riskColor = {
    'Normal': "bg-green-500",
    'Stress': "bg-yellow-500",
    'Depression': "bg-orange-500",
    'High Risk': "bg-red-500"
  }[result.riskLevel];

  const riskText = {
    'Normal': "Status: Normal - Maintaining Well-being",
    'Stress': "Status: Stress - Stress Management Needed",
    'Depression': "Status: Depression - Emotional Support Recommended",
    'High Risk': "Status: High Risk - Immediate Care Suggested"
  }[result.riskLevel];

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row gap-6 items-start justify-between bg-white p-8 rounded-3xl shadow-sm border border-border/50">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-4 h-4 rounded-full ${riskColor} animate-pulse`} />
            <h1 className="text-3xl font-bold font-headline">{riskText}</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">{result.summary}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {Object.entries(result.pressureCategories).map(([cat, score]) => (
              <Badge key={cat} variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                {cat}: {score}%
              </Badge>
            ))}
          </div>
        </div>
        <Button variant="outline" className="flex gap-2 rounded-full border-primary text-primary hover:bg-primary/5">
          <Download className="w-4 h-4" />
          Download Report PDF
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white overflow-hidden group">
          <CardHeader className="bg-primary/5 pb-2">
            <Wind className="w-8 h-8 text-primary mb-2 transition-transform group-hover:scale-110" />
            <CardTitle className="font-headline">Breathing Room</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground mb-4">A simple 2-minute cycle to reset your nervous system.</p>
            <Button variant="default" className="w-full rounded-xl">Start Guide</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white overflow-hidden group">
          <CardHeader className="bg-accent/10 pb-2">
            <Heart className="w-8 h-8 text-accent-foreground mb-2 transition-transform group-hover:scale-110" />
            <CardTitle className="font-headline">Gratitude Journal</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground mb-4">Write 3 things you are thankful for today to shift focus.</p>
            <Button variant="default" className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/80">Open Journal</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white overflow-hidden group">
          <CardHeader className="bg-blue-50 pb-2">
            <Music className="w-8 h-8 text-blue-500 mb-2 transition-transform group-hover:scale-110" />
            <CardTitle className="font-headline">Zen Music</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground mb-4">Hand-picked frequencies to lower cortisol levels.</p>
            <Button variant="default" className="w-full rounded-xl bg-blue-500 hover:bg-blue-600">Play Now</Button>
          </CardContent>
        </Card>
      </div>

      <section>
        <h3 className="text-2xl font-bold font-headline mb-6">Explore Zenova Solutions</h3>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm border mb-6 flex-wrap h-auto">
            <TabsTrigger value="all" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">All Activities</TabsTrigger>
            <TabsTrigger value="mindful" className="rounded-xl data-[state=active]:bg-primary">Mindfulness</TabsTrigger>
            <TabsTrigger value="physical" className="rounded-xl data-[state=active]:bg-primary">Physical</TabsTrigger>
            <TabsTrigger value="social" className="rounded-xl data-[state=active]:bg-primary">Social</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: StretchHorizontal, title: "Quick Stretch", desc: "30-second guided stretch animation." },
              { icon: Timer, title: "Pomodoro Zen", desc: "25-minute focused work with calming sounds." },
              { icon: Eye, title: "5-4-3-2-1 Technique", desc: "Grounding exercise for sudden anxiety." },
              { icon: Keyboard, title: "Mind Dump", desc: "3-minute un-filtered venting space." },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-transparent hover:border-primary/20 transition-all cursor-pointer shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </section>

      {result.riskLevel === 'High Risk' && (
        <Card className="border-2 border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-600 font-headline flex items-center gap-2">
              <AlertTriangle className="w-6 h-6" />
              Immediate Crisis Support
            </CardTitle>
            <CardDescription className="text-red-700">
              Your assessment indicates a critical need for external support. You are not alone.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
             <Button variant="destructive" className="h-12 rounded-xl text-lg font-bold">Call Emergency Helpline</Button>
             <Button variant="outline" className="h-12 rounded-xl border-red-500 text-red-600 hover:bg-red-100">Contact Trusted Person</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
