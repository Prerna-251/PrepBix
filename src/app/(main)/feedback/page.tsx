'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

const feedbackSchema = z.object({
  feedbackText: z.string().min(10, { message: 'Feedback must be at least 10 characters long.' }),
  rating: z.coerce.number().min(1).max(5),
});

export default function FeedbackPage() {
  const { firestore, user } = useFirebase();
  const { toast } = useToast();
  const isAnonymous = user?.isAnonymous;

  const form = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      feedbackText: '',
      rating: 5,
    },
  });

  const onSubmit = (values: z.infer<typeof feedbackSchema>) => {
    if (!user || isAnonymous) {
      toast({
        variant: 'destructive',
        title: 'Feature Locked',
        description: 'You must have an account to submit feedback.',
      });
      return;
    }

    const feedbackCollectionRef = collection(firestore, 'users', user.uid, 'feedback');
    addDocumentNonBlocking(feedbackCollectionRef, {
      ...values,
      userId: user.uid,
      submissionDate: new Date().toISOString(),
    });
    
    toast({
      title: 'Feedback Submitted!',
      description: 'Thank you for your feedback.',
    });
    form.reset();
  };

  if (isAnonymous) {
      return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Submit Feedback</CardTitle>
                <CardDescription>We would love to hear your thoughts on our platform.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">Feature Locked</h3>
                    <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                        Submitting feedback requires an account. Register for free to share your thoughts and help us improve.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/register">Register Now</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Submit Feedback</CardTitle>
        <CardDescription>We would love to hear your thoughts on our platform.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="feedbackText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Feedback</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us what you think..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Rate your experience</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={String(field.value)}
                      className="flex space-x-4"
                    >
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <FormItem key={rating} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={String(rating)} />
                          </FormControl>
                          <Label className="font-normal">{rating}</Label>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardContent>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              Submit Feedback
            </Button>
          </CardContent>
        </form>
      </Form>
    </Card>
  );
}
