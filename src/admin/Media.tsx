// Emplacements médias des leçons : l'école colle un lien (YouTube, Vimeo, image, autre) ou le retire.
// Un emplacement vide n'affiche rien dans la leçon.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Check, Loader2, Search, Trash2 } from 'lucide-react'
import { api, ApiError } from '../account/api'
import { ErrorNote } from '../account/pages'
import { mediaKind } from '../courses/LessonBody'

interface Slot { slot: string; legende: string; courseId: string; courseTitle: string; lessonId: string; lessonTitle: string; url: string; updatedAt: number | null }

const KIND_LABEL = { youtube: 'Vidéo YouTube', vimeo: 'Vidéo Vimeo', image: 'Image', link: 'Lien' }

function SlotRow({ slot, onSaved }: { slot: Slot; onSaved: () => void }) {
  const [url, setUrl] = useState(slot.url)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const save = async (value: string) => {
    setBusy(true); setError(''); setSaved(false)
    try { await api('/api/admin/media', { body: { slot: slot.slot, url: value } }); setUrl(value); setSaved(true); onSaved() }
    catch (caught) { setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.') }
    finally { setBusy(false) }
  }
  const dirty = url.trim() !== slot.url
  return <li className="grid gap-2 rounded-xl bg-well px-4 py-3">
    <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
      <span className="font-medium text-ink">{slot.legende || slot.slot}</span>
      <span className="font-mono text-[11px] text-mute">{slot.slot}{slot.url && ` · ${KIND_LABEL[mediaKind(slot.url).kind]}`}</span>
    </div>
    <div className="flex flex-wrap gap-2">
      <input value={url} onChange={(event) => { setUrl(event.target.value); setSaved(false) }} placeholder="https://… (YouTube, Vimeo, image)" className="h-9 min-w-0 flex-1 rounded-lg border border-line bg-app px-3 text-[13px] text-ink outline-none focus:border-accent" />
      <button type="button" disabled={busy || !dirty} onClick={() => save(url.trim())} className="flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-[13px] font-semibold text-black disabled:opacity-40">{busy ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}Enregistrer</button>
      {slot.url && <button type="button" disabled={busy} onClick={() => save('')} className="grid h-9 w-9 place-items-center rounded-lg border border-line text-mute hover:text-rose-300" aria-label="Retirer le lien" title="Retirer le lien"><Trash2 size={14} /></button>}
    </div>
    {saved && <span className="text-[12px] text-emerald-300">Enregistré.</span>}
    {error && <ErrorNote>{error}</ErrorNote>}
  </li>
}

export function MediaAdmin() {
  const [slots, setSlots] = useState<Slot[] | null>(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [onlyEmpty, setOnlyEmpty] = useState(false)
  const load = useCallback(() => { api<{ slots: Slot[] }>('/api/admin/media').then((data) => setSlots(data.slots)).catch((caught) => setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.')) }, [])
  useEffect(load, [load])

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const shown = (slots ?? []).filter((slot) => (!onlyEmpty || !slot.url) && (!needle || `${slot.courseTitle} ${slot.lessonTitle} ${slot.legende}`.toLowerCase().includes(needle)))
    const map = new Map<string, Slot[]>()
    for (const slot of shown) map.set(`${slot.courseTitle} › ${slot.lessonTitle}`, [...(map.get(`${slot.courseTitle} › ${slot.lessonTitle}`) ?? []), slot])
    return [...map.entries()]
  }, [slots, query, onlyEmpty])

  if (error) return <ErrorNote>{error}</ErrorNote>
  if (!slots) return <Loader2 className="animate-spin text-mute" />
  const filled = slots.filter((slot) => slot.url).length
  return <div className="grid gap-5">
    <p className="max-w-3xl text-[14px] leading-relaxed text-soft">Chaque leçon peut prévoir des emplacements pour vos propres vidéos ou images. Collez un lien YouTube, Vimeo ou d’image : il apparaît dans la leçon. Un emplacement vide n’affiche rien. {filled} rempli{filled > 1 ? 's' : ''} sur {slots.length}.</p>
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-well px-3 text-mute"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Parcours, leçon ou description" className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none" /></label>
      <label className="flex items-center gap-2 text-[13px] text-soft"><input type="checkbox" checked={onlyEmpty} onChange={(event) => setOnlyEmpty(event.target.checked)} className="accent-[#f5b544]" /> Vides seulement</label>
    </div>
    {groups.map(([title, items]) => <section key={title} className="rounded-2xl border border-line bg-panel p-4">
      <h3 className="mb-3 text-[14px] font-semibold text-ink">{title}</h3>
      <ul className="grid gap-2">{items.map((slot) => <SlotRow key={slot.slot} slot={slot} onSaved={load} />)}</ul>
    </section>)}
    {!groups.length && <p className="text-[13px] text-mute">Aucun emplacement.</p>}
  </div>
}
