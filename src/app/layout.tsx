import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: 'Pecah Bill',
  description: 'Kalo kamu abis makan-makan terus ribet buat bagi-bagiin tagihan ke temen2🙈 laknat!? pakai app ini untuk mempermudah pembagian nya.',
  keywords: ['split bill', 'bayar patungan', 'bagi tagihan', 'patungan', 'bill splitter', 'ai split bill', 'bayargess'],
  manifest: '/manifest.json',
  openGraph: {
    title: 'Pecah Bill | Hitung uang dengan mudah dan cepat',
    description: 'Bagi rata tagihan untuk makanan, minuman, dan lain sebagainya menjadi lebih mudah. Ayo coba sekarang!',
    siteName: 'Pecah Bill',
    // images: [
    //   {
    //     url: 'https://bayargess.vercel.app/og-image.png',
    //     width: 578,
    //     height: 826,
    //     alt: 'Pecah Bill',
    //   },
    // ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pecah Bill | Bagi tagihan jadi makin gampang',
    description: 'Bagi tagihan makan jadi gampang! Upload struk, PecahBill akan hitung secara otomatis dan adil pakai AI. Coba sekarang!',
    // images: ['https://bayargess.vercel.app/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet"></link>
        <meta name="theme-color" content="#F9F6F4" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/logo.png"></link>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="PecahBill" />
      </head>
      <body className="font-body antialiased">
        {children}
        <SpeedInsights />
        <Toaster />
      </body>
    </html>
  );
}
