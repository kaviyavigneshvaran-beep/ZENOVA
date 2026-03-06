"use client";

import { use, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const ZenovaLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <div className={className + " relative overflow-hidden rounded-2xl"}>
    <Image 
      src="https://image2url.com/r2/default/images/1772745196760-61a9c91f-3203-4f60-bb10-9e03e2eb868b.jpeg"
      alt="Zenova Logo"
      fill
      className="object-cover"
    />
  </div>
);

export default function LoginPage({ params }: { params: Promise<{ type: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const isStudent = resolvedParams.type === "student";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("zenova_user_type", resolvedParams.type);
    localStorage.setItem("zenova_user_name", name || "Zenova User");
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
            <ZenovaLogo className="w-16 h-16" />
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
              <Input 
                id="name" 
                placeholder="John Doe" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-2xl border-white/10 bg-white/5 h-14 text-white focus:ring-white/20" 
              />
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
