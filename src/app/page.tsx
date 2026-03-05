import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Leaf, UserCircle, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center mb-12 animate-float">
        <div className="inline-flex items-center justify-center p-3 bg-primary rounded-3xl mb-6 shadow-lg shadow-primary/20">
          <Leaf className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-5xl font-bold font-headline text-primary mb-4">Zenova</h1>
        <p className="text-xl text-muted-foreground font-light max-w-lg mx-auto">
          Your journey to inner peace begins here. AI-driven support tailored to your unique mental state.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
        <Card className="hover:shadow-xl transition-shadow border-none bg-white/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mx-auto bg-secondary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <UserCircle className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="font-headline">Student Login</CardTitle>
            <CardDescription>Access your personalized Zenova student dashboard</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/login/student" className="w-full">
              <Button variant="default" className="w-full h-12 text-lg rounded-xl">Enter as Student</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-shadow border-none bg-white/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mx-auto bg-accent/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-accent-foreground" />
            </div>
            <CardTitle className="font-headline">Professional / General Login</CardTitle>
            <CardDescription>Connect with Zenova as a professional or individual</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/login/professional" className="w-full">
              <Button variant="outline" className="w-full h-12 text-lg rounded-xl">Enter as General User</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <footer className="mt-20 text-muted-foreground text-sm font-light">
        © 2024 Zenova Solution Activities. All rights reserved.
      </footer>
    </div>
  );
}