import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, PlayCircle, Award } from 'lucide-react';
import Link from 'next/link';

type VideoCardProps = {
  video: {
    url: string;
    title: string;
    channelName: string;
    duration: string;
    difficulty: string;
  };
};

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{video.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center text-sm text-muted-foreground space-x-4">
          <div className="flex items-center">
            <Clock className="mr-1.5 h-4 w-4" />
            <span>{video.duration}</span>
          </div>
          <div className="flex items-center">
            <Award className="mr-1.5 h-4 w-4" />
            <span>{video.difficulty}</span>
          </div>
        </div>
        <p className="text-sm font-medium mt-2">{video.channelName}</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" asChild className="w-full">
          <Link href={video.url} target="_blank" rel="noopener noreferrer">
            <PlayCircle className="mr-2 h-4 w-4" />
            Watch Video
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
