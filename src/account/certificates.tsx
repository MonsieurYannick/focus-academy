// Certificats : page de l'élève (demande) et page publique imprimable (vérification).
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Award, CheckCircle2, Clock, Loader2, Printer, XCircle } from 'lucide-react'
import { api, ApiError } from './api'
import { useAccount } from './store'
import { ErrorNote, Field, SubmitButton } from './pages'

export type CertificateStatus = 'requested' | 'issued' | 'refused' | 'revoked'

export interface Certificate {
  code: string; courseId: string; courseTitle: string; hours: number; studentName: string; status: CertificateStatus
  projectUrl: string; projectNote: string; adminNote: string; requestedAt: number; decidedAt: number | null
}

interface CourseCertificate {
  courseId: string; courseTitle: string; hours: number
  eligibility: { lessonsDone: number; lessonsTotal: number; quizzesPassed: number; quizzesTotal: number; eligible: boolean }
  certificate: Certificate | null
}

const longDate = (value: number | null) => value ? new Date(value).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
const errorText = (error: unknown) => error instanceof ApiError ? error.message : 'Erreur inattendue.'

export const STATUS_LABEL: Record<CertificateStatus, string> = {
  requested: 'Projet en cours de validation',
  issued: 'Certificat délivré',
  refused: 'Projet à reprendre',
  revoked: 'Certificat retiré',
}

function RequestForm({ course, onDone }: { course: CourseCertificate; onDone: () => void }) {
  const accountName = useAccount((state) => state.user?.name ?? '')
  const previous = course.certificate
  const [studentName, setStudentName] = useState(previous?.studentName ?? accountName)
  const [projectUrl, setProjectUrl] = useState(previous?.projectUrl ?? '')
  const [projectNote, setProjectNote] = useState(previous?.projectNote ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError('')
    try {
      await api(`/api/certificates/${course.courseId}`, { body: { studentName, projectUrl, projectNote } })
      onDone()
    } catch (caught) { setError(errorText(caught)) } finally { setBusy(false) }
  }
  return <form onSubmit={submit} className="mt-4 grid gap-3">
    <Field label="Nom complet à imprimer sur le certificat" value={studentName} onChange={(event) => setStudentName(event.target.value)} maxLength={100} required hint="Vérifiez l’orthographe : il sera imprimé tel quel." />
    <Field label="Lien vers votre projet final (https://…)" value={projectUrl} onChange={(event) => setProjectUrl(event.target.value)} maxLength={500} placeholder="Dossier partagé, galerie, vidéo en ligne…" />
    <label className="grid gap-1.5">
      <span className="text-[13px] font-medium text-soft">Présentation du projet</span>
      <textarea value={projectNote} onChange={(event) => setProjectNote(event.target.value)} maxLength={2000} rows={4}
        className="rounded-xl border border-line bg-well px-3.5 py-2.5 text-[14px] text-ink outline-none placeholder:text-mute focus:border-accent"
        placeholder="Ce que vous avez réalisé, vos choix, ce que vous avez appris." />
    </label>
    <ErrorNote>{error}</ErrorNote>
    <div><SubmitButton busy={busy}>{previous ? 'Renvoyer mon projet' : 'Demander mon certificat'}</SubmitButton></div>
  </form>
}

function CourseCard({ course, onChange }: { course: CourseCertificate; onChange: () => void }) {
  const { eligibility, certificate } = course
  const [open, setOpen] = useState(false)
  const status = certificate?.status
  const canRequest = eligibility.eligible && (!certificate || status === 'refused' || status === 'requested')
  return <section className="rounded-2xl border border-line bg-panel p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-[17px] font-semibold text-ink">{course.courseTitle}</h2>
        <p className="mt-1 text-[13px] text-mute">{eligibility.lessonsDone}/{eligibility.lessonsTotal} leçons · {eligibility.quizzesPassed}/{eligibility.quizzesTotal} quiz réussis · {course.hours} h</p>
      </div>
      {status && <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${status === 'issued' ? 'bg-emerald-400/15 text-emerald-300' : status === 'requested' ? 'bg-sky-400/15 text-sky-200' : 'bg-rose-400/15 text-rose-200'}`}>
        {status === 'issued' ? <Award size={14} /> : status === 'requested' ? <Clock size={14} /> : <XCircle size={14} />}{STATUS_LABEL[status]}
      </span>}
    </div>
    {status === 'issued' && certificate && <div className="mt-4 flex flex-wrap items-center gap-3">
      <Link to={`/certificat/${certificate.code}`} className="flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-[14px] font-semibold text-black"><Award size={16} /> Voir et imprimer mon certificat</Link>
      <span className="font-mono text-[12px] text-mute">Code : {certificate.code}</span>
    </div>}
    {status === 'refused' && certificate?.adminNote && <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-400/[0.06] px-4 py-3 text-[13px] text-soft"><strong className="text-ink">Retour de l’école :</strong> {certificate.adminNote}</p>}
    {status === 'requested' && <p className="mt-4 text-[13px] text-mute">Votre projet a été envoyé le {longDate(certificate!.requestedAt)}. L’école le valide avant de délivrer le certificat.</p>}
    {!eligibility.eligible && !status && <p className="mt-4 flex items-center gap-2 text-[13px] text-mute"><CheckCircle2 size={14} /> Terminez toutes les leçons et réussissez tous les quiz pour demander le certificat.</p>}
    {canRequest && (open ? <RequestForm course={course} onDone={() => { setOpen(false); onChange() }} />
      : <button type="button" onClick={() => setOpen(true)} className="mt-4 h-10 rounded-xl border border-accent/50 px-4 text-[14px] font-semibold text-accent hover:bg-accent/10">{status === 'refused' ? 'Renvoyer mon projet' : status === 'requested' ? 'Modifier ma demande' : 'Demander mon certificat'}</button>)}
  </section>
}

export function CertificatesPage() {
  const [courses, setCourses] = useState<CourseCertificate[] | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(() => { api<{ courses: CourseCertificate[] }>('/api/certificates').then((data) => setCourses(data.courses)).catch((caught) => setError(errorText(caught))) }, [])
  useEffect(load, [load])
  return <div className="mx-auto max-w-4xl px-5 py-12">
    <h1 className="text-[34px] font-semibold tracking-tight text-ink">Mes certificats</h1>
    <p className="mt-2 max-w-2xl text-[15px] text-mute">Chaque parcours terminé donne droit à un certificat de fin de formation à votre nom : toutes les leçons lues, tous les quiz réussis, puis votre projet final validé par l’école. Chaque certificat porte un code que vos clients peuvent vérifier en ligne.</p>
    <div className="mt-8 grid gap-4">
      <ErrorNote>{error}</ErrorNote>
      {!courses && !error && <Loader2 className="animate-spin text-mute" />}
      {courses?.map((course) => <CourseCard key={course.courseId} course={course} onChange={load} />)}
    </div>
  </div>
}

// ---------- Page publique, imprimable ----------

interface Verified { code: string; studentName: string; courseTitle: string; hours: number; status: 'issued' | 'revoked'; issuedAt: number | null }

export function CertificatePage() {
  const { code = '' } = useParams()
  const [data, setData] = useState<Verified | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!/^FA-[0-9A-F]{6}-[0-9A-F]{6}$/.test(code)) { setError('Code de certificat invalide.'); return }
    api<{ certificate: Verified }>(`/api/certificates/verify/${code}`).then((result) => setData(result.certificate)).catch((caught) => setError(errorText(caught)))
  }, [code])
  const verifyUrl = typeof window === 'undefined' ? '' : `${window.location.origin}/certificat/${code}`

  return <div className="certificate-page min-h-screen bg-[#e9e6df] px-4 py-8 text-[#1c1b19]">
    <style>{`
      @page { size: A4 landscape; margin: 0; }
      @media print {
        .certificate-page { background: #fff !important; padding: 0 !important; }
        .no-print { display: none !important; }
        .certificate-sheet { box-shadow: none !important; margin: 0 !important; width: 297mm !important; height: 210mm !important; max-width: none !important; }
      }
    `}</style>
    <div className="no-print mx-auto mb-6 flex max-w-[1000px] flex-wrap items-center justify-between gap-3">
      <Link to="/" className="text-[14px] font-semibold text-[#5a5650] underline">FOCUS Academy</Link>
      {data?.status === 'issued' && <button type="button" onClick={() => window.print()} className="flex h-10 items-center gap-2 rounded-xl bg-[#1c1b19] px-4 text-[14px] font-semibold text-white"><Printer size={16} /> Imprimer ou enregistrer en PDF</button>}
    </div>

    {error && <div className="mx-auto max-w-[640px] rounded-2xl bg-white p-8 text-center shadow-lg"><XCircle className="mx-auto text-rose-600" /><p className="mt-3 text-[16px] font-semibold">{error}</p><p className="mt-1 text-[13px] text-[#5a5650]">Vérifiez le code inscrit en bas du certificat.</p></div>}
    {!data && !error && <Loader2 className="mx-auto animate-spin text-[#5a5650]" />}

    {data && <article className="certificate-sheet relative mx-auto aspect-[297/210] w-full max-w-[1000px] overflow-hidden bg-[#fbfaf6] shadow-2xl">
      <div className="absolute inset-[3%] border-[3px] border-[#b8872f]" />
      <div className="absolute inset-[4.2%] border border-[#b8872f]/60" />
      <div className="relative flex h-full flex-col items-center justify-between px-[9%] py-[7%] text-center">
        <div>
          <div className="text-[clamp(11px,1.5vw,15px)] font-semibold uppercase tracking-[0.35em] text-[#b8872f]">FOCUS Academy</div>
          <div className="mt-1 text-[clamp(9px,1.1vw,12px)] uppercase tracking-[0.2em] text-[#5a5650]">École de photographie, vidéo et image</div>
        </div>
        <div>
          <h1 className="font-serif text-[clamp(26px,5vw,54px)] leading-none tracking-tight">Certificat de fin de formation</h1>
          <p className="mt-[3%] text-[clamp(12px,1.6vw,17px)] text-[#5a5650]">L’école certifie que</p>
          <p className="mt-[1.5%] font-serif text-[clamp(24px,4.4vw,48px)] font-semibold leading-tight">{data.studentName}</p>
          <p className="mx-auto mt-[2%] max-w-[80%] text-[clamp(12px,1.6vw,17px)] text-[#3a3834]">a suivi avec succès le parcours <strong>« {data.courseTitle} »</strong> ({data.hours} heures de formation), réussi l’ensemble de ses évaluations et vu son projet final validé par l’école.</p>
        </div>
        <div className="flex w-full items-end justify-between gap-4 text-left text-[clamp(9px,1.1vw,12px)] text-[#5a5650]">
          <div>
            <div>Délivré le {longDate(data.issuedAt)}</div>
            <div className="mt-1 font-mono">Code : {data.code}</div>
            <div className="mt-1 break-all">Vérification : {verifyUrl}</div>
          </div>
          <div className="text-center">
            <div className="h-[clamp(24px,4vw,44px)]" />
            <div className="border-t border-[#1c1b19]/50 px-8 pt-1">La direction de FOCUS Academy</div>
          </div>
        </div>
      </div>
      {data.status === 'revoked' && <div className="absolute inset-0 grid place-items-center bg-white/70"><span className="rotate-[-12deg] rounded-xl border-4 border-rose-600 px-6 py-2 text-[clamp(20px,4vw,44px)] font-bold uppercase text-rose-600">Certificat retiré</span></div>}
    </article>}

    {data && <p className="no-print mx-auto mt-6 max-w-[1000px] text-center text-[13px] text-[#5a5650]">
      {data.status === 'issued' ? 'Ce certificat est authentique : il figure dans le registre de FOCUS Academy.' : 'Ce certificat a été retiré par l’école et n’est plus valable.'}
    </p>}
  </div>
}
