import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="https://storage.googleapis.com/studiopublic/prepbix_logo_20240723_092928.png"
      alt="PrepBIX Logo"
      width={100}
      height={70}
      className={cn(className)}
    />
  );
}
