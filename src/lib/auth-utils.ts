// src/lib/auth-utils.ts
import { prisma } from './db'

/**
 * Trouve un utilisateur par téléphone ou email
 * Priorité au téléphone car c'est l'identifiant principal
 */
export async function findUserByPhoneOrEmail(phoneOrEmail: string) {
  // Vérifier si c'est un numéro de téléphone (commence par +)
  const isPhone = phoneOrEmail.startsWith('+') || /^\d+$/.test(phoneOrEmail)
  
  if (isPhone) {
    return await prisma.user.findUnique({
      where: { phone: phoneOrEmail }
    })
  }
  
  // Sinon chercher par email (si fourni)
  return await prisma.user.findUnique({
    where: { email: phoneOrEmail }
  })
}

/**
 * Créer un utilisateur avec téléphone obligatoire et email facultatif
 */
export async function createUser(userData: {
  nom: string
  prenom: string
  phone: string
  email?: string | null
  dateNaissance: Date
  formule: string
  parrainedBy?: string
  photo?: string
}) {
  // Générer un code de parrainage unique
  const parrainCode = await generateUniqueParrainCode(userData.nom, userData.prenom)
  
  return await prisma.user.create({
    data: {
      ...userData,
      parrainCode,
      status: 'PENDING_VERIFICATION'
    }
  })
}

/**
 * Générer un code de parrainage unique
 */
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

/**
 * Valider un numéro de téléphone
 */
export function validatePhoneNumber(phone: string): boolean {
  // Format accepté : +225xxxxxxxx ou 0xxxxxxxxx (Côte d'Ivoire)
  const phoneRegex = /^(\+225|0)[0-9]{8,10}$/
  return phoneRegex.test(phone)
}

/**
 * Normaliser un numéro de téléphone
 */
export function normalizePhoneNumber(phone: string): string {
  // Supprimer les espaces et tirets
  let normalized = phone.replace(/[\s-]/g, '')
  
  // Convertir 07xxxxxxxx en +22507xxxxxxxx
  if (normalized.startsWith('0') && normalized.length === 10) {
    normalized = `+225${normalized.substring(1)}`
  }
  
  return normalized
}

/**
 * Vérifier si un utilisateur peut s'inscrire
 */
export async function canUserRegister(phone: string, email?: string): Promise<{
  canRegister: boolean
  reason?: string
}> {
  // Vérifier si le téléphone existe déjà
  const existingUserByPhone = await prisma.user.findUnique({
    where: { phone }
  })
  
  if (existingUserByPhone) {
    return {
      canRegister: false,
      reason: 'Ce numéro de téléphone est déjà utilisé'
    }
  }
  
  // Vérifier l'email s'il est fourni
  if (email) {
    const existingUserByEmail = await prisma.user.findUnique({
      where: { email }
    })
    
    if (existingUserByEmail) {
      return {
        canRegister: false,
        reason: 'Cette adresse email est déjà utilisée'
      }
    }
  }
  
  return { canRegister: true }
}

/**
 * Envoyer un code de vérification par SMS
 */
export async function sendVerificationSMS(phone: string, code: string) {
  // TODO: Intégrer avec Twilio ou autre service SMS
  console.log(`SMS à ${phone}: Votre code TONTINE PRO: ${code}`)
  
  // Stocker le code temporairement (à implémenter avec Redis ou DB)
  // await storeVerificationCode(phone, code)
}

/**
 * Générer un code de vérification
 */
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

/**
 * Configuration des méthodes d'authentification selon la présence d'email
 */
export function getAuthMethods(user: { email: string | null, phone: string }) {
  return {
    sms: true, // Toujours disponible
    email: !!user.email, // Seulement si email fourni
    primaryMethod: 'sms' // SMS en priorité
  }
}