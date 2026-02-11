'use client';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collectionGroup, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { Star } from 'lucide-react';

export default function AdminFeedbackPage() {
    const firestore = useFirestore();
    const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();

    const feedbackQuery = useMemoFirebase(() => {
        if (!firestore || !isAdmin || isAdminLoading) return null;
        // Query across all 'feedback' subcollections using a collection group query.
        return query(collectionGroup(firestore, 'feedback'), orderBy('submissionDate', 'desc'));
    }, [firestore, isAdmin, isAdminLoading]);

    const { data: feedback, isLoading: feedbackLoading } = useCollection(feedbackQuery);
    
    const isLoading = isAdminLoading || feedbackLoading;

    // A helper to render star ratings
    const renderRating = (rating: number) => {
        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-4 w-4 ${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`}
                    />
                ))}
            </div>
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">User Feedback</CardTitle>
                <CardDescription>View all feedback submitted by users across the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <p>Loading feedback...</p>
                ) : feedback && feedback.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>User ID</TableHead>
                                <TableHead>Rating</TableHead>
                                <TableHead className="w-[50%]">Feedback</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {feedback?.map((item: any) => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        {item.submissionDate ? format(new Date(item.submissionDate), 'PPP') : 'N/A'}
                                    </TableCell>
                                     <TableCell className="font-mono text-xs">{item.userId}</TableCell>
                                    <TableCell>{renderRating(item.rating)}</TableCell>
                                    <TableCell>{item.feedbackText}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>No feedback has been submitted yet.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
