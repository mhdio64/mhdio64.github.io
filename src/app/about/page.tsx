import type { Metadata } from 'next';
import { AboutClient } from '@/components/AboutClient';

export const metadata: Metadata = {
  title: 'About',
  description: 'Engineering philosophy, work experience, and academic background of Mahdi Mohammadi.',
};

export default function AboutPage() {
  return <AboutClient />;
}
