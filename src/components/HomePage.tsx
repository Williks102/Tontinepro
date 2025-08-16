import React from 'react';
import { ArrowRight, Users, Shield, Smartphone, Gift, Star, CheckCircle, Phone, Mail, MessageCircle } from 'lucide-react';

export default function HomePage() {
  const formules = [
    {
      name: "Mini Pro",
      type: "MINI",
      montant: "5 500",
      gain: "100 000",
      icon: "💰",
      popular: false,
      features: ["20 membres par groupe", "Cycle de 10 jours", "Amende: 500 FCFA"]
    },
    {
      name: "Pro",
      type: "PRO", 
      montant: "11 000",
      gain: "200 000",
      icon: "💎",
      popular: true,
      features: ["20 membres par groupe", "Cycle de 10 jours", "Amende: 1 000 FCFA"]
    },
    {
      name: "Pro Max",
      type: "PROMAX",
      montant: "22 000", 
      gain: "400 000",
      icon: "👑",
      popular: false,
      adminOnly: true,
      features: ["20 membres par groupe", "Cycle de 10 jours", "Activation admin requise"]
    },
    {
      name: "Pro Gold",
      type: "GOLD",
      montant: "55 000",
      gain: "1 000 000", 
      icon: "🏆",
      popular: false,
      adminOnly: true,
      features: ["20 membres par groupe", "Cycle de 10 jours", "Formule VIP exclusive"]
    }
  ];

  const etapes = [
    {
      numero: "01",
      titre: "Inscription",
      description: "Créez votre compte avec vos informations et choisissez votre formule",
      icon: "👤"
    },
    {
      numero: "02", 
      titre: "Vérification",
      description: "Confirmez votre identité avec votre pièce d'identité et une vidéo",
      icon: "🔐"
    },
    {
      numero: "03",
      titre: "Rejoindre une bulle",
      description: "Intégrez automatiquement un groupe de 20 personnes selon votre formule",
      icon: "🫧"
    },
    {
      numero: "04",
      titre: "Paiements",
      description: "Payez votre cotisation chaque cycle de 10 jours via mobile money",
      icon: "💳"
    },
    {
      numero: "05",
      titre: "Réception",
      description: "Recevez votre gain quand arrive votre tour dans le cycle",
      icon: "🎉"
    }
  ];

  const avantages = [
    {
      icon: <Shield className="w-8 h-8" />,
      titre: "100% Sécurisé",
      description: "Vérification d'identité obligatoire et paiements cryptés"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      titre: "Mobile First",
      description: "Application optimisée pour smartphones avec paiements mobile money"
    },
    {
      icon: <Users className="w-8 h-8" />,
      titre: "Communauté Active",
      description: "Rejoignez des milliers d'utilisateurs qui font confiance à TONTINE PRO"
    },
    {
      icon: <Gift className="w-8 h-8" />,
      titre: "Système de Parrainage",
      description: "Gagnez jusqu'à 5 000 FCFA par filleul + bonus à 10 filleuls"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TONTINE PRO
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Connexion
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tontine Digitale
              </span>
              <br />
              <span className="text-gray-800">Nouvelle Génération</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Rejoignez la révolution de l'épargne collaborative en Afrique. 
              Sécurisé, transparent et accessible à tous via votre smartphone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2">
                <span>Commencer maintenant</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-200 font-semibold text-lg">
                Comment ça marche ?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Formules Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Choisissez Votre Formule
            </h2>
            <p className="text-xl text-gray-600">
              Des options adaptées à tous les budgets et objectifs d'épargne
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {formules.map((formule, index) => (
              <div 
                key={index}
                className={`relative bg-white rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                  formule.popular 
                    ? 'border-blue-500 shadow-lg scale-105' 
                    : 'border-gray-200 hover:border-blue-300'
                } ${formule.adminOnly ? 'opacity-75' : ''}`}
              >
                {formule.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>Populaire</span>
                    </span>
                  </div>
                )}
                
                {formule.adminOnly && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold">
                      Admin
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{formule.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {formule.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-blue-600">
                      {formule.montant}
                    </span>
                    <span className="text-gray-500 ml-1">FCFA</span>
                  </div>
                  <div className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-lg">
                    <span className="text-sm">Vous recevez</span>
                    <div className="text-2xl font-bold">
                      {formule.gain} FCFA
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {formule.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    formule.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      : formule.adminOnly
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                  disabled={formule.adminOnly}
                >
                  {formule.adminOnly ? 'Contactez l\'admin' : 'Choisir cette formule'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Comment Ça Marche ?
            </h2>
            <p className="text-xl text-gray-600">
              Un processus simple et sécurisé en 5 étapes
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {etapes.map((etape, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-blue-100">
                    <span className="text-3xl">{etape.icon}</span>
                  </div>
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 font-bold">
                    {etape.numero}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {etape.titre}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {etape.description}
                  </p>
                </div>
                
                {index < etapes.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full">
                    <ArrowRight className="w-6 h-6 text-blue-300 mx-auto" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Pourquoi Choisir TONTINE PRO ?
            </h2>
            <p className="text-xl text-gray-600">
              La confiance et la technologie au service de votre épargne
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {avantages.map((avantage, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="text-blue-600 mb-4 flex justify-center">
                  {avantage.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {avantage.titre}
                </h3>
                <p className="text-gray-600">
                  {avantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à Commencer Votre Aventure d'Épargne ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des milliers d'Africains qui font déjà confiance à TONTINE PRO
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg">
              Créer Mon Compte
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold text-lg">
              En Savoir Plus
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">T</span>
                </div>
                <span className="text-xl font-bold">TONTINE PRO</span>
              </div>
              <p className="text-gray-400 mb-4">
                La première plateforme de tontine digitale en Afrique. Sécurisée, transparente et accessible.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-gray-400">+225 XX XX XX XX</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-gray-400">support@tontinepro.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-gray-400">Chat 8h-17h</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Liens Utiles</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Comment ça marche</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Conditions générales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Suivez-nous</h3>
              <p className="text-gray-400 mb-4">
                Restez informé des dernières nouveautés
              </p>
              <div className="flex space-x-4">
                <button className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <span className="text-sm font-bold">f</span>
                </button>
                <button className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <span className="text-sm font-bold">t</span>
                </button>
                <button className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors">
                  <span className="text-sm font-bold">w</span>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TONTINE PRO. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}