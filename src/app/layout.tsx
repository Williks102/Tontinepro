// src/app/layout.tsx
import './globals.css'
import { Inter, Poppins } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
})

export const metadata = {
  title: {
    default: 'TONTINE PRO - Tontine Digitale Nouvelle Génération',
    template: '%s | TONTINE PRO'
  },
  description: 'La première plateforme de tontine digitale en Afrique. Sécurisée, transparente et accessible.',
  keywords: 'tontine, épargne, Afrique, Côte d\'Ivoire, digital, mobile money, parrainage',
  authors: [{ name: 'TONTINE PRO Team' }],
  creator: 'TONTINE PRO',
  publisher: 'TONTINE PRO',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tontinepro.com'),
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://tontinepro.com',
    title: 'TONTINE PRO - Tontine Digitale Nouvelle Génération',
    description: 'La première plateforme de tontine digitale en Afrique. Rejoignez des milliers d\'utilisateurs.',
    siteName: 'TONTINE PRO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TONTINE PRO - Tontine Digitale',
    description: 'La première plateforme de tontine digitale en Afrique.',
    creator: '@tontinepro',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // google: 'verification-code',
    // yandex: 'verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <div id="root">
          {children}
        </div>
        
        {/* Scripts pour le tracking et analytics */}
        {process.env.NODE_ENV === 'production' && (
          <>
            {/* Google Analytics */}
            {/* <Script
              src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'GA_MEASUREMENT_ID');
              `}
            </Script> */}
          </>
        )}
      </body>
    </html>
  )
}