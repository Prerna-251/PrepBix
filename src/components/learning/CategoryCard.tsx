import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type CategoryCardProps = {
  category: {
    slug: string;
    name: string;
    description: string;
    image?: string;
  };
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        {category.image && (
          <Image
            src={category.image}
            alt={category.name}
            width={300}
            height={200}
            className="w-full h-40 object-cover"
            data-ai-hint="abstract illustration"
          />
        )}
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-xl mb-2">{category.name}</CardTitle>
        <CardDescription>{category.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full">
          <Link href={`/category/${category.slug}`}>
            View Topics <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
