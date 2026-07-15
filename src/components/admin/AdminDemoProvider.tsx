import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react'
import { Outlet } from 'react-router-dom'
import { formations as formationMocks } from '@/data/formations'
import { leads as leadMocks, type Lead } from '@/data/leads'
import { sessions as sessionMocks } from '@/data/sessions'
import type { Formation, Session } from '@/data/types'

export type AdminFormation = Formation & { active: boolean }
export type AdminSession = Session & { capacite: number }

export interface AdminSettings {
  nomOrganisation: string
  adresse: string
  telephone: string
  email: string
  siret: string
  linkedin: string
  instagram: string
  facebook: string
  accrocheAccueil: string
  texteDevis: string
  texteFooter: string
}

interface AdminDemoContextValue {
  demoActive: boolean
  enterDemo: () => void
  leaveDemo: () => void
  formations: AdminFormation[]
  setFormations: Dispatch<SetStateAction<AdminFormation[]>>
  sessions: AdminSession[]
  setSessions: Dispatch<SetStateAction<AdminSession[]>>
  leads: Lead[]
  setLeads: Dispatch<SetStateAction<Lead[]>>
  settings: AdminSettings
  setSettings: Dispatch<SetStateAction<AdminSettings>>
  toast: string | null
  notify: (message?: string) => void
  dismissToast: () => void
}

const AdminDemoContext = createContext<AdminDemoContextValue | null>(null)

const initialSettings: AdminSettings = {
  nomOrganisation: 'PEP Formations et Conseils',
  adresse: '61 Rue de Lyon, 75012 Paris',
  telephone: '06 52 83 18 77',
  email: 'contact@pepformation.com',
  siret: '992 057 174 00011',
  linkedin: 'https://linkedin.com/company/pep-formations-demo',
  instagram: 'https://instagram.com/pep.formations.demo',
  facebook: '',
  accrocheAccueil: 'Former des réflexes. Pas des slogans.',
  texteDevis:
    'Décrivez votre besoin : notre équipe vous propose un cadrage adapté à votre organisation (maquette).',
  texteFooter:
    'Formations en sécurité au travail pour les entreprises et les particuliers — démonstration fictive.',
}

function cloneFormations(): AdminFormation[] {
  return formationMocks.map((formation) => ({
    ...formation,
    objectifs: [...formation.objectifs],
    modalites: [...formation.modalites],
    publics: [...formation.publics],
    programme: formation.programme.map((module) => ({
      ...module,
      points: [...module.points],
    })),
    livrables: [...formation.livrables],
    active: true,
  }))
}

function cloneSessions(): AdminSession[] {
  return sessionMocks.map((session) => ({ ...session, capacite: 12 }))
}

export function AdminDemoProvider({ children }: { children?: ReactNode }) {
  const [demoActive, setDemoActive] = useState(false)
  const [formations, setFormations] = useState<AdminFormation[]>(cloneFormations)
  const [sessions, setSessions] = useState<AdminSession[]>(cloneSessions)
  const [leads, setLeads] = useState<Lead[]>(() => leadMocks.map((lead) => ({ ...lead })))
  const [settings, setSettings] = useState<AdminSettings>(() => ({ ...initialSettings }))
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const enterDemo = useCallback(() => setDemoActive(true), [])
  const leaveDemo = useCallback(() => {
    setFormations(cloneFormations())
    setSessions(cloneSessions())
    setLeads(leadMocks.map((lead) => ({ ...lead })))
    setSettings({ ...initialSettings })
    setToast(null)
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current)
      toastTimer.current = null
    }
    setDemoActive(false)
  }, [])
  const dismissToast = useCallback(() => setToast(null), [])
  const notify = useCallback((message = 'Modification simulée (maquette)') => {
    setToast(message)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 8000)
  }, [])

  const value = useMemo<AdminDemoContextValue>(
    () => ({
      demoActive,
      enterDemo,
      leaveDemo,
      formations,
      setFormations,
      sessions,
      setSessions,
      leads,
      setLeads,
      settings,
      setSettings,
      toast,
      notify,
      dismissToast,
    }),
    [demoActive, enterDemo, leaveDemo, formations, sessions, leads, settings, toast, notify, dismissToast],
  )

  return (
    <AdminDemoContext.Provider value={value}>
      {children ?? <Outlet />}
    </AdminDemoContext.Provider>
  )
}

export function useAdminDemo(): AdminDemoContextValue {
  const value = useContext(AdminDemoContext)
  if (!value) throw new Error('useAdminDemo doit être utilisé dans AdminDemoProvider.')
  return value
}
