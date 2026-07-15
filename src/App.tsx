import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { LenisProvider } from '@/motion/LenisProvider'
import Home from '@/pages/Home'

const Catalogue = lazy(() => import('@/pages/Catalogue'))
const FicheFormation = lazy(() => import('@/pages/FicheFormation'))
const Sessions = lazy(() => import('@/pages/Sessions'))
const Contact = lazy(() => import('@/pages/Contact'))
const Entreprises = lazy(() => import('@/pages/Entreprises'))
const APropos = lazy(() => import('@/pages/APropos'))
const MentionsLegales = lazy(() => import('@/pages/MentionsLegales'))
const Confidentialite = lazy(() => import('@/pages/Confidentialite'))
const DesignSystem = lazy(() => import('@/pages/DesignSystem'))
const DirectionTAFA = lazy(() => import('@/pages/DirectionTAFA'))
const NotFound = lazy(() => import('@/pages/NotFound'))
const AdminDemoProvider = lazy(() =>
  import('@/components/admin/AdminDemoProvider').then((module) => ({
    default: module.AdminDemoProvider,
  })),
)
const AdminDemoGate = lazy(() =>
  import('@/components/admin/AdminDemoGate').then((module) => ({ default: module.AdminDemoGate })),
)
const AdminLayout = lazy(() =>
  import('@/components/admin/AdminLayout').then((module) => ({ default: module.AdminLayout })),
)
const AdminLogin = lazy(() => import('@/pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'))
const AdminFormations = lazy(() => import('@/pages/admin/AdminFormations'))
const AdminSessions = lazy(() => import('@/pages/admin/AdminSessions'))
const AdminDemandes = lazy(() => import('@/pages/admin/AdminDemandes'))
const AdminParametres = lazy(() => import('@/pages/admin/AdminParametres'))

function RouteFallback() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[40vh] place-items-center bg-creme text-ink">
      <span className="font-grotesk text-sm font-extrabold uppercase tracking-[0.12em]">
        Chargement de la page…
      </span>
    </div>
  )
}

export default function App() {
  return (
    <LenisProvider>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/admin" element={<AdminDemoProvider />}>
            <Route path="login" element={<AdminLogin />} />
            <Route element={<AdminDemoGate />}>
              <Route element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="formations" element={<AdminFormations />} />
                <Route path="sessions" element={<AdminSessions />} />
                <Route path="demandes" element={<AdminDemandes />} />
                <Route path="parametres" element={<AdminParametres />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Route>
            </Route>
          </Route>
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
      </Suspense>
    </LenisProvider>
  )
}
