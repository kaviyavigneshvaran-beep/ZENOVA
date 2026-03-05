"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Phone, Heart, ShieldCheck, UserCircle2, GraduationCap } from "lucide-react";

export default function ProfilePage() {
  const [userResult, setUserResult] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("zenova_result");
    if (saved) setUserResult(JSON.parse(saved));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <header>
        <h1 className="text-4xl font-black font-headline mb-2 text-blue-900">Your Zenova Profile</h1>
        <p className="text-muted-foreground font-medium italic">Manage your identity and mental health records.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1 border-none shadow-2xl bg-card rounded-[3rem] overflow-hidden">
          <CardHeader className="bg-primary/20 p-8 text-center border-b border-white/10">
             <div className="w-32 h-32 rounded-full bg-white/10 mx-auto flex items-center justify-center shadow-inner border-4 border-white/20 mb-4 animate-float">
                <UserCircle2 className="w-24 h-24 text-white" />
             </div>
             <CardTitle className="text-2xl font-black font-headline text-white">Zenova Explorer</CardTitle>
             <CardDescription className="text-white/50 font-bold uppercase tracking-widest text-[10px]">Member since 2024</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
             <div className="flex items-center gap-3 justify-center">
                <Badge variant="outline" className="px-4 py-1.5 rounded-full border-primary text-primary font-bold">Beta User</Badge>
                <Badge className="px-4 py-1.5 rounded-full bg-accent text-white font-bold">PRO</Badge>
             </div>
             <Button className="w-full h-12 rounded-2xl bg-white text-primary hover:bg-white/90 font-black">Edit Avatar</Button>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-8">
          <Card className="border-none shadow-2xl bg-card rounded-[3rem]">
            <CardHeader>
                <CardTitle className="font-black font-headline text-white text-2xl">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-white">
                  <div className="space-y-2">
                      <p className="text-[10px] font-black text-white/40 flex items-center gap-2 uppercase tracking-[0.2em]"><User className="w-3 h-3" /> Full Name</p>
                      <p className="text-xl font-bold">Zenova User</p>
                  </div>
                  <div className="space-y-2">
                      <p className="text-[10px] font-black text-white/40 flex items-center gap-2 uppercase tracking-[0.2em]"><Phone className="w-3 h-3" /> Phone</p>
                      <p className="text-xl font-bold">+1 (555) 000-0000</p>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <div className="space-y-6">
                  <h4 className="font-black font-headline text-2xl flex items-center gap-3 text-white">
                      <Heart className="w-6 h-6 text-primary fill-current" /> 
                      Latest Health Insight
                  </h4>
                  <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 shadow-inner">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Current Risk Level</span>
                        <Badge className={`px-6 py-2 rounded-full font-black border-none text-white shadow-lg ${
                          userResult?.riskLevel === 'High Risk' ? 'bg-red-500' : 
                          userResult?.riskLevel === 'Depression' ? 'bg-orange-500' : 
                          userResult?.riskLevel === 'Stress' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}>
                            {userResult?.riskLevel || "Not Analyzed"}
                        </Badge>
                      </div>
                      <p className="text-white/80 leading-relaxed italic text-lg font-medium">
                        {userResult?.summary || "Take your first survey to generate your mental health baseline."}
                      </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <div className="flex-1 p-6 bg-accent/10 rounded-2xl border border-accent/20 flex items-center gap-5 text-white">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-accent shadow-lg"><ShieldCheck className="w-8 h-8" /></div>
                      <div>
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Privacy Protocol</p>
                        <p className="text-base font-black text-white">End-to-End Encrypted</p>
                      </div>
                  </div>
                </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-card rounded-[3rem]">
            <CardHeader>
              <CardTitle className="font-black font-headline text-white text-2xl flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-primary" />
                Scientific Advisory
              </CardTitle>
              <CardDescription className="text-white/40 font-bold uppercase tracking-widest text-[10px]">Recognized Contributors to Developmental Biology & Studies</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/80">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="font-bold text-white">Dr. (Mrs.) J. P. Sinha</p>
                  <p className="text-xs text-white/40">Noted Academic & Researcher</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="font-bold text-white">Dr. M.R. Vijayaraghavan</p>
                  <p className="text-xs text-white/40">Algal Developmental Biology Specialist</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="font-bold text-white">Dr. K. Biswas</p>
                  <p className="text-xs text-white/40">Significant Contributor to Indian Studies</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="font-bold text-white">Dr. B.P. Pal</p>
                  <p className="text-xs text-white/40">Renowned Scientific Expert</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}