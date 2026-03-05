
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { UserCircle, Users, Sparkles, ShieldCheck } from 'lucide-react';

const ZenovaLogo = ({ className = "w-24 h-24" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" className="text-primary" />
    <path d="M50 20C35 20 25 35 25 50C25 65 35 80 50 80C65 80 75 65 75 50C75 35 65 20 50 20Z" stroke="currentColor" strokeWidth="1.5" className="text-primary opacity-50" />
    <path d="M50 30L55 45H70L58 55L63 70L50 60L37 70L42 55L30 45H45L50 30Z" fill="currentColor" className="text-primary" />
    <path d="M40 50H25M75 50H60M50 25V40M50 75V60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-accent" />
    <circle cx="50" cy="50" r="4" fill="white" />
  </svg>
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl w-full text-center mb-16 relative z-10">
        <div className="inline-flex flex-col items-center gap-4 mb-8">
          <div className="p-4 bg-white rounded-[2.5rem] shadow-2xl shadow-primary/10 animate-float">
            <ZenovaLogo className="w-32 h-32 text-primary" />
          </div>
          <div className="space-y-1">
            <h1 className="text-6xl font-black font-headline tracking-tighter text-primary uppercase">ZENOVA</h1>
            <p className="text-xs font-bold tracking-[0.3em] text-primary/60 uppercase">AI Mental Health Gateway</p>
          </div>
        </div>
        
        <div className="mb-10 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary italic">
            "AUTHENTICATE TO ENTER YOUR SAFE SPACE"
          </h2>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
            Please select your portal to log in and access your personalized mental health tools.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full relative z-10">
        <Card className="hover:scale-[1.02] transition-all duration-300 border-none bg-card shadow-2xl shadow-primary/20 rounded-[3rem]">
          <CardHeader className="text-center pt-10">
            <div className="mx-auto bg-white/10 p-5 rounded-3xl w-20 h-20 flex items-center justify-center mb-6 backdrop-blur-sm">
              <UserCircle className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="font-headline text-3xl text-white">Student Login</CardTitle>
            <CardDescription className="text-white/70 text-lg">Enter the academic well-being zone</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-10 px-8">
            <Link href="/login/student" className="w-full">
              <Button size="lg" className="w-full h-16 text-xl rounded-2xl bg-white text-primary hover:bg-white/90 font-bold shadow-xl uppercase tracking-widest">
                Student Portal
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:scale-[1.02] transition-all duration-300 border-none bg-secondary shadow-2xl shadow-secondary/20 rounded-[3rem]">
          <CardHeader className="text-center pt-10">
            <div className="mx-auto bg-white/10 p-5 rounded-3xl w-20 h-20 flex items-center justify-center mb-6 backdrop-blur-sm">
              <Users className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="font-headline text-3xl text-white">Professional Login</CardTitle>
            <CardDescription className="text-white/70 text-lg">Access professional clarity tools</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-10 px-8">
            <Link href="/login/professional" className="w-full">
              <Button size="lg" variant="outline" className="w-full h-16 text-xl rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 font-bold backdrop-blur-md uppercase tracking-widest">
                Professional Portal
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 flex items-center gap-2 text-primary/40 font-black text-[10px] uppercase tracking-[0.3em]">
        <ShieldCheck className="w-4 h-4" />
        Encrypted Secure Session Required
      </div>

      <footer className="mt-20 text-primary/30 text-xs font-bold uppercase tracking-widest relative z-10 flex flex-col items-center gap-4">
        <div>© 2024 ZENOVA SOLUTIONS • DATA PRIVACY PROTECTED</div>
      </footer>
    </div>
  );
}
