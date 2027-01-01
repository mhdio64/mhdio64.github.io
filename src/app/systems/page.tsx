import type { Metadata } from 'next';
import { SystemsClient } from '@/components/SystemsClient';

export const metadata: Metadata = {
  title: 'Skills & Stack',
  description: 'Technical skills, Linux infrastructure pipeline, hardening workflow, and engineering stack.',
};

export default function SystemsPage() {
  return <SystemsClient />;
}
