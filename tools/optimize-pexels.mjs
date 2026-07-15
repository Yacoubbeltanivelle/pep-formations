// Photos professionnelles Pexels (licence Pexels — usage libre, pas d'attribution requise)
// Sources : pexels.com/photo/<id>
import sharp from 'sharp'
import path from 'node:path'

const SRC =
  'C:/Users/Yacoub/AppData/Local/Temp/claude/F--PojetDev-ProjetPepFormation-Resources-New-pep-formations---prototype-v0/a2a7c64b-d539-46ed-a788-5712b31c5c61/scratchpad/pexels'
const OUT = path.resolve('public/images')

const images = [
  { src: '571252.jpg', out: 'formation-extincteur.webp', width: 1600 }, // feu réel + extincteur
  { src: '34104785.jpg', out: 'formation-sst.webp', width: 1600 }, // massage cardiaque mannequin
  { src: '8761329.jpg', out: 'salle-formation.webp', width: 1600 }, // formateur + adultes en salle
  { src: '4487361.jpg', out: 'manutention-entrepot.webp', width: 1200 }, // port de charges entrepôt
  { src: '27928762.jpg', out: 'habilitation-electrique.webp', width: 1200 }, // armoire électrique
  { src: '15200454.jpg', out: 'portrait-securite.webp', width: 1200 }, // portrait EPI orange (hero)
  { src: '3772616.jpg', out: 'portrait-stagiaire.webp', width: 900 }, // portrait témoignage
]

for (const img of images) {
  const info = await sharp(path.join(SRC, img.src))
    .resize({ width: img.width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(OUT, img.out))
  console.log(`${img.out} — ${Math.round(info.size / 1024)} Ko`)
}
