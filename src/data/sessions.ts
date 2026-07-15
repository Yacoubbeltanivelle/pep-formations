import type { Session } from './types'

/** Génère une date ISO à J+n depuis aujourd'hui (sessions mock toujours à venir) */
function inDays(n: number): string {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + n)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const sessions: Session[] = [
  { id: 's01', formationId: 'f2', date: inDays(2), lieu: 'Paris 12e', placesRestantes: 4 },
  { id: 's02', formationId: 'f1', date: inDays(4), lieu: 'Paris 12e', placesRestantes: 8 },
  { id: 's03', formationId: 'f7', date: inDays(6), lieu: 'Lyon', placesRestantes: 6 },
  { id: 's04', formationId: 'f5', date: inDays(8), lieu: 'Paris 12e', placesRestantes: 10 },
  { id: 's05', formationId: 'f9', date: inDays(10), lieu: 'Marseille', placesRestantes: 5 },
  { id: 's06', formationId: 'f4', date: inDays(12), lieu: 'Paris 12e', placesRestantes: 9 },
  { id: 's07', formationId: 'f6', date: inDays(14), lieu: 'Lille', placesRestantes: 12 },
  { id: 's08', formationId: 'f8', date: inDays(16), lieu: 'Bordeaux', placesRestantes: 7 },
  { id: 's09', formationId: 'f3', date: inDays(18), lieu: 'Paris 12e', placesRestantes: 3 },
  { id: 's10', formationId: 'f11', date: inDays(20), lieu: 'Nantes', placesRestantes: 8 },
  { id: 's11', formationId: 'f10', date: inDays(22), lieu: 'Lyon', placesRestantes: 10 },
  { id: 's12', formationId: 'f12', date: inDays(24), lieu: 'Paris 12e', placesRestantes: 12 },
  { id: 's13', formationId: 'f1', date: inDays(27), lieu: 'Toulouse', placesRestantes: 9 },
  { id: 's14', formationId: 'f2', date: inDays(29), lieu: 'Paris 12e', placesRestantes: 6 },
  { id: 's15', formationId: 'f3', date: inDays(31), lieu: 'Strasbourg', placesRestantes: 8 },
  { id: 's16', formationId: 'f4', date: inDays(33), lieu: 'Paris 12e', placesRestantes: 5 },
  { id: 's17', formationId: 'f5', date: inDays(35), lieu: 'Bordeaux', placesRestantes: 7 },
  { id: 's18', formationId: 'f6', date: inDays(37), lieu: 'Paris 12e', placesRestantes: 11 },
  { id: 's19', formationId: 'f7', date: inDays(40), lieu: 'Lille', placesRestantes: 4 },
  { id: 's20', formationId: 'f8', date: inDays(42), lieu: 'Paris 12e', placesRestantes: 6 },
  { id: 's21', formationId: 'f9', date: inDays(44), lieu: 'Lyon', placesRestantes: 8 },
  { id: 's22', formationId: 'f10', date: inDays(46), lieu: 'Paris 12e', placesRestantes: 5 },
  { id: 's23', formationId: 'f11', date: inDays(48), lieu: 'Marseille', placesRestantes: 9 },
  { id: 's24', formationId: 'f12', date: inDays(50), lieu: 'Paris 12e', placesRestantes: 7 },
  { id: 's25', formationId: 'f2', date: inDays(53), lieu: 'Nantes', placesRestantes: 10 },
  { id: 's26', formationId: 'f1', date: inDays(56), lieu: 'Paris 12e', placesRestantes: 5 },
  { id: 's27', formationId: 'f3', date: inDays(59), lieu: 'Toulouse', placesRestantes: 7 },
  { id: 's28', formationId: 'f4', date: inDays(62), lieu: 'Paris 12e', placesRestantes: 9 },
  { id: 's29', formationId: 'f5', date: inDays(65), lieu: 'Strasbourg', placesRestantes: 4 },
  { id: 's30', formationId: 'f6', date: inDays(68), lieu: 'Paris 12e', placesRestantes: 12 },
  { id: 's31', formationId: 'f7', date: inDays(71), lieu: 'Bordeaux', placesRestantes: 6 },
  { id: 's32', formationId: 'f8', date: inDays(74), lieu: 'Paris 12e', placesRestantes: 8 },
  { id: 's33', formationId: 'f9', date: inDays(77), lieu: 'Lille', placesRestantes: 5 },
  { id: 's34', formationId: 'f10', date: inDays(80), lieu: 'Paris 12e', placesRestantes: 7 },
  { id: 's35', formationId: 'f11', date: inDays(83), lieu: 'Lyon', placesRestantes: 11 },
  { id: 's36', formationId: 'f12', date: inDays(86), lieu: 'Paris 12e', placesRestantes: 6 },
  { id: 's37', formationId: 'f2', date: inDays(89), lieu: 'Marseille', placesRestantes: 3 },
  { id: 's38', formationId: 'f7', date: inDays(91), lieu: 'Paris 12e', placesRestantes: 8 },
  { id: 's39', formationId: 'f5', date: inDays(93), lieu: 'Nantes', placesRestantes: 5 },
  { id: 's40', formationId: 'f1', date: inDays(95), lieu: 'Paris 12e', placesRestantes: 10 },
]
