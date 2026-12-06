import { Children, isValidElement, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkDirective from 'remark-directive'
import { SKIP, visit } from 'unist-util-visit'
import { AlertTriangle, Aperture, BookMarked, Clapperboard, Clock, Compass, Dumbbell, ExternalLink, GraduationCap, Hourglass, Lightbulb, Palette, Sparkles, Sun, Wand2 } from 'lucide-react'
import { MISSIONS } from '../studio/missions'
import { SETS } from '../studio/sets'
import { useProgress } from './progress'
import { WIDGETS } from './widgets'
import { SOFTWARE } from './software'
import { useLessonVideo, VideoChip, type MediaEntry } from './LessonVideo'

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
 * ::labo / ::labocouleur{… consigne="…"}  la consigne remplace le sous-titre de la carte : dire quoi faire
 * :::definition{terme="Montage"} … :::   définition d'un terme
 * :::histoire{titre="…"} … :::     repères historiques (dates, inventeurs, œuvres)
 * :::analyse{titre="…"} … :::      analyse d'une œuvre
 * :::creativite … :::              piste créative, variation à essayer
 * :::projet{duree="…"} … :::       projet noté
 * :::logiciel{nom="resolve"} … ::: une manipulation dans un logiciel ; les blocs qui se suivent
 *                                  deviennent des onglets (resolve, fusion, premiere, aftereffects,
 *                                  capcut, blender, photoshop, lightroom, captureone)
 * ::oeuvre{youtube="ID" titre="…" auteur="…" annee="…"}  vidéo YouTube analysée (lien vérifié)
 * ::media{id="montage-grammaire-1" legende="…"}  emplacement rempli depuis l'administration ;
 *                                  vide, il n'affiche rien
 */
interface DirectiveNode {
  type: string
  name: string
  attributes?: Record<string, string | null | undefined>
  children?: unknown[]
  data?: { hName?: string; hProperties?: Record<string, unknown> }
}


type Parent = { children: DirectiveNode[] }

/** Regroupe les blocs :::logiciel qui se suivent en un seul jeu d'onglets. */
function groupSoftwareTabs(tree: Parameters<typeof visit>[0]) {
  visit(tree, (node) => {
    // Un jeu d'onglets déjà formé ne se regroupe pas lui-même (sinon boucle sans fin).
    if ((node as unknown as DirectiveNode).name === '__tabs') return SKIP
    const parent = node as unknown as Parent
    if (!Array.isArray(parent.children)) return
    const out: DirectiveNode[] = []
    for (const child of parent.children) {
      const isTab = child.type === 'containerDirective' && child.name === 'logiciel'
      const last = out[out.length - 1]
      if (isTab && last?.name === '__tabs') (last.children as DirectiveNode[]).push(child)
      else if (isTab) out.push({ type: 'containerDirective', name: '__tabs', children: [child], data: { hName: 'focus-tabs' } })
      else out.push(child)
    }
    parent.children = out
  })
}

function remarkFocusDirectives() {
  return (tree: Parameters<typeof visit>[0]) => {
    groupSoftwareTabs(tree)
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
      if (directive.name === '__tabs') return
      if (directive.type === 'containerDirective' && directive.name === 'logiciel') {
        data.hName = 'focus-tab'
        data.hProperties = { 'data-nom': attributes.nom ?? '' }
      } else if (directive.type === 'containerDirective') {
        data.hName = 'aside'
        data.hProperties = { 'data-kind': directive.name, 'data-duree': attributes.duree ?? '', 'data-titre': attributes.titre ?? '', 'data-terme': attributes.terme ?? '' }
      } else {
        data.hName = 'focus-embed'
        data.hProperties = { 'data-kind': directive.name, 'data-id': attributes.id ?? '', 'data-outil': attributes.outil ?? '', 'data-portrait': attributes.portrait ?? '', 'data-panneau': attributes.panneau ?? '', 'data-image': attributes.image ?? '', 'data-defi': attributes.defi ?? '', 'data-consigne': attributes.consigne ?? '', 'data-youtube': attributes.youtube ?? '', 'data-titre': attributes.titre ?? '', 'data-auteur': attributes.auteur ?? '', 'data-annee': attributes.annee ?? '', 'data-legende': attributes.legende ?? '' }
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
  definition: { label: 'Définition', icon: <BookMarked size={16} />, className: 'border-white/15 bg-white/[0.03]' },
  histoire: { label: 'Un peu d’histoire', icon: <Hourglass size={16} />, className: 'border-amber-300/30 bg-amber-300/[0.04]' },
  analyse: { label: 'Analyse d’œuvre', icon: <Clapperboard size={16} />, className: 'border-sky-300/30 bg-sky-300/[0.04]' },
  creativite: { label: 'Piste créative', icon: <Sparkles size={16} />, className: 'border-fuchsia-400/40 bg-fuchsia-400/[0.06]' },
  projet: { label: 'Projet noté', icon: <GraduationCap size={16} />, className: 'border-accent/60 bg-accent/[0.08]' },
}

function Callout({ kind, duree, titre, terme, children }: { kind: string; duree?: string; titre?: string; terme?: string; children: ReactNode }) {
  const spec = CALLOUTS[kind] ?? CALLOUTS.astuce

  if (kind === 'correction') return <details className="not-prose group my-6 rounded-2xl border border-emerald-400/40 bg-emerald-400/[0.04] px-5 py-3">
    <summary className="cursor-pointer list-none text-[12px] font-semibold uppercase tracking-[0.12em] text-emerald-200">{titre || 'Voir la correction'} <span className="font-normal normal-case tracking-normal text-mute group-open:hidden">— après avoir cherché vous-même</span></summary>
    <div className="prose prose-invert prose-sm mt-3 max-w-none prose-p:my-2 prose-li:my-0.5 prose-ul:my-2 prose-ol:my-2">{children}</div>
  </details>
  if (kind === 'definition' && terme) titre = `Définition · ${terme}`
  return <aside className={`not-prose my-6 rounded-2xl border px-5 py-4 ${spec.className}`}>
    <div className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
      {spec.icon}{titre || spec.label}{duree && <span className="ml-auto rounded-md bg-black/30 px-2 py-0.5 font-mono text-[11px] normal-case tracking-normal text-soft">{duree}</span>}
    </div>
    <div className="prose prose-invert prose-sm max-w-none prose-p:my-2 prose-li:my-0.5 prose-ul:my-2 prose-ol:my-2">{children}</div>
    {kind === 'exercice' && <p className="mt-3 border-t border-white/10 pt-2 text-[12px] leading-relaxed text-mute">Ces exercices se font de votre côté : notez vos réponses dans votre carnet ou sur votre téléphone, et cochez chaque case quand c’est fait (votre progression est enregistrée). Il n’y a rien à envoyer sur la plateforme ; en cas de doute, montrez vos notes à votre formateur.</p>}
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

const SOFTWARE_KEY = 'focus-logiciel'
function readSoftware() { try { return localStorage.getItem(SOFTWARE_KEY) ?? '' } catch { return '' } }

/** Onglets « même manipulation, logiciel au choix » ; le choix de l'élève est retenu (navigateur). */
function SoftwareTabs({ tabs }: { tabs: { nom: string; content: ReactNode }[] }) {
  const [chosen, setChosen] = useState(readSoftware)
  const active = tabs.find((tab) => tab.nom === chosen) ?? tabs[0]
  if (!active) return null
  const pick = (nom: string) => { setChosen(nom); try { localStorage.setItem(SOFTWARE_KEY, nom) } catch { /* stockage indisponible */ } }
  return <div className="not-prose my-6 overflow-hidden rounded-2xl border border-line bg-panel">
    <div className="flex flex-wrap gap-1 border-b border-line bg-well p-1.5" role="tablist" aria-label="Logiciel">
      {tabs.map((tab) => <button key={tab.nom} type="button" role="tab" aria-selected={tab === active} onClick={() => pick(tab.nom)}
        className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${tab === active ? 'bg-raised text-ink' : 'text-mute hover:text-soft'}`}>{SOFTWARE[tab.nom] ?? tab.nom}</button>)}
    </div>
    <div className="prose prose-invert prose-sm max-w-none px-5 py-4 prose-p:my-2 prose-li:my-0.5">{active.content}</div>
  </div>
}

function YouTubeFrame({ id, title }: { id: string; title: string }) {
  return <span className="block aspect-video overflow-hidden rounded-2xl border border-line bg-black">
    <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full" />
  </span>
}

function Oeuvre({ youtube, titre, auteur, annee }: { youtube: string; titre: string; auteur: string; annee: string }) {
  const video = useLessonVideo()
  if (!/^[\w-]{11}$/.test(youtube)) return null
  // Leçon avec lecteur : la vidéo se lance dans la colonne vidéo, le texte garde un bouton.
  if (video?.videos.some((item) => item.key === youtube)) return <VideoChip videoKey={youtube} />
  return <span className="not-prose my-6 block">
    <YouTubeFrame id={youtube} title={titre} />
    <span className="mt-2 block text-[12px] text-mute"><span className="font-semibold text-soft">{titre}</span>{auteur && ` · ${auteur}`}{annee && ` · ${annee}`} — œuvre analysée, propriété de ses auteurs.</span>
  </span>
}

/** Lien collé par l'école dans l'administration : YouTube, Vimeo, image, ou simple lien. */
export function mediaKind(url: string): { kind: 'youtube' | 'vimeo' | 'image' | 'link'; id?: string } {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\.|^m\./, '')
    if (host === 'youtu.be') return { kind: 'youtube', id: parsed.pathname.slice(1, 12) }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const id = parsed.searchParams.get('v') ?? parsed.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1]
      if (id && /^[\w-]{11}$/.test(id)) return { kind: 'youtube', id }
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = parsed.pathname.match(/(\d{5,})/)?.[1]
      if (id) return { kind: 'vimeo', id }
    }
    if (/\.(jpe?g|png|webp|gif|avif)$/i.test(parsed.pathname)) return { kind: 'image' }
  } catch { /* lien invalide */ }
  return { kind: 'link' }
}

function MediaSlot({ slot, entry, legende }: { slot: string; entry?: MediaEntry; legende: string }) {
  const video = useLessonVideo()
  // Emplacement vide ou retiré : rien n'est affiché, sans message.
  if (!entry?.url) return null
  if (video?.videos.some((item) => item.key === slot)) return <VideoChip videoKey={slot} />
  const url = entry.url
  const media = mediaKind(url)
  return <span className="not-prose my-6 block">
    {media.kind === 'youtube' && media.id && <YouTubeFrame id={media.id} title={legende || 'Vidéo'} />}
    {media.kind === 'vimeo' && <span className="block aspect-video overflow-hidden rounded-2xl border border-line bg-black"><iframe src={`https://player.vimeo.com/video/${media.id}?dnt=1`} title={legende || 'Vidéo'} loading="lazy" allow="fullscreen; picture-in-picture" className="h-full w-full" /></span>}
    {media.kind === 'image' && <img src={url} alt={legende} loading="lazy" decoding="async" className="block w-full rounded-2xl border border-line object-cover" />}
    {media.kind === 'link' && <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-raised px-5 py-4 text-[14px] font-semibold text-ink hover:border-accent"><ExternalLink size={16} className="text-accent" />{legende || 'Voir la ressource'}</a>}
    {(legende || entry.credit) && media.kind !== 'link' && <span className="mt-2 block text-[12px] leading-snug text-mute">{legende}{entry.credit && `${legende ? ' · ' : ''}${entry.credit}`}</span>}
  </span>
}

const LAB_TOOLS: Record<string, string> = { frequences: 'Séparation de fréquences', correcteur: 'Correcteur de texture', 'dodge-burn': 'Dodge & burn', comparer: 'Avant / après' }

function LabLink({ tool, portrait, consigne }: { tool: string; portrait: string; consigne: string }) {
  const query = new URLSearchParams({ ...(tool ? { outil: tool } : {}), ...(portrait ? { portrait } : {}) }).toString()
  return <Link to={`/labo/retouche${query ? `?${query}` : ''}`} className="not-prose my-6 flex items-center gap-4 rounded-2xl border border-line bg-raised px-5 py-4 no-underline transition-colors hover:border-[#e58fb3]">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e58fb3] text-black"><Wand2 size={20} /></span>
    <span className="min-w-0 flex-1">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e58fb3]">Pratique dans le labo retouche</span>
      <span className="block text-[15px] font-semibold text-ink">{LAB_TOOLS[tool] ?? 'Labo retouche'}</span>
      <span className="block text-[13px] text-mute">{consigne || 'Sur un vrai portrait, directement dans le navigateur'}</span>
    </span>
    <span className="text-[13px] font-semibold text-[#e58fb3]">Ouvrir →</span>
  </Link>
}

const CHALLENGE_TITLES: Record<string, string> = { dominante: 'Neutraliser une dominante', 'log-noirs-blancs': 'Poser les noirs et les blancs', peau: 'Ramener la peau à sa place', lut: 'Du Log au Rec.709' }

function ColorLabLink({ panneau, image, defi, consigne }: { panneau: string; image: string; defi: string; consigne: string }) {
  const query = new URLSearchParams({ ...(defi ? { defi } : {}), ...(panneau ? { panneau } : {}), ...(image ? { image } : {}) }).toString()
  const title = defi ? `Défi : ${CHALLENGE_TITLES[defi] ?? defi}` : panneau === 'looks' ? 'Looks et préréglages' : 'Labo couleur et scopes'
  return <Link to={`/labo/couleur${query ? `?${query}` : ''}`} className="not-prose my-6 flex items-center gap-4 rounded-2xl border border-line bg-raised px-5 py-4 no-underline transition-colors hover:border-[#5fb3d9]">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#5fb3d9] text-black"><Palette size={20} /></span>
    <span className="min-w-0 flex-1">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5fb3d9]">Pratique dans le labo couleur</span>
      <span className="block text-[15px] font-semibold text-ink">{title}</span>
      <span className="block text-[13px] text-mute">{consigne || 'Scopes en direct, réglages et comparaison'}</span>
    </span>
    <span className="text-[13px] font-semibold text-[#5fb3d9]">Ouvrir →</span>
  </Link>
}

export function LessonBody({ markdown, checkPrefix, media = {} }: { markdown: string; checkPrefix: string; media?: Record<string, MediaEntry> }) {
  const checks = useProgress((state) => state.checks)
  const toggle = useProgress((state) => state.toggleCheck)
  let checkbox = 0
  const components = {
    aside: ({ node: _node, children, ...props }: { node?: unknown; children?: ReactNode } & Record<string, unknown>) =>
      <Callout kind={String(props['data-kind'] ?? '')} duree={String(props['data-duree'] ?? '')} titre={String(props['data-titre'] ?? '')} terme={String(props['data-terme'] ?? '')}>{children}</Callout>,
    'focus-tabs': ({ children }: { children?: ReactNode }) => {
      // Chaque enfant est un élément focus-tab (rendu ci-dessous) qui porte data-nom et son contenu.
      const tabs = Children.toArray(children).filter(isValidElement).map((child) => {
        const props = child.props as { 'data-nom'?: string; children?: ReactNode }
        return { nom: String(props['data-nom'] ?? ''), content: props.children }
      }).filter((tab) => tab.nom)
      return <SoftwareTabs tabs={tabs} />
    },
    'focus-tab': ({ children }: { children?: ReactNode }) => <>{children}</>,
    'focus-embed': ({ node: _node, ...props }: { node?: unknown } & Record<string, unknown>) =>
      props['data-kind'] === 'labocouleur'
        ? <ColorLabLink panneau={String(props['data-panneau'] ?? '')} image={String(props['data-image'] ?? '')} defi={String(props['data-defi'] ?? '')} consigne={String(props['data-consigne'] ?? '')} />
        : props['data-kind'] === 'labo'
        ? <LabLink tool={String(props['data-outil'] ?? '')} portrait={String(props['data-portrait'] ?? '')} consigne={String(props['data-consigne'] ?? '')} />
        : props['data-kind'] === 'oeuvre'
        ? <Oeuvre youtube={String(props['data-youtube'] ?? '')} titre={String(props['data-titre'] ?? '')} auteur={String(props['data-auteur'] ?? '')} annee={String(props['data-annee'] ?? '')} />
        : props['data-kind'] === 'media'
        ? <MediaSlot slot={String(props['data-id'] ?? '')} entry={media[String(props['data-id'] ?? '')]} legende={String(props['data-legende'] ?? '')} />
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
