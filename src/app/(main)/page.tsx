'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// This component acts as a guard to ensure that the root path '/'
// doesn't incorrectly get handled by the (main) app layout.
// It redirects back to the public landing page if that happens.
export default function MainPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <p>Loading...</p>
    </div>
  );
}
