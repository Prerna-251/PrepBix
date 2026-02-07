'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { questions as allQuestions, topics } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';

const GAME_DURATION_SECONDS = 60;
const QUESTIONS_PER_GAME = 10;

// Function to get 10 random questions
const getRandomQuestions = (topicSlug: string, difficulty: string) => {
    const topic = topics.find(t => t.slug === topicSlug);
    if (!topic) return [];

    const filtered = allQuestions.filter(q => q.topicId === topic.id && q.difficulty.toLowerCase() === difficulty.toLowerCase());
    
    // Shuffle and pick 10
    return filtered.sort(() => 0.5 - Math.random()).slice(0, QUESTIONS_PER_GAME);
};

export function GameClient() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { firestore, user } = useFirebase();
    const isAnonymous = user?.isAnonymous;

    const topicSlug = searchParams.get('topic');
    const difficulty = searchParams.get('difficulty');
    
    const [questions, setQuestions] = useState<any[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS);
    const [isPaused, setIsPaused] = useState(true);
    const [showStartDialog, setShowStartDialog] = useState(true);
    const [userAnswers, setUserAnswers] = useState<any[]>([]);

    useEffect(() => {
        if (topicSlug && difficulty) {
            setQuestions(getRandomQuestions(topicSlug, difficulty));
        } else {
            router.replace('/arena');
        }
    }, [topicSlug, difficulty, router]);

    const finishGame = useCallback(async () => {
        setIsPaused(true);
        if (!topicSlug || !difficulty) return;

        const correctAnswers = userAnswers.filter(a => a.isCorrect).length;
        const accuracy = userAnswers.length > 0 ? (correctAnswers / userAnswers.length) * 100 : 0;
        
        const sessionData = {
            userId: user?.uid,
            topic: topicSlug,
            difficulty: difficulty,
            score: score,
            accuracy: accuracy,
            questions: userAnswers,
            createdAt: new Date().toISOString(),
        };

        if (user && !isAnonymous) {
            const sessionsCollectionRef = collection(firestore, 'users', user.uid, 'gameSessions');
            const docRef = await addDocumentNonBlocking(sessionsCollectionRef, sessionData);

            if (docRef) {
                router.push(`/arena/results?sessionId=${docRef.id}`);
            } else {
                router.push('/arena/history');
            }
        } else {
            // Guest user flow
            try {
                sessionStorage.setItem('demoResults', JSON.stringify(sessionData));
            } catch (e) {
                console.error('Failed to save demo results to session storage', e);
            }
            router.push('/arena/results');
        }

    }, [userAnswers, score, user, isAnonymous, firestore, topicSlug, difficulty, router]);

    useEffect(() => {
        if (isPaused || questions.length === 0) return;

        if (timeLeft <= 0 || currentQuestionIndex >= questions.length) {
            finishGame();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isPaused, currentQuestionIndex, questions.length, finishGame]);


    const handleAnswer = (selectedOption: string) => {
        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = selectedOption === currentQuestion.correctAnswer;

        setScore(prev => prev + (isCorrect ? 10 : -2));
        setUserAnswers(prev => [...prev, {
            questionId: currentQuestion.id,
            userAnswer: selectedOption,
            isCorrect: isCorrect,
        }]);

        setCurrentQuestionIndex(prev => prev + 1);
    };

    if (questions.length === 0 && !showStartDialog) {
        return (
            <Card>
                <CardContent className="p-12 text-center">
                    <h2 className="text-xl font-semibold">Not Enough Questions</h2>
                    <p className="text-muted-foreground mt-2">
                        There aren't enough questions for the selected topic and difficulty. Please try a different combination.
                    </p>
                    <Button onClick={() => router.push('/arena')} className="mt-6">Back to Arena</Button>
                </CardContent>
            </Card>
        );
    }
    
    const currentQuestion = questions[currentQuestionIndex];
    const progress = (timeLeft / GAME_DURATION_SECONDS) * 100;

    if (!currentQuestion && !isPaused) {
        return (
            <div className="flex h-full w-full items-center justify-center">
                <p>Finishing Battle...</p>
            </div>
        );
    }

    return (
        <>
            <AlertDialog open={showStartDialog} onOpenChange={setShowStartDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Ready to Battle?</AlertDialogTitle>
                        <AlertDialogDescription>
                            You will have {GAME_DURATION_SECONDS} seconds to answer {questions.length} questions. Correct answers are +10 points, incorrect answers are -2. Good luck!
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={() => {
                             setShowStartDialog(false);
                             setIsPaused(false);
                        }}>Start</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        
            {currentQuestion && (
                <Card className="w-full max-w-3xl mx-auto">
                    <CardHeader>
                        <div className="flex justify-between items-center gap-4">
                            <CardTitle>Score: {score}</CardTitle>
                            <div className="text-lg font-bold text-primary">{timeLeft}s</div>
                            <CardTitle>Q: {currentQuestionIndex + 1}/{questions.length}</CardTitle>
                        </div>
                        <Progress value={progress} className="w-full mt-2" />
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <p className="text-lg font-medium text-center min-h-[6rem]">{currentQuestion.text}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {currentQuestion.options.map((option: string) => (
                                <Button
                                    key={option}
                                    variant="outline"
                                    className="h-auto py-3 text-left whitespace-normal justify-center"
                                    onClick={() => handleAnswer(option)}
                                >
                                    {option}
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </>
    );
}
