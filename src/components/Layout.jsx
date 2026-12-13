import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-fundo text-texto">
      <Header />
      <main className="flex-1 px-8 pt-16 pb-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}