import type { Metadata, Viewport } from 'next';
import { Changa, JetBrains_Mono, Space_Grotesk, Vazirmatn } from 'next/font/google';
import './globals.css';
import { WorkspaceProvider } from '@/components/WorkspaceProvider';
import { AppShell } from '@/components/AppShell';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const changa = Changa({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-changa',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mhdio64.github.io'),
  title: {
    default: 'Mahdi Mohammadi | Linux SysAdmin & AI Engineer',
    template: '%s | Mahdi Mohammadi',
  },
  description:
    'Linux SysAdmin & AI Engineer building simple, hardened infrastructure and fast local-first tools with first-class Persian/BiDi support.',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-64.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Mahdi Mohammadi | Linux SysAdmin & AI Engineer',
    description:
      'Systems that scale, simply. Hardened Linux infrastructure, Rust CLI editors, and bilingual BiDi desktop tools.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mahdi Mohammadi | Linux SysAdmin & AI Engineer',
    description:
      'Systems that scale, simply. Hardened Linux infrastructure, Rust CLI editors, and bilingual BiDi desktop tools.',
  },
};

export const viewport: Viewport = {
  themeColor: '#161e20',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="pcb"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${vazirmatn.variable} ${changa.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=new URLSearchParams(location.search);var t=p.get('theme')||localStorage.getItem('mhdio-theme');if(t==='pcb'||t==='crimson'){document.documentElement.dataset.theme=t;}var l=p.get('lang')||localStorage.getItem('mhdio-locale');if(l==='fa'||l==='en'){document.documentElement.lang=l;document.documentElement.dir=l==='fa'?'rtl':'ltr';}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <WorkspaceProvider>
          <AppShell>{children}</AppShell>
        </WorkspaceProvider>
      </body>
    </html>
  );
}
