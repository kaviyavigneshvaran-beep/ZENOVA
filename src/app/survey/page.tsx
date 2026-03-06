"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, Sparkles, ArrowLeft } from "lucide-react";
import { aiMentalStateAssessment, questions as QUESTIONS } from "@/ai/flows/ai-mental-state-assessment-flow";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

const OPTIONS = [
  { label: "Never", value: 0 },
  { label: "Rarely", value: 1 },
  { label: "Sometimes", value: 2 },
  { label: "Often", value: 3 },
  { label: "Always", value: 4 },
];

export default function SurveyPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleAnswer = async (value: number) => {
    if (isSubmitting) return;

    // Use current state to build new answers array
    const newAnswers = [...answers, value];
    
    if (currentIdx < QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setCurrentIdx(prev => prev + 1);
    } else {
      // LAST QUESTION REACHED
      // Ensure we have exactly the right amount of questions
      if (newAnswers.length !== QUESTIONS.length) {
        toast({
          title: "Survey Sync Error",
          description: `Expected ${QUESTIONS.length} answers, but found ${newAnswers.length}. Please refresh and restart.`,
          variant: "destructive",
        });
        return;
      }

      setIsSubmitting(true);
      try {
        const result = await aiMentalStateAssessment({ answers: newAnswers });
        localStorage.setItem("zenova_result", JSON.stringify(result));
        toast({
          title: "Analysis Complete",
          description: "Your Zenova profile has been updated.",
        });
        router.push("/activities");
      } catch (error) {
        console.error("Assessment failed", error);
        toast({
          title: "AI Connection Lost",
          description: "We couldn't reach the Zenova core. Please try again.",
          variant: "destructive",
        });
        setIsSubmitting(false);
      }
    }
  };

  if (!isMounted) return null;

  return (
    <div className="flex flex-col min-h-screen max-w-2xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
             <Button variant="ghost" size="icon" className="rounded-full"><ArrowLeft className="w-5 h-5" /></Button>
          </Link>
          <div>
            <h2 className="text-2xl font-black font-headline text-blue-900 uppercase tracking-tighter">Zenova AI Assessment</h2>
            <p className="text-muted-foreground text-sm font-medium">Step {currentIdx + 1} of {QUESTIONS.length}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-black text-primary uppercase tracking-widest">{Math.round((currentIdx / QUESTIONS.length) * 100)}%</span>
          <Progress value={(currentIdx / QUESTIONS.length) * 100} className="w-24 h-2 mt-1 bg-primary/10" />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center space-y-12 pb-32 text-center">
        {currentIdx === 0 && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
             <div className="w-20 h-20 rounded-[2rem] bg-primary flex items-center justify-center shadow-2xl">
                <Sparkles className="w-10 h-10 text-white" />
             </div>
             <div className="space-y-2">
                <h3 className="text-3xl font-black font-headline text-blue-900">Welcome to Zenova</h3>
                <p className="text-lg text-muted-foreground font-medium italic max-w-md">
                   "Hi 👋 I’m Zenova. To light your path forward, I need to understand your heart. Let's go through 70 deep-resonance questions together, one by one."
                </p>
             </div>
          </div>
        )}

        <Card className="w-full border-none shadow-3xl bg-white rounded-[3rem] p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-1000" />
          
          <div className="relative z-10 space-y-10">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
              <Leaf className="w-4 h-4" />
              Emotional Probe #{currentIdx + 1}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-black font-headline text-blue-900 leading-tight">
              {QUESTIONS[currentIdx]}
            </h1>

            {!isSubmitting ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-6">
                {OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    className="flex flex-col items-center justify-center h-24 rounded-2xl border-2 border-primary/10 hover:border-primary hover:bg-primary hover:text-white transition-all bg-white shadow-sm p-4 group/opt"
                    onClick={() => handleAnswer(opt.value)}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40 group-hover/opt:text-white mb-1">
                      {opt.value === 0 ? "Zero" : opt.value === 4 ? "Extreme" : "Level " + opt.value}
                    </span>
                    <span className="text-sm font-black uppercase tracking-tight">{opt.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-6 py-10">
                <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <p className="text-primary font-black italic uppercase tracking-widest text-sm animate-pulse">Synchronizing with Zenova AI Core...</p>
              </div>
            )}
          </div>
        </Card>

        {currentIdx > 0 && !isSubmitting && (
           <Button 
            variant="link" 
            onClick={() => {
              setCurrentIdx(prev => prev - 1);
              const newAns = [...answers];
              newAns.pop();
              setAnswers(newAns);
            }}
            className="text-primary/40 font-black uppercase tracking-[0.3em] text-[10px]"
           >
             Go back to previous feeling
           </Button>
        )}
      </div>
    </div>
  );
}