'use client';
import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bookmark, Lightbulb, ArrowLeft, ArrowRight, PencilRuler } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

type Question = {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

type PracticeTabProps = {
  questions: Question[];
};

export function PracticeTab({ questions }: PracticeTabProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center text-center p-12">
          <PencilRuler className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold">No Questions Yet</h3>
          <p className="text-muted-foreground mt-2">
            Practice questions for this topic are not available yet. Please check back later.
          </p>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  const handleOptionSelect = (option: string) => {
    if (showExplanation) return;
    setSelectedOption(option);
    setShowExplanation(true);
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      resetState();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      resetState();
    }
  };
  
  const resetState = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    setIsBookmarked(false);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Practice Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
        <Button variant="ghost" size="icon" onClick={() => setIsBookmarked(!isBookmarked)}>
          <Bookmark className={cn(isBookmarked && 'fill-primary text-primary')} />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-lg font-medium">{currentQuestion.text}</p>
        <div className="space-y-3">
          {currentQuestion.options.map((option) => (
            <Button
              key={option}
              variant="outline"
              className={cn(
                'w-full justify-start h-auto py-3 text-left whitespace-normal',
                showExplanation && option === currentQuestion.correctAnswer && 'bg-green-100 border-green-300 text-green-800 hover:bg-green-200',
                showExplanation && option === selectedOption && !isCorrect && 'bg-red-100 border-red-300 text-red-800 hover:bg-red-200',
                !showExplanation && 'hover:bg-secondary'
              )}
              onClick={() => handleOptionSelect(option)}
              disabled={showExplanation}
            >
              {option}
            </Button>
          ))}
        </div>
        {showExplanation && (
          <Card className="bg-secondary/50">
            <CardHeader className="flex-row items-center gap-2 space-y-0">
               <Lightbulb className={cn('h-5 w-5', isCorrect ? 'text-green-600' : 'text-red-600')} />
              <h3 className={cn('font-semibold', isCorrect ? 'text-green-600' : 'text-red-600')}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </h3>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
      <Separator />
      <CardFooter className="flex justify-between p-6">
        <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        <Button onClick={handleNext} disabled={currentQuestionIndex === questions.length - 1}>
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
