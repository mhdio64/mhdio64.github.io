import type { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Direct email, GitHub, and LinkedIn contact links for Mahdi Mohammadi.',
};

export default function ContactPage() {
  return <ContactClient />;
}
