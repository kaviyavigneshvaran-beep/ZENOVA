"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Leaf, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage({ params }: { params: Promise<{ type: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const isStudent = resolvedParams.type === "student";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to dashboard (mock login)
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Link href="/" className="fixed top-8 left-8 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <Card className="max-w-md w-full border-none shadow-2xl rounded-3xl overflow-hidden bg-white/80 backdrop-blur-md">
        <CardHeader className="bg-primary text-white p-8 text-center">
          <div className="mx-auto mb-4 bg-white/20 p-3 rounded-2xl w-fit">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-headline">Zenova</CardTitle>
          <CardDescription className="text-white/80">
            {isStudent ? "Student Enrollment Portal" : "Professional Entry Portal"}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required className="rounded-xl border-secondary h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" required className="rounded-xl border-secondary h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required className="rounded-xl border-secondary h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="relative-phone">
                {isStudent ? "Parent's Phone No." : "Relative's Phone No."}
              </Label>
              <Input id="relative-phone" type="tel" placeholder="For safety contact" required className="rounded-xl border-secondary h-12" />
            </div>
            <Button type="submit" className="w-full h-12 text-lg rounded-xl mt-4">
              Get Started
            </Button>
          </form>
        </CardContent>
        <CardFooter className="p-8 pt-0 text-center">
          <p className="text-xs text-muted-foreground w-full">
            By logging in, you agree to our Terms of Service regarding mental health assessments.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}