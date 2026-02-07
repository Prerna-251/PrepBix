'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Swords, History } from 'lucide-react';
import { topics } from '@/lib/data';

const difficulties = ['Easy', 'Medium', 'Hard'];
const relevantTopics = topics.filter(t => t.categoryId === 1 || t.categoryId === 2); // Quant & Logical

export default function ArenaPage() {
  const router = useRouter();
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('');

  const handleStartBattle = () => {
    if (topic && difficulty) {
      router.push(`/arena/play?topic=${topic}&difficulty=${difficulty}`);
    } else {
      // Optionally, show a toast or alert to select options
      alert('Please select a topic and difficulty.');
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <Swords className="mx-auto h-12 w-12 text-primary" />
        <CardTitle className="font-headline text-3xl mt-4">PrepBIX Arena</CardTitle>
        <CardDescription>Ready for a challenge? Sharpen your skills in a timed battle.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <Select onValueChange={setTopic} value={topic}>
              <SelectTrigger id="topic">
                <SelectValue placeholder="Select a Topic" />
              </SelectTrigger>
              <SelectContent>
                {relevantTopics.map(t => (
                  <SelectItem key={t.slug} value={t.slug}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select onValueChange={setDifficulty} value={difficulty}>
              <SelectTrigger id="difficulty">
                <SelectValue placeholder="Select Difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map(d => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="w-full" onClick={handleStartBattle}>
            <Swords className="mr-2 h-5 w-5" />
            Start Battle
          </Button>
          <Button size="lg" variant="outline" className="w-full" onClick={() => router.push('/arena/history')}>
            <History className="mr-2 h-5 w-5" />
            View History
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
