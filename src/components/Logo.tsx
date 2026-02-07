import Image from 'next/image';

export function Logo() {
  return (
    <div style={{ width: '130px', height: '56px', position: 'relative' }}>
        <Image
          src="/icon.png"
          alt="PrepBIX Logo"
          fill
          style={{ objectFit: 'contain' }}
          priority
        />
    </div>
  );
}
