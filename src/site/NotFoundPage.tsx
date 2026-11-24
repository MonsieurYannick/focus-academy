import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <div className="mx-auto max-w-xl px-5 py-24 text-center">
    <div className="font-mono text-[13px] text-accent">404</div>
    <h1 className="mt-2 text-[28px] font-semibold text-ink">Cette page n’existe pas</h1>
    <p className="mt-2 text-[15px] text-mute">Le lien est peut-être ancien, ou la leçon a changé d’adresse.</p>
    <Link to="/parcours" className="mt-6 inline-flex h-11 items-center rounded-xl bg-accent px-5 text-[14px] font-semibold text-black">Voir les parcours</Link>
  </div>
}
