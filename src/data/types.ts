export type Theme =
  | 'Incendie'
  | 'Secourisme'
  | 'Gestes & postures'
  | 'Habilitations'
  | 'Travail en hauteur'
  | 'Prévention des risques'
export type Modalite = 'Inter' | 'Intra'
export type Public = 'B2B' | 'B2C'

export interface ProgrammeModule {
  titre: string
  points: string[]
}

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
  image: string
  imageAlt: string
  objectifs: string[]
  prerequis: string
  /** Description en texte libre du public visé */
  public: string
  programme: ProgrammeModule[]
  modalitesPedagogiques: string
  evaluation: string
  livrables: string[]
  /** Ex. « À partir de 180 € HT / stagiaire (indicatif) » */
  tarifIndicatif: string
  /** Mention accessibilité handicap (Qualiopi) */
  accessibilitePSH: string
  prix?: number
}

export interface Session {
  id: string
  formationId: string
  /** Date ISO (YYYY-MM-DD) */
  date: string
  lieu: string
  placesRestantes: number
}
