// prisma/seed.ts
import { PrismaClient, FormuleType, UserStatus, BulleStatus, NotificationType, MessageType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Démarrage du seed...')

  // 1. Créer les formules de base
  console.log('📦 Création des formules...')
  
  const formules = [
    {
      type: FormuleType.MINI,
      name: 'Mini Pro',
      montant: 5500,
      gain: 100000,
      isActive: true,
      isAdminOnly: false,
      maxBulles: 15,
      amendeRetard: 500,
      description: 'Formule accessible à tous - Coffre petit'
    },
    {
      type: FormuleType.PRO,
      name: 'Pro',
      montant: 11000,
      gain: 200000,
      isActive: true,
      isAdminOnly: false,
      maxBulles: 15,
      amendeRetard: 1000,
      description: 'Formule standard - Coffre moyen'
    },
    {
      type: FormuleType.PROMAX,
      name: 'Pro Max',
      montant: 22000,
      gain: 400000,
      isActive: false, // Activée par admin uniquement
      isAdminOnly: true,
      maxBulles: 15,
      amendeRetard: 1000,
      description: 'Formule premium - Coffre grand (admin uniquement)'
    },
    {
      type: FormuleType.GOLD,
      name: 'Pro Gold',
      montant: 55000,
      gain: 1000000,
      isActive: false, // Activée par admin uniquement
      isAdminOnly: true,
      maxBulles: 15,
      amendeRetard: 2500,
      description: 'Formule VIP - Coffre géant (admin uniquement)'
    }
  ]

  for (const formule of formules) {
    await prisma.formule.upsert({
      where: { type: formule.type },
      update: formule,
      create: formule
    })
  }

  // 2. Créer un utilisateur admin
  console.log('👤 Création de l\'administrateur...')
  
  const adminData = {
    nom: 'Administrateur',
    prenom: 'TONTINE PRO',
    email: process.env.ADMIN_EMAIL || null,
    phone: process.env.ADMIN_PHONE || '+225xxxxxxxx',
    dateNaissance: new Date('1990-01-01'),
    formule: FormuleType.MINI,
    status: UserStatus.ACTIVE,
    isAdmin: true,
    parrainCode: 'ADMIN001',
    acceptedTerms: true,
    acceptedLegal: true,
    emailVerified: new Date()
  }

  const admin = await prisma.user.upsert({
    where: { phone: adminData.phone },
    update: {},
    create: adminData
  })

  // 3. Créer des paramètres système de base
  console.log('⚙️ Configuration des paramètres système...')
  
  const systemSettings = [
    {
      key: 'PAYMENT_DEADLINE_DAYS',
      value: '10',
      category: 'PAYMENT'
    },
    {
      key: 'MAX_MEMBERS_PER_BULLE',
      value: '20',
      category: 'BULLE'
    },
    {
      key: 'AUTO_START_BULLE',
      value: 'true',
      category: 'BULLE'
    },
    {
      key: 'FETE_PRICE',
      value: '4200',
      category: 'FETE'
    },
    {
      key: 'PARRAINAGE_BONUS_10_FILLEULS',
      value: '10000',
      category: 'PARRAINAGE'
    },
    {
      key: 'SMS_NOTIFICATIONS_ENABLED',
      value: 'true',
      category: 'NOTIFICATION'
    },
    {
      key: 'EMAIL_NOTIFICATIONS_ENABLED',
      value: 'true',
      category: 'NOTIFICATION'
    },
    {
      key: 'CHAT_SUPPORT_HOURS',
      value: '08:00-17:00',
      category: 'SUPPORT'
    },
    {
      key: 'APP_VERSION',
      value: '1.0.0',
      category: 'GENERAL'
    },
    {
      key: 'MAINTENANCE_MODE',
      value: 'false',
      category: 'GENERAL'
    }
  ]

  for (const setting of systemSettings) {
    await prisma.systemSettings.upsert({
      where: { key: setting.key },
      update: { value: setting.value, category: setting.category },
      create: setting
    })
  }

  // 4. Créer un message de bienvenue automatique
  console.log('💬 Configuration du chat support...')
  
  await prisma.chatMessage.create({
    data: {
      message: `Bienvenue sur TONTINE PRO ! 👋

Je suis votre assistant virtuel. Notre équipe support est disponible de 8h à 17h pour vous aider.

🕐 Horaires support : 8h00 - 17h00
📞 Appel vocal disponible dans l'app
💬 Chat en temps réel

Comment puis-je vous aider aujourd'hui ?`,
      type: MessageType.SYSTEM,
      isRead: false
    }
  })

  // 5. Créer une bulle de démonstration (Mini Pro)
  console.log('🫧 Création d\'une bulle de démonstration...')
  
  const demoBulle = await prisma.bulle.create({
    data: {
      name: 'Mini Pro - Bulle 1',
      formule: FormuleType.MINI,
      status: BulleStatus.FILLING,
      maxMembers: 20,
      memberCount: 1
    }
  })

  // Ajouter l'admin à la bulle de démo
  await prisma.bulleMember.create({
    data: {
      userId: admin.id,
      bulleId: demoBulle.id,
      position: 1
    }
  })

  // 6. Créer des utilisateurs de test en mode développement
  if (process.env.NODE_ENV === 'development') {
    console.log('🧪 Création d\'utilisateurs de test...')
    
    const testUsers = [
      {
        nom: 'TestPhone',
        prenom: 'User',
        phone: '+225123456789',
        email: null,
        dateNaissance: new Date('1995-01-01'),
        formule: FormuleType.MINI,
        status: UserStatus.ACTIVE,
        acceptedTerms: true,
        acceptedLegal: true,
        parrainCode: 'TEST001'
      },
      {
        nom: 'TestEmail', 
        prenom: 'User',
        phone: null,
        email: 'test@example.com',
        dateNaissance: new Date('1995-01-01'),
        formule: FormuleType.PRO,
        status: UserStatus.ACTIVE,
        acceptedTerms: true,
        acceptedLegal: true,
        parrainCode: 'TEST002'
      },
      {
        nom: 'TestBoth',
        prenom: 'User',
        phone: '+225987654321',
        email: 'testboth@example.com',
        dateNaissance: new Date('1995-01-01'),
        formule: FormuleType.MINI,
        status: UserStatus.ACTIVE,
        acceptedTerms: true,
        acceptedLegal: true,
        parrainCode: 'TEST003'
      }
    ]
    
    for (const userData of testUsers) {
      try {
        await prisma.user.create({
          data: userData
        })
        console.log(`✅ Utilisateur de test créé: ${userData.prenom} ${userData.nom}`)
      } catch (error) {
        console.log(`⚠️ Utilisateur de test existe déjà: ${userData.prenom} ${userData.nom}`)
      }
    }
  }

  // 7. Log d'audit pour le seed
  await prisma.auditLog.create({
    data: {
      action: 'DATABASE_SEEDED',
      entity: 'System',
      entityId: 'seed',
      details: {
        formules: formules.length,
        adminPhone: admin.phone,
        bulleDemo: demoBulle.name,
        timestamp: new Date().toISOString()
      }
    }
  })

  console.log('✅ Seed terminé avec succès !')
  console.log(`📱 Admin phone : ${admin.phone}`)
  console.log(`📧 Admin email : ${admin.email || 'Non configuré'}`)
  console.log(`🫧 Bulle démo : ${demoBulle.name}`)
  console.log(`⚙️ ${systemSettings.length} paramètres configurés`)
  
  if (process.env.NODE_ENV === 'development') {
    console.log('🧪 Utilisateurs de test créés pour le développement')
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Erreur lors du seed :', e)
    await prisma.$disconnect()
    process.exit(1)
  })