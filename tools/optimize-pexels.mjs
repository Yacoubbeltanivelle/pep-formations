import { mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/images')
const MAX_BYTES = 200 * 1024
const PEXELS = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2000`

// Sources selected on pexels.com and visually reviewed for professional adult contexts.
export const images = [
  { id: 4956914, out: 'travail-hauteur.webp', subject: 'ouvrier casqué et harnaché sur une structure métallique' },
  { id: 33914927, out: 'port-harnais.webp', subject: 'ouvrier adulte équipé sur un échafaudage' },
  { id: 8442897, out: 'risque-chimique.webp', subject: 'scientifiques adultes en EPI manipulant des produits chimiques' },
  { id: 27928759, out: 'recyclage-habilitation.webp', subject: 'technicien adulte intervenant dans un tableau électrique' },
  { id: 34338544, out: 'aipr-reseaux.webp', subject: 'engins et balisage de travaux publics urbains' },
  { id: 3931504, out: 'duerp-bureau.webp', subject: 'équipe adulte réunie autour d’un ordinateur' },
  { id: 10029839, out: 'formateur-1.webp', subject: 'portrait professionnel masculin en bureau' },
  { id: 15908505, out: 'formateur-2.webp', subject: 'portrait professionnel féminin en bureau' },
  { id: 14466702, out: 'formateur-3.webp', subject: 'portrait professionnel masculin à son poste de travail' },
  { id: 12903030, out: 'formateur-4.webp', subject: 'portrait professionnel féminin avec documents' },
  { id: 4623507, out: 'entreprises-hero.webp', subject: 'poignée de main lors d’une réunion d’entreprise' },
  { id: 31709062, out: 'apropos-equipe.webp', subject: 'équipe adulte diverse en réunion dans un bureau moderne' },
  { id: 13766591, out: 'contact-adresse.webp', subject: 'façade résidentielle parisienne neutre' },
]

await mkdir(OUT_DIR, { recursive: true })

for (const image of images) {
  const url = PEXELS(image.id)
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Téléchargement échoué (${response.status}) : ${url}`)
  const source = Buffer.from(await response.arrayBuffer())
  const outPath = path.join(OUT_DIR, image.out)

  let size = Number.POSITIVE_INFINITY
  let width = 1600
  for (const candidateWidth of [1600, 1440, 1280, 1120, 960]) {
    await sharp(source)
      .rotate()
      .resize({ width: candidateWidth, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(outPath)
    size = (await stat(outPath)).size
    width = candidateWidth
    if (size < MAX_BYTES) break
  }

  if (size >= MAX_BYTES) {
    throw new Error(`${image.out} dépasse 200 Ko après optimisation (${Math.round(size / 1024)} Ko)`)
  }
  console.log(`✓ ${image.out} — Pexels ${image.id} — ${width}px — ${Math.round(size / 1024)} Ko`)
}
