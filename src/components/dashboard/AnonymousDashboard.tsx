'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/dashboard/StatCard';
import { CheckCircle, Percent, Clock, Trophy } from 'lucide-react';
import Link from 'next/link';

export function AnonymousDashboard() {
  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <Card className="bg-primary/10 border-primary">
        <CardHeader>
          <CardTitle className="font-headline">Welcome to Demo Mode!</CardTitle>
          <CardDescription>
            You're currently exploring as a guest. Some features are limited. Register for free to unlock everything!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/register">Register Now to Save Progress</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard
          title="Accuracy"
          value="--%"
          icon={<Percent className="h-4 w-4 text-muted-foreground" />}
          description="Your overall correctness rate"
        />
        <StatCard
          title="Quizzes Taken"
          value="--"
          icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />}
          description="Completed timed quizzes"
        />
        <StatCard
          title="Average Time"
          value="--:--"
          icon={<Clock className="h-4 w-4 text-muted-foreground" />}
          description="Time per question"
        />
        <StatCard
          title="Games Played"
          value="--"
          icon={<Trophy className="h-4 w-4 text-muted-foreground" />}
          description="Games played in the Arena"
        />
      </div>

       <div className="text-center py-10">
            <h3 className="text-2xl font-bold font-headline">Ready to get started?</h3>
            <p className="text-muted-foreground mt-2">Practice questions, take quizzes, and challenge yourself in the Arena.</p>
            <div className="mt-6 flex justify-center gap-4">
                <Button asChild>
                    <Link href="/categories">Explore Topics</Link>
                </Button>
                <Button asChild variant="secondary">
                    <Link href="/arena">Go to the Arena</Link>
                </Button>
            </div>
       </div>
    </div>
  );
}
