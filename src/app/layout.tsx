import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Syne } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const mangoGrotesque = localFont({
  src: '../fonts/MangoGrotesque/Mango Grotesque-VF.ttf',
  weight: '100 900',
  style: 'normal',
  variable: '--font-display',
  display: 'swap',
});

const title = 'AODZN — Abdulazees Olayinka | Senior Creative Product Designer';
const description =
  'Portfolio of Abdulazees Olayinka (AODZN), a Senior Creative Product Designer partnering with founders and product teams to turn ambiguous problems into products people love using.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.aodzn.com'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://www.aodzn.com',
    siteName: 'AODZN',
    type: 'website',
    images: [{ url: '/abdul.jpeg', width: 960, height: 1280 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/abdul.jpeg'],
  },
};

// Rebuild pages at most once an hour, so Sanity edits appear without a
// redeploy. Applies to every route under this layout.
export const revalidate = 3600;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${plusJakartaSans.variable} ${syne.variable} ${mangoGrotesque.variable}`}
    >
      <body className="text-[#111111] antialiased selection:bg-black selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
