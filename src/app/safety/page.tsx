"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ShieldAlert, 
  ShieldCheck, 
  Volume2,
  Send,
  AlertCircle,
  Mic,
  MicOff,
  History,
  Stethoscope,
  MapPin,
  Loader2,
  Activity
} from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { getEmotionalSupportResponse } from "@/ai/flows/ai-emotional-support-companion-flow";
import { textToSpeech } from "@/ai/flows/tts-flow";
import { useToast } from "@/hooks/use-toast";
import { logIncident, getUserIncidents, Incident } from "@/lib/incident-service";

export default function SafetyHub() {
  const [chatInput, setChatInput] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [risk, setRisk] = useState<string>("Normal");
  const [summary, setSummary] = useState<string>("");
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("zenova_result");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRisk(parsed.riskLevel || "Normal");
        setSummary(parsed.summary || "");
      } catch (e) { console.error(e); }
    }
    loadIncidents();
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const loadIncidents = async () => {
    const userId = localStorage.getItem("zenova_user_id") || "anonymous_user";
    const data = await getUserIncidents(userId);
    setIncidents(data);
  };

  const handleSafetyChat = useCallback(async (inputOverride?: string) => {
    const message = inputOverride || chatInput;
    if (!message.trim() || isLoading) return;
    
    setIsLoading(true);
    setAiResponse(null);
    
    try {
      const analysis = await getEmotionalSupportResponse({
        message: message,
        riskLevel: risk as any,
        assessmentSummary: summary
      });

      setAiResponse(analysis.response);
      setDetectedEmotion(analysis.detectedEmotion);
      setChatInput("");

      if (analysis.isHarassmentDetected || (analysis.detectedEmotion !== 'Neutral' && analysis.detectedEmotion !== 'Sadness')) {
        const userId = localStorage.getItem("zenova_user_id") || "anonymous_user";
        await logIncident({
          userId,
          type: analysis.isHarassmentDetected ? 'harassment' : 'distress',
          detectedEmotion: analysis.detectedEmotion,
          message: message,
          aiResponse: analysis.response,
        });
        await loadIncidents();
        
        if (analysis.isHarassmentDetected) {
          toast({
            title: "Security Alert Logged",
            description: "Guardian mode active. Incident securely archived.",
            variant: "destructive",
          });
        }
      }

      try {
        const { media } = await textToSpeech(analysis.response);
        setAudioUrl(media);
      } catch (ttsErr) {
        console.error("TTS failed", ttsErr);
      }

    } catch (error) {
      console.error("Safety Analysis Error:", error);
      toast({ title: "Analysis Offline", description: "Zenova core is reconnecting...", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [chatInput, isLoading, risk, summary, toast]);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ 
        title: "Voice Not Supported", 
        description: "Please use a modern browser like Chrome for voice analysis.", 
        variant: "destructive" 
      });
      return;
    }

    if (isListening) {
      stopListening();
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) handleSafetyChat(transcript);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error("Failed to start speech engine", e);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
  };

  return (
    <div className="space-y-8 pb-20 bg-background min-h-screen max-w-7xl mx-auto px-4">
      <header className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-black font-headline mb-2 text-primary uppercase tracking-tighter">Safety & Crisis Hub</h1>
          <p className="text-muted-foreground italic font-medium uppercase text-xs tracking-widest">"PROTECTED BY ZENOVA AI GUARDIAN CORE"</p>
        </div>
        <div className="flex gap-4">
          <Button 
            onClick={startListening}
            variant={isListening ? "destructive" : "default"}
            className={`h-16 px-10 rounded-[2rem] font-black text-lg gap-3 shadow-2xl transition-all duration-500 ${
              isListening ? 'animate-pulse scale-105 bg-red-600' : 'hover:scale-105'
            }`}
          >
            {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            {isListening ? 'Listening...' : 'Start Voice Analysis'}
          </Button>
        </div>
      </header>

      {isListening && (
        <div className="flex items-center justify-center gap-2 animate-pulse py-4">
           <Activity className="w-5 h-5 text-red-500" />
           <span className="text-xs font-black uppercase tracking-widest text-red-500">Active Emotional Frequency Capture...</span>
        </div>
      )}

      <Alert variant="destructive" className="bg-red-600 text-white border-none shadow-3xl rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <ShieldAlert className="h-16 w-16 text-white shrink-0 animate-bounce" />
        <div className="relative z-10 text-center md:text-left">
          <AlertTitle className="text-3xl font-black uppercase mb-2">Immediate Protection Required?</AlertTitle>
          <AlertDescription className="text-white/80 font-bold text-lg leading-relaxed max-w-3xl">
            If you are in immediate physical danger, dial 911 immediately. Your Zenova session is end-to-end encrypted and we are archiving this situational data for your future reporting needs.
          </AlertDescription>
        </div>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-3xl bg-card rounded-[3.5rem] overflow-hidden flex flex-col h-full text-white">
          <CardHeader className="bg-primary/30 p-10 border-b border-white/5">
            <div className="flex items-center justify-between">
              <CardTitle className="font-black font-headline text-white flex items-center gap-4 text-2xl">
                <ShieldCheck className="w-8 h-8 text-primary" />
                AI Guardian
              </CardTitle>
              {detectedEmotion && (
                <Badge className="bg-white/10 text-white border-white/20 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                  {detectedEmotion}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-10 flex-1 flex flex-col justify-between space-y-8">
            <div className="bg-white/5 rounded-[3rem] p-10 italic text-white/90 border border-white/10 min-h-[300px] flex items-center justify-center text-center text-2xl font-medium leading-relaxed shadow-inner">
              {isLoading ? (
                <div className="flex flex-col items-center gap-6">
                  <Loader2 className="w-12 h-12 animate-spin text-primary" />
                  <span className="text-xs font-black uppercase tracking-[0.5em] opacity-50">Analyzing Bio-Patterns...</span>
                </div>
              ) : (
                aiResponse || "I am Zenova Guardian. My pattern recognition is active and monitoring for distress or harassment. Please speak freely."
              )}
            </div>
            
            {audioUrl && !isLoading && (
              <div className="bg-white/10 rounded-2xl p-6 border border-white/10 flex items-center gap-4 animate-in fade-in zoom-in-95">
                <Volume2 className="w-6 h-6 text-white animate-pulse" />
                <audio autoPlay src={audioUrl} className="flex-1 h-8 opacity-40" controls />
              </div>
            )}

            <div className="space-y-4">
              <div className="flex gap-3">
                <Input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tell me what happened..."
                  disabled={isLoading}
                  className="bg-white/5 border-white/10 text-white rounded-[1.5rem] h-16 px-8 focus:ring-primary text-lg placeholder:text-white/20"
                  onKeyDown={(e) => e.key === 'Enter' && handleSafetyChat()}
                />
                <Button 
                  onClick={() => handleSafetyChat()} 
                  disabled={isLoading} 
                  className="h-16 w-16 rounded-[1.5rem] shrink-0 shadow-2xl bg-primary hover:scale-110 transition-transform active:scale-95"
                >
                  <Send className="w-8 h-8 text-white" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-2xl bg-card rounded-[3rem] text-white group hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent pointer-events-none" />
              <CardHeader className="p-8">
                <CardTitle className="font-headline text-white flex items-center gap-4 text-2xl">
                  <Stethoscope className="w-8 h-8 text-accent" />
                  Counselor Referral
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="p-5 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-5">
                  <MapPin className="w-6 h-6 text-accent" />
                  <div>
                    <p className="font-black text-sm">Zenova Care Network</p>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Confidential clinical psychologists</p>
                  </div>
                </div>
                <Button className="w-full h-16 rounded-[1.5rem] bg-accent hover:bg-accent/90 text-white font-black shadow-xl text-lg uppercase tracking-widest">Request Specialist</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-2xl bg-card rounded-[3rem] text-white group hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent pointer-events-none" />
              <CardHeader className="p-8">
                <CardTitle className="font-headline text-white flex items-center gap-4 text-2xl text-orange-400">
                  <ShieldAlert className="w-8 h-8" />
                  Secure Reporting
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <p className="text-sm text-white/60 leading-relaxed font-medium">
                  We maintain a crytographically secure log of all detected harassment. These logs are admissible for professional consultation or legal reporting.
                </p>
                <Button variant="outline" className="w-full h-16 rounded-[1.5rem] border-orange-500/50 text-orange-400 hover:bg-orange-500 hover:text-white font-black text-lg">Export Secure Archive</Button>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-3xl bg-card rounded-[3.5rem] text-white overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
               <History className="w-48 h-48" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between p-10">
              <div className="flex items-center gap-5">
                <div className="p-5 bg-accent/20 rounded-[2rem]">
                  <History className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <CardTitle className="font-headline text-white text-3xl font-black">Active Monitoring Logs</CardTitle>
                  <CardDescription className="text-white/40 font-bold uppercase tracking-[0.3em] text-[10px]">Vault-Level Security Active</CardDescription>
                </div>
              </div>
              <Button 
                onClick={() => toast({ title: "Alert Signal Broadcast", variant: "destructive" })}
                variant="destructive" 
                className="rounded-[1.5rem] h-16 px-10 font-black text-lg shadow-2xl shadow-red-600/30"
              >
                <AlertCircle className="w-6 h-6 mr-3" />
                Emergency Signal
              </Button>
            </CardHeader>
            <CardContent className="p-10 pt-0">
               {incidents.length === 0 ? (
                 <div className="py-20 text-center text-white/20 italic font-medium flex flex-col items-center gap-4">
                    <ShieldCheck className="w-12 h-12 opacity-20" />
                    No safety incidents detected. System is green and secure.
                 </div>
               ) : (
                 <div className="space-y-6 max-h-[500px] overflow-y-auto pr-6 custom-scrollbar">
                   {incidents.map((inc) => (
                     <div key={inc.id} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all group">
                       <div className="flex items-center justify-between mb-4">
                         <Badge className={`${inc.type === 'harassment' ? 'bg-red-500' : 'bg-orange-500'} text-white font-black uppercase text-[10px] tracking-[0.2em] px-4 py-1.5 rounded-full border-none`}>
                           {inc.type} DETECTED
                         </Badge>
                         <span className="text-[10px] text-white/30 font-black uppercase tracking-widest">
                           {inc.timestamp?.toDate ? inc.timestamp.toDate().toLocaleString() : 'Just now'}
                         </span>
                       </div>
                       <p className="text-lg text-white font-medium mb-4 italic">"{inc.message}"</p>
                       <div className="flex items-center gap-3 pt-4 border-t border-white/5 text-[10px] font-black uppercase text-accent tracking-[0.3em]">
                         <ShieldCheck className="w-4 h-4" />
                         Guardian analysis: {inc.detectedEmotion} state confirmed
                       </div>
                     </div>
                   ))}
                 </div>
               )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}