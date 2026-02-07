import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://storage.googleapis.com/studiogood-bucket/1770633457194_342939988_3.png"
      alt="PrepBIX Logo"
      width={145}
      height={56}
      style={{ objectFit: 'contain' }}
      priority
    />
  );
}
