'use client';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Home as HomeIcon, Settings, LogOut, UserPlus, CheckCircle, Zap, BookOpen, Target, BarChart2, BrainCircuit } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/Logo';
import { useUser, useAuth, initiateAnonymousSignIn } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const features = [
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: 'Curated Learning',
    description: 'Access handpicked YouTube videos and concise notes for every topic.',
    dataAiHint: 'education learning',
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Practice Questions',
    description: 'Solve a vast library of topic-wise MCQs with detailed explanations.',
    dataAiHint: 'checklist tasks',
  },
  {
    icon: <Target className="w-8 h-8 text-primary" />,
    title: 'Timed Quizzes',
    description: 'Test your speed and accuracy with quizzes under real-time constraints.',
    dataAiHint: 'stopwatch timer',
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-primary" />,
    title: 'Dashboard Analytics',
    description: 'Track your performance with detailed analytics and progress reports.',
    dataAiHint: 'charts graphs',
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: 'Personalized Insights',
    description: 'Use AI to get personalized feedback on your weak areas from our Mistake Book.',
    dataAiHint: 'artificial intelligence',
  },
   {
    icon: <CheckCircle className="w-8 h-8 text-primary" />,
    title: 'Mock Tests',
    description: 'Simulate real company tests to build confidence and experience.',
    dataAiHint: 'exam test'
  }
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-learning");
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const isAnonymous = user?.isAnonymous;

  useEffect(() => {
    // If the user is logged in (and not a guest), redirect them to the dashboard.
    if (user && !isUserLoading && !isAnonymous) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, isAnonymous, router]);


  const handleDemoLogin = () => {
    if (auth) {
        initiateAnonymousSignIn(auth);
    }
  };

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/'); 
    }
  };

  const handleRegisterRedirect = async () => {
    if (isAnonymous && auth) {
      await auth.signOut();
    }
    router.push('/register');
  };

  // While loading auth state, or if a redirect is imminent for a logged-in user,
  // show a simple loading screen to prevent the landing page from flashing.
  if (isUserLoading || (user && !isAnonymous)) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b">
        <Link href="/" className="flex items-center justify-center" prefetch={false}>
          <Logo />
          <span className="sr-only">PrepBIX</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <ThemeToggle />
          {isUserLoading ? (
            <div className="h-10 w-10 animate-pulse rounded-full bg-muted" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
                  <Avatar>
                    {user.photoURL && <AvatarImage src={user.photoURL} alt="User Avatar" />}
                    <AvatarFallback>{isAnonymous ? 'G' : (user.email?.[0].toUpperCase() || 'U')}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {isAnonymous ? (
                    <>
                        <DropdownMenuLabel>Guest User</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleRegisterRedirect}>
                            <UserPlus className="mr-2 h-4 w-4" />
                            <span>Register Now</span>
                        </DropdownMenuItem>
                         <DropdownMenuItem onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Exit Demo</span>
                        </DropdownMenuItem>
                    </>
                ) : (
                    <>
                        <DropdownMenuLabel>{user.displayName || user.email || 'My Account'}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                        <Link href="/dashboard">
                            <HomeIcon className="mr-2 h-4 w-4" />
                            <span>Dashboard</span>
                        </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Logout</span>
                        </DropdownMenuItem>
                    </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium hover:underline underline-offset-4"
                prefetch={false}
              >
                Login
              </Link>
              <Button asChild>
                <Link href="/register" prefetch={false}>
                  Get Started
                </Link>
              </Button>
            </>
          )}
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-secondary/30 via-background to-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out">
                    The Smart Way to Prepare for Placements
                  </h1>
                  <p className="max-w-[600px] text-foreground/80 md:text-xl animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out [animation-delay:200ms]">
                    PrepBIX combines curated learning paths, endless practice, and AI-powered insights to help you land your dream job. It aims to simplify and enhance the preparation process through a comprehensive and user friendly platform.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out [animation-delay:400ms]">
                  {isUserLoading ? (
                    <div className="h-11 w-48 animate-pulse rounded-md bg-muted" />
                  ) : user ? (
                     <Button asChild size="lg">
                        <Link href="/dashboard">Go to Dashboard</Link>
                      </Button>
                  ) : (
                    <>
                      <Button asChild size="lg">
                        <Link href="/register">Start for Free</Link>
                      </Button>
                       <Button size="lg" variant="outline" onClick={handleDemoLogin}>
                        Try Demo
                      </Button>
                    </>
                  )}
                </div>
              </div>
              {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={600}
                    height={400}
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last animate-in fade-in zoom-in-95 duration-1000 ease-out"
                    data-ai-hint={heroImage.imageHint}
                    priority
                  />
              )}
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 ease-out [animation-delay:500ms]">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-accent/20 px-3 py-1 text-sm text-accent-foreground">Key Features</div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Everything You Need to Succeed</h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform is meticulously designed to provide a comprehensive and engaging learning experience.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group grid gap-4 text-center p-6 rounded-lg hover:bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-in fade-in zoom-in-95"
                  style={{ animationDelay: `${700 + index * 150}ms`, animationFillMode: 'backwards' }}
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <div className="grid gap-1">
                    <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                    <p className="text-sm text-foreground/80">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-foreground/60">&copy; 2024 PrepBIX. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
