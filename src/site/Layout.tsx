import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Aperture, BarChart3, BookOpen, GraduationCap, Palette, Shield, UserRound, Wand2 } from 'lucide-react'
import { useAccount } from '../account/store'

export function Logo() {
  return <Link to="/" className="flex items-center gap-2.5" aria-label="FOCUS Academy, accueil">
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="#f5b544" strokeWidth="2.5" /><circle cx="16" cy="16" r="4" fill="#f5b544" /></svg>
    <span className="leading-none"><span className="block text-[15px] font-bold tracking-[0.18em] text-ink">FOCUS</span><span className="block text-[9px] font-medium tracking-[0.3em] text-mute">ACADEMY</span></span>
  </Link>
}

const nav = [
  { to: '/cours', label: 'Cours', title: 'Cours du formateur', icon: GraduationCap, members: false },
  { to: '/parcours', label: 'Ateliers', icon: BookOpen, members: false },
  { to: '/studio', label: 'Studio 3D', icon: Aperture, members: false },
  { to: '/labo/retouche', label: 'Labo retouche', icon: Wand2, members: true },
  { to: '/labo/couleur', label: 'Labo couleur', icon: Palette, members: true },
  { to: '/progression', label: 'Ma progression', icon: BarChart3, members: true },
]

export function Layout() {
  const { pathname } = useLocation()
  const user = useAccount((state) => state.user)
  const status = useAccount((state) => state.status)
  // Labos et progression n'apparaissent qu'aux élèves inscrits ; le lien d'administration, qu'à l'administration.
  const links = nav.filter((item) => !item.members || user?.full)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <div className="min-h-full bg-app">
    <header className="sticky top-0 z-30 border-b border-line bg-app/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-5">
        <Logo />
        <nav className="ml-auto flex min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] sm:gap-1" aria-label="Navigation principale">
          {links.map(({ to, label, title, icon: Icon }) => <NavLink key={to} to={to} title={title ?? label} className={({ isActive }) => `flex h-9 shrink-0 items-center gap-2 rounded-lg px-2 text-[13px] font-medium sm:px-3 transition-colors ${isActive ? 'bg-raised text-ink' : 'text-mute hover:text-ink'}`}>
            <Icon size={15} /><span className="hidden lg:inline">{label}</span>
          </NavLink>)}
          {user?.role === 'admin' && <NavLink to="/admin" className={({ isActive }) => `flex h-9 shrink-0 items-center gap-2 rounded-lg px-2 text-[13px] font-medium sm:px-3 ${isActive ? 'bg-raised text-ink' : 'text-mute hover:text-ink'}`}><Shield size={15} /><span className="hidden sm:inline">Admin</span></NavLink>}
          <span className="mx-1 h-6 w-px bg-line" />
          {user
            ? <NavLink to="/compte" className={({ isActive }) => `flex h-9 shrink-0 items-center gap-2 rounded-lg px-2 text-[13px] font-medium sm:px-3 ${isActive ? 'bg-raised text-ink' : 'text-mute hover:text-ink'}`} title={user.email}><UserRound size={15} /><span className="hidden max-w-[120px] truncate sm:inline">{user.name.split(' ')[0]}</span></NavLink>
            : status !== 'loading' && <>
              <NavLink to="/connexion" className="flex h-9 items-center rounded-lg px-3 text-[13px] font-medium text-mute hover:text-ink">Connexion</NavLink>
              <NavLink to="/inscription" className="hidden h-9 items-center rounded-lg bg-accent px-3 text-[13px] font-semibold text-black sm:flex">S’inscrire</NavLink>
            </>}
        </nav>
      </div>
    </header>
    <main><Outlet /></main>
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-[12px] text-mute">
        <span>© {new Date().getFullYear()} FOCUS Academy · XTUDIOO · <Link to="/confidentialite" className="hover:text-ink">Confidentialité</Link></span>
        <span>Personnages : Microsoft Rocketbox (MIT) · Objets 3D : Poly Haven (CC0) · Portraits : Unsplash · Caractéristiques du matériel indicatives</span>
      </div>
    </footer>
  </div>
}
