'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useDoc, useFirebase, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { questions as allQuestions } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, CheckCircle, XCircle, Repeat } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { StatCard } from '../dashboard/StatCard';
import { useState, useEffect } from 'react';
import { RegisterPromptDialog } from '../shared/RegisterPromptDialog';

export function GameResultsClient() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { firestore, user } = useFirebase();
    const sessionId = searchParams.get('sessionId');

    const [demoSession, setDemoSession] = useState<any | null>(null);

    useEffect(() => {
        try {
            const results = sessionStorage.getItem('demoResults');
            if (results) {
                setDemoSession(JSON.parse(results));
                sessionStorage.removeItem('demoResults');
            }
        } catch (e) {
            console.error('Could not parse demo results from session storage', e);
        }
    }, []);

    const sessionDocRef = useMemoFirebase(() => {
        if (demoSession || !firestore || !user || !sessionId) return null;
        return doc(firestore, 'users', user.uid, 'gameSessions', sessionId);
    }, [firestore, user, sessionId, demoSession]);

    const { data: firestoreSession, isLoading } = useDoc(sessionDocRef);

    const session = demoSession || firestoreSession;

    if (isLoading && !session) {
        return <p>Loading results...</p>;
    }

    if (!session) {
        return (
            <Card className="text-center p-8">
                <CardTitle>Session Not Found</CardTitle>
                <CardDescription>Could not load the game results. It might have been an error.</CardDescription>
                 <Button onClick={() => router.push('/arena')} className="mt-4">Back to Arena</Button>
            </Card>
        );
    }
    
    const attemptedQuestions = session.questions.map((ans: any) => {
        const question = allQuestions.find(q => q.id === ans.questionId);
        return { ...question, ...ans };
    });

    return (
        <div className="max-w-4xl mx-auto space-y-6">
             <RegisterPromptDialog open={!!demoSession} />
            <Card>
                <CardHeader className="text-center">
                    <Trophy className="mx-auto h-12 w-12 text-yellow-500" />
                    <CardTitle className="font-headline text-3xl mt-4">Battle Complete!</CardTitle>
                    <CardDescription>Here's how you performed in the Arena.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                        <StatCard title="Final Score" value={session.score} icon={<Trophy />} />
                        <StatCard title="Accuracy" value={`${session.accuracy.toFixed(1)}%`} icon={<CheckCircle />} />
                        <StatCard title="Questions" value={`${session.questions.length}/${QUESTIONS_PER_GAME}`} icon={<Trophy />} />
                    </div>
                    <div className="flex justify-center">
                        <Button onClick={() => router.push('/arena')}>
                            <Repeat className="mr-2" />
                            Play Again
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Answer Review</CardTitle>
                    <CardDescription>Check the questions you attempted and their explanations.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {attemptedQuestions.map((q: any) => (
                            <AccordionItem value={`item-${q.id}`} key={q.id}>
                                <AccordionTrigger className="hover:no-underline">
                                    <div className="flex items-center gap-3 text-left">
                                        {q.isCorrect ? <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> : <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />}
                                        <p className="font-medium">{q.text}</p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="space-y-4">
                                     <p className="text-sm">Your answer: <span className={cn("font-semibold", !q.isCorrect && "text-red-600")}>{q.userAnswer}</span></p>
                                     <p className="text-sm">Correct answer: <span className="font-semibold text-green-600">{q.correctAnswer}</span></p>
                                    <div className="font-mono bg-secondary p-4 rounded-md text-sm">{q.explanation}</div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>
        </div>
    );
}

const QUESTIONS_PER_GAME = 10;
