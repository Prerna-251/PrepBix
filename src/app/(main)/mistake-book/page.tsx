'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mistakeBook } from '@/lib/data';
import { MistakeBookClient } from '@/components/mistake-book/MistakeBookClient';
import { useUser } from '@/firebase';
import Link from 'next/link';

export default function MistakeBookPage() {
  const { user } = useUser();
  const isAnonymous = user?.isAnonymous;
  const mistakes = isAnonymous ? [] : mistakeBook; // In a real app, this would be fetched for the current user

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Mistake Book</CardTitle>
        <CardDescription>
          Review questions you got wrong and use our AI assistant to get personalized insights and learning resources.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isAnonymous || mistakes.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
             <h3 className="text-xl font-semibold">{isAnonymous ? 'Feature Locked' : 'No Mistakes Yet'}</h3>
             <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                {isAnonymous 
                  ? 'The Mistake Book automatically saves questions you get wrong, helping you learn from your errors. Register for free to use this feature.'
                  : 'Your mistake book is empty. Keep practicing!'
                }
             </p>
            {isAnonymous && (
                <Button asChild className="mt-4">
                <Link href="/register">Register Now</Link>
                </Button>
            )}
          </div>
        ) : (
          <MistakeBookClient mistakes={mistakes} />
        )}
      </CardContent>
    </Card>
  );
}
