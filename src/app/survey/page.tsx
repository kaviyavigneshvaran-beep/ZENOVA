"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, Send, Sparkles } from "lucide-react";
import { aiMentalStateAssessment } from "@/ai/flows/ai-mental-state-assessment-flow";

const QUESTIONS = [
  'Do you feel stressed most days?',
  'Do you find it difficult to relax even when you have free time?',
  'Lately, have you been feeling emotionally tired or drained?',
  'Do you struggle to focus on your studies or work tasks?',
  'Do your responsibilities ever feel overwhelming to you?',
  'Do you worry a lot about your future?',
  'Have you been having trouble sleeping recently?',
  'Even after resting, do you still feel tired?',
  'Have you lost interest in things that once made you happy?',
  'Do you sometimes feel lonely even when people are around you?',
  'Do you feel pressure from family, studies, or work?',
  'Do you feel anxious without clearly knowing why?',
  'Do you often overthink small problems?',
  'Do you get irritated or frustrated easily?',
  'Do you compare yourself with others frequently?',
  'Do you use your phone or social media to escape from stress?',
  'Has stress started affecting your physical health (like headaches or body pain)?',
  'Do you feel like you don’t have enough support from others?',
  'Do you feel hopeless about improving your situation?',
  'When problems arise, do you feel like giving up?',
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
        // Call Genkit flow
        const result = await aiMentalStateAssessment({ answers: newAnswers });
        // Store in local storage for the result page to pick up (simplest for now)
        localStorage.setItem("zenova_result", JSON.stringify(result));
        router.push("/activities");
      } catch (error) {
        console.error("Assessment failed", error);
        setIsSubmitting(false);
      }
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentIdx]);

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold font-headline">Zenova AI Assessment</h2>
          <p className="text-muted-foreground text-sm">Help us understand your current state.</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-primary">{Math.round((currentIdx / QUESTIONS.length) * 100)}% Complete</span>
          <Progress value={(currentIdx / QUESTIONS.length) * 100} className="w-32 h-2 mt-1" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pb-8">
        <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-md">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm max-w-[80%]">
            <p className="text-foreground">Hi 👋 I’m Zenova. I’d like to understand how you’re feeling. Take your time with these questions.</p>
          </div>
        </div>

        {Array.from({ length: currentIdx + 1 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-md">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm max-w-[80%]">
                <p className="text-foreground">{QUESTIONS[i]}</p>
              </div>
            </div>

            {i === currentIdx && !isSubmitting && (
              <div className="flex flex-wrap gap-2 ml-14 animate-in fade-in zoom-in-95 duration-700 delay-300">
                {OPTIONS.map((opt) => (
                  <Button
                    key={opt.value}
                    variant="outline"
                    className="rounded-full border-primary/20 hover:bg-primary hover:text-white transition-all px-6"
                    onClick={() => handleAnswer(opt.value)}
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            )}

            {i < currentIdx && (
              <div className="flex justify-end gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
                <div className="bg-primary/10 p-4 rounded-2xl rounded-tr-none text-primary font-medium">
                  {OPTIONS.find(o => o.value === answers[i])?.label}
                </div>
              </div>
            )}
          </div>
        ))}

        {isSubmitting && (
          <div className="flex gap-4 animate-pulse">
            <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm">
              <p className="text-muted-foreground italic">Analyzing your responses with Zenova AI...</p>
            </div>
          </div>
        )}
        
        <div ref={scrollRef} />
      </div>
    </div>
  );
}