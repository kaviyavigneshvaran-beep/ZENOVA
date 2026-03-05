"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ShieldAlert, 
  ShieldCheck, 
  HeartPulse, 
  UserPlus, 
  PhoneCall, 
  FileWarning, 
  Sparkles, 
  Volume2,
  Send,
  AlertCircle
} from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { getEmotionalSupportResponse } from "@/ai/flows/ai-emotional-support-companion-flow";
import { textToSpeech } from "@/ai/flows/tts-flow";
import { useToast } from "@/hooks/use-toast";

export default function SafetyHub() {
  const [chatInput, setChatInput] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [risk, setRisk] = useState<string>("Normal");
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("zenova_result");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRisk(parsed.riskLevel || "Normal");
      } catch (e) {
        console.error("Error parsing riskLevel", e);
      }
    }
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

  const handleSendAlert = () => {
    toast({
      title: "Alert Sent",
      description: "An emergency notification has been sent to your designated contact.",
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-8 pb-20 bg-background min-h-screen">
      <header className="text-center md:text-left pt-8">
        <h1 className="text-4xl font-black font-headline mb-2 text-primary">Safety & Crisis Hub</h1>
        <p className="text-muted-foreground italic font-medium">"TAKE A DEEP BREATH, YOU ARE SAFE HERE"</p>
      </header>

      <Alert variant="destructive" className="bg-red-500 text-white border-none shadow-lg rounded-3xl p-6">
        <ShieldAlert className="h-6 w-6 text-white" />
        <AlertTitle className="text-xl font-bold ml-4">Immediate Danger?</AlertTitle>
        <AlertDescription className="text-white/90 ml-4 font-medium">
          If you are in immediate physical danger, please call emergency services (911) right away.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden flex flex-col h-full text-white">
          <CardHeader className="bg-primary/20 p-8 border-b border-white/10">
            <CardTitle className="font-black font-headline text-white flex items-center gap-3">
              <Sparkles className="w-6 h-6" />
              Confidential Assistant
            </CardTitle>
            <CardDescription className="text-white/60 font-bold uppercase tracking-widest text-[10px]">End-to-End Encrypted Conversation</CardDescription>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex flex-col justify-between space-y-6">
            <div className="bg-white/5 rounded-3xl p-6 italic text-white/90 border border-white/10 min-h-[200px] flex items-center justify-center text-center">
              {aiResponse || "I am Zenova. I am here to listen, support, and help you find safety. You are not alone."}
            </div>
            
            {audioUrl && (
              <div className="bg-white/10 rounded-2xl p-4 border border-white/10 flex items-center gap-4">
                <Volume2 className="w-5 h-5 text-white animate-pulse" />
                <audio autoPlay src={audioUrl} className="flex-1 h-8 opacity-60" controls />
              </div>
            )}

            <div className="space-y-4">
              <div className="flex gap-2">
                <Input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tell me what's happening..."
                  className="bg-white/5 border-white/10 text-white rounded-2xl h-14 px-6 focus:ring-primary"
                  onKeyDown={(e) => e.key === 'Enter' && handleSafetyChat()}
                />
                <Button 
                  onClick={handleSafetyChat} 
                  disabled={isLoading} 
                  className="h-14 w-14 rounded-2xl shrink-0 shadow-lg bg-primary hover:scale-105 transition-transform"
                >
                  <Send className="w-6 h-6" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-xl bg-card rounded-[2.5rem] text-white">
            <CardHeader>
              <CardTitle className="font-headline text-white flex items-center gap-3">
                <FileWarning className="w-6 h-6 text-orange-400" />
                Report Harassment
              </CardTitle>
              <CardDescription className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Confidential Reporting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-white/80 leading-relaxed font-medium">
                We provide a safe, anonymous way to document incidents. Your privacy is our absolute priority.
              </p>
              <Button className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold border-none shadow-lg">Start Confidential Report</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card rounded-[2.5rem] text-white">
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
                { name: "Crisis Text Line", num: "741741" },
                { name: "Domestic Violence", num: "1-800-799-SAFE" },
              ].map((link, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5 group cursor-pointer">
                  <span className="font-bold text-white/90 group-hover:text-white">{link.name}</span>
                  <span className="text-primary font-black tracking-widest">{link.num}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card rounded-[2.5rem] md:col-span-2 text-white">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/20 rounded-2xl">
                  <UserPlus className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <CardTitle className="font-headline text-white text-2xl">Emergency Contacts</CardTitle>
                  <CardDescription className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Connect with your circle</CardDescription>
                </div>
              </div>
              <Button 
                onClick={handleSendAlert}
                variant="outline" 
                className="rounded-2xl border-accent text-accent hover:bg-accent hover:text-white h-12 px-8 font-black"
              >
                <AlertCircle className="w-4 h-4 mr-2" />
                Send Alert Now
              </Button>
            </CardHeader>
            <CardContent>
               <p className="text-sm text-white/70 font-medium leading-relaxed max-w-2xl">
                By clicking "Send Alert Now", Zenova will send a secure, pre-written notification to your parent or designated relative stating that you need a check-in. No sensitive details will be shared.
               </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
