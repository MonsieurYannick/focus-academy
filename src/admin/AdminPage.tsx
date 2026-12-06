// Espace d'administration : absent des menus, et le serveur répond « introuvable » à tout compte non administrateur.
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { ArrowLeft, Copy, KeyRound, Loader2, RefreshCw, Search, Trash2 } from 'lucide-react'
import { api, ApiError } from '../account/api'
import { formatPrice, useAccount, type Access, type ManualPayment, type Price } from '../account/store'
import { ErrorNote, Field, SubmitButton } from '../account/pages'
import { COURSES, hasQuiz } from '../courses/catalog'
import { QUIZ_PASS } from '../courses/types'
import type { ProgressData } from '../courses/progress'
import { NotFoundPage } from '../site/NotFoundPage'
import { Certificates } from './Certificates'
import { MediaAdmin } from './Media'

interface Student {
  id: string; email: string; name: string; role: 'student' | 'admin'; access: Access
  created_at: number; last_seen_at: number | null
  lessons: number; missions: number; quizzes: number; quizzesPassed: number
}
interface Invite { code: string; note: string; created_at: number; used_at: number | null; used_by_email: string | null; used_by_name: string | null }
interface Payment { reference: string; provider?: string; amount: number; currency: string; status: string; created_at: number; paid_at: number | null; channel: string | null; note?: string | null; email?: string; name?: string }

const TOTAL_LESSONS = COURSES.filter((course) => course.status === 'available').reduce((sum, course) => sum + course.modules.reduce((n, module) => n + module.lessons.length, 0), 0)
const ACCESS: Record<Access, { label: string; tone: string }> = {
  none: { label: 'Sans accès', tone: 'bg-white/5 text-mute' },
  invited: { label: 'Invité', tone: 'bg-sky-400/15 text-sky-200' },
  paid: { label: 'Payé', tone: 'bg-emerald-400/15 text-emerald-300' },
  manual: { label: 'Accordé', tone: 'bg-violet-400/15 text-violet-200' },
}

const date = (value: number | null) => value ? new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
const dateTime = (value: number | null) => value ? new Date(value).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'
const errorText = (error: unknown) => error instanceof ApiError ? error.message : 'Erreur inattendue.'

function Badge({ access, role }: { access: Access; role?: string }) {
  if (role === 'admin') return <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">Admin</span>
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${ACCESS[access].tone}`}>{ACCESS[access].label}</span>
}

function Bar({ ratio }: { ratio: number }) {
  return <div className="h-1.5 w-full overflow-hidden rounded-full bg-well"><div className="h-full rounded-full bg-accent" style={{ width: `${Math.round(ratio * 100)}%` }} /></div>
}

// ---------- Élèves ----------

function Students({ onOpen }: { onOpen: (id: string) => void }) {
  const [students, setStudents] = useState<Student[] | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'access' | 'none'>('all')
  const [error, setError] = useState('')
  const load = useCallback(() => { api<{ students: Student[] }>('/api/admin/students').then((data) => setStudents(data.students)).catch((caught) => setError(errorText(caught))) }, [])
  useEffect(load, [load])

  const shown = useMemo(() => (students ?? []).filter((student) => {
    if (filter === 'access' && student.access === 'none' && student.role !== 'admin') return false
    if (filter === 'none' && (student.access !== 'none' || student.role === 'admin')) return false
    const needle = query.trim().toLowerCase()
    return !needle || student.name.toLowerCase().includes(needle) || student.email.includes(needle)
  }), [students, query, filter])

  if (error) return <ErrorNote>{error}</ErrorNote>
  if (!students) return <Loader2 className="animate-spin text-mute" />
  const withAccess = students.filter((student) => student.access !== 'none' && student.role !== 'admin').length
  return <div className="grid gap-5">
    <div className="grid gap-3 sm:grid-cols-3">
      <Stat label="Comptes" value={students.length} />
      <Stat label="Avec accès aux cours" value={withAccess} />
      <Stat label="Actifs cette semaine" value={students.filter((student) => student.last_seen_at && Date.now() - student.last_seen_at < 7 * 86_400_000).length} />
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-well px-3 text-mute"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nom ou e-mail" className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none" /></label>
      <select value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} className="h-10 rounded-xl border border-line bg-well px-3 text-[13px] text-soft">
        <option value="all">Tous</option><option value="access">Avec accès</option><option value="none">Sans accès</option>
      </select>
      <button type="button" onClick={load} className="grid h-10 w-10 place-items-center rounded-xl border border-line text-mute hover:text-ink" aria-label="Actualiser"><RefreshCw size={15} /></button>
    </div>
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[720px] text-left text-[13px]">
        <thead className="bg-panel text-[11px] uppercase tracking-[0.1em] text-mute"><tr>
          <th className="px-4 py-3 font-semibold">Élève</th><th className="px-4 py-3 font-semibold">Statut</th><th className="px-4 py-3 font-semibold">Leçons</th><th className="px-4 py-3 font-semibold">Quiz validés</th><th className="px-4 py-3 font-semibold">Missions</th><th className="px-4 py-3 font-semibold">Dernière visite</th>
        </tr></thead>
        <tbody>{shown.map((student) => <tr key={student.id} onClick={() => onOpen(student.id)} className="cursor-pointer border-t border-line hover:bg-raised">
          <td className="px-4 py-3"><div className="font-medium text-ink">{student.name}</div><div className="text-mute">{student.email}</div></td>
          <td className="px-4 py-3"><Badge access={student.access} role={student.role} /></td>
          <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="w-12 font-mono text-soft">{student.lessons}/{TOTAL_LESSONS}</span><div className="w-20"><Bar ratio={student.lessons / TOTAL_LESSONS} /></div></div></td>
          <td className="px-4 py-3 font-mono text-soft">{student.quizzesPassed}<span className="text-mute">/{student.quizzes}</span></td>
          <td className="px-4 py-3 font-mono text-soft">{student.missions}</td>
          <td className="px-4 py-3 text-mute">{dateTime(student.last_seen_at)}</td>
        </tr>)}</tbody>
      </table>
      {!shown.length && <p className="px-4 py-6 text-center text-[13px] text-mute">Aucun élève.</p>}
    </div>
  </div>
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return <div className="rounded-2xl border border-line bg-panel px-5 py-4"><div className="text-[12px] text-mute">{label}</div><div className="mt-1 text-[26px] font-semibold text-ink">{value}</div></div>
}

function StudentDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const me = useAccount((state) => state.user)
  const [data, setData] = useState<{ student: Student; progress: ProgressData; payments: Payment[]; invite: { code: string; note: string } | null } | null>(null)
  const [error, setError] = useState('')
  const [temporary, setTemporary] = useState('')
  const load = useCallback(() => { api<NonNullable<typeof data>>(`/api/admin/students/${id}`).then(setData).catch((caught) => setError(errorText(caught))) }, [id])
  useEffect(load, [load])
  if (error) return <ErrorNote>{error}</ErrorNote>
  if (!data) return <Loader2 className="animate-spin text-mute" />
  const { student, progress } = data
  const self = student.id === me?.id

  const setAccess = async (access: 'none' | 'manual') => {
    const label = access === 'manual' ? 'ouvrir l’accès aux cours de' : 'retirer l’accès aux cours de'
    if (!window.confirm(`Confirmer : ${label} ${student.name} ?`)) return
    try { await api(`/api/admin/students/${id}`, { body: { access } }); load() } catch (caught) { setError(errorText(caught)) }
  }
  const resetPassword = async () => {
    if (!window.confirm(`Créer un mot de passe provisoire pour ${student.name} ? L’ancien ne fonctionnera plus et l’élève sera déconnecté.`)) return
    try { setTemporary((await api<{ temporary: string }>(`/api/admin/students/${id}/password`, { body: {} })).temporary) } catch (caught) { setError(errorText(caught)) }
  }

  return <div className="grid gap-6">
    <button type="button" onClick={onBack} className="flex w-fit items-center gap-1.5 text-[13px] text-mute hover:text-ink"><ArrowLeft size={14} /> Tous les élèves</button>
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-[24px] font-semibold text-ink">{student.name}</h2>
        <div className="mt-1 text-[14px] text-mute">{student.email} · inscrit le {date(student.created_at)} · vu {dateTime(student.last_seen_at)}</div>
        <div className="mt-2 flex items-center gap-2"><Badge access={student.access} role={student.role} />{data.invite && <span className="text-[12px] text-mute">code {data.invite.code}{data.invite.note ? ` (${data.invite.note})` : ''}</span>}</div>
      </div>
      {!self && student.role !== 'admin' && <div className="flex flex-wrap gap-2">
        {student.access === 'none'
          ? <button type="button" onClick={() => setAccess('manual')} className="h-9 rounded-xl bg-accent px-4 text-[13px] font-semibold text-black">Ouvrir l’accès</button>
          : <button type="button" onClick={() => setAccess('none')} className="h-9 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-rose-300">Retirer l’accès</button>}
        <button type="button" onClick={resetPassword} className="flex h-9 items-center gap-1.5 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-ink"><KeyRound size={14} /> Mot de passe provisoire</button>
      </div>}
    </div>
    {temporary && <div className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-[14px] text-ink">Mot de passe provisoire : <code className="font-mono text-[16px] font-semibold">{temporary}</code> — transmets-le à l’élève. Il ne sera plus affiché ; l’élève devra le changer à sa prochaine connexion.</div>}

    {COURSES.filter((course) => course.status === 'available').map((course) => {
      const lessons = course.modules.flatMap((module) => module.lessons)
      const done = lessons.filter((lesson) => progress.lessons[`${course.id}/${lesson.id}`]).length
      return <section key={course.id} className="rounded-2xl border border-line bg-panel p-5">
        <div className="flex items-baseline justify-between gap-3"><h3 className="text-[16px] font-semibold text-ink">{course.title}</h3><span className="font-mono text-[13px] text-soft">{done}/{lessons.length} leçons</span></div>
        <div className="mt-2"><Bar ratio={lessons.length ? done / lessons.length : 0} /></div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {course.modules.map((module) => {
            const quiz = progress.quizzes[`${course.id}/${module.id}`]
            const moduleDone = module.lessons.filter((lesson) => progress.lessons[`${course.id}/${lesson.id}`]).length
            return <div key={module.id} className="rounded-xl bg-well px-3 py-2.5">
              <div className="text-[13px] font-medium text-ink">{module.title}</div>
              <div className="mt-1 flex flex-wrap gap-3 text-[12px] text-mute">
                <span>{moduleDone}/{module.lessons.length} leçons</span>
                {hasQuiz(course, module) && <span className={quiz && quiz.score / quiz.total >= QUIZ_PASS ? 'text-emerald-300' : ''}>Quiz : {quiz ? `${quiz.score}/${quiz.total} (${dateTime(quiz.at)})` : 'pas fait'}</span>}
              </div>
            </div>
          })}
        </div>
      </section>
    })}

    <section className="rounded-2xl border border-line bg-panel p-5">
      <h3 className="text-[16px] font-semibold text-ink">Studio 3D</h3>
      <p className="mt-2 text-[13px] text-soft">{Object.keys(progress.missions).length ? `Missions réussies : ${Object.keys(progress.missions).join(', ')}` : 'Aucune mission réussie.'}</p>
      <p className="mt-1 text-[13px] text-mute">Dernière leçon ouverte : {progress.last ? `${progress.last.course} / ${progress.last.lesson}` : '—'}</p>
    </section>

    {data.payments.length > 0 && <section className="rounded-2xl border border-line bg-panel p-5">
      <h3 className="text-[16px] font-semibold text-ink">Paiements</h3>
      <PaymentTable payments={data.payments} />
    </section>}
  </div>
}

// ---------- Codes d'invitation ----------

function Invites() {
  const [invites, setInvites] = useState<Invite[] | null>(null)
  const [count, setCount] = useState('5')
  const [note, setNote] = useState('')
  const [fresh, setFresh] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const load = useCallback(() => { api<{ invites: Invite[] }>('/api/admin/invites').then((data) => setInvites(data.invites)).catch((caught) => setError(errorText(caught))) }, [])
  useEffect(load, [load])

  const create = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError('')
    try { setFresh((await api<{ codes: string[] }>('/api/admin/invites', { body: { count: Number(count), note } })).codes); load() } catch (caught) { setError(errorText(caught)) } finally { setBusy(false) }
  }
  const remove = async (code: string) => {
    if (!window.confirm(`Supprimer le code ${code} ? Il ne pourra plus être utilisé.`)) return
    try { await api(`/api/admin/invites/${code}`, { method: 'DELETE' }); load() } catch (caught) { setError(errorText(caught)) }
  }
  const signupLink = (code: string) => `${window.location.origin}/inscription?code=${code}`

  return <div className="grid gap-6">
    <form onSubmit={create} className="grid gap-4 rounded-2xl border border-line bg-panel p-5 sm:grid-cols-[120px_1fr_auto] sm:items-end">
      <Field label="Nombre" type="number" min={1} max={50} value={count} onChange={(event) => setCount(event.target.value)} />
      <Field label="Note (classe, promo…)" value={note} maxLength={120} onChange={(event) => setNote(event.target.value)} placeholder="Promo janvier 2027" />
      <SubmitButton busy={busy}>Créer les codes</SubmitButton>
    </form>
    <ErrorNote>{error}</ErrorNote>
    {fresh.length > 0 && <div className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-5">
      <div className="flex items-center justify-between gap-3"><h3 className="text-[15px] font-semibold text-ink">{fresh.length} nouveau{fresh.length > 1 ? 'x' : ''} code{fresh.length > 1 ? 's' : ''}</h3>
        <button type="button" onClick={() => navigator.clipboard?.writeText(fresh.map(signupLink).join('\n'))} className="flex items-center gap-1.5 text-[13px] font-semibold text-accent"><Copy size={14} /> Copier les liens d’inscription</button></div>
      <p className="mt-1 text-[12px] text-mute">Un code par élève : chacun ne sert qu’une fois. Le lien d’inscription remplit le code automatiquement.</p>
      <div className="mt-3 flex flex-wrap gap-2">{fresh.map((code) => <code key={code} className="rounded-lg bg-well px-2.5 py-1 font-mono text-[14px] text-ink">{code}</code>)}</div>
    </div>}
    {!invites ? <Loader2 className="animate-spin text-mute" /> : <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[620px] text-left text-[13px]">
        <thead className="bg-panel text-[11px] uppercase tracking-[0.1em] text-mute"><tr><th className="px-4 py-3 font-semibold">Code</th><th className="px-4 py-3 font-semibold">Note</th><th className="px-4 py-3 font-semibold">Créé</th><th className="px-4 py-3 font-semibold">Utilisé par</th><th /></tr></thead>
        <tbody>{invites.map((invite) => <tr key={invite.code} className="border-t border-line">
          <td className="px-4 py-2.5 font-mono text-ink">{invite.code}</td>
          <td className="px-4 py-2.5 text-soft">{invite.note || '—'}</td>
          <td className="px-4 py-2.5 text-mute">{date(invite.created_at)}</td>
          <td className="px-4 py-2.5">{invite.used_at ? <span className="text-soft">{invite.used_by_name ?? 'compte supprimé'} <span className="text-mute">· {date(invite.used_at)}</span></span> : <span className="text-emerald-300">Libre</span>}</td>
          <td className="px-4 py-2.5 text-right">{!invite.used_at && <span className="flex justify-end gap-1">
            <button type="button" onClick={() => navigator.clipboard?.writeText(signupLink(invite.code))} className="grid h-8 w-8 place-items-center rounded-lg text-mute hover:text-ink" aria-label="Copier le lien d’inscription" title="Copier le lien d’inscription"><Copy size={14} /></button>
            <button type="button" onClick={() => remove(invite.code)} className="grid h-8 w-8 place-items-center rounded-lg text-mute hover:text-rose-300" aria-label="Supprimer le code" title="Supprimer le code"><Trash2 size={14} /></button>
          </span>}</td>
        </tr>)}</tbody>
      </table>
      {!invites.length && <p className="px-4 py-6 text-center text-[13px] text-mute">Aucun code pour l’instant.</p>}
    </div>}
  </div>
}

// ---------- Paiements ----------

const PROVIDER: Record<string, string> = { wave: 'Wave (déclaré)', virement: 'Virement (déclaré)', paystack: 'Paystack' }
const STATUS: Record<string, string> = { success: 'text-emerald-300', pending: 'text-amber-300', failed: 'text-rose-300' }
const STATUS_LABEL: Record<string, string> = { success: 'Réussi', pending: 'En attente', failed: 'Échoué' }

function PaymentTable({ payments, withUser }: { payments: Payment[]; withUser?: boolean }) {
  return <div className="mt-3 overflow-x-auto">
    <table className="w-full min-w-[560px] text-left text-[13px]">
      <thead className="text-[11px] uppercase tracking-[0.1em] text-mute"><tr>{withUser && <th className="py-2 pr-4 font-semibold">Élève</th>}<th className="py-2 pr-4 font-semibold">Montant</th><th className="py-2 pr-4 font-semibold">Statut</th><th className="py-2 pr-4 font-semibold">Moyen</th><th className="py-2 pr-4 font-semibold">Date</th><th className="py-2 font-semibold">Référence</th></tr></thead>
      <tbody>{payments.map((payment) => <tr key={payment.reference} className="border-t border-line">
        {withUser && <td className="py-2.5 pr-4"><div className="text-ink">{payment.name}</div><div className="text-mute">{payment.email}</div></td>}
        <td className="py-2.5 pr-4 font-mono text-ink">{formatPrice(payment)}</td>
        <td className={`py-2.5 pr-4 font-semibold ${STATUS[payment.status] ?? 'text-mute'}`}>{STATUS_LABEL[payment.status] ?? payment.status}</td>
        <td className="py-2.5 pr-4 text-soft">{PROVIDER[payment.provider ?? ''] ?? payment.channel ?? '—'}{payment.note && <div className="max-w-[220px] truncate text-[11px] text-mute" title={payment.note}>{payment.note}</div>}</td>
        <td className="py-2.5 pr-4 text-mute">{dateTime(payment.paid_at ?? payment.created_at)}</td>
        <td className="py-2.5 font-mono text-[11px] text-mute">{payment.reference}</td>
      </tr>)}</tbody>
    </table>
  </div>
}

function Payments() {
  const [payments, setPayments] = useState<Payment[] | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(() => { api<{ payments: Payment[] }>('/api/admin/payments').then((data) => setPayments(data.payments)).catch((caught) => setError(errorText(caught))) }, [])
  useEffect(load, [load])
  const review = async (payment: Payment, decision: 'accept' | 'reject') => {
    const what = decision === 'accept' ? `Confirmer la réception de ${formatPrice(payment)} de ${payment.name} et ouvrir son accès ?` : `Refuser la déclaration de ${payment.name} ? Son accès restera fermé.`
    if (!window.confirm(what)) return
    try { await api(`/api/admin/payments/${payment.reference}`, { body: { decision } }); load() } catch (caught) { setError(errorText(caught)) }
  }
  if (error) return <ErrorNote>{error}</ErrorNote>
  if (!payments) return <Loader2 className="animate-spin text-mute" />
  const toReview = payments.filter((payment) => payment.status === 'pending' && (payment.provider === 'wave' || payment.provider === 'virement'))
  const success = payments.filter((payment) => payment.status === 'success')
  const total = success.reduce((sum, payment) => sum + payment.amount, 0)
  return <div className="grid gap-5">
    <div className="grid gap-3 sm:grid-cols-2">
      <Stat label="Paiements réussis" value={success.length} />
      <Stat label="Encaissé (avant frais du prestataire)" value={formatPrice({ amount: total, currency: success[0]?.currency ?? 'XOF' })} />
    </div>
    {toReview.length > 0 && <section className="rounded-2xl border border-sky-400/40 bg-sky-400/[0.05] p-5">
      <h3 className="text-[16px] font-semibold text-ink">À vérifier ({toReview.length})</h3>
      <p className="mt-1 text-[13px] text-mute">Vérifiez la réception sur votre compte Wave ou bancaire avant de valider : la validation ouvre l’accès.</p>
      <ul className="mt-4 grid gap-2">{toReview.map((payment) => <li key={payment.reference} className="flex flex-wrap items-center gap-3 rounded-xl bg-well px-4 py-3">
        <div className="min-w-0 flex-1 text-[13px]"><div className="font-medium text-ink">{payment.name} <span className="font-normal text-mute">· {payment.email}</span></div>
          <div className="text-soft">{PROVIDER[payment.provider ?? '']} · {formatPrice(payment)} · {dateTime(payment.created_at)} · <span className="text-ink">{payment.note}</span></div></div>
        <button type="button" onClick={() => review(payment, 'accept')} className="h-9 rounded-xl bg-accent px-4 text-[13px] font-semibold text-black">Valider</button>
        <button type="button" onClick={() => review(payment, 'reject')} className="h-9 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-rose-300">Refuser</button>
      </li>)}</ul>
    </section>}
    <div className="rounded-2xl border border-line bg-panel p-5">{payments.length ? <PaymentTable payments={payments} withUser /> : <p className="text-[13px] text-mute">Aucun paiement pour l’instant.</p>}</div>
  </div>
}

// ---------- Réglages ----------

function Settings() {
  const [settings, setSettings] = useState<{ price: Price | null; paymentsReady: boolean; manual: ManualPayment } | null>(null)
  const [price, setPrice] = useState('')
  const [manual, setManual] = useState({ wave: '', bank: '', contact: '' })
  const [manualSaved, setManualSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const refresh = useAccount((state) => state.refresh)
  useEffect(() => { api<NonNullable<typeof settings>>('/api/admin/settings').then((data) => { setSettings(data); setPrice(data.price ? String(data.price.amount) : ''); setManual({ wave: data.manual.wave ?? '', bank: data.manual.bank ?? '', contact: data.manual.contact ?? '' }) }).catch((caught) => setError(errorText(caught))) }, [])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError(''); setSaved(false)
    try { const data = await api<{ price: Price }>('/api/admin/settings', { body: { price: Number(price) } }); setSettings((current) => current && { ...current, price: data.price }); setSaved(true); refresh() } catch (caught) { setError(errorText(caught)) } finally { setBusy(false) }
  }

  const saveManual = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError(''); setManualSaved(false)
    try { const data = await api<NonNullable<typeof settings>>('/api/admin/settings', { body: manual }); setSettings(data); setManualSaved(true); refresh() } catch (caught) { setError(errorText(caught)) } finally { setBusy(false) }
  }

  if (!settings) return error ? <ErrorNote>{error}</ErrorNote> : <Loader2 className="animate-spin text-mute" />
  return <div className="grid max-w-xl gap-6">
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-line bg-panel p-5">
      <h3 className="text-[16px] font-semibold text-ink">Prix de l’accès complet</h3>
      <Field label="Montant en FCFA (paiement unique)" type="number" min={100} step={1} required value={price} onChange={(event) => setPrice(event.target.value)} hint={settings.price ? `Prix actuel : ${formatPrice(settings.price)}` : 'Aucun prix fixé : le paiement reste fermé.'} />
      <ErrorNote>{error}</ErrorNote>
      {saved && <p className="text-[13px] text-emerald-300">Prix enregistré.</p>}
      <SubmitButton busy={busy}>Enregistrer</SubmitButton>
    </form>
    <form onSubmit={saveManual} className="grid gap-4 rounded-2xl border border-line bg-panel p-5">
      <h3 className="text-[16px] font-semibold text-ink">Paiement par Wave et virement</h3>
      <p className="text-[13px] leading-relaxed text-mute">L’élève paie, puis déclare son paiement ; vous validez dans « Paiements » après avoir vérifié la réception. Laisser un champ vide le masque.</p>
      <Field label="Lien de paiement Wave" type="url" placeholder="https://…" value={manual.wave} onChange={(event) => setManual({ ...manual, wave: event.target.value })} />
      <label className="grid gap-1.5">
        <span className="text-[13px] font-medium text-soft">Coordonnées bancaires (RIB) affichées aux élèves</span>
        <textarea rows={4} maxLength={600} value={manual.bank} onChange={(event) => setManual({ ...manual, bank: event.target.value })} placeholder={'Titulaire :\nBanque :\nRIB / IBAN :'} className="rounded-xl border border-line bg-well px-3.5 py-2.5 font-mono text-[13px] text-ink outline-none focus:border-accent" />
      </label>
      <Field label="Contact pour le paiement (WhatsApp, téléphone, e-mail)" maxLength={160} value={manual.contact} onChange={(event) => setManual({ ...manual, contact: event.target.value })} />
      {manualSaved && <p className="text-[13px] text-emerald-300">Enregistré.</p>}
      <SubmitButton busy={busy}>Enregistrer</SubmitButton>
    </form>
    <div className="rounded-2xl border border-line bg-panel p-5 text-[14px] leading-relaxed text-soft">
      <h3 className="text-[16px] font-semibold text-ink">Paiement en ligne automatique (Paystack)</h3>
      <p className="mt-2">{settings.paymentsReady ? 'La clé Paystack est configurée.' : 'La clé Paystack n’est pas encore configurée : le bouton de paiement est désactivé pour les élèves.'}</p>
    </div>
  </div>
}

// ---------- Page ----------

const TABS = [
  { id: 'eleves', label: 'Élèves' },
  { id: 'codes', label: 'Codes d’invitation' },
  { id: 'paiements', label: 'Paiements' },
  { id: 'certificats', label: 'Certificats' },
  { id: 'medias', label: 'Médias des cours' },
  { id: 'reglages', label: 'Réglages' },
] as const

export function AdminPage() {
  const { status, user } = useAccount()
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('eleves')
  const [student, setStudent] = useState<string | null>(null)
  if (status === 'loading') return <div className="grid min-h-[50vh] place-items-center text-mute"><Loader2 className="animate-spin" /></div>
  // Pour tout autre visiteur, la page n'existe pas.
  if (user?.role !== 'admin') return <NotFoundPage />
  return <div className="mx-auto max-w-6xl px-5 py-10">
    <h1 className="text-[30px] font-semibold tracking-tight text-ink">Administration</h1>
    <nav className="mt-6 flex flex-wrap gap-1 border-b border-line" aria-label="Sections">
      {TABS.map((item) => <button key={item.id} type="button" onClick={() => { setTab(item.id); setStudent(null) }}
        className={`-mb-px border-b-2 px-4 py-2.5 text-[14px] font-medium transition-colors ${tab === item.id ? 'border-accent text-ink' : 'border-transparent text-mute hover:text-soft'}`}>{item.label}</button>)}
    </nav>
    <div className="mt-8">
      {tab === 'eleves' && (student ? <StudentDetail id={student} onBack={() => setStudent(null)} /> : <Students onOpen={setStudent} />)}
      {tab === 'codes' && <Invites />}
      {tab === 'paiements' && <Payments />}
      {tab === 'certificats' && <Certificates />}
      {tab === 'medias' && <MediaAdmin />}
      {tab === 'reglages' && <Settings />}
    </div>
  </div>
}
