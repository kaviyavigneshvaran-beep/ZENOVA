"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from "recharts";
import { Trophy, Clock, Smartphone, Moon, BrainCircuit } from "lucide-react";

const pressureData = [
  { name: "Stress", value: 45 },
  { name: "Anxiety", value: 30 },
  { name: "Emotional", value: 55 },
  { name: "Sleep", value: 20 },
  { name: "Social", value: 15 },
  { name: "Digital", value: 65 },
];

const trendData = [
  { date: "Mon", level: 30 },
  { date: "Tue", level: 45 },
  { date: "Wed", level: 40 },
  { date: "Thu", level: 55 },
  { date: "Fri", level: 35 },
  { date: "Sat", level: 25 },
  { date: "Sun", level: 20 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold font-headline text-foreground mb-2">Welcome Back, Alex</h1>
          <p className="text-muted-foreground">Your mental growth is flourishing. Keep it up!</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-primary hover:bg-primary/80 py-2 px-4 rounded-full flex gap-2">
            <Trophy className="w-4 h-4" />
            Calm Achiever
          </Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 rounded-2xl"><Smartphone className="w-6 h-6 text-blue-500" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Digital Usage</p>
                <h3 className="text-2xl font-bold">-2.5h <span className="text-xs text-green-500 font-normal">↓ 12%</span></h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 rounded-2xl"><Moon className="w-6 h-6 text-purple-500" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Sleep Score</p>
                <h3 className="text-2xl font-bold">84/100 <span className="text-xs text-green-500 font-normal">↑ 8%</span></h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-50 rounded-2xl"><BrainCircuit className="w-6 h-6 text-green-500" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Focus Time</p>
                <h3 className="text-2xl font-bold">12h 40m <span className="text-xs text-green-500 font-normal">↑ 15%</span></h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-50 rounded-2xl"><Clock className="w-6 h-6 text-orange-500" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Active Streak</p>
                <h3 className="text-2xl font-bold">5 Days</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="font-headline">Mental Pressure Overview</CardTitle>
            <CardDescription>Intensity based on your latest AI survey</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pressureData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: 'rgba(114, 166, 63, 0.1)'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="font-headline">Stress Trend</CardTitle>
            <CardDescription>Weekly progression</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Area type="monotone" dataKey="level" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorLevel)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      <Card className="border-none shadow-sm bg-primary/10">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-primary font-headline">Zenova Growth Progress</CardTitle>
            <CardDescription>You are approaching your "Balanced Mind" reward!</CardDescription>
          </div>
          <Badge variant="outline" className="border-primary text-primary">78% Complete</Badge>
        </CardHeader>
        <CardContent>
          <Progress value={78} className="h-3 bg-white" />
        </CardContent>
      </Card>
    </div>
  );
}