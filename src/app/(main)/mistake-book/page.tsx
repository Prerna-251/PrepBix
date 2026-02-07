import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mistakeBook } from '@/lib/data';
import { MistakeBookClient } from '@/components/mistake-book/MistakeBookClient';

export default function MistakeBookPage() {
  const mistakes = mistakeBook; // In a real app, this would be fetched for the current user

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Mistake Book</CardTitle>
        <CardDescription>
          Review questions you got wrong and use our AI assistant to get personalized insights and learning resources.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {mistakes.length > 0 ? (
          <MistakeBookClient mistakes={mistakes} />
        ) : (
          <div className="text-center text-muted-foreground py-12">
            <p>Your mistake book is empty. Keep practicing!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
