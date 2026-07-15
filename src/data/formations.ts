import type { Formation } from './types'

export const formations: Formation[] = [
  {
    id: 'f1',
    slug: 'equipier-premiere-intervention',
    titre: 'Équipier de première intervention incendie',
    theme: 'Incendie',
    accroche:
      "Manipulation d'extincteurs, réaction face à un départ de feu et principes d'évacuation.",
    duree: '7h — 1 jour (indicatif)',
    modalites: ['Inter', 'Intra'],
    publics: ['B2B'],
    image: '/images/formation-extincteur.webp',
    imageAlt: "Stagiaire éteignant un feu réel avec un extincteur lors d'un exercice",
  },
  {
    id: 'f2',
    slug: 'sst-initial',
    titre: 'Sauveteur Secouriste du Travail (SST) — Initial',
    theme: 'Secourisme',
    accroche:
      'Les gestes qui comptent : protéger, examiner, alerter et secourir sur le lieu de travail.',
    duree: '14h — 2 jours (indicatif)',
    modalites: ['Inter', 'Intra'],
    publics: ['B2B', 'B2C'],
    image: '/images/formation-sst.webp',
    imageAlt: 'Exercice de massage cardiaque sur mannequin de formation',
  },
  {
    id: 'f3',
    slug: 'sst-mac',
    titre: 'SST — Maintien et Actualisation des Compétences',
    theme: 'Secourisme',
    accroche:
      'Actualisez vos compétences de sauveteur secouriste et restez opérationnel.',
    duree: '7h — 1 jour (indicatif)',
    modalites: ['Inter', 'Intra'],
    publics: ['B2B', 'B2C'],
    image: '/images/salle-formation.webp',
    imageAlt: 'Formateur animant une session devant des stagiaires adultes',
  },
  {
    id: 'f4',
    slug: 'gestes-et-postures',
    titre: 'Gestes & postures — Prévention des TMS',
    theme: 'Gestes & postures',
    accroche:
      'Adopter les bons gestes au poste de travail pour prévenir les troubles musculo-squelettiques.',
    duree: '7h — 1 jour (indicatif)',
    modalites: ['Intra'],
    publics: ['B2B'],
    image: '/images/manutention-entrepot.webp',
    imageAlt: 'Opérateurs portant des cartons dans un entrepôt logistique',
  },
  {
    id: 'f5',
    slug: 'habilitation-electrique-h0b0',
    titre: 'Habilitation électrique H0-B0',
    theme: 'Habilitations',
    accroche:
      'Travailler en sécurité à proximité d’installations électriques — personnel non électricien.',
    duree: '7h — 1 jour (indicatif)',
    modalites: ['Inter', 'Intra'],
    publics: ['B2B'],
    image: '/images/habilitation-electrique.webp',
    imageAlt: 'Technicien intervenant sur une armoire électrique',
  },
  {
    id: 'f6',
    slug: 'evacuation-guide-file',
    titre: 'Évacuation — Guide-file & serre-file',
    theme: 'Incendie',
    accroche:
      "Organiser et encadrer l'évacuation de vos locaux avec méthode et sang-froid.",
    duree: '3h30 — ½ journée (indicatif)',
    modalites: ['Intra'],
    publics: ['B2B'],
    image: '/images/portrait-securite.webp',
    imageAlt: 'Agent de sécurité en tenue haute visibilité et casque',
  },
]
