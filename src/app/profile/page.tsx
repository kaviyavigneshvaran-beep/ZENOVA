
"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, Calendar, Heart, ShieldCheck } from "lucide-react";

export default function ProfilePage() {
  const [userResult, setUserResult] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("zenova_result");
    if (saved) setUserResult(JSON.parse(saved));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline mb-2">Your Zenova Profile</h1>
        <p className="text-muted-foreground">Manage your identity and mental health records.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1 border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden">
          <CardHeader className="bg-primary/10 p-8 text-center border-b">
             <div className="w-32 h-32 rounded-full bg-white mx-auto flex items-center justify-center text-6xl shadow-inner border-4 border-white mb-4">
                👤
             </div>
             <CardTitle className="text-2xl font-headline">Zenova User</CardTitle>
             <CardDescription>Member since 2024</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
             <div className="flex items-center gap-3">
                <Badge variant="outline" className="px-4 py-1.5 rounded-full border-primary text-primary">Beta Explorer</Badge>
                <Badge className="px-4 py-1.5 rounded-full">Pro</Badge>
             </div>
             <Button className="w-full rounded-xl">Change Avatar</Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-none shadow-xl bg-white rounded-[2.5rem]">
           <CardHeader>
              <CardTitle className="font-headline">Personal Information</CardTitle>
           </CardHeader>
           <CardContent className="p-8 pt-0 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="space-y-1">
                    <p className="text-xs font-bold text-muted-foreground flex items-center gap-2 uppercase tracking-wider"><User className="w-3 h-3" /> Full Name</p>
                    <p className="text-lg font-medium">Alex Doe</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-xs font-bold text-muted-foreground flex items-center gap-2 uppercase tracking-wider"><Phone className="w-3 h-3" /> Phone</p>
                    <p className="text-lg font-medium">+1 (555) 000-0000</p>
                 </div>
              </div>

              <Separator />

              <div className="space-y-4">
                 <h4 className="font-headline font-bold text-xl flex items-center gap-2">
                    <Heart className="w-5 h-5 text-primary" /> 
                    Latest Health Insight
                 </h4>
                 <div className="p-6 bg-secondary/20 rounded-2xl border">
                    <div className="flex items-center justify-between mb-4">
                       <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Current Level</span>
                       <Badge className={`px-4 py-1 rounded-full ${userResult?.riskLevel === 'High Risk' ? 'bg-red-500' : 'bg-green-500'}`}>
                          {userResult?.riskLevel || "Not Analyzed"}
                       </Badge>
                    </div>
                    <p className="text-muted-foreground leading-relaxed italic">
                       {userResult?.summary || "Take your first survey to generate your mental health baseline."}
                    </p>
                 </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                 <div className="flex-1 p-4 bg-accent/10 rounded-2xl border border-accent/20 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-accent-foreground shadow-sm"><ShieldCheck className="w-5 h-5" /></div>
                    <div>
                       <p className="text-xs font-bold text-muted-foreground uppercase">Privacy Status</p>
                       <p className="text-sm font-bold">End-to-End Encrypted</p>
                    </div>
                 </div>
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
