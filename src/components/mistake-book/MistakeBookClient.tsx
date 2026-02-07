'use client';
import { useState } from 'react';
import { getPersonalizedInsights, PersonalizedInsightsOutput } from '@/ai/flows/personalized-mistake-book-insights';
import { questions, dashboardStats } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Bot, Loader, Youtube, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

type Mistake = {
  id: number;
  questionId: number;
  topicName: string;
  wrongCount: number;
  lastAttempted: string;
};

export function MistakeBookClient({ mistakes }: { mistakes: Mistake[] }) {
  const [loadingStates, setLoadingStates] = useState<Record<number, boolean>>({});
  const [insights, setInsights] = useState<Record<number, PersonalizedInsightsOutput | null>>({});

  const handleGetInsights = async (mistake: Mistake) => {
    setLoadingStates(prev => ({ ...prev, [mistake.id]: true }));
    setInsights(prev => ({...prev, [mistake.id]: null}));
    
    const question = questions.find(q => q.id === mistake.questionId);
    if (!question) {
        setLoadingStates(prev => ({ ...prev, [mistake.id]: false }));
        return;
    }

    try {
      const result = await getPersonalizedInsights({
        questionText: question.text,
        user দুর্বলTopics: dashboardStats.weakTopics,
      });
      setInsights(prev => ({ ...prev, [mistake.id]: result }));
    } catch (error) {
      console.error('Failed to get insights:', error);
      // Here you could use a toast notification to show the error
    } finally {
      setLoadingStates(prev => ({ ...prev, [mistake.id]: false }));
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      {mistakes.map((mistake) => {
        const question = questions.find(q => q.id === mistake.questionId);
        if (!question) return null;

        const isLoading = loadingStates[mistake.id];
        const insightData = insights[mistake.id];

        return (
          <AccordionItem value={`item-${mistake.id}`} key={mistake.id}>
            <AccordionTrigger className="hover:no-underline">
              <div className="flex flex-col text-left">
                <p className="font-semibold">{question.text}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Topic: {mistake.topicName} | Wrong Count: {mistake.wrongCount}
                </p>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              <p className="text-muted-foreground">Correct Answer: {question.correctAnswer}</p>
              <div className="font-mono bg-secondary p-4 rounded-md text-sm">{question.explanation}</div>
              
              <Button onClick={() => handleGetInsights(mistake)} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Generating Insights...
                  </>
                ) : (
                  <>
                    <Bot className="mr-2 h-4 w-4" />
                    Get Personalized Insights
                  </>
                )}
              </Button>
              
              {insightData && (
                <Card className="mt-4">
                  <CardContent className="p-6 space-y-4">
                     <div>
                        <h3 className="font-semibold flex items-center mb-2"><Lightbulb className="mr-2 h-5 w-5 text-primary" /> Insight Summary</h3>
                        <p className="text-muted-foreground text-sm">{insightData.insightSummary}</p>
                     </div>
                     <div>
                        <h3 className="font-semibold flex items-center mb-2"><Youtube className="mr-2 h-5 w-5 text-red-600" /> Recommended Resources</h3>
                         <ul className="list-disc list-inside space-y-1 text-sm">
                           {insightData.recommendedResources.map((resource, index) => (
                             <li key={index} className="text-muted-foreground">
                                <Link href={`https://www.youtube.com/results?search_query=${encodeURIComponent(resource)}`} target="_blank" className="hover:text-primary underline-offset-2 hover:underline">
                                {resource}
                                </Link>
                            </li>
                           ))}
                         </ul>
                     </div>
                  </CardContent>
                </Card>
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
