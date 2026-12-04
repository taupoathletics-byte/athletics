import { Outlet } from 'react-router-dom'
import { AnnouncementBar } from '@/components/AnnouncementBar'
import { ClubNotice } from '@/components/ClubNotice'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <div className="print:hidden">
        <ClubNotice />
        <AnnouncementBar />
        <Header />
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  )
}
