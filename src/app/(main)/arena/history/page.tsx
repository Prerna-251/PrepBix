'use client';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ArenaHistoryPage() {
    const { firestore, user } = useFirebase();

    const historyQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'users', user.uid, 'gameSessions'), orderBy('createdAt', 'desc'));
    }, [firestore, user]);

    const { data: sessions, isLoading: sessionsLoading } = useCollection(historyQuery);

    const getDifficultyBadge = (difficulty: string) => {
        switch (difficulty.toLowerCase()) {
            case 'easy': return 'bg-green-100 text-green-800';
            case 'medium': return 'bg-yellow-100 text-yellow-800';
            case 'hard': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/arena">
                        <ChevronRight className="h-4 w-4 rotate-180" />
                    </Link>
                </Button>
                <h1 className="font-headline text-3xl font-bold ml-4">Game History</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Your Past Battles</CardTitle>
                    <CardDescription>Review your performance from previous games in the Arena.</CardDescription>
                </CardHeader>
                <CardContent>
                    {sessionsLoading ? (
                        <p>Loading history...</p>
                    ) : sessions && sessions.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Topic</TableHead>
                                    <TableHead>Difficulty</TableHead>
                                    <TableHead>Score</TableHead>
                                    <TableHead>Accuracy</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sessions.map((session: any) => (
                                    <TableRow key={session.id}>
                                        <TableCell>
                                            {session.createdAt ? format(new Date(session.createdAt), 'PPp') : 'N/A'}
                                        </TableCell>
                                        <TableCell className="capitalize">{session.topic?.replace(/-/g, ' ')}</TableCell>
                                        <TableCell>
                                            <Badge className={cn('capitalize', getDifficultyBadge(session.difficulty))}>{session.difficulty}</Badge>
                                        </TableCell>
                                        <TableCell className="font-bold">{session.score}</TableCell>
                                        <TableCell>{session.accuracy.toFixed(1)}%</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                         <div className="text-center text-muted-foreground py-12">
                            <p>You haven't played any games yet. Head to the Arena to start a battle!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
