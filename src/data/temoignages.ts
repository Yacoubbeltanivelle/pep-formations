import type { Theme } from './types'

export interface Temoignage {
  id: string
  nom: string
  role: string
  entreprise?: string
  texte: string
  theme?: Theme
}

/** Témoignages entièrement fictifs, utilisés uniquement pour la maquette. */
export const temoignages: Temoignage[] = [
  {
    id: 't1',
    nom: 'Sandrine M.',
    role: 'Responsable QHSE',
    entreprise: 'Hexa Logistique (entreprise fictive)',
    texte:
      'Le déroulé était clair et adapté à nos contraintes d’entrepôt. Les exercices ont aidé l’équipe à mieux situer les bons réflexes face à un départ de feu.',
    theme: 'Incendie',
  },
  {
    id: 't2',
    nom: 'Julien R.',
    role: 'Chef d’équipe',
    entreprise: 'Atelier Rivoli (entreprise fictive)',
    texte:
      'Les mises en situation de secourisme étaient concrètes et progressives. Le formateur a pris le temps de reprendre chaque geste avec le groupe.',
    theme: 'Secourisme',
  },
  {
    id: 't3',
    nom: 'Nadia L.',
    role: 'Responsable des ressources humaines',
    entreprise: 'Nova Services (entreprise fictive)',
    texte:
      'La session a été construite autour de nos postes de travail. Les échanges ont permis d’identifier des pistes simples pour limiter les contraintes physiques.',
    theme: 'Gestes & postures',
  },
  {
    id: 't4',
    nom: 'Marc D.',
    role: 'Technicien de maintenance',
    entreprise: 'Électra Bâtiment (entreprise fictive)',
    texte:
      'Le contenu distinguait bien les situations autorisées et les limites de l’habilitation. Les exemples correspondaient à notre environnement de maintenance.',
    theme: 'Habilitations',
  },
  {
    id: 't5',
    nom: 'Élodie P.',
    role: 'Conductrice de travaux',
    entreprise: 'Altitude Chantier (entreprise fictive)',
    texte:
      'La pratique sur les équipements antichute a rendu les consignes plus faciles à comprendre. Les adaptations à prévoir sur nos chantiers ont été expliquées avec mesure.',
    theme: 'Travail en hauteur',
  },
  {
    id: 't6',
    nom: 'Thomas G.',
    role: 'Référent prévention',
    entreprise: 'Manufacture Horizon (entreprise fictive)',
    texte:
      'L’accompagnement nous a donné une méthode structurée pour revoir notre évaluation des risques, sans perdre de vue les réalités du terrain.',
    theme: 'Prévention des risques',
  },
  {
    id: 't7',
    nom: 'Claire V.',
    role: 'Stagiaire individuelle',
    texte:
      'J’ai apprécié le rythme de la formation et la place laissée aux questions. Les exercices m’ont permis de mieux comprendre comment réagir sans me précipiter.',
    theme: 'Secourisme',
  },
]
