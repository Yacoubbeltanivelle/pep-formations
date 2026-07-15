import { Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { LenisProvider } from '@/motion/LenisProvider'
import Home from '@/pages/Home'
import Catalogue from '@/pages/Catalogue'
import FicheFormation from '@/pages/FicheFormation'
import Sessions from '@/pages/Sessions'
import Contact from '@/pages/Contact'
import Entreprises from '@/pages/Entreprises'
import APropos from '@/pages/APropos'
import MentionsLegales from '@/pages/MentionsLegales'
import Confidentialite from '@/pages/Confidentialite'
import DesignSystem from '@/pages/DesignSystem'
import DirectionTAFA from '@/pages/DirectionTAFA'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <LenisProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/formations" element={<Catalogue />} />
          <Route path="/formations/:slug" element={<FicheFormation />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/entreprises" element={<Entreprises />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/design" element={<DesignSystem />} />
        <Route path="/direction" element={<DirectionTAFA />} />
      </Routes>
    </LenisProvider>
  )
}
