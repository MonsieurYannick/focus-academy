import { AlertTriangle, Copy, Crosshair, Trash2 } from 'lucide-react'
import { FREE_TIERS, useFreeTier } from '../freeTier'
import { BODIES, body as getBody, device as getDevice, formatPower, guideNumberFromWatts, lens as getLens, LENSES, LIGHT_DEVICES, lensMaxAperture, TIERS, type Tier } from '../../lib/gear'
import { formatAperture, formatShutter, formatStops, kelvinToCss, MODIFIERS, SENSORS } from '../../lib/photometry'
import {
  angleFromCamera, ASPECTS, BACKDROPS, constrainToGear, makeLight, meter, sceneDepthOfField, tooClose,
  type AspectId, type Light, type Prop, type Scene,
} from '../model'
import { PEOPLE, POSES } from '../people/catalog'
import { PROP_CATEGORIES, PROPS, prop as getProp } from '../props/catalog'
import { setInfo } from '../sets'
import { useStudio } from '../store'
import { cx, num, Readout, Section, Segmented, Slider, Swatches, Toggle } from './controls'

const meters = (value: number) => `${num(value, 2)} m`
const degrees = (value: number) => `${Math.round(value)}°`
const side = (angle: number) => (Math.abs(angle) < 3 ? 'dans l’axe' : `${Math.abs(Math.round(angle))}° ${angle < 0 ? 'gauche' : 'droite'}`)
const tierOrder = (Object.keys(TIERS) as Tier[]).sort((a, b) => TIERS[a].order - TIERS[b].order)

function useEdit() {
  const update = useStudio((state) => state.update)
  return (key: string, change: (scene: Scene) => Scene) => update(change, { coalesce: key })
}

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: React.ReactNode }) {
  return <label className="grid gap-1.5">
    <span className="text-[13px] text-soft">{label}</span>
    <select value={value} onChange={(event) => onChange(event.target.value)} className="h-9 rounded-lg border border-line bg-well px-2 text-[13px] text-ink outline-none focus:border-accent">{children}</select>
  </label>
}

function Spec({ items }: { items: [string, string][] }) {
  return <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-lg bg-well px-3 py-2.5">
    {items.map(([term, value]) => <div key={term} className="min-w-0"><dt className="text-[10px] uppercase tracking-[0.12em] text-mute">{term}</dt><dd className="truncate font-mono text-[12px] text-ink">{value}</dd></div>)}
  </dl>
}

/* ------------------------------------------------------------------ Lumière */

function LightInspector({ scene, light }: { scene: Scene; light: Light }) {
  const edit = useEdit()
  const free = useFreeTier()
  const update = useStudio((state) => state.update)
  const select = useStudio((state) => state.select)
  const patch = (key: string, changes: Partial<Light>) => edit(`${light.id}-${key}`, (current) => ({ ...current, lights: current.lights.map((item) => item.id === light.id ? { ...item, ...changes } : item) }))
  const gear = getDevice(light.device)
  const spec = MODIFIERS[light.modifier]
  const reading = meter(scene)
  const own = reading.readings.find((item) => item.id === light.id)
  const isKey = reading.keyId === light.id
  const minPower = 10 - gear.rangeStops
  const uselessInVideo = gear.kind === 'flash' && scene.settings.mode === 'video'

  const changeDevice = (id: string) => {
    const next = getDevice(id)
    const modifier = next.modifiers.includes(light.modifier) ? light.modifier : next.defaultModifier
    patch('device', {
      device: id,
      modifier,
      size: modifier === light.modifier ? light.size : MODIFIERS[modifier].defaultSize,
      kelvin: Math.max(next.kelvinMin, Math.min(next.kelvinMax, light.kelvin)),
      power: Math.max(10 - next.rangeStops, light.power),
      name: light.name,
    })
  }

  return <>
    <Section title="Source" aside={<Toggle label="Allumer la source" checked={light.enabled} onChange={(enabled) => patch('enabled', { enabled })} />}>
      <input value={light.name} maxLength={40} onChange={(event) => patch('name', { name: event.target.value })} aria-label="Nom de la source"
        className="h-9 rounded-lg border border-line bg-well px-3 text-[14px] text-ink outline-none focus:border-accent" />
      <div className="grid grid-cols-2 gap-2">
        <Readout label="Au sujet" value={light.enabled && own && own.exposure > 0 ? formatAperture(own.aperture) : '—'} tone={light.enabled && own && own.exposure > 0 ? 'default' : 'warn'} />
        <Readout label={isKey ? 'Rôle' : 'Sous la principale'} value={isKey ? 'Principale' : own?.belowKey != null ? `${formatStops(-own.belowKey)} IL` : '—'} />
      </div>
      {uselessInVideo && <p className="flex items-start gap-2 rounded-lg bg-amber-500/10 px-3 py-2 text-[12px] text-amber-200"><AlertTriangle size={14} className="mt-0.5 shrink-0" /> Un flash n’éclaire qu’un instant : il ne sert à rien en vidéo. Choisissez une lumière continue.</p>}
    </Section>
    <Section title="Appareil">
      <Select label="Modèle" value={light.device} onChange={changeDevice}>
        {(['flash', 'continuous'] as const).map((kind) => tierOrder.map((tier) => {
          const items = LIGHT_DEVICES.filter((item) => item.kind === kind && item.tier === tier)
          if (!items.length) return null
          return <optgroup key={`${kind}-${tier}`} label={`${kind === 'flash' ? 'Flash' : 'Lumière continue'} · ${TIERS[tier].label}`}>
            {items.map((item) => <option key={item.id} value={item.id} disabled={free && !FREE_TIERS.has(item.tier)}>{item.brand} {item.name}{free && !FREE_TIERS.has(item.tier) ? ' · élèves inscrits' : ''}</option>)}
          </optgroup>
        }))}
      </Select>
      <Spec items={gear.kind === 'flash'
        ? [['Type', 'Flash'], ['Énergie', `${gear.watts} Ws`], ['Nombre guide', `NG ${Math.round(gear.guideNumber ?? guideNumberFromWatts(gear.watts))}`], ['Plage', `${gear.rangeStops} IL`]]
        : [['Type', 'Continue'], ['Puissance', gear.watts ? `${gear.watts} W` : 'naturelle'], ['À 1 m', `≈ ${gear.luxAt1m?.toLocaleString('fr-FR')} lx`], ['Couleur', gear.kelvinMin === gear.kelvinMax ? `${gear.kelvinMin} K` : `${gear.kelvinMin}–${gear.kelvinMax} K`]]} />
      <p className="text-[12px] leading-relaxed text-mute">{gear.note}</p>
    </Section>
    <Section title="Modificateur">
      <div className="grid grid-cols-4 gap-1.5">
        {gear.modifiers.map((id) => <button key={id} type="button" title={MODIFIERS[id].label}
          onClick={() => patch('modifier', { modifier: id, size: MODIFIERS[id].defaultSize })}
          className={cx('grid h-12 place-items-center rounded-lg border text-center text-[10px] leading-tight transition-colors', light.modifier === id ? 'border-accent bg-accent/10 text-ink' : 'border-line bg-well text-mute hover:text-soft')}>
          <span className="font-mono text-[12px] font-semibold">{MODIFIERS[id].short}</span>
          <span className="px-0.5">{MODIFIERS[id].label.split(' ')[0]}</span>
        </button>)}
      </div>
      <p className="text-[12px] leading-relaxed text-mute">{spec.description}</p>
      {spec.maxSize - spec.minSize > 0.05 && <Slider label={spec.diffuse ? 'Taille de la surface' : 'Diamètre'} value={light.size} min={spec.minSize} max={spec.maxSize} step={0.01} format={meters} onChange={(size) => patch('size', { size })}
        hint={spec.diffuse ? 'Plus la source est grande par rapport au sujet, plus les ombres sont douces.' : undefined} />}
    </Section>
    <Section title="Puissance & couleur">
      <Slider label="Puissance" value={light.power} min={minPower} max={10} step={0.1} format={(value) => formatPower(gear, value)} onChange={(power) => patch('power', { power })}
        hint={gear.kind === 'flash' ? 'Chaque cran (1/1 → 1/2 → 1/4…) divise la lumière par deux : −1 IL.' : 'Gradateur : 50 % = −1 IL.'} />
      {gear.kelvinMax > gear.kelvinMin && <>
        <Slider label="Température" value={light.kelvin} min={gear.kelvinMin} max={gear.kelvinMax} step={100} format={(value) => `${value} K`} onChange={(kelvin) => patch('kelvin', { kelvin })} />
        <div className="h-1.5 rounded-full" style={{ background: `linear-gradient(90deg, ${kelvinToCss(gear.kelvinMin)}, ${kelvinToCss(gear.kelvinMax)})` }} />
      </>}
    </Section>
    <Section title="Placement" aside={<span className="font-mono text-[11px] text-mute">{side(angleFromCamera(scene, light))}</span>}>
      <Slider label="Angle autour du sujet" value={light.azimuth} min={-180} max={180} step={1} format={degrees} onChange={(azimuth) => patch('azimuth', { azimuth })} hint="0° = côté appareil · ±90° = de profil · ±180° = derrière le sujet." />
      <Slider label="Distance au sujet" value={light.distance} min={0.25} max={6} step={0.05} format={meters} onChange={(distance) => patch('distance', { distance })} />
      <Slider label="Hauteur" value={light.height} min={0.2} max={4.2} step={0.05} format={meters} onChange={(height) => patch('height', { height })} />
      <div className="grid gap-1.5">
        <span className="text-[13px] text-soft">Viser</span>
        <Segmented value={light.aim} onChange={(aim) => patch('aim', { aim })} options={[{ value: 'subject', label: 'Le sujet' }, { value: 'backdrop', label: 'Le fond' }]} />
      </div>
    </Section>
    <div className="flex gap-2 px-4 py-4">
      <button type="button" disabled={scene.lights.length >= 12} onClick={() => { const copy: Light = { ...light, id: makeLight().id, name: `${light.name} (copie)`, azimuth: ((light.azimuth + 205) % 360) - 180 }; update((current) => ({ ...current, lights: [...current.lights, copy] })); select(copy.id) }}
        className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-line text-[13px] text-soft hover:bg-raised"><Copy size={14} /> Dupliquer</button>
      <button type="button" onClick={() => { update((current) => ({ ...current, lights: current.lights.filter((item) => item.id !== light.id) })); select('') }}
        className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-rose-500/30 text-[13px] text-rose-300 hover:bg-rose-500/10"><Trash2 size={14} /> Supprimer</button>
    </div>
  </>
}

/* ------------------------------------------------------------------ Appareil */

function CameraInspector({ scene }: { scene: Scene }) {
  const edit = useEdit()
  const free = useFreeTier()
  const patch = (key: string, changes: Partial<Scene['camera']>) => edit(`camera-${key}`, (current) => constrainToGear({ ...current, camera: { ...current.camera, ...changes } }))
  const settings = (key: string, changes: Partial<Scene['settings']>) => edit(`settings-${key}`, (current) => ({ ...current, settings: { ...current.settings, ...changes } }))
  const cam = getBody(scene.camera.body)
  const optic = getLens(scene.camera.lens)
  const dof = sceneDepthOfField(scene)
  const close = tooClose(scene)
  const aspects = (Object.keys(ASPECTS) as AspectId[]).filter((id) => ASPECTS[id].video === (scene.settings.mode === 'video'))
  const zoom = optic.focalMax > optic.focalMin
  return <>
    <Section title="Boîtier">
      <Select label="Modèle" value={scene.camera.body} onChange={(body) => patch('body', { body })}>
        {tierOrder.map((tier) => <optgroup key={tier} label={TIERS[tier].label}>
          {BODIES.filter((item) => item.tier === tier).map((item) => <option key={item.id} value={item.id} disabled={free && !FREE_TIERS.has(item.tier)}>{item.brand} {item.name}{free && !FREE_TIERS.has(item.tier) ? ' · élèves inscrits' : ''}</option>)}
        </optgroup>)}
      </Select>
      <Spec items={[
        ['Capteur', SENSORS[cam.sensor].label], ['Définition', `${cam.megapixels} Mpx`],
        ['ISO', `${cam.isoMin}–${cam.isoMax.toLocaleString('fr-FR')}`], ['Synchro flash', cam.sync ? formatShutter(cam.sync) : 'non prévu'],
        ['Vidéo', cam.fps ? `jusqu’à ${Math.max(...cam.fps)} i/s` : 'non'], ['Bruit', cam.noise < 0.8 ? 'très faible' : cam.noise < 1.1 ? 'faible' : cam.noise < 1.5 ? 'moyen' : 'marqué'],
      ]} />
      <p className="text-[12px] leading-relaxed text-mute">{cam.note}</p>
    </Section>
    <Section title="Objectif">
      <Select label="Modèle" value={scene.camera.lens} onChange={(id) => { const next = getLens(id); patch('lens', { lens: id, focal: Math.max(next.focalMin, Math.min(next.focalMax, scene.camera.focal)) }) }}>
        {tierOrder.map((tier) => <optgroup key={tier} label={TIERS[tier].label}>
          {LENSES.filter((item) => item.tier === tier).map((item) => <option key={item.id} value={item.id} disabled={free && !FREE_TIERS.has(item.tier)}>{item.name}{free && !FREE_TIERS.has(item.tier) ? ' · élèves inscrits' : ''}</option>)}
        </optgroup>)}
      </Select>
      <p className="text-[12px] leading-relaxed text-mute">{optic.note} Ouverture max. à cette focale : f/{num(lensMaxAperture(optic, scene.camera.focal))} · mise au point dès {num(optic.minFocus, 2)} m.</p>
      {zoom && <Slider label="Focale" value={scene.camera.focal} min={optic.focalMin} max={optic.focalMax} step={1} format={(value) => `${value} mm`} onChange={(focal) => patch('focal', { focal })} />}
      <div className="grid gap-1.5">
        <span className="text-[13px] text-soft">Format</span>
        <Segmented size="sm" value={scene.settings.aspect} onChange={(aspect: AspectId) => settings('aspect', { aspect })} options={aspects.map((id) => ({ value: id, label: ASPECTS[id].label.split(' ')[0] }))} />
      </div>
    </Section>
    <Section title="Mise au point" aside={<button type="button" onClick={() => settings('focus-mode', { focusDistance: scene.settings.focusDistance === null ? Number(((dof.near + Math.min(dof.far, dof.near * 2)) / 2).toFixed(2)) : null })}
      className={cx('flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold', scene.settings.focusDistance === null ? 'bg-accent text-black' : 'bg-well text-soft')}><Crosshair size={12} /> Autofocus</button>}>
      {close && <p className="flex items-start gap-2 rounded-lg bg-rose-500/10 px-3 py-2 text-[12px] text-rose-200"><AlertTriangle size={14} className="mt-0.5 shrink-0" /> Trop près : cet objectif ne fait pas le point à moins de {num(optic.minFocus, 2)} m. Reculez ou prenez un objectif macro.</p>}
      {scene.settings.focusDistance !== null && <Slider label="Distance de netteté" value={scene.settings.focusDistance} min={0.2} max={10} step={0.01} format={meters} onChange={(focusDistance) => settings('focus', { focusDistance })} />}
      <div className="grid grid-cols-2 gap-2">
        <Readout label="Zone nette" value={dof.total === Infinity ? '∞' : dof.total < 0.1 ? `${num(dof.total * 100, 1)} cm` : `${Math.round(dof.total * 100)} cm`} tone={dof.total < 0.05 ? 'warn' : 'default'} />
        <Readout label="De … à" value={`${num(dof.near, 2)} – ${dof.far === Infinity ? '∞' : num(dof.far, 2)} m`} />
      </div>
    </Section>
    <Section title="Position">
      <Slider label="Angle autour du sujet" value={scene.camera.azimuth} min={-180} max={180} step={1} format={degrees} onChange={(azimuth) => patch('azimuth', { azimuth })} />
      <Slider label="Distance au sujet" value={scene.camera.distance} min={0.2} max={9} step={0.01} format={meters} onChange={(distance) => patch('distance', { distance })} />
      <Slider label="Hauteur de l’appareil" value={scene.camera.height} min={0.2} max={3} step={0.01} format={meters} onChange={(height) => patch('height', { height })} />
      <Slider label="Hauteur visée" value={scene.camera.aimHeight} min={0} max={2.2} step={0.01} format={meters} onChange={(aimHeight) => patch('aim', { aimHeight })} />
    </Section>
  </>
}

/* ------------------------------------------------------------------ Sujet */

function SubjectInspector({ scene }: { scene: Scene }) {
  const edit = useEdit()
  const patch = (key: string, changes: Partial<Scene['subject']>) => edit(`subject-${key}`, (current) => ({ ...current, subject: { ...current.subject, ...changes } }))
  const { subject } = scene
  const products = PROPS.filter((item) => item.product)
  return <>
    <Section title="Sujet">
      <Segmented value={subject.kind} onChange={(kind) => patch('kind', { kind })} options={[{ value: 'person', label: 'Personne' }, { value: 'product', label: 'Produit' }]} />
    </Section>
    {subject.kind === 'person' ? <>
      <Section title="Modèle">
        <div className="grid grid-cols-4 gap-1.5">
          {PEOPLE.map((item) => <button key={item.id} type="button" title={`${item.name} · ${item.description}`} onClick={() => patch('person', { person: item.id })}
            className={cx('overflow-hidden rounded-lg border-2 transition-colors', subject.person === item.id ? 'border-accent' : 'border-transparent hover:border-line')}>
            <img src={`/assets/people/${item.id}/thumb.jpg`} alt={item.name} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            <span className="block truncate bg-well px-1 py-0.5 text-[10px] text-soft">{item.name}</span>
          </button>)}
        </div>
      </Section>
      <Section title="Pose">
        <div className="grid grid-cols-2 gap-1.5">
          {POSES.map((pose) => <button key={pose.id} type="button" onClick={() => patch('pose', { pose: pose.id })}
            className={cx('min-h-9 rounded-lg border px-2 py-1.5 text-left text-[12px] leading-tight transition-colors', subject.pose === pose.id ? 'border-accent bg-accent/10 text-ink' : 'border-line bg-well text-soft hover:text-ink')}>{pose.label}</button>)}
        </div>
        <Slider label="Orientation" value={subject.facing} min={-180} max={180} step={1} format={degrees} onChange={(facing) => patch('facing', { facing })} hint="Tourner le sujet change la forme des ombres sans déplacer les lumières." />
      </Section>
    </> : <Section title="Produit">
      {PROP_CATEGORIES.filter((category) => products.some((item) => item.category === category)).map((category) => <div key={category} className="grid gap-1.5">
        <span className="text-[11px] uppercase tracking-[0.12em] text-mute">{category}</span>
        <div className="grid grid-cols-2 gap-1.5">
          {products.filter((item) => item.category === category).map((item) => <button key={item.id} type="button" onClick={() => patch('product', { product: item.id })}
            className={cx('min-h-9 rounded-lg border px-2 py-1.5 text-left text-[12px] leading-tight', subject.product === item.id ? 'border-accent bg-accent/10 text-ink' : 'border-line bg-well text-soft hover:text-ink')}>{item.label}</button>)}
        </div>
      </div>)}
      <Slider label="Posé à la hauteur" value={subject.elevation} min={0} max={1.5} step={0.01} format={meters} onChange={(elevation) => patch('elevation', { elevation })} hint={`Hauteur du plan de pose (table de packshot : ${num(getProp('studio-table').surface ?? 0.78, 2)} m).`} />
      <Slider label="Échelle" value={subject.productScale} min={0.5} max={3} step={0.05} format={(value) => `× ${num(value, 2)}`} onChange={(productScale) => patch('scale', { productScale })} />
      <Slider label="Orientation" value={subject.facing} min={-180} max={180} step={1} format={degrees} onChange={(facing) => patch('facing', { facing })} />
    </Section>}
    <Section title="Position sur le plateau">
      <Slider label="Gauche ↔ droite" value={subject.x} min={-3} max={3} step={0.01} format={meters} onChange={(x) => patch('x', { x })} />
      <Slider label="Avant ↔ arrière" value={subject.z} min={-2.4} max={3} step={0.01} format={meters} onChange={(z) => patch('z', { z })} hint="Éloigner le sujet du fond l’assombrit et le rend plus flou." />
    </Section>
  </>
}

/* ------------------------------------------------------------------ Objets */

function PropInspector({ scene, item }: { scene: Scene; item: Prop }) {
  const edit = useEdit()
  const update = useStudio((state) => state.update)
  const select = useStudio((state) => state.select)
  const patch = (key: string, changes: Partial<Prop>) => edit(`${item.id}-${key}`, (current) => ({ ...current, props: current.props.map((entry) => entry.id === item.id ? { ...entry, ...changes } : entry) }))
  const def = getProp(item.kind)
  const bounce = meter(scene).readings.find((entry) => entry.id === item.id)
  return <>
    <Section title={def.label}>
      {def.bounce && <>
        <div className="grid grid-cols-2 gap-2">
          <Readout label="Renvoi au sujet" value={bounce && bounce.exposure > 0 ? formatAperture(bounce.aperture) : 'aucun'} tone={bounce && bounce.exposure > 0 ? 'default' : 'warn'} />
          <Readout label="Sous la principale" value={bounce?.belowKey != null ? `${formatStops(-bounce.belowKey)} IL` : '—'} />
        </div>
        <p className="text-[12px] leading-relaxed text-mute">Le panneau s’oriente vers le sujet et renvoie la lumière des sources qui l’éclairent.</p>
      </>}
      <Slider label="Gauche ↔ droite" value={item.x} min={-4} max={4} step={0.01} format={meters} onChange={(x) => patch('x', { x })} />
      <Slider label="Avant ↔ arrière" value={item.z} min={-4} max={5} step={0.01} format={meters} onChange={(z) => patch('z', { z })} />
      <Slider label="Hauteur de pose" value={item.y} min={0} max={1.6} step={0.01} format={meters} onChange={(y) => patch('y', { y })} />
      {!def.bounce && <Slider label="Rotation" value={item.rotation} min={-180} max={180} step={1} format={degrees} onChange={(rotation) => patch('rotation', { rotation })} />}
      <Slider label="Échelle" value={item.scale} min={0.3} max={3} step={0.05} format={(value) => `× ${num(value, 2)}`} onChange={(scale) => patch('scale', { scale })} />
    </Section>
    <div className="px-4 py-4">
      <button type="button" onClick={() => { update((current) => ({ ...current, props: current.props.filter((entry) => entry.id !== item.id) })); select('') }}
        className="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-rose-500/30 text-[13px] text-rose-300 hover:bg-rose-500/10"><Trash2 size={14} /> Retirer du plateau</button>
    </div>
  </>
}

function SetInspector({ scene }: { scene: Scene }) {
  const edit = useEdit()
  const info = setInfo(scene.set)
  return <>
    <Section title="Décor">
      <div className="rounded-lg bg-well px-3 py-2.5"><div className="text-[14px] font-semibold text-ink">{info.name}</div><p className="mt-1 text-[12px] leading-relaxed text-mute">{info.summary}</p></div>
    </Section>
    <Section title={scene.set === 'cyclo' ? 'Fond' : scene.set === 'packshot' ? 'Papier de fond' : 'Murs'}>
      <Swatches label="Couleur" value={scene.backdrop} onChange={(backdrop) => edit('backdrop', (current) => ({ ...current, backdrop }))} colors={BACKDROPS} />
    </Section>
    <Section title="Lumière parasite">
      <Slider label="Lumière ambiante" value={scene.ambient} min={0} max={0.5} step={0.005} format={(value) => `${Math.round(value * 1000) / 10} %`} onChange={(ambient) => edit('ambient', (current) => ({ ...current, ambient }))}
        hint="Lampes pilotes, plafonnier, murs clairs : cette lumière continue débouche les ombres. Elle dépend de la vitesse, pas les flashs." />
    </Section>
    <Section title="Nom de la scène">
      <input value={scene.name} maxLength={60} onChange={(event) => edit('name', (current) => ({ ...current, name: event.target.value }))} aria-label="Nom de la scène"
        className="h-9 rounded-lg border border-line bg-well px-3 text-[14px] text-ink outline-none focus:border-accent" />
    </Section>
  </>
}

export function Inspector() {
  const scene = useStudio((state) => state.scene)
  const selection = useStudio((state) => state.selection)
  const light = scene.lights.find((item) => item.id === selection)
  const item = scene.props.find((entry) => entry.id === selection)
  const title = light ? light.name || 'Source' : item ? getProp(item.kind).label : selection === 'camera' ? `${getBody(scene.camera.body).brand} ${getBody(scene.camera.body).name}` : selection === 'subject' ? (scene.subject.kind === 'person' ? PEOPLE.find((p) => p.id === scene.subject.person)?.name ?? 'Modèle' : getProp(scene.subject.product).label) : setInfo(scene.set).name
  const kicker = light ? 'Lumière' : item ? 'Objet' : selection === 'camera' ? 'Appareil' : selection === 'subject' ? 'Sujet' : 'Décor'
  return <div className="flex h-full flex-col">
    <header className="border-b border-line px-4 py-3">
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{kicker}</div>
      <h2 className="truncate text-[17px] font-semibold text-ink">{title}</h2>
    </header>
    <div className="min-h-0 flex-1 overflow-y-auto">
      {light ? <LightInspector key={light.id} scene={scene} light={light} />
        : item ? <PropInspector key={item.id} scene={scene} item={item} />
        : selection === 'camera' ? <CameraInspector scene={scene} />
        : selection === 'subject' ? <SubjectInspector scene={scene} />
        : <SetInspector scene={scene} />}
    </div>
  </div>
}
