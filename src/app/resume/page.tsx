import type { Metadata } from 'next';
import { ResumeClient } from '@/components/ResumeClient';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Printable bilingual resume for Mahdi Mohammadi.',
};

export default function ResumePage() {
  return <ResumeClient />;
}
