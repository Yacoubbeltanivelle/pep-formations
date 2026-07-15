import type { MouseEvent } from 'react'
import { Outlet } from 'react-router-dom'
import { Footer } from '@/components/home/Footer'
import { Nav } from '@/components/home/Nav'
import { PageTransition } from './PageTransition'
import { ScrollToTop } from './ScrollToTop'

export function PublicLayout() {
  const focusMainContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    document.getElementById('main-content')?.focus()
  }

  return (
    <>
      <ScrollToTop />
      <a href="#main-content" className="skip-link cut-sm" onClick={focusMainContent}>
        Aller au contenu principal
      </a>
      <Nav />
      <PageTransition>
        <div id="main-content" tabIndex={-1}>
          <Outlet />
        </div>
      </PageTransition>
      <Footer />
    </>
  )
}
