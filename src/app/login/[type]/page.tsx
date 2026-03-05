"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowLeft, User, Users } from "lucide-react";
import Link from "next/link";

const ZenovaLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="4" className="text-white" />
    <path d="M50 30L55 45H70L58 55L63 70L50 60L37 70L42 55L30 45H45L50 30Z" fill="currentColor" className="text-white" />
  </svg>
);

export default function LoginPage({ params }: { params: Promise<{ type: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const isStudent = resolvedParams.type === "student";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, logic for Firebase Auth/Firestore would go here
    // For this prototype, we'll store the user type and redirect
    localStorage.setItem("zenova_user_type", resolvedParams.type);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 selection:bg-primary/30">
      <Link href="/" className="fixed top-8 left-8 flex items-center gap-2 text-primary font-bold hover:opacity-70 transition-opacity">
        <ArrowLeft className="w-5 h-5" />
        Back to Home
      </Link>

      <Card className="max-w-md w-full border-none shadow-2xl rounded-[3rem] overflow-hidden bg-card text-white">
        <CardHeader className="bg-primary p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="mx-auto mb-6 bg-white/20 p-4 rounded-[2rem] w-fit shadow-xl">
            <ZenovaLogo />
          </div>
          <CardTitle className="text-4xl font-headline font-black tracking-tight mb-2">Zenova</CardTitle>
          <CardDescription className="text-white/80 font-bold uppercase tracking-widest text-xs">
            {isSignUp ? "Create Account" : "Welcome Back"} • {isStudent ? "Student Portal" : "Professional Entry"}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/60 font-black uppercase tracking-widest text-[10px]">Full Name</Label>
              <Input id="name" placeholder="John Doe" required className="rounded-2xl border-white/10 bg-white/5 h-14 text-white focus:ring-white/20" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/60 font-black uppercase tracking-widest text-[10px]">Email Address</Label>
              <Input id="email" type="email" placeholder="john@example.com" required className="rounded-2xl border-white/10 bg-white/5 h-14 text-white focus:ring-white/20" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/60 font-black uppercase tracking-widest text-[10px]">Password</Label>
              <Input id="password" type="password" required className="rounded-2xl border-white/10 bg-white/5 h-14 text-white focus:ring-white/20" />
            </div>

            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="relative-phone" className="text-white/60 font-black uppercase tracking-widest text-[10px]">
                  {isStudent ? "Parent's Phone" : "Relative's Phone"}
                </Label>
                <Input id="relative-phone" type="tel" placeholder="Emergency contact for safety" required className="rounded-2xl border-white/10 bg-white/5 h-14 text-white focus:ring-white/20" />
              </div>
            )}

            <Button type="submit" className="w-full h-16 text-xl rounded-2xl bg-white text-primary font-black hover:bg-white/90 shadow-xl shadow-white/5 mt-4">
              {isSignUp ? "Sign Up" : "Log In"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="p-10 pt-0 flex flex-col gap-6 text-center">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-white/60 hover:text-white text-sm font-bold underline-offset-4 hover:underline transition-all"
          >
            {isSignUp ? "Already have an account? Log in" : "Don't have an account? Sign up"}
          </button>
          <p className="text-[10px] text-white/20 w-full font-black uppercase tracking-[0.2em]">
            End-to-End Encrypted Authentication
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
