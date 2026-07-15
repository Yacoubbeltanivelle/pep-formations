import { Outlet } from 'react-router-dom'
import { Footer } from '@/components/home/Footer'
import { Nav } from '@/components/home/Nav'
import { PageTransition } from './PageTransition'
import { ScrollToTop } from './ScrollToTop'

export function PublicLayout() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <PageTransition>
        <Outlet />
      </PageTransition>
      <Footer />
    </>
  )
}
