import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkDirective from 'remark-directive'
import { visit } from 'unist-util-visit'
import { AlertTriangle, Aperture, Clock, Compass, Dumbbell, Lightbulb, Palette, Sun, Wand2 } from 'lucide-react'
import { MISSIONS } from '../studio/missions'
import { SETS } from '../studio/sets'
import { useProgress } from './progress'
import { WIDGETS } from './widgets'

/* ------------------------------------------------------------------ Directives Markdown
 * :::retenir … :::                 encadré « À retenir »
 * :::erreurs … :::                 « Erreurs classiques »
 * :::atelier{duree="60 min"} … ::: atelier guidé
 * :::exercice … :::                exercice (cases à cocher mémorisées)
 * :::terrain … :::                 conseil terrain / climat tropical
 * :::astuce … :::                  astuce
 * ::mission{id="rembrandt"}        bouton « Ouvrir la mission dans le studio »
 * ::decor{id="packshot"}           ouvre un décor du studio
 * ::widget{id="carre-inverse"}     mini-simulateur interactif
 */
interface DirectiveNode {
  type: string
  name: string
  attributes?: Record<string, string | null | undefined>
  children?: unknown[]
  data?: { hName?: string; hProperties?: Record<string, unknown> }
}

function remarkFocusDirectives() {
  return (tree: Parameters<typeof visit>[0]) => {
    visit(tree, (node, index, parent) => {
      const directive = node as unknown as DirectiveNode
      if (directive.type === 'textDirective' && parent && typeof index === 'number') {
        // Les « :mot » du texte courant ne sont pas des directives : on rend le texte tel quel.
        const children = (parent as unknown as { children: unknown[] }).children
        children.splice(index, 1, { type: 'text', value: `:${directive.name}` }, ...(directive.children ?? []))
        return
      }
      if (directive.type !== 'containerDirective' && directive.type !== 'leafDirective') return
      const data = directive.data ?? (directive.data = {})
      const attributes = directive.attributes ?? {}
      if (directive.type === 'containerDirective') {
        data.hName = 'aside'
        data.hProperties = { 'data-kind': directive.name, 'data-duree': attributes.duree ?? '', 'data-titre': attributes.titre ?? '' }
      } else {
        data.hName = 'focus-embed'
        data.hProperties = { 'data-kind': directive.name, 'data-id': attributes.id ?? '', 'data-outil': attributes.outil ?? '', 'data-portrait': attributes.portrait ?? '', 'data-panneau': attributes.panneau ?? '', 'data-image': attributes.image ?? '', 'data-defi': attributes.defi ?? '' }
      }
    })
  }
}

const CALLOUTS: Record<string, { label: string; icon: ReactNode; className: string }> = {
  retenir: { label: 'À retenir', icon: <Lightbulb size={16} />, className: 'border-accent/40 bg-accent/[0.06]' },
  erreurs: { label: 'Erreurs classiques', icon: <AlertTriangle size={16} />, className: 'border-rose-400/40 bg-rose-400/[0.06]' },
  atelier: { label: 'Atelier guidé', icon: <Clock size={16} />, className: 'border-sky-400/40 bg-sky-400/[0.06]' },
  exercice: { label: 'Exercice', icon: <Dumbbell size={16} />, className: 'border-emerald-400/40 bg-emerald-400/[0.06]' },
  terrain: { label: 'Sur le terrain', icon: <Sun size={16} />, className: 'border-orange-400/40 bg-orange-400/[0.06]' },
  astuce: { label: 'Astuce', icon: <Compass size={16} />, className: 'border-violet-400/40 bg-violet-400/[0.06]' },
}

function Callout({ kind, duree, titre, children }: { kind: string; duree?: string; titre?: string; children: ReactNode }) {
  const spec = CALLOUTS[kind] ?? CALLOUTS.astuce
  return <aside className={`not-prose my-6 rounded-2xl border px-5 py-4 ${spec.className}`}>
    <div className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
      {spec.icon}{titre || spec.label}{duree && <span className="ml-auto rounded-md bg-black/30 px-2 py-0.5 font-mono text-[11px] normal-case tracking-normal text-soft">{duree}</span>}
    </div>
    <div className="prose prose-invert prose-sm max-w-none prose-p:my-2 prose-li:my-0.5 prose-ul:my-2 prose-ol:my-2">{children}</div>
  </aside>
}

function Embed({ kind, id }: { kind: string; id: string }) {
  if (kind === 'widget') {
    const Widget = WIDGETS[id]
    return Widget ? <div className="not-prose my-6"><Widget /></div> : null
  }
  if (kind === 'mission') {
    const mission = MISSIONS.find((item) => item.id === id)
    if (!mission) return null
    return <Link to={`/studio?mission=${id}`} className="not-prose my-6 flex items-center gap-4 rounded-2xl border border-line bg-raised px-5 py-4 no-underline transition-colors hover:border-accent">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-black"><Aperture size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">Pratique dans le studio 3D · {mission.level}</span>
        <span className="block text-[15px] font-semibold text-ink">{mission.title}</span>
        <span className="block text-[13px] text-mute">{mission.steps.length} étapes vérifiées automatiquement</span>
      </span>
      <span className="text-[13px] font-semibold text-accent">Ouvrir →</span>
    </Link>
  }
  if (kind === 'decor') {
    const set = SETS.find((item) => item.id === id)
    if (!set) return null
    return <Link to={`/studio?decor=${id}`} className="not-prose my-6 flex items-center gap-4 rounded-2xl border border-line bg-raised px-5 py-4 no-underline transition-colors hover:border-accent">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-raised text-accent ring-1 ring-accent/40"><Aperture size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">Explorer dans le studio 3D</span>
        <span className="block text-[15px] font-semibold text-ink">{set.name}</span>
        <span className="block text-[13px] text-mute">{set.summary}</span>
      </span>
      <span className="text-[13px] font-semibold text-accent">Ouvrir →</span>
    </Link>
  }
  return null
}

const LAB_TOOLS: Record<string, string> = { frequences: 'Séparation de fréquences', correcteur: 'Correcteur de texture', 'dodge-burn': 'Dodge & burn', comparer: 'Avant / après' }

function LabLink({ tool, portrait }: { tool: string; portrait: string }) {
  const query = new URLSearchParams({ ...(tool ? { outil: tool } : {}), ...(portrait ? { portrait } : {}) }).toString()
  return <Link to={`/labo/retouche${query ? `?${query}` : ''}`} className="not-prose my-6 flex items-center gap-4 rounded-2xl border border-line bg-raised px-5 py-4 no-underline transition-colors hover:border-[#e58fb3]">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e58fb3] text-black"><Wand2 size={20} /></span>
    <span className="min-w-0 flex-1">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e58fb3]">Pratique dans le labo retouche</span>
      <span className="block text-[15px] font-semibold text-ink">{LAB_TOOLS[tool] ?? 'Labo retouche'}</span>
      <span className="block text-[13px] text-mute">Sur un vrai portrait, directement dans le navigateur</span>
    </span>
    <span className="text-[13px] font-semibold text-[#e58fb3]">Ouvrir →</span>
  </Link>
}

const CHALLENGE_TITLES: Record<string, string> = { dominante: 'Neutraliser une dominante', 'log-noirs-blancs': 'Poser les noirs et les blancs', peau: 'Ramener la peau à sa place', lut: 'Du Log au Rec.709' }

function ColorLabLink({ panneau, image, defi }: { panneau: string; image: string; defi: string }) {
  const query = new URLSearchParams({ ...(defi ? { defi } : {}), ...(panneau ? { panneau } : {}), ...(image ? { image } : {}) }).toString()
  const title = defi ? `Défi : ${CHALLENGE_TITLES[defi] ?? defi}` : panneau === 'looks' ? 'Looks et préréglages' : 'Labo couleur et scopes'
  return <Link to={`/labo/couleur${query ? `?${query}` : ''}`} className="not-prose my-6 flex items-center gap-4 rounded-2xl border border-line bg-raised px-5 py-4 no-underline transition-colors hover:border-[#5fb3d9]">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#5fb3d9] text-black"><Palette size={20} /></span>
    <span className="min-w-0 flex-1">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5fb3d9]">Pratique dans le labo couleur</span>
      <span className="block text-[15px] font-semibold text-ink">{title}</span>
      <span className="block text-[13px] text-mute">Scopes en direct, réglages et comparaison</span>
    </span>
    <span className="text-[13px] font-semibold text-[#5fb3d9]">Ouvrir →</span>
  </Link>
}

export function LessonBody({ markdown, checkPrefix }: { markdown: string; checkPrefix: string }) {
  const checks = useProgress((state) => state.checks)
  const toggle = useProgress((state) => state.toggleCheck)
  let checkbox = 0
  const components = {
    aside: ({ node: _node, children, ...props }: { node?: unknown; children?: ReactNode } & Record<string, unknown>) =>
      <Callout kind={String(props['data-kind'] ?? '')} duree={String(props['data-duree'] ?? '')} titre={String(props['data-titre'] ?? '')}>{children}</Callout>,
    'focus-embed': ({ node: _node, ...props }: { node?: unknown } & Record<string, unknown>) =>
      props['data-kind'] === 'labocouleur'
        ? <ColorLabLink panneau={String(props['data-panneau'] ?? '')} image={String(props['data-image'] ?? '')} defi={String(props['data-defi'] ?? '')} />
        : props['data-kind'] === 'labo'
        ? <LabLink tool={String(props['data-outil'] ?? '')} portrait={String(props['data-portrait'] ?? '')} />
        : <Embed kind={String(props['data-kind'] ?? '')} id={String(props['data-id'] ?? '')} />,
    input: ({ node: _node, type, ...props }: { node?: unknown; type?: string } & Record<string, unknown>) => {
      if (type !== 'checkbox') return <input type={type} {...props} />
      const key = `${checkPrefix}#${checkbox++}`
      return <input type="checkbox" checked={Boolean(checks[key])} onChange={() => toggle(key)} className="mr-2 h-4 w-4 translate-y-0.5 accent-[var(--color-accent)]" />
    },
    // Photos d'illustration (libres de droits) : le titre Markdown sert de légende et de crédit.
    // Des <span> plutôt que <figure> : l'image est rendue à l'intérieur d'un paragraphe.
    img: ({ node: _node, src, alt, title }: { node?: unknown; src?: string; alt?: string; title?: string }) => <span className="not-prose my-6 block">
      <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" className="block w-full rounded-2xl border border-line object-cover" />
      {title && <span className="mt-2 block text-[12px] leading-snug text-mute">{title}</span>}
    </span>,
    table: ({ node: _node, children }: { node?: unknown; children?: ReactNode }) => <div className="not-prose my-6 overflow-x-auto rounded-xl border border-line"><table className="w-full text-left text-[13px]">{children}</table></div>,
    th: ({ node: _node, children }: { node?: unknown; children?: ReactNode }) => <th className="border-b border-line bg-raised px-3 py-2 font-semibold text-ink">{children}</th>,
    td: ({ node: _node, children }: { node?: unknown; children?: ReactNode }) => <td className="border-b border-line/60 px-3 py-2 align-top text-soft">{children}</td>,
  } as unknown as Components
  return <div className="prose prose-invert max-w-none prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-[24px] prose-h3:text-[18px] prose-p:leading-relaxed prose-p:text-soft prose-li:text-soft prose-strong:text-ink prose-a:text-accent">
    <ReactMarkdown remarkPlugins={[remarkGfm, remarkDirective, remarkFocusDirectives]} components={components}>{markdown}</ReactMarkdown>
  </div>
}
