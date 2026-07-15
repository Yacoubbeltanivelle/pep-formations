import { assetUrl } from '@/utils/assetUrl'

export interface Formateur {
  id: string
  nom: string
  role: string
  bio: string
  specialites: string[]
  photo: string
  photoAlt: string
}

/** Profils entièrement fictifs, créés pour la maquette de démonstration. */
export const formateurs: Formateur[] = [
  {
    id: 'form1',
    nom: 'Karim B.',
    role: 'Formateur incendie & évacuation',
    bio: 'Ancien sapeur-pompier volontaire, il anime des formations centrées sur la pratique et l’organisation collective. Parcours et profil fictifs — maquette.',
    specialites: ['Incendie', 'Évacuation', 'Manipulation des extincteurs'],
    photo: assetUrl('images/formateur-1.webp'),
    photoAlt: 'Portrait illustratif de Karim, formateur fictif en sécurité incendie',
  },
  {
    id: 'form2',
    nom: 'Sophie L.',
    role: 'Formatrice secourisme au travail',
    bio: 'Infirmière de formation, elle privilégie des mises en situation progressives pour aborder les gestes de premiers secours. Parcours et profil fictifs — maquette.',
    specialites: ['SST initial', 'Maintien et actualisation des compétences', 'Prévention'],
    photo: assetUrl('images/formateur-2.webp'),
    photoAlt: 'Portrait illustratif de Sophie, formatrice fictive en secourisme au travail',
  },
  {
    id: 'form3',
    nom: 'David M.',
    role: 'Formateur habilitations & risques techniques',
    bio: 'Issu de la maintenance industrielle, il accompagne les équipes dans la compréhension des risques électriques et des procédures associées. Parcours et profil fictifs — maquette.',
    specialites: ['Habilitations électriques', 'AIPR', 'Risque chimique'],
    photo: assetUrl('images/formateur-3.webp'),
    photoAlt: 'Portrait illustratif de David, formateur fictif en risques techniques',
  },
  {
    id: 'form4',
    nom: 'Amina R.',
    role: 'Formatrice prévention & ergonomie',
    bio: 'Ergonome de formation, elle construit ses interventions à partir de l’observation des situations de travail et du dialogue avec les équipes. Parcours et profil fictifs — maquette.',
    specialites: ['Gestes et postures', 'DUERP', 'Travail en hauteur'],
    photo: assetUrl('images/formateur-4.webp'),
    photoAlt: 'Portrait illustratif d’Amina, formatrice fictive en prévention et ergonomie',
  },
]
