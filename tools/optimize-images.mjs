// Optimisation des visuels de la maquette : redimensionnement + conversion WebP
import sharp from 'sharp'
import path from 'node:path'

const SRC = 'F:/PojetDev/ProjetPepFormation/Resources'
const OUT = path.resolve('public/images')

const images = [
  { src: `${SRC}/Gemini_Generated_Image_j9at1uj9at1uj9at.png`, out: 'hero-industrie.webp', width: 1600 },
  { src: `${SRC}/Gemini_Generated_Image_j9at1uj9at1uj9at(1).png`, out: 'habilitation-electrique.webp', width: 1200 },
  { src: `${SRC}/Gemini_Generated_Image_j9at1uj9at1uj9at(2).png`, out: 'logistique-entrepot.webp', width: 1200 },
  { src: `${SRC}/Gemini_Generated_Image_j9at1uj9at1uj9at(3).png`, out: 'illustration-chantier.webp', width: 900 },
  { src: `${SRC}/Gemini_Generated_Image_j9at1uj9at1uj9at(4).png`, out: 'equipe-entreprise.webp', width: 1600 },
  { src: `${SRC}/Gemini_Generated_Image_j9at1uj9at1uj9at(5).png`, out: 'calendrier-tablette.webp', width: 1600 },
  { src: `${SRC}/Gemini_Generated_Image_mv00z9mv00z9mv00.png`, out: 'salle-formation.webp', width: 1600 },
]

for (const img of images) {
  const dest = path.join(OUT, img.out)
  const info = await sharp(img.src)
    .resize({ width: img.width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(dest)
  console.log(`${img.out} — ${Math.round(info.size / 1024)} Ko`)
}
