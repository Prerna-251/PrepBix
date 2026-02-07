import Image from 'next/image';

export function Logo() {
  return (
    <div style={{ width: '145px', height: '56px', position: 'relative' }}>
        <Image
          src="https://storage.googleapis.com/studiogood-bucket/1770633457194_342939988_3.png"
          alt="PrepBIX Logo"
          fill
          style={{ objectFit: 'contain' }}
          priority
        />
    </div>
  );
}
