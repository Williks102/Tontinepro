// src/app/page.tsx
import HomePage from '@/components/HomePage'

export default function Home() {
  return <HomePage />
}

export const metadata = {
  title: 'TONTINE PRO - Tontine Digitale Nouvelle Génération',
  description: 'La première plateforme de tontine digitale en Afrique. Sécurisée, transparente et accessible à tous via votre smartphone.',
  keywords: 'tontine, épargne, Afrique, Côte d\'Ivoire, digital, mobile money',
  openGraph: {
    title: 'TONTINE PRO - Tontine Digitale',
    description: 'Rejoignez la révolution de l\'épargne collaborative en Afrique',
    type: 'website',
    url: 'https://tontinepro.com',
  }
}