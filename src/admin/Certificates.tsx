// Administration des certificats : valider le projet final, délivrer, refuser ou retirer.
import { useCallback, useEffect, useState } from 'react'
import { ExternalLink, Loader2, RefreshCw } from 'lucide-react'
import { api, ApiError } from '../account/api'
import { ErrorNote } from '../account/pages'
import { STATUS_LABEL, type Certificate } from '../account/certificates'

type Row = Certificate & { email: string; accountName: string }

const date = (value: number | null) => value ? new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
const errorText = (error: unknown) => error instanceof ApiError ? error.message : 'Erreur inattendue.'

function Request({ row, onDone }: { row: Row; onDone: () => void }) {
  const [note, setNote] = useState(row.adminNote)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const decide = async (decision: 'issue' | 'refuse' | 'revoke') => {
    if (decision === 'revoke' && !window.confirm(`Retirer le certificat de ${row.studentName} ? La page de vérification indiquera qu’il n’est plus valable.`)) return
    setBusy(decision); setError('')
    try { await api(`/api/admin/certificates/${row.code}`, { body: { decision, note } }); onDone() } catch (caught) { setError(errorText(caught)) } finally { setBusy('') }
  }
  return <article className="rounded-2xl border border-line bg-panel p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <div className="text-[16px] font-semibold text-ink">{row.studentName}</div>
        <div className="text-[13px] text-mute">Compte : {row.accountName} · {row.email}</div>
        <div className="mt-1 text-[13px] text-soft">{row.courseTitle} · demandé le {date(row.requestedAt)}</div>
      </div>
      <span className="rounded-full bg-white/5 px-3 py-1 text-[12px] font-semibold text-soft">{STATUS_LABEL[row.status]}</span>
    </div>
    {row.projectUrl && <a href={row.projectUrl} target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center gap-1.5 break-all text-[13px] font-semibold text-accent">Ouvrir le projet <ExternalLink size={13} /></a>}
    {row.projectNote && <p className="mt-2 whitespace-pre-line rounded-xl bg-well px-4 py-3 text-[13px] text-soft">{row.projectNote}</p>}
    {(row.status === 'requested' || row.status === 'issued') && <div className="mt-4 grid gap-3">
      <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={2} maxLength={1000} placeholder={row.status === 'requested' ? 'Commentaire pour l’élève (obligatoire en cas de refus)' : 'Motif du retrait'}
        className="rounded-xl border border-line bg-well px-3.5 py-2.5 text-[13px] text-ink outline-none placeholder:text-mute focus:border-accent" />
      <ErrorNote>{error}</ErrorNote>
      <div className="flex flex-wrap gap-2">
        {row.status === 'requested' && <>
          <button type="button" disabled={!!busy} onClick={() => decide('issue')} className="flex h-10 items-center gap-2 rounded-xl bg-emerald-500 px-4 text-[14px] font-semibold text-black disabled:opacity-50">{busy === 'issue' && <Loader2 size={15} className="animate-spin" />}Valider et délivrer</button>
          <button type="button" disabled={!!busy} onClick={() => decide('refuse')} className="flex h-10 items-center gap-2 rounded-xl border border-rose-400/50 px-4 text-[14px] font-semibold text-rose-200 disabled:opacity-50">{busy === 'refuse' && <Loader2 size={15} className="animate-spin" />}Demander des corrections</button>
        </>}
        {row.status === 'issued' && <>
          <a href={`/certificat/${row.code}`} target="_blank" rel="noreferrer" className="flex h-10 items-center rounded-xl border border-line px-4 text-[14px] font-semibold text-soft">Voir le certificat</a>
          <button type="button" disabled={!!busy} onClick={() => decide('revoke')} className="flex h-10 items-center gap-2 rounded-xl border border-rose-400/50 px-4 text-[14px] font-semibold text-rose-200 disabled:opacity-50">{busy === 'revoke' && <Loader2 size={15} className="animate-spin" />}Retirer</button>
        </>}
      </div>
    </div>}
    {row.status !== 'requested' && row.adminNote && <p className="mt-3 text-[12px] text-mute">Note : {row.adminNote}</p>}
  </article>
}

export function Certificates() {
  const [rows, setRows] = useState<Row[] | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(() => { api<{ certificates: Row[] }>('/api/admin/certificates').then((data) => setRows(data.certificates)).catch((caught) => setError(errorText(caught))) }, [])
  useEffect(load, [load])
  if (error) return <ErrorNote>{error}</ErrorNote>
  if (!rows) return <Loader2 className="animate-spin text-mute" />
  const pending = rows.filter((row) => row.status === 'requested')
  const others = rows.filter((row) => row.status !== 'requested')
  return <div className="grid gap-6">
    <div className="flex items-center justify-between gap-3">
      <p className="text-[14px] text-mute">Un certificat se demande quand l’élève a lu toutes les leçons et réussi tous les quiz d’un parcours. Vous validez son projet final avant de le délivrer.</p>
      <button type="button" onClick={load} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-mute hover:text-ink" aria-label="Actualiser"><RefreshCw size={15} /></button>
    </div>
    <section className="grid gap-3"><h2 className="text-[18px] font-semibold text-ink">À valider ({pending.length})</h2>
      {pending.length ? pending.map((row) => <Request key={row.code} row={row} onDone={load} />) : <p className="text-[13px] text-mute">Aucune demande en attente.</p>}
    </section>
    <section className="grid gap-3"><h2 className="text-[18px] font-semibold text-ink">Historique</h2>
      {others.length ? others.map((row) => <Request key={row.code} row={row} onDone={load} />) : <p className="text-[13px] text-mute">Aucun certificat traité pour l’instant.</p>}
    </section>
  </div>
}
