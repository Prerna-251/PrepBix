import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://storage.googleapis.com/project-media/6a031e40-5e58-45e0-94e0-798ac7f0e9f1"
      alt="PrepBIX Logo"
      width={130}
      height={56}
      priority
    />
  );
}
