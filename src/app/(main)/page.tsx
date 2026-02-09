'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// This page component is part of the (main) layout, which is a Client Component.
// Therefore, this component is also rendered on the client.
// An authenticated user attempting to access the root URL should be directed to their dashboard.
// We use a client-side redirect here because server-side `redirect()` is not allowed in
// components that are part of a client-side tree.
export default function MainPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard');
  }, [router]);

  // Render nothing or a loading state while the redirect is happening.
  return null;
}
