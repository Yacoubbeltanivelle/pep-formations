import type { Session } from './types'

/** Génère une date ISO à J+n depuis aujourd'hui (sessions mock toujours à venir) */
function inDays(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

export const sessions: Session[] = [
  { id: 's01', formationId: 'f2', date: inDays(3), lieu: 'Paris 12e', placesRestantes: 4 },
  { id: 's02', formationId: 'f1', date: inDays(5), lieu: 'Paris 12e', placesRestantes: 8 },
  { id: 's03', formationId: 'f3', date: inDays(7), lieu: 'Lyon', placesRestantes: 6 },
  { id: 's04', formationId: 'f5', date: inDays(9), lieu: 'Paris 12e', placesRestantes: 10 },
  { id: 's05', formationId: 'f2', date: inDays(12), lieu: 'Marseille', placesRestantes: 5 },
  { id: 's06', formationId: 'f4', date: inDays(12), lieu: 'Paris 12e', placesRestantes: 9 },
  { id: 's07', formationId: 'f6', date: inDays(15), lieu: 'Lille', placesRestantes: 12 },
  { id: 's08', formationId: 'f1', date: inDays(18), lieu: 'Bordeaux', placesRestantes: 7 },
  { id: 's09', formationId: 'f3', date: inDays(21), lieu: 'Paris 12e', placesRestantes: 3 },
  { id: 's10', formationId: 'f2', date: inDays(24), lieu: 'Nantes', placesRestantes: 8 },
  { id: 's11', formationId: 'f5', date: inDays(27), lieu: 'Lyon', placesRestantes: 10 },
  { id: 's12', formationId: 'f2', date: inDays(31), lieu: 'Paris 12e', placesRestantes: 12 },
  { id: 's13', formationId: 'f1', date: inDays(34), lieu: 'Toulouse', placesRestantes: 9 },
  { id: 's14', formationId: 'f4', date: inDays(38), lieu: 'Paris 12e', placesRestantes: 6 },
  { id: 's15', formationId: 'f3', date: inDays(42), lieu: 'Strasbourg', placesRestantes: 8 },
]
