import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAdminDemo } from './AdminDemoProvider'

export function AdminDemoGate() {
  const { demoActive } = useAdminDemo()
  const location = useLocation()

  if (!demoActive) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
