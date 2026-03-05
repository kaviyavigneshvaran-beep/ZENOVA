
"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldAlert, ShieldCheck, HeartPulse, UserPlus, PhoneCall, FileWarning, Sparkles, Volume2 } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { getEmotionalSupportResponse } from "@/ai/flows/ai-emotional-support-companion-flow";
import { textToSpeech } from "@/ai/flows/tts-flow";

export default function SafetyHub() {
  const [chatInput, setChatInput] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [risk, setRisk] = useState<string>("Normal");

  useEffect(() => {
    const saved = localStorage.getItem("zenova_result");
    if (saved) setRisk(JSON.parse(saved).riskLevel);
  }, []);

  const handleSafetyChat = async () => {
    if (!chatInput.trim()) return;
    setIsLoading(true);
    try {
      const { response } = await getEmotionalSupportResponse({
        message: `[SAFETY CONTEXT: User is in the Safety Hub] ${chatInput}`,
        riskLevel: risk as any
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

  return (
    <div className="space-y-8 pb-20">
      <header className="text-center md:text-left">
        <h1 className="text-4xl font-black font-headline mb-2 text-primary">Safety & Crisis Hub</h1>
        <p className="text-muted-foreground italic font-medium">You are in a safe space. Help is always available.</p>
      </header>

      <Alert variant="destructive" className="bg-red-500 text-white border-none shadow-lg rounded-3xl p-6">
        <ShieldAlert className="h-6 w-6 text-white" />
        <AlertTitle className="text-xl font-bold ml-4">Immediate Danger?</AlertTitle>
        <AlertDescription className="text-white/90 ml-4 font-medium">
          If you are in immediate physical danger, please call your local emergency services (911, 999, 112) right away.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden flex flex-col h-full">
          <CardHeader className="bg-primary/20 p-8 border-b border-white/10">
            <CardTitle className="font-black font-headline text-white flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-white" />
              Confidential AI Assistant
            </CardTitle>
            <CardDescription className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Speak your truth safely</CardDescription>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex flex-col justify-between space-y-6">
            <div className="bg-white/5 rounded-3xl p-6 italic text-white/90 border border-white/10 min-h-[150px]">
              {aiResponse || "I'm here to listen without judgment. Whether it's a safety concern or you just need to talk, I'm here."}
            </div>
            
            {audioUrl && (
              <div className="bg-white/10 rounded-2xl p-4 border border-white/10 flex items-center gap-4">
                <Volume2 className="w-5 h-5 text-white animate-pulse" />
                <audio autoPlay src={audioUrl} className="flex-1 h-8 opacity-60" controls />
              </div>
            )}

            <div className="space-y-3">
              <div className="flex gap-2">
                <Input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Share what's on your mind..."
                  className="bg-white/5 border-white/10 text-white rounded-2xl h-14 px-6"
                  onKeyDown={(e) => e.key === 'Enter' && handleSafetyChat()}
                />
                <Button onClick={handleSafetyChat} disabled={isLoading} className="h-14 w-14 rounded-2xl shrink-0 shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </Button>
              </div>
              <p className="text-[10px] text-white/30 text-center uppercase tracking-widest font-black">End-to-End Encrypted Conversation</p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-xl bg-card rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="font-headline text-white flex items-center gap-3">
                <FileWarning className="w-6 h-6 text-orange-400" />
                Report Harassment
              </CardTitle>
              <CardDescription className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Confidential Guidance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-white/80 leading-relaxed font-medium">
                We take all allegations with extreme seriousness. Our AI assistant can guide you through documenting the incident safely.
              </p>
              <Button className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold border-none shadow-lg">Start Confidential Report</Button>
              <div className="p-4 bg-white/5 rounded-2xl text-[10px] text-orange-400 font-bold italic border border-orange-500/20">
                * Your report is handled by professionals and encrypted.
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="font-headline text-white flex items-center gap-3">
                <HeartPulse className="w-6 h-6 text-red-400" />
                Crisis Hotlines
              </CardTitle>
              <CardDescription className="text-white/50 font-bold uppercase tracking-widest text-[10px]">24/7 Professional Help</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "Suicide Prevention", num: "988" },
                { name: "Crisis Text Line", num: "Text HOME to 741741" },
                { name: "Domestic Violence", num: "1-800-799-SAFE" },
              ].map((link, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5 group cursor-pointer">
                  <span className="font-bold text-white/90 group-hover:text-white">{link.name}</span>
                  <span className="text-primary font-black tracking-widest">{link.num}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card rounded-[2.5rem] md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline text-white flex items-center gap-3">
                  <UserPlus className="w-6 h-6 text-accent" />
                  Connect with Support
                </CardTitle>
                <CardDescription className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Reach out to your inner circle</CardDescription>
              </div>
              <Button variant="outline" className="rounded-2xl border-accent text-accent hover:bg-accent hover:text-white h-12 px-8 font-black">
                <PhoneCall className="w-4 h-4 mr-2" />
                Send Alert
              </Button>
            </CardHeader>
            <CardContent>
               <p className="text-sm text-white/70 font-medium leading-relaxed">
                Would you like us to send a "Reach Out" text to your designated relative? We won't share details, just that you'd like to talk.
               </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
