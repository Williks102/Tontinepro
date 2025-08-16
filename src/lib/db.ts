// src/lib/db.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query'] : [],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Extensions pour des requêtes spécialisées TONTINE PRO
export const db = prisma.$extends({
  model: {
    user: {
      // Trouver un utilisateur avec ses statistiques complètes
      async findWithStats(userId: string) {
        return await prisma.user.findUnique({
          where: { id: userId },
          include: {
            bulleMembers: {
              include: {
                bulle: true,
                payments: true
              }
            },
            parrainages: {
              include: {
                filleul: {
                  select: {
                    nom: true,
                    prenom: true,
                    formule: true,
                    status: true,
                    phone: true,
                    email: true
                  }
                }
              }
            },
            transactions: {
              orderBy: { createdAt: 'desc' },
              take: 10
            },
            festeParticipants: {
              include: {
                event: true
              }
            }
          }
        })
      },

      // Trouver un utilisateur par téléphone OU email
      async findByPhoneOrEmail(identifier: string) {
        // Vérifier si c'est un numéro de téléphone
        const isPhone = identifier.startsWith('+') || /^\d+$/.test(identifier)
        
        if (isPhone) {
          return await prisma.user.findUnique({
            where: { phone: identifier }
          })
        }
        
        // Sinon chercher par email
        return await prisma.user.findUnique({
          where: { email: identifier }
        })
      },

      // Créer un utilisateur avec validation flexible email/phone
      async createWithValidation(userData: {
        nom: string
        prenom: string
        phone?: string | null
        email?: string | null
        dateNaissance: Date
        formule: any
        parrainedBy?: string
      }) {
        // Au moins un identifiant requis
        if (!userData.phone && !userData.email) {
          throw new Error('Au moins un email ou un téléphone est requis')
        }
        
        // Vérifier les doublons
        if (userData.phone) {
          const existingPhone = await prisma.user.findUnique({
            where: { phone: userData.phone }
          })
          if (existingPhone) {
            throw new Error('Ce numéro de téléphone est déjà utilisé')
          }
        }
        
        if (userData.email) {
          const existingEmail = await prisma.user.findUnique({
            where: { email: userData.email }
          })
          if (existingEmail) {
            throw new Error('Cette adresse email est déjà utilisée')
          }
        }
        
        // Générer un code de parrainage unique
        const parrainCode = await generateUniqueParrainCode(userData.nom, userData.prenom)
        
        return await prisma.user.create({
          data: {
            ...userData,
            parrainCode,
            status: 'PENDING_VERIFICATION'
          }
        })
      },

      // Calculer les gains de parrainage d'un utilisateur
      async calculateParrainageEarnings(userId: string) {
        const parrainages = await prisma.parrainage.findMany({
          where: { parrainId: userId, isActive: true }
        })
        
        return parrainages.reduce((total, p) => total + p.gain, 0)
      },

      // Vérifier si un utilisateur peut créer une nouvelle bulle
      async canCreateBulle(userId: string, formule: string) {
        const user = await prisma.user.findUnique({
          where: { id: userId },
          include: {
            bulleMembers: {
              include: { bulle: true }
            }
          }
        })

        if (!user) return false
        
        // Vérifier s'il n'est pas déjà dans une bulle active de cette formule
        const activeBulle = user.bulleMembers.find(
          member => member.bulle.formule === formule && 
                   member.bulle.status === 'ACTIVE'
        )
        
        return !activeBulle
      }
    },

    bulle: {
      // Trouver les bulles avec leurs cycles et membres
      async findWithDetails(bulleId: string) {
        return await prisma.bulle.findUnique({
          where: { id: bulleId },
          include: {
            members: {
              include: {
                user: {
                  select: {
                    id: true,
                    nom: true,
                    prenom: true,
                    photo: true,
                    status: true
                  }
                },
                payments: {
                  include: {
                    cycle: true
                  }
                }
              },
              orderBy: { position: 'asc' }
            },
            cycles: {
              orderBy: { cycleNumber: 'asc' }
            }
          }
        })
      },

      // Créer une nouvelle bulle avec numérotation automatique
      async createWithAutoNumber(formule: string) {
        const existingBulles = await prisma.bulle.count({
          where: { formule: formule as any }
        })
        
        const bulleNumber = existingBulles + 1
        const formuleNames = {
          MINI: 'Mini Pro',
          PRO: 'Pro',
          PROMAX: 'Pro Max',
          GOLD: 'Pro Gold'
        }
        
        return await prisma.bulle.create({
          data: {
            name: `${formuleNames[formule as keyof typeof formuleNames]} - Bulle ${bulleNumber}`,
            formule: formule as any,
            status: 'FILLING'
          }
        })
      }
    },

    transaction: {
      // Créer une transaction avec référence unique
      async createWithReference(data: any) {
        const reference = `TNT${Date.now()}${Math.random().toString(36).substr(2, 5)}`
        
        return await prisma.transaction.create({
          data: {
            ...data,
            reference
          }
        })
      },

      // Obtenir les statistiques financières
      async getFinancialStats(userId?: string) {
        const whereClause = userId ? { userId } : {}
        
        const stats = await prisma.transaction.groupBy({
          by: ['type', 'status'],
          where: whereClause,
          _sum: {
            amount: true
          },
          _count: true
        })
        
        return stats
      }
    }
  }
})

// Fonction helper pour générer un code de parrainage unique
async function generateUniqueParrainCode(nom: string, prenom: string): Promise<string> {
  const baseCode = `${prenom.substring(0, 2)}${nom.substring(0, 2)}`.toUpperCase()
  
  let counter = 1
  let code = `${baseCode}${counter.toString().padStart(3, '0')}`
  
  // Vérifier l'unicité
  while (await prisma.user.findUnique({ where: { parrainCode: code } })) {
    counter++
    code = `${baseCode}${counter.toString().padStart(3, '0')}`
  }
  
  return code
}

export default db