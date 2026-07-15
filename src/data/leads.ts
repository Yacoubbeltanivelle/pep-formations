import type { Public } from './types'

export type LeadStatus = 'nouveau' | 'traite'

export interface Lead {
  id: string
  /** Date ISO (YYYY-MM-DD), générée relativement à aujourd’hui. */
  date: string
  cible: Public
  nom: string
  entreprise?: string
  email: string
  telephone: string
  formationId: string
  message: string
  statut: LeadStatus
}

function daysAgo(days: number): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() - days)
  return date.toISOString().slice(0, 10)
}

/**
 * Demandes de devis entièrement fictives utilisées par l’espace admin de démonstration.
 * Les adresses utilisent le domaine réservé example.com et les numéros sont factices.
 */
export const leads: Lead[] = [
  {
    id: 'lead-001',
    date: daysAgo(0),
    cible: 'B2B',
    nom: 'Camille R.',
    entreprise: 'Atelier Horizon (fictif)',
    email: 'camille.r@example.com',
    telephone: '06 00 00 00 01',
    formationId: 'f1',
    message:
      'Nous souhaitons organiser une session de sensibilisation incendie pour une équipe de douze personnes à Paris.',
    statut: 'nouveau',
  },
  {
    id: 'lead-002',
    date: daysAgo(1),
    cible: 'B2B',
    nom: 'Nicolas D.',
    entreprise: 'Logistique Seine (fictif)',
    email: 'nicolas.d@example.com',
    telephone: '06 00 00 00 02',
    formationId: 'f4',
    message:
      'Pouvez-vous nous proposer une formation gestes et postures adaptée aux postes de préparation de commandes ?',
    statut: 'nouveau',
  },
  {
    id: 'lead-003',
    date: daysAgo(2),
    cible: 'B2C',
    nom: 'Sofia M.',
    email: 'sofia.m@example.com',
    telephone: '06 00 00 00 03',
    formationId: 'f2',
    message:
      'Je souhaite connaître les prochaines dates disponibles à Paris pour suivre la formation SST initiale.',
    statut: 'nouveau',
  },
  {
    id: 'lead-004',
    date: daysAgo(3),
    cible: 'B2B',
    nom: 'Julien P.',
    entreprise: 'Bâtir Ensemble (fictif)',
    email: 'julien.p@example.com',
    telephone: '06 00 00 00 04',
    formationId: 'f7',
    message:
      'Nous recherchons une session intra pour former huit techniciens à la prévention des chutes de hauteur.',
    statut: 'nouveau',
  },
  {
    id: 'lead-005',
    date: daysAgo(4),
    cible: 'B2B',
    nom: 'Amina L.',
    entreprise: 'Laboratoire Delta (fictif)',
    email: 'amina.l@example.com',
    telephone: '06 00 00 00 05',
    formationId: 'f9',
    message:
      'Notre équipe HSE souhaite cadrer une formation au risque chimique pour des opérateurs manipulant des produits étiquetés.',
    statut: 'nouveau',
  },
  {
    id: 'lead-006',
    date: daysAgo(6),
    cible: 'B2B',
    nom: 'Thomas V.',
    entreprise: 'Énergie Maintenance (fictif)',
    email: 'thomas.v@example.com',
    telephone: '06 00 00 00 06',
    formationId: 'f10',
    message:
      'Merci de nous indiquer les modalités possibles pour le recyclage de six collaborateurs déjà habilités.',
    statut: 'traite',
  },
  {
    id: 'lead-007',
    date: daysAgo(8),
    cible: 'B2C',
    nom: 'Élodie B.',
    email: 'elodie.b@example.com',
    telephone: '06 00 00 00 07',
    formationId: 'f3',
    message:
      'Mon certificat SST arrive à échéance prochainement et je cherche une session de maintien et actualisation des compétences.',
    statut: 'traite',
  },
  {
    id: 'lead-008',
    date: daysAgo(10),
    cible: 'B2B',
    nom: 'Marc G.',
    entreprise: 'Réseaux Urbains Conseil (fictif)',
    email: 'marc.g@example.com',
    telephone: '06 00 00 00 08',
    formationId: 'f11',
    message:
      'Nous aimerions réserver une session AIPR opérateur pour un groupe intervenant sur plusieurs chantiers franciliens.',
    statut: 'traite',
  },
  {
    id: 'lead-009',
    date: daysAgo(12),
    cible: 'B2B',
    nom: 'Claire F.',
    entreprise: 'Services & Bureaux (fictif)',
    email: 'claire.f@example.com',
    telephone: '06 00 00 00 09',
    formationId: 'f12',
    message:
      'Nous souhaitons être accompagnés pour structurer la mise à jour de notre document unique et sensibiliser les responsables de service.',
    statut: 'nouveau',
  },
  {
    id: 'lead-010',
    date: daysAgo(15),
    cible: 'B2B',
    nom: 'Romain C.',
    entreprise: 'Métal Précision (fictif)',
    email: 'romain.c@example.com',
    telephone: '06 00 00 00 10',
    formationId: 'f5',
    message:
      'Pouvez-vous établir un devis indicatif pour une formation H0-B0 destinée à dix salariés non-électriciens ?',
    statut: 'traite',
  },
]
