'use client';

import { StatCard } from '@/components/dashboard/StatCard';
import { dashboardStats } from '@/lib/data';
import { Activity, CheckCircle, Percent, Clock, AlertTriangle, Trophy, BookOpen, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AnalyticsCharts } from '@/components/dashboard/AnalyticsCharts';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase, useFirebase, useUser } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { AnonymousDashboard } from '@/components/dashboard/AnonymousDashboard';

export default function DashboardPage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();

  const usersQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'users'));
  }, [firestore, isAdmin]);

  const { data: users, isLoading: usersLoading } = useCollection(usersQuery);

  const totalUsers = users ? users.length : 0;
  
  const isLoading = isAdminLoading || (isAdmin && usersLoading);
  
  if (user?.isAnonymous) {
    return <AnonymousDashboard />;
  }

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        { !isAdminLoading && isAdmin && (
          <StatCard
            title="Total Users"
            value={isLoading ? '...' : totalUsers}
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
            description="Total registered users on the platform"
          />
        )}
        <StatCard
          title="Accuracy"
          value={`${dashboardStats.accuracy}%`}
          icon={<Percent className="h-4 w-4 text-muted-foreground" />}
          description="Your overall correctness rate"
        />
        <StatCard
          title="Quizzes Taken"
          value={dashboardStats.totalQuizzes}
          icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />}
          description="Completed timed quizzes"
        />
        <StatCard
          title="Average Time"
          value={dashboardStats.averageTime}
          icon={<Clock className="h-4 w-4 text-muted-foreground" />}
          description="Time per question"
        />
      </div>

      <AnalyticsCharts />

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Trophy className="h-6 w-6 text-yellow-500" />
              Strong Topics
            </CardTitle>
            <CardDescription>Topics where you excel. Keep it up!</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {dashboardStats.strongTopics.map((topic) => (
              <div key={topic} className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-900/50 dark:text-green-300">
                {topic}
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-destructive">
              <AlertTriangle className="h-6 w-6" />
              Weak Topics
            </CardTitle>
            <CardDescription>Areas where you can improve. Let's work on them!</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {dashboardStats.weakTopics.map((topic) => (
              <div key={topic} className="flex items-center justify-between rounded-lg bg-destructive/10 p-3">
                <span className="font-medium text-destructive">{topic}</span>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/categories">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Practice
                  </Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
