'use client';
import { Suspense } from 'react';
import { GameClient } from '@/components/arena/GameClient';

export default function ArenaPlayPage() {
  // The Suspense boundary is necessary because GameClient uses useSearchParams
  return (
    <Suspense fallback={<div className="flex h-full w-full items-center justify-center"><p>Loading Battle...</p></div>}>
      <GameClient />
    </Suspense>
  );
}
