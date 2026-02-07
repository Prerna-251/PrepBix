'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bookmark } from 'lucide-react';
import { useUser } from '@/firebase';
import Link from 'next/link';

export default function BookmarksPage() {
  const { user } = useUser();
  const isAnonymous = user?.isAnonymous;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Bookmarked Questions</CardTitle>
        <CardDescription>All your saved questions in one place for easy revision.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
          <Bookmark className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold">{isAnonymous ? 'Feature Locked' : 'No Bookmarks Yet'}</h3>
          <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
            {isAnonymous 
              ? 'Bookmarking questions requires an account. Register for free to save your progress and access all features.'
              : 'You can bookmark questions during practice to find them here later.'
            }
          </p>
          {isAnonymous && (
            <Button asChild className="mt-4">
              <Link href="/register">Register Now</Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
