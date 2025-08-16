// lib/validations.ts
import { z } from 'zod'

// Validation pour la création d'utilisateur
export const CreateUserSchema = z.object({
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  prenom: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  dateNaissance: z.date().refine(
    (date) => {
      const age = new Date().getFullYear() - date.getFullYear()
      return age >= 18 && age <= 80
    },
    'Vous devez avoir entre 18 et 80 ans'
  ),
  formule: z.enum(['MINI', 'PRO', 'PROMAX', 'GOLD']),
  phone: z.string().optional().nullable(),
  email: z.string().email('Email invalide').optional().nullable(),
  parrainCode: z.string().optional(),
  acceptedTerms: z.boolean().refine(val => val === true, 'Vous devez accepter les conditions'),
  acceptedLegal: z.boolean().refine(val => val === true, 'Vous devez accepter les mentions légales')
}).refine(
  (data) => data.phone || data.email,
  {
    message: "Au moins un email ou un téléphone est requis",
    path: ["phone"] // Afficher l'erreur sur le champ phone
  }
).refine(
  (data) => {
    if (data.phone) {
      // Validation téléphone ivoirien
      const phoneRegex = /^(\+225|0)[0-9]{8,10}$/
      return phoneRegex.test(data.phone)
    }
    return true
  },
  {
    message: "Format de téléphone invalide (+225xxxxxxxx ou 0xxxxxxxx)",
    path: ["phone"]
  }
)

// Validation pour l'authentification
export const AuthSchema = z.object({
  identifier: z.string().min(1, 'Email ou téléphone requis'),
  code: z.string().min(4, 'Code de vérification requis').optional(),
  method: z.enum(['phone', 'email']).optional()
}).refine(
  (data) => {
    const isPhone = data.identifier.startsWith('+') || /^\d+$/.test(data.identifier)
    const isEmail = data.identifier.includes('@')
    return isPhone || isEmail
  },
  {
    message: "Format d'identifiant invalide",
    path: ["identifier"]
  }
)

// Validation pour les paramètres de développement
export const DevUserSchema = z.object({
  createTestUsers: z.boolean().default(false),
  allowEmailOnly: z.boolean().default(true),
  allowPhoneOnly: z.boolean().default(true)
})

// Helpers de validation
export function validatePhoneNumber(phone: string): boolean {
  const phoneRegex = /^(\+225|0)[0-9]{8,10}$/
  return phoneRegex.test(phone)
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function normalizePhoneNumber(phone: string): string {
  // Supprimer les espaces et tirets
  let normalized = phone.replace(/[\s-]/g, '')
  
  // Convertir 07xxxxxxxx en +22507xxxxxxxx
  if (normalized.startsWith('0') && normalized.length === 10) {
    normalized = `+225${normalized.substring(1)}`
  }
  
  return normalized
}

// Validation des identifiants avec message d'erreur détaillé
export function validateUserIdentifier(phone?: string | null, email?: string | null): {
  isValid: boolean
  errors: string[]
} {
  const errors: string[] = []
  
  // Au moins un identifiant requis
  if (!phone && !email) {
    errors.push('Au moins un email ou un téléphone est requis')
    return { isValid: false, errors }
  }
  
  // Valider le téléphone s'il est fourni
  if (phone && !validatePhoneNumber(phone)) {
    errors.push('Format de téléphone invalide (+225xxxxxxxx ou 0xxxxxxxx)')
  }
  
  // Valider l'email s'il est fourni
  if (email && !validateEmail(email)) {
    errors.push('Format d\'email invalide')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Configuration pour différents environnements
export const ValidationConfig = {
  development: {
    allowEmailOnly: true,
    allowPhoneOnly: true,
    requireBothInProduction: false
  },
  production: {
    allowEmailOnly: false, // En production, privilégier le téléphone
    allowPhoneOnly: true,
    requireBothInProduction: false
  }
}

export function getValidationRules() {
  const env = process.env.NODE_ENV || 'development'
  return ValidationConfig[env as keyof typeof ValidationConfig] || ValidationConfig.development
}