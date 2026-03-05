"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, Sparkles, ArrowLeft } from "lucide-react";
import { aiMentalStateAssessment } from "@/ai/flows/ai-mental-state-assessment-flow";
import Link from "next/link";

const QUESTIONS = [
  'Do you feel stressed most days?',
  'Do you find it difficult to relax?',
  'Feeling emotionally tired or drained?',
  'Struggle to focus on studies/work?',
  'Responsibilities feel overwhelming?',
  'Worry a lot about your future?',
  'Trouble sleeping recently?',
  'Still feel tired after resting?',
  'Lost interest in happy things?',
  'Feel lonely around others?',
  'Pressure from family/work?',
  'Anxious without knowing why?',
  'Overthink small problems?',
  'Irritated or frustrated easily?',
  'Compare yourself with others?',
  'Use phone to escape stress?',
  'Stress affecting physical health?',
  'Lack support from others?',
  'Feel hopeless about the future?',
  'Feel like giving up?',
  'Do you feel a sense of dread in the morning?',
  'Are you avoiding social interactions lately?',
  'Do you feel disconnected from your body?',
  'Is it hard to make simple decisions?',
  'Do you feel like you are "on edge" constantly?',
  'Have you noticed changes in your appetite?',
  'Do you feel misunderstood by those closest to you?',
  'Is your mind racing with intrusive thoughts?',
  'Do you feel like you are losing control?',
  'Are you finding it hard to find beauty in life?'
];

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
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleAnswer = async (value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsSubmitting(true);
      try {
        const result = await aiMentalStateAssessment({ answers: newAnswers });
        localStorage.setItem("zenova_result", JSON.stringify(result));
        router.push("/activities");
      } catch (error) {
        console.error("Assessment failed", error);
        setIsSubmitting(false);
      }
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [currentIdx]);

  return (
    <div className="flex flex-col min-h-screen max-w-2xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
             <Button variant="ghost" size="icon" className="rounded-full"><ArrowLeft className="w-5 h-5" /></Button>
          </Link>
          <div>
            <h2 className="text-2xl font-black font-headline text-blue-900 uppercase tracking-tighter">Zenova AI Assessment</h2>
            <p className="text-muted-foreground text-sm font-medium">Deep emotional state analysis.</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-black text-primary uppercase tracking-widest">{Math.round((currentIdx / QUESTIONS.length) * 100)}%</span>
          <Progress value={(currentIdx / QUESTIONS.length) * 100} className="w-24 h-2 mt-1 bg-primary/10" />
        </div>
      </div>

      <div className="flex-1 space-y-8 pb-32">
        <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="bg-card text-white p-6 rounded-3xl rounded-tl-none shadow-xl max-w-[85%] border border-white/10">
            <p className="font-medium">Hi 👋 I’m Zenova. I want to understand exactly how your heart is feeling today. Let's go through these together, one by one.</p>
          </div>
        </div>

        {Array.from({ length: currentIdx + 1 }).map((_, i) => (
          <div key={i} className="space-y-6">
            <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div className="bg-white p-6 rounded-3xl rounded-tl-none shadow-md max-w-[85%] border border-blue-50">
                <p className="text-blue-900 font-bold text-lg">{QUESTIONS[i]}</p>
              </div>
            </div>

            {i === currentIdx && !isSubmitting && (
              <div className="flex flex-wrap gap-3 ml-16 animate-in fade-in zoom-in-95 duration-700 delay-300">
                {OPTIONS.map((opt) => (
                  <Button
                    key={opt.value}
                    variant="outline"
                    className="rounded-2xl border-primary/20 hover:bg-primary hover:text-white transition-all px-8 h-14 text-sm font-black uppercase tracking-widest bg-white shadow-sm"
                    onClick={() => handleAnswer(opt.value)}
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            )}

            {i < currentIdx && (
              <div className="flex justify-end gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
                <div className="bg-primary text-white p-4 px-8 rounded-3xl rounded-tr-none font-black shadow-lg">
                  {OPTIONS.find(o => o.value === answers[i])?.label}
                </div>
              </div>
            )}
          </div>
        ))}

        {isSubmitting && (
          <div className="flex gap-4 animate-pulse pt-10">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div className="bg-white p-6 rounded-3xl rounded-tl-none shadow-xl border border-primary/10">
              <p className="text-primary font-black italic uppercase tracking-widest text-sm">Synchronizing with Zenova AI Core...</p>
            </div>
          </div>
        )}
        
        <div ref={scrollRef} />
      </div>
    </div>
  );
}
