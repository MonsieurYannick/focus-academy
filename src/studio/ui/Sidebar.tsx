import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAccount } from '../../account/store'
import { Aperture, BookOpen, Camera, Check, ChevronRight, CircleDot, Clapperboard, Lightbulb, LightbulbOff, Lock, Plus, Sparkles, User, Wand2 } from 'lucide-react'
import { formatAperture, formatStops } from '../../lib/photometry'
import { body as getBody, device as getDevice, formatPower, LIGHT_DEVICES, TIERS } from '../../lib/gear'
import { balanceLights, makeLight, makeProp, meter, subjectPoint, type Scene } from '../model'
import { person as getPerson } from '../people/catalog'
import { PROP_CATEGORIES, PROPS, prop as getProp } from '../props/catalog'
import { SETS } from '../sets'
import { MISSIONS } from '../missions'
import { PRESETS } from '../presets'
import { useStudio } from '../store'
import { FREE_MISSIONS, FREE_SETS, FREE_TIERS, useFreeTier } from '../freeTier'
import { cx } from './controls'

function Row({ active, icon, title, detail, trailing, onClick }: { active: boolean; icon: React.ReactNode; title: string; detail: string; trailing?: React.ReactNode; onClick: () => void }) {
  return <div role="button" tabIndex={0} onClick={onClick} onKeyDown={(event) => { if (event.key === 'Enter') onClick() }}
    className={cx('group flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 transition-colors', active ? 'bg-raised ring-1 ring-accent/50' : 'hover:bg-raised/60')}>
    <span className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-lg', active ? 'bg-accent text-black' : 'bg-well text-soft')}>{icon}</span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-[13px] font-medium text-ink">{title}</span>
      <span className="block truncate text-[11px] text-mute">{detail}</span>
    </span>
    {trailing}
  </div>
}

function AddMenu({ label, groups, onPick, disabled }: { label: string; groups: { title: string; items: { id: string; label: string; detail?: string; locked?: boolean }[] }[]; onPick: (id: string) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false)
  return <div className="relative">
    <button type="button" disabled={disabled} onClick={() => setOpen((value) => !value)}
      className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-line text-[12px] text-soft hover:border-accent hover:text-ink disabled:opacity-40">
      <Plus size={13} /> {label}
    </button>
    {open && <div className="absolute inset-x-0 top-9 z-20 max-h-[420px] overflow-y-auto rounded-xl border border-line bg-raised p-1 shadow-2xl">
      {groups.map((group) => <div key={group.title} className="py-1">
        <div className="px-3 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-mute">{group.title}</div>
        {group.items.map((item) => <button key={item.id} type="button" disabled={item.locked} title={item.locked ? 'Réservé aux élèves inscrits' : undefined} onClick={() => { onPick(item.id); setOpen(false) }} className="flex w-full items-baseline justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-[13px] text-soft hover:bg-well hover:text-ink disabled:opacity-45 disabled:hover:bg-transparent">
          <span className="flex min-w-0 items-center gap-1.5 truncate">{item.locked && <Lock size={11} className="shrink-0" />}{item.label}</span>{item.detail && <span className="shrink-0 font-mono text-[10px] text-mute">{item.detail}</span>}
        </button>)}
      </div>)}
    </div>}
  </div>
}

function Outline({ scene }: { scene: Scene }) {
  const selection = useStudio((state) => state.selection)
  const select = useStudio((state) => state.select)
  const update = useStudio((state) => state.update)
  const reading = meter(scene)
  const cam = getBody(scene.camera.body)
  const addLight = (deviceId: string) => {
    const gear = getDevice(deviceId)
    const light = makeLight({ device: deviceId, name: gear.name, azimuth: [-45, 45, 135, -135, 0, 90, -90][scene.lights.length % 7], distance: scene.camera.distance < 1.2 ? 0.8 : 1.8, height: subjectPoint(scene)[1] + 0.5 })
    update((current) => balanceLights({ ...current, lights: [...current.lights, light] }, { [light.id]: 1 }))
    select(light.id)
  }
  const addProp = (kind: string) => {
    const def = getProp(kind)
    const nearProduct = scene.subject.kind === 'product' && def.product
    const item = nearProduct
      ? makeProp(kind, scene.subject.x + 0.18, scene.subject.z + 0.05, scene.subject.elevation)
      : makeProp(kind, scene.subject.x + 1.3, scene.subject.z + 0.6)
    update((current) => ({ ...current, props: [...current.props, item] }))
    select(item.id)
  }
  const tiers = (Object.keys(TIERS) as (keyof typeof TIERS)[]).sort((a, b) => TIERS[a].order - TIERS[b].order)
  const free = useFreeTier()
  const lightGroups = (['flash', 'continuous'] as const).flatMap((kind) => tiers.map((tier) => ({
    title: `${kind === 'flash' ? 'Flash' : 'Continu'} · ${TIERS[tier].label}`,
    items: LIGHT_DEVICES.filter((item) => item.kind === kind && item.tier === tier).map((item) => ({ id: item.id, label: `${item.brand} ${item.name}`, detail: item.kind === 'flash' ? `${item.watts} Ws` : item.watts ? `${item.watts} W` : '', locked: free && !FREE_TIERS.has(item.tier) })),
  }))).filter((group) => group.items.length)
  const propGroups = PROP_CATEGORIES.map((category) => ({ title: category, items: PROPS.filter((item) => item.category === category).map((item) => ({ id: item.id, label: item.label })) }))
  const subjectLabel = scene.subject.kind === 'person' ? getPerson(scene.subject.person).name : getProp(scene.subject.product).label
  return <div className="grid gap-5 p-3">
    <div className="grid gap-1">
      <Row active={selection === 'subject'} icon={<User size={15} />} title={subjectLabel} detail={scene.subject.kind === 'person' ? 'Modèle · pose et orientation' : 'Produit · packshot'} onClick={() => select('subject')} />
      <Row active={selection === 'camera'} icon={<Camera size={15} />} title={`${cam.brand} ${cam.name}`} detail={`${scene.camera.focal} mm · ${scene.camera.distance.toFixed(1).replace('.', ',')} m`} onClick={() => select('camera')} />
      <Row active={selection === ''} icon={<CircleDot size={15} />} title="Décor" detail="Fond, murs, lumière ambiante" onClick={() => select('')} />
    </div>
    <div className="grid gap-1">
      <div className="mb-1 flex items-center justify-between px-1">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Lumières · {scene.lights.length}</h3>
        <span className="font-mono text-[11px] text-mute">au sujet</span>
      </div>
      {scene.lights.map((light) => {
        const value = reading.readings.find((item) => item.id === light.id)
        const isKey = reading.keyId === light.id
        const gear = getDevice(light.device)
        const lit = light.enabled && value && value.exposure > 0
        return <Row key={light.id} active={selection === light.id}
          icon={light.enabled ? <Lightbulb size={15} /> : <LightbulbOff size={15} />}
          title={light.name || gear.name}
          detail={`${gear.brand} ${gear.name} · ${formatPower(gear, light.power)}`}
          onClick={() => select(light.id)}
          trailing={<span className="text-right font-mono text-[11px] leading-tight">
            <span className={cx('block', lit ? 'text-ink' : 'text-mute')}>{lit ? formatAperture(value.aperture) : light.enabled ? '—' : 'off'}</span>
            {lit && <span className="block text-mute">{isKey ? 'clé' : value.belowKey != null ? formatStops(-value.belowKey) : ''}</span>}
          </span>} />
      })}
      <AddMenu label="Ajouter une source" disabled={scene.lights.length >= 12} groups={lightGroups} onPick={addLight} />
    </div>
    <div className="grid gap-1">
      <h3 className="mb-1 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Objets · {scene.props.length}</h3>
      {scene.props.map((item) => <Row key={item.id} active={selection === item.id} icon={<Sparkles size={15} />} title={getProp(item.kind).label} detail={getProp(item.kind).category} onClick={() => select(item.id)} />)}
      <AddMenu label="Ajouter un objet" disabled={scene.props.length >= 60} groups={propGroups} onPick={addProp} />
    </div>
  </div>
}

function UnlockNote() {
  const user = useAccount((state) => state.user)
  return <Link to={user ? '/acces' : '/inscription'} className="mt-1 flex items-start gap-2 rounded-xl border border-accent/40 bg-accent/[0.06] px-3 py-2.5 text-[12px] leading-relaxed text-soft hover:border-accent">
    <Lock size={13} className="mt-0.5 shrink-0 text-accent" /><span><b className="text-ink">Version gratuite.</b> Inscrivez-vous à FOCUS Academy pour tout débloquer : missions, décors, matériel pro, photos sans filigrane.</span>
  </Link>
}

function Sets({ scene }: { scene: Scene }) {
  const replace = useStudio((state) => state.replace)
  const free = useFreeTier()
  return <div className="grid gap-2 p-3">
    <p className="px-1 pb-1 text-[12px] leading-relaxed text-mute">Chaque décor charge une scène complète : sujet, matériel, lumières et réglages déjà équilibrés. Ctrl+Z pour revenir en arrière.</p>
    {SETS.map((item) => {
      const locked = free && !FREE_SETS.has(item.id)
      return <button key={item.id} type="button" disabled={locked} onClick={() => replace(item.build())} title={locked ? 'Réservé aux élèves inscrits' : undefined}
      className={cx('group grid gap-1 rounded-xl border px-3 py-3 text-left transition-colors', scene.set === item.id ? 'border-accent bg-accent/5' : 'border-line bg-well hover:border-accent/60', locked && 'opacity-50 hover:border-line')}>
      <span className="flex items-center justify-between gap-2 text-[14px] font-semibold text-ink"><span className="flex items-center gap-1.5">{locked && <Lock size={13} className="text-mute" />}{item.name}</span><span className="rounded-md bg-raised px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-mute">{item.kind}</span></span>
      <span className="text-[12px] leading-relaxed text-mute">{item.summary}</span>
    </button>
    })}
    {free && <UnlockNote />}
  </div>
}

function Missions({ scene }: { scene: Scene }) {
  const free = useFreeTier()
  const missionId = useStudio((state) => state.missionId)
  const completed = useStudio((state) => state.completed)
  const startMission = useStudio((state) => state.startMission)
  const completeMission = useStudio((state) => state.completeMission)
  const [hint, setHint] = useState(false)
  const mission = MISSIONS.find((item) => item.id === missionId)
  const results = mission?.steps.map((step) => step.check(scene)) ?? []
  const done = results.length > 0 && results.every(Boolean)

  useEffect(() => { if (mission && done) completeMission(mission.id) }, [mission, done, completeMission])
  useEffect(() => setHint(false), [missionId])

  if (mission) {
    const index = MISSIONS.indexOf(mission)
    const next = MISSIONS[index + 1]
    return <div className="grid gap-4 p-4">
      <button type="button" onClick={() => startMission(null)} className="w-fit text-[12px] text-mute hover:text-ink">← Toutes les missions</button>
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{mission.chapter} · {mission.level}</div>
        <h2 className="mt-1 text-[19px] font-semibold leading-tight text-ink">{mission.title}</h2>
      </div>
      <p className="text-[13px] leading-relaxed text-soft">{mission.lesson}</p>
      <ol className="grid gap-2">
        {mission.steps.map((step, stepIndex) => <li key={step.label} className={cx('flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-[13px] transition-colors', results[stepIndex] ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100' : 'border-line bg-well text-soft')}>
          <span className={cx('mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full', results[stepIndex] ? 'bg-emerald-400 text-black' : 'border border-line')}>{results[stepIndex] && <Check size={11} strokeWidth={3} />}</span>
          {step.label}
        </li>)}
      </ol>
      {done ? <div className="rounded-xl bg-accent px-4 py-3 text-black">
        <div className="text-[14px] font-semibold">Mission réussie</div>
        <div className="text-[12px]">Déclenche pour garder la photo, puis passe à la suite.</div>
        {next && !(free && !FREE_MISSIONS.has(next.id)) && <button type="button" onClick={() => startMission(next.id)} className="mt-2 flex items-center gap-1 text-[13px] font-semibold underline-offset-2 hover:underline">{next.title} <ChevronRight size={14} /></button>}
      </div> : <button type="button" onClick={() => setHint((value) => !value)} className="w-fit text-[12px] text-accent hover:underline">{hint ? 'Masquer l’indice' : 'Besoin d’un indice ?'}</button>}
      {hint && !done && <p className="rounded-xl border border-accent/30 bg-accent/5 px-3 py-2 text-[12px] leading-relaxed text-soft">{mission.hint}</p>}
      <button type="button" onClick={() => startMission(mission.id)} className="w-fit text-[12px] text-mute hover:text-ink">Recommencer la mission</button>
    </div>
  }

  const chapters = [...new Set(MISSIONS.map((item) => item.chapter))]
  return <div className="grid gap-5 p-3">
    <div className="rounded-xl bg-well px-3 py-3">
      <div className="flex items-center justify-between text-[12px] text-soft"><span>Progression</span><span className="font-mono">{completed.length}/{MISSIONS.length}</span></div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(completed.length / MISSIONS.length) * 100}%` }} /></div>
    </div>
    {chapters.map((chapter) => <div key={chapter} className="grid gap-1">
      <h3 className="mb-1 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{chapter}</h3>
      {MISSIONS.filter((item) => item.chapter === chapter).map((item) => {
        const isDone = completed.includes(item.id)
        const locked = free && !FREE_MISSIONS.has(item.id)
        if (locked) return <div key={item.id} title="Réservé aux élèves inscrits" className="flex items-center gap-3 rounded-xl px-2.5 py-2 opacity-50">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-well text-mute"><Lock size={14} /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-medium text-ink">{item.title}</span><span className="block truncate text-[11px] text-mute">{item.level} · élèves inscrits</span></span>
        </div>
        return <Row key={item.id} active={false} icon={isDone ? <Check size={15} /> : <Aperture size={15} />} title={item.title} detail={item.level} onClick={() => startMission(item.id)}
          trailing={<ChevronRight size={14} className="text-mute" />} />
      })}
    </div>)}
    {free && <UnlockNote />}
    <p className="flex items-start gap-2 px-1 text-[11px] leading-relaxed text-mute"><Lock size={12} className="mt-0.5 shrink-0" /> Lancer une mission remplace la scène actuelle par sa scène de départ. Ctrl+Z pour revenir en arrière.</p>
  </div>
}

function Presets() {
  const update = useStudio((state) => state.update)
  const select = useStudio((state) => state.select)
  const families = [...new Set(PRESETS.map((preset) => preset.family))]
  return <div className="grid gap-5 p-3">
    {families.map((family) => <div key={family} className="grid gap-2">
      <h3 className="px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{family}</h3>
      {PRESETS.filter((preset) => preset.family === family).map((preset) => <button key={preset.id} type="button" onClick={() => { update(preset.apply); select('') }}
        className="group grid gap-1 rounded-xl border border-line bg-well px-3 py-3 text-left transition-colors hover:border-accent/60">
        <span className="flex items-center justify-between text-[14px] font-semibold text-ink">{preset.name}<Wand2 size={14} className="text-mute group-hover:text-accent" /></span>
        <span className="text-[12px] leading-relaxed text-mute">{preset.summary}</span>
      </button>)}
    </div>)}
  </div>
}

export function Sidebar() {
  const scene = useStudio((state) => state.scene)
  const panel = useStudio((state) => state.panel)
  const setPanel = useStudio((state) => state.setPanel)
  const tabs = [
    { id: 'scene' as const, label: 'Plateau', icon: <CircleDot size={14} /> },
    { id: 'sets' as const, label: 'Décors', icon: <Clapperboard size={14} /> },
    { id: 'missions' as const, label: 'Missions', icon: <BookOpen size={14} /> },
    { id: 'presets' as const, label: 'Schémas', icon: <Wand2 size={14} /> },
  ]
  return <div className="flex h-full flex-col">
    <nav className="flex gap-1 border-b border-line p-2" aria-label="Panneaux">
      {tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setPanel(tab.id)}
        className={cx('flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg text-[12px] font-medium transition-colors', panel === tab.id ? 'bg-raised text-ink' : 'text-mute hover:text-soft')}>{tab.icon}{tab.label}</button>)}
    </nav>
    <div className="min-h-0 flex-1 overflow-y-auto">
      {panel === 'scene' ? <Outline scene={scene} /> : panel === 'sets' ? <Sets scene={scene} /> : panel === 'missions' ? <Missions scene={scene} /> : <Presets />}
    </div>
  </div>
}
