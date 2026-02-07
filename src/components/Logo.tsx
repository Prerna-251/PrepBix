import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/icon.png"
      alt="PrepBIX Logo"
      width={130}
      height={56}
      priority
    />
  );
}
