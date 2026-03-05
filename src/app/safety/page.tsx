"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, ShieldCheck, HeartPulse, UserPlus, PhoneCall, FileWarning } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function SafetyHub() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline mb-2">Safety & Crisis Hub</h1>
        <p className="text-muted-foreground italic">You are in a safe space. Help is always available.</p>
      </header>

      <Alert variant="destructive" className="bg-red-50 border-red-200">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Immediate Danger?</AlertTitle>
        <AlertDescription>
          If you are in immediate physical danger, please call your local emergency services (911, 999, 112) right away.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <FileWarning className="w-6 h-6 text-orange-500" />
              Report Sexual Harassment
            </CardTitle>
            <CardDescription>Confidential and guided reporting process.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              We take all allegations with extreme seriousness. Our AI assistant can guide you through documenting the incident safely.
            </p>
            <Button className="w-full rounded-xl bg-orange-500 hover:bg-orange-600">Start Confidential Report</Button>
            <div className="p-4 bg-orange-50 rounded-2xl text-xs text-orange-700">
              * Your report will be handled by trained professionals and linked to the contact provided during login if requested.
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <HeartPulse className="w-6 h-6 text-red-500" />
              Crisis Hotlines
            </CardTitle>
            <CardDescription>Available 24/7, free and confidential.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Suicide Prevention Lifeline", num: "988" },
              { name: "Crisis Text Line", num: "Text HOME to 741741" },
              { name: "Domestic Violence Hotline", num: "1-800-799-SAFE" },
            ].map((link, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary/20 rounded-xl hover:bg-secondary/40 transition-colors cursor-pointer">
                <span className="font-medium">{link.name}</span>
                <span className="text-primary font-bold">{link.num}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <UserPlus className="w-6 h-6 text-primary" />
              Connect with Trusted Person
            </CardTitle>
            <CardDescription>Quickly reach out to your safety contact.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-6">
              Would you like us to send a "Reach Out" text to your designated relative? We won't share details, just that you'd like to talk.
             </p>
             <Button variant="outline" className="w-full rounded-xl border-primary text-primary flex gap-2">
               <PhoneCall className="w-4 h-4" />
               Send Reach-Out Alert
             </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white border-l-4 border-primary">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              Safety Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <li className="list-disc ml-4">Always communicate in public spaces for first meetings.</li>
            <li className="list-disc ml-4">Trust your intuition; it's okay to leave any situation.</li>
            <li className="list-disc ml-4">Keep your Zenova profile updated with current contacts.</li>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}