import { topics, videos, questions, categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { VideoCard } from '@/components/learning/VideoCard';
import { PracticeTab } from '@/components/practice/PracticeTab';
import { QuizTab } from '@/components/practice/QuizTab';
import { BookOpen, Pencil, Zap, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function TopicPage({ params }: { params: { slug: string } }) {
  const topic = topics.find((t) => t.slug === params.slug);
  if (!topic) {
    notFound();
  }
  
  const category = categories.find((c) => c.id === topic.categoryId);

  const topicVideos = videos.filter((v) => v.topicId === topic.id);
  const topicQuestions = questions.filter((q) => q.topicId === topic.id);

  return (
    <div className="space-y-6">
       <div className="flex items-center">
         {category && (
            <Button variant="outline" size="icon" asChild>
              <Link href={`/category/${category.slug}`}>
                <ChevronRight className="h-4 w-4 rotate-180" />
              </Link>
            </Button>
         )}
        <h1 className="font-headline text-3xl font-bold ml-4">{topic.name}</h1>
      </div>

      <Tabs defaultValue="learn">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="learn"><BookOpen className="mr-2 h-4 w-4" />Learn</TabsTrigger>
          <TabsTrigger value="practice"><Pencil className="mr-2 h-4 w-4" />Practice</TabsTrigger>
          <TabsTrigger value="quiz"><Zap className="mr-2 h-4 w-4" />Quiz</TabsTrigger>
        </TabsList>
        <TabsContent value="learn" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Curated Videos</CardTitle>
              <CardDescription>Watch these handpicked videos to master the concepts.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topicVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="practice" className="mt-6">
          <PracticeTab questions={topicQuestions} />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          <QuizTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
