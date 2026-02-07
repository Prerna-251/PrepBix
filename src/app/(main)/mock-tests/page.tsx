import { mockTests } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function MockTestsPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Company-Based Mock Tests</CardTitle>
          <CardDescription>Simulate the test patterns of top companies to get a real-world experience.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockTests.map((test) => (
            <div key={test.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-secondary transition-colors">
              <div className="flex items-center gap-4">
                {/* Placeholder for company logo */}
                <div className="h-10 w-10 bg-muted rounded-full flex items-center justify-center font-bold">
                  {test.companyName.charAt(0)}
                </div>
                <span className="font-semibold text-lg">{test.companyName}</span>
              </div>
              <Button asChild>
                <Link href={`/mock-test/${test.id}`}>
                  Start Test <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
