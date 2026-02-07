import { categories, topics } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CategoryTopicsPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) {
    notFound();
  }

  const categoryTopics = topics.filter((t) => t.categoryId === category.id);

  return (
    <div>
      <div className="flex items-center mb-6">
        <Button variant="outline" size="icon" asChild>
          <Link href="/categories">
            <ChevronRight className="h-4 w-4 rotate-180" />
          </Link>
        </Button>
        <h1 className="font-headline text-3xl font-bold ml-4">{category.name}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Topics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {categoryTopics.map((topic) => (
              <Link
                key={topic.id}
                href={`/topic/${topic.slug}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary transition-colors"
              >
                <span className="font-medium">{topic.name}</span>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
