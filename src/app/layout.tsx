
import type {Metadata} from 'next';
import './globals.css';
import { StickySocials } from '@/components/StickySocials';
import { GlobalFeatures } from '@/components/GlobalFeatures';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'STN ESTATE | Karachi\'s Premier Property Platform',
  description: 'Buy, Sell, and Rent elite properties in Karachi. DHA, Clifton, and Bahria Town specialists.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <Toaster />
        <Navbar />
        <StickySocials />
        <GlobalFeatures />
        <div className="pt-nav">
          {children}
        </div>
      </body>
    </html>
  );
}
