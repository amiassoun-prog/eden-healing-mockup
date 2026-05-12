import type { Metadata } from 'next';
import { Heebo } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Cursor } from '@/components/Cursor';
import { AudioEngine } from '@/components/audio/AudioEngine';
import { Loader } from '@/components/Loader';
import { ScrollToTop } from '@/components/ScrollToTop';

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['100', '200', '300', '400', '500', '700'],
  variable: '--font-heebo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'עדן · סאונד הילינג',
  description: 'מסע של רטט, נשימה והרפיה. סשנים פרטיים, טקסים קבוצתיים ומסעות אונליין עם עדן.',
  metadataBase: new URL('https://eden-sound.vercel.app'),
  openGraph: {
    title: 'עדן · סאונד הילינג',
    description: 'מסע של רטט, נשימה והרפיה.',
    locale: 'he_IL',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="bg-bg text-ink">
        <AudioEngine>
          <Loader />
          <SmoothScroll>
            <Cursor />
            {children}
            <ScrollToTop />
          </SmoothScroll>
        </AudioEngine>
      </body>
    </html>
  );
}
