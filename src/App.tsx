import { Routes, Route, Link } from 'react-router-dom'
import { LenisProvider } from '@/motion/LenisProvider'
import Home from '@/pages/Home'
import DesignSystem from '@/pages/DesignSystem'
import DirectionTAFA from '@/pages/DirectionTAFA'

/** Pages du plan pas encore construites (catalogue, fiche, sessions, contact) */
function EnConstruction() {
  return (
    <main className="grid min-h-screen place-items-center bg-creme text-ink">
      <div className="px-6 text-center">
        <h1 className="display text-section title-signal mx-auto w-fit text-left">
          Page en
          <br />
          construction.
        </h1>
        <p className="mt-6 text-ink/70">Cette page arrive dans une prochaine étape de la maquette.</p>
        <Link to="/" className="mt-4 inline-block font-semibold text-orange underline underline-offset-4">
          ← Retour à l'accueil
        </Link>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <LenisProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design" element={<DesignSystem />} />
        <Route path="/direction" element={<DirectionTAFA />} />
        <Route path="*" element={<EnConstruction />} />
      </Routes>
    </LenisProvider>
  )
}
