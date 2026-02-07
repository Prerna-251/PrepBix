import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bookmark } from 'lucide-react';

export default function BookmarksPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Bookmarked Questions</CardTitle>
        <CardDescription>All your saved questions in one place for easy revision.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
          <Bookmark className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold">No Bookmarks Yet</h3>
          <p className="text-muted-foreground mt-2">
            You can bookmark questions during practice to find them here later.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
