export type Theme = 'Incendie' | 'Secourisme' | 'Gestes & postures' | 'Habilitations'
export type Modalite = 'Inter' | 'Intra'
export type Public = 'B2B' | 'B2C'

export interface Formation {
  id: string
  slug: string
  titre: string
  theme: Theme
  accroche: string
  /** Durée affichée à titre indicatif (garde-fou éditorial) */
  duree: string
  modalites: Modalite[]
  publics: Public[]
  /** Chemin public du visuel de la formation */
  image: string
  imageAlt: string
}

export interface Session {
  id: string
  formationId: string
  /** Date ISO (YYYY-MM-DD) */
  date: string
  lieu: string
  placesRestantes: number
}
