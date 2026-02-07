'use client';
import { Suspense } from 'react';
import { GameResultsClient } from '@/components/arena/GameResultsClient';

export default function ArenaResultsPage() {
  // The Suspense boundary is necessary because GameResultsClient uses useSearchParams
  return (
    <Suspense fallback={<div className="flex h-full w-full items-center justify-center"><p>Loading Results...</p></div>}>
      <GameResultsClient />
    </Suspense>
  );
}
