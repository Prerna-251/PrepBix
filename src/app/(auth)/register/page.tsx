'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useAuth, useFirestore, initiateEmailSignUp, setDocumentNonBlocking } from '@/firebase';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { doc, getDocs, collection, query, limit } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from '@/firebase/provider';


const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export default function RegisterPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    // Redirect if user is already logged in
    if (user && !isUserLoading) {
      router.push('/dashboard');
    }
  
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
        if (firebaseUser && form.formState.isSubmitSuccessful) {
            const { name, email } = form.getValues();

            // Check if this is the first user to make them an admin
            const usersCollectionRef = collection(firestore, 'users');
            const q = query(usersCollectionRef, limit(1));
            const querySnapshot = await getDocs(q);
            
            const isFirstUser = querySnapshot.empty;
            const role = isFirstUser ? 'admin' : 'user';

            // Create user document
            const userDocRef = doc(firestore, 'users', firebaseUser.uid);
            const userData = {
                id: firebaseUser.uid,
                name: name,
                email: email,
                registrationDate: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                roleId: role,
            };
            setDocumentNonBlocking(userDocRef, userData, { merge: true });

            // If first user, also create admin role document
            if (isFirstUser) {
                const adminDocRef = doc(firestore, 'roles_admin', firebaseUser.uid);
                setDocumentNonBlocking(adminDocRef, { role: 'admin' }, { merge: true });
            }
            
            toast({
                title: 'Account Created!',
                description: "You've been successfully registered." + (isFirstUser ? " You are now an administrator." : ""),
            });
        }
    });

    return () => unsubscribe();
  }, [user, isUserLoading, router, auth, firestore, form, toast]);


  const onSubmit = async (values: z.infer<typeof registerSchema>) => {
    try {
        await initiateEmailSignUp(auth, values.email, values.password);
        toast({
            title: 'Creating account...',
            description: 'Please wait while we set things up for you.',
        });
    } catch(error: any) {
        let description = "An unexpected error occurred. Please try again.";
        if (error.code === 'auth/email-already-in-use') {
            description = 'This email is already in use. Please login or use a different email.';
        } else if (error.code === 'auth/invalid-email') {
            description = 'Please enter a valid email address.';
        } else if (error.code === 'auth/weak-password') {
            description = 'The password is too weak. It must be at least 6 characters long.';
        }
        toast({
            variant: "destructive",
            title: "Registration Failed",
            description: description,
        });
    }
  };

  if (isUserLoading || user) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <p>Loading...</p>
        </div>
    );
  }

  return (
    <Card>
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold font-headline">Create an account</CardTitle>
        <CardDescription>Enter your information to get started</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="m@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Creating account..." : "Create an account"}
            </Button>
            <div className="text-center text-sm">
              Already have an account?{' '}
              <Link href="/login" className="underline">
                Login
              </Link>
            </div>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
