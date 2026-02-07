import { mockTests } from '@/lib/data';
import { notFound } from 'next/navigation';
import { MockTestClient } from '@/components/mock-test/MockTestClient';

export default function MockTestPage({ params }: { params: { id: string } }) {
  const test = mockTests.find((t) => t.id === parseInt(params.id, 10));

  if (!test) {
    notFound();
  }

  return <MockTestClient test={test} />;
}
