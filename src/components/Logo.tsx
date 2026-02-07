import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://storage.googleapis.com/studiopublic/prepbix_logo_20240723_092928.png"
      alt="PrepBIX Logo"
      width={80}
      height={56}
      priority
    />
  );
}