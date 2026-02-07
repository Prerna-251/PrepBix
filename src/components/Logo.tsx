import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="https://storage.googleapis.com/studiopublic/prepbix_logo_20240723_092928.png"
      alt="PrepBIX Logo"
      width={1000}
      height={700}
      className={cn(className)}
      priority
    />
  );
}
