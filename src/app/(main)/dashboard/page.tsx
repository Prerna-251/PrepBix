'use client';

import { StatCard } from '@/components/dashboard/StatCard';
import { dashboardStats } from '@/lib/data';
import { Activity, CheckCircle, Percent, Clock, AlertTriangle, Trophy, BookOpen, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AnalyticsCharts } from '@/components/dashboard/AnalyticsCharts';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase, useFirebase, setDocumentNonBlocking } from '@/firebase';
import { collection, query, doc } from 'firebase/firestore';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const { user } = useFirebase();
  const firestore = useFirestore();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { toast } = useToast();

  const usersQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'users'));
  }, [firestore, isAdmin]);

  const { data: users, isLoading: usersLoading } = useCollection(usersQuery);

  const totalUsers = users ? users.length : 0;
  
  const isLoading = isAdminLoading || (isAdmin && usersLoading);
  
  const makeAdmin = () => {
    if (!firestore || !user) return;
    const adminDocRef = doc(firestore, 'roles_admin', user.uid);
    setDocumentNonBlocking(adminDocRef, { role: 'admin' }, { merge: true });
    toast({
      title: "You are now an administrator!",
      description: "Your admin privileges are now active.",
    });
  };

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      { !isAdminLoading && !isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Become an Administrator</CardTitle>
            <CardDescription>As the project owner, you can grant yourself administrator privileges to manage users and other site content.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={makeAdmin}>Grant Admin Access</Button>
          </CardContent>
        </Card>
      )}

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
