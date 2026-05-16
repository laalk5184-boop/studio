
import type {Metadata} from 'next';
import './globals.css';
import { StickySocials } from '@/components/StickySocials';
import { GlobalFeatures } from '@/components/GlobalFeatures';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'STN ESTATE | Karachi\'s Premier Property Platform 2026',
  description: 'Buy, Sell, and Rent elite properties in Karachi. DHA, Clifton, and Bahria Town specialists. Expert real estate consultancy for the 2026 market.',
  keywords: 'Karachi Real Estate, DHA Karachi 2026, Bahria Town Karachi, Property Investment Pakistan, STN Estate',
  openGraph: {
    title: 'STN ESTATE | Elite Karachi Property 2026',
    description: 'Discover high-yield investment opportunities in DHA and Bahria Town Karachi. Verified listings for the 2026 market.',
    url: 'https://stn-estate.com', // Replace with your actual deployed URL
    siteName: 'STN Estate Karachi',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'STN Estate Luxury Property',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STN ESTATE | Karachi Property Experts 2026',
    description: 'Specializing in DHA and Bahria Town property acquisitions. Your gateway to Karachi real estate.',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200&h=630'],
  },
  robots: {
    index: true,
    follow: true,
  },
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
