import type { Metadata } from 'next';
import { SystemsClient } from '@/components/SystemsClient';

export const metadata: Metadata = {
  title: 'Systems & Stack',
  description: 'Linux infrastructure pipeline, hardening workflow, and engineering stack.',
};

export default function SystemsPage() {
  return <SystemsClient />;
}
