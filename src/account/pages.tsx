import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Check, Clock, Copy, ExternalLink, KeyRound, Landmark, Loader2, Lock, LogOut, ShieldCheck } from 'lucide-react'
import { api, ApiError } from './api'
import { formatPrice, useAccount, type PendingDeclaration, type User } from './store'

// ---------- Éléments communs ----------

export function Field({ label, hint, ...props }: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label className="grid gap-1.5">
    <span className="text-[13px] font-medium text-soft">{label}</span>
    <input {...props} className="h-11 rounded-xl border border-line bg-well px-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-mute focus:border-accent" />
    {hint && <span className="text-[12px] text-mute">{hint}</span>}
  </label>
}

export function ErrorNote({ children }: { children: ReactNode }) {
  if (!children) return null
  return <p role="alert" className="rounded-xl border border-rose-400/40 bg-rose-400/10 px-4 py-2.5 text-[13px] text-rose-100">{children}</p>
}

export function SubmitButton({ busy, children, disabled }: { busy: boolean; children: ReactNode; disabled?: boolean }) {
  return <button type="submit" disabled={busy || disabled} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-black disabled:opacity-50">
    {busy && <Loader2 size={16} className="animate-spin" />}{children}
  </button>
}

function Card({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children: ReactNode }) {
  return <div className="mx-auto w-full max-w-md px-5 py-14">
    <h1 className="text-[30px] font-semibold tracking-tight text-ink">{title}</h1>
    {subtitle && <div className="mt-2 text-[15px] leading-relaxed text-soft">{subtitle}</div>}
    <div className="mt-8">{children}</div>
  </div>
}

function message(error: unknown) {
  return error instanceof ApiError ? error.message : 'Erreur inattendue.'
}

/** Seules les adresses internes au site sont acceptées comme destination après connexion. */
function safeNext(value: string | null) {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : '/parcours'
}

function Loading() {
  return <div className="grid min-h-[50vh] place-items-center text-mute"><Loader2 className="animate-spin" /></div>
}

// ---------- Gardes de routes ----------

/** Page réservée aux élèves inscrits (invitation, paiement ou accès accordé). */
export function RequireAccess({ children }: { children: ReactNode }) {
  const { status, user } = useAccount()
  const location = useLocation()
  if (status === 'loading') return <Loading />
  const next = encodeURIComponent(location.pathname + location.search)
  if (!user) return <Navigate to={`/connexion?suite=${next}`} replace />
  if (!user.full) return <Navigate to={`/acces?suite=${next}`} replace />
  return <>{children}</>
}

export function RequireLogin({ children }: { children: ReactNode }) {
  const { status, user } = useAccount()
  const location = useLocation()
  if (status === 'loading') return <Loading />
  if (!user) return <Navigate to={`/connexion?suite=${encodeURIComponent(location.pathname + location.search)}`} replace />
  return <>{children}</>
}

function afterAuth(user: User, next: string) {
  if (user.mustChangePassword) return '/compte?nouveau=1'
  return user.full ? next : `/acces?suite=${encodeURIComponent(next)}`
}

// ---------- Connexion / inscription ----------

export function LoginPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const setUser = useAccount((state) => state.setUser)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const next = safeNext(params.get('suite'))

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError('')
    try {
      const { user } = await api<{ user: User }>('/api/auth/login', { body: { email, password } })
      setUser(user)
      navigate(afterAuth(user, next), { replace: true })
    } catch (caught) { setError(message(caught)) } finally { setBusy(false) }
  }

  return <Card title="Connexion" subtitle={<>Pas encore de compte ? <Link to={`/inscription?suite=${encodeURIComponent(next)}`} className="font-semibold text-accent hover:underline">Inscrivez-vous</Link></>}>
    <form onSubmit={submit} className="grid gap-4">
      <Field label="Adresse e-mail" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      <Field label="Mot de passe" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
      <ErrorNote>{error}</ErrorNote>
      <SubmitButton busy={busy}>Se connecter</SubmitButton>
      <p className="text-[12px] leading-relaxed text-mute">Mot de passe oublié ? Demandez à l’école de le réinitialiser : vous recevrez un mot de passe provisoire.</p>
    </form>
  </Card>
}

export function SignupPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const setUser = useAccount((state) => state.setUser)
  const [form, setForm] = useState({ name: '', email: '', password: '', code: params.get('code') ?? '' })
  const [consent, setConsent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const next = safeNext(params.get('suite'))
  const change = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: event.target.value })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError('')
    try {
      const { user } = await api<{ user: User }>('/api/auth/signup', { body: form })
      setUser(user)
      navigate(afterAuth(user, next), { replace: true })
    } catch (caught) { setError(message(caught)) } finally { setBusy(false) }
  }

  return <Card title="Créer mon compte" subtitle={<>Déjà inscrit ? <Link to={`/connexion?suite=${encodeURIComponent(next)}`} className="font-semibold text-accent hover:underline">Connectez-vous</Link></>}>
    <form onSubmit={submit} className="grid gap-4">
      <Field label="Prénom et nom" autoComplete="name" required minLength={2} value={form.name} onChange={change('name')} />
      <Field label="Adresse e-mail" type="email" autoComplete="email" required value={form.email} onChange={change('email')} />
      <Field label="Mot de passe" type="password" autoComplete="new-password" required minLength={8} value={form.password} onChange={change('password')} hint="8 caractères minimum." />
      <Field label="Code d’invitation (facultatif)" autoComplete="off" value={form.code} onChange={change('code')} placeholder="ABCD-EFGH" hint="Élève de l’école ? Saisissez le code reçu : votre accès sera ouvert tout de suite." />
      <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-soft">
        <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 accent-[#f5b544]" />
        <span>J’accepte que FOCUS Academy conserve mon nom, mon adresse e-mail et ma progression pour suivre ma formation (<Link to="/confidentialite" className="text-accent hover:underline">confidentialité</Link>).</span>
      </label>
      <ErrorNote>{error}</ErrorNote>
      <SubmitButton busy={busy} disabled={!consent}>Créer mon compte</SubmitButton>
    </form>
  </Card>
}

// ---------- Accès : paiement ou code ----------

/** Paiement par lien Wave ou virement : l'élève paie, puis déclare son paiement ; l'école vérifie et ouvre l'accès. */
function ManualPay() {
  const { manual, pending } = useAccount()
  const methods = [manual.wave && 'wave', manual.bank && 'virement'].filter(Boolean) as ('wave' | 'virement')[]
  const [method, setMethod] = useState<'wave' | 'virement'>(methods[0])
  const [proof, setProof] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const declare = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError('')
    try {
      const result = await api<{ pending: PendingDeclaration }>('/api/pay/declare', { body: { method, proof } })
      useAccount.setState({ pending: result.pending })
    } catch (caught) { setError(message(caught)) } finally { setBusy(false) }
  }

  if (pending) return <div className="mt-6 rounded-xl border border-sky-400/40 bg-sky-400/10 px-4 py-3 text-[14px] leading-relaxed text-sky-100">
    <div className="flex items-center gap-2 font-semibold"><Clock size={16} /> Paiement déclaré, en cours de vérification</div>
    <p className="mt-1 text-[13px]">{pending.provider === 'wave' ? 'Wave' : 'Virement'} · {formatPrice(pending)} · le {new Date(pending.created_at).toLocaleDateString('fr-FR')}. L’école vérifie la réception et ouvre votre accès ; revenez sur cette page ou reconnectez-vous ensuite.</p>
  </div>

  return <div className="mt-6 grid gap-4">
    <div className="text-[13px] font-semibold uppercase tracking-[0.1em] text-mute">1. Payer</div>
    {manual.wave && <a href={manual.wave} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1dc3ff] text-[14px] font-semibold text-black">Payer avec Wave <ExternalLink size={15} /></a>}
    {manual.bank && <div className="rounded-xl bg-well px-4 py-3">
      <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-ink"><span className="flex items-center gap-2"><Landmark size={15} className="text-mute" /> Virement bancaire</span>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(manual.bank ?? ''); setCopied(true) }} className="flex items-center gap-1 text-[12px] font-medium text-accent">{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copié' : 'Copier'}</button></div>
      <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-soft">{manual.bank}</pre>
    </div>}
    <form onSubmit={declare} className="grid gap-3">
      <div className="text-[13px] font-semibold uppercase tracking-[0.1em] text-mute">2. Déclarer mon paiement</div>
      {methods.length > 1 && <div className="flex rounded-lg bg-well p-0.5">{methods.map((item) => <button key={item} type="button" onClick={() => setMethod(item)} className={`h-8 flex-1 rounded-md text-[13px] font-medium ${method === item ? 'bg-raised text-ink' : 'text-mute'}`}>{item === 'wave' ? 'Wave' : 'Virement'}</button>)}</div>}
      <Field label={method === 'wave' ? 'Numéro Wave utilisé pour payer' : 'Référence du virement ou nom du titulaire du compte'} required minLength={3} maxLength={200} value={proof} onChange={(event) => setProof(event.target.value)} />
      <ErrorNote>{error}</ErrorNote>
      <SubmitButton busy={busy}>J’ai payé</SubmitButton>
      <p className="text-[12px] leading-relaxed text-mute">L’école vérifie la réception sur son compte puis ouvre votre accès.</p>
    </form>
  </div>
}

export function AccessPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { user, status, price, paymentsReady, manual, setUser } = useAccount()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState<'code' | 'pay' | ''>('')
  const [error, setError] = useState('')
  const next = safeNext(params.get('suite'))

  if (status === 'loading') return <Loading />
  if (!user) return <Navigate to={`/inscription?suite=${encodeURIComponent(next)}`} replace />
  if (user.full) return <Navigate to={next} replace />

  const redeem = async (event: FormEvent) => {
    event.preventDefault()
    setBusy('code'); setError('')
    try {
      const result = await api<{ user: User }>('/api/access/redeem', { body: { code } })
      setUser(result.user)
      navigate(next, { replace: true })
    } catch (caught) { setError(message(caught)) } finally { setBusy('') }
  }

  const pay = async () => {
    setBusy('pay'); setError('')
    try {
      const { url } = await api<{ url: string }>('/api/pay/start', { body: {} })
      window.location.assign(url)
    } catch (caught) { setError(message(caught)); setBusy('') }
  }

  const canPay = paymentsReady && price
  return <div className="mx-auto max-w-3xl px-5 py-14">
    <h1 className="text-[32px] font-semibold tracking-tight text-ink">Débloquer FOCUS Academy</h1>
    <p className="mt-3 text-[16px] leading-relaxed text-soft">Bonjour {user.name}. Votre compte est créé ; il reste à ouvrir l’accès aux cours.</p>

    <div className="mt-8 grid gap-4 md:grid-cols-2">
      <section className="flex flex-col rounded-2xl border border-accent/50 bg-accent/[0.04] p-6">
        <h2 className="text-[18px] font-semibold text-ink">Accès complet</h2>
        <div className="mt-2 text-[30px] font-semibold text-accent">{price ? formatPrice(price) : 'Prix bientôt annoncé'}</div>
        <div className="text-[12px] text-mute">Paiement unique · accès sans limite de durée</div>
        <ul className="mt-5 grid flex-1 gap-2 text-[14px] text-soft">
          {['Tous les parcours : photo, retouche, étalonnage', 'Quiz corrigés et suivi de progression', 'Labo retouche et labo couleur', 'Studio 3D complet : missions, décors, tout le matériel, sans filigrane'].map((item) => <li key={item} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{item}</li>)}
        </ul>
        {canPay && <>
          <button type="button" onClick={pay} disabled={busy !== ''} className="mt-6 flex h-11 items-center justify-center gap-2 rounded-xl bg-accent text-[14px] font-semibold text-black disabled:opacity-40">
            {busy === 'pay' && <Loader2 size={16} className="animate-spin" />}Payer en ligne et débloquer
          </button>
          <p className="mt-2 text-[12px] leading-relaxed text-mute">Mobile money ou carte bancaire, sur la page sécurisée de notre prestataire de paiement. Accès ouvert immédiatement.</p>
        </>}
        {price && (manual.wave || manual.bank) && <ManualPay />}
        {!canPay && !(price && (manual.wave || manual.bank)) && <p className="mt-6 rounded-xl bg-well px-4 py-3 text-[13px] leading-relaxed text-soft">Le paiement ouvre très bientôt. En attendant, contactez l’école{manual.contact ? <> : <b className="text-ink">{manual.contact}</b></> : '.'}</p>}
        {manual.contact && (canPay || (price && (manual.wave || manual.bank))) && <p className="mt-4 text-[12px] text-mute">Une question sur le paiement ? {manual.contact}</p>}
      </section>

      <section className="rounded-2xl border border-line bg-panel p-6">
        <h2 className="flex items-center gap-2 text-[18px] font-semibold text-ink"><KeyRound size={18} className="text-mute" /> J’ai un code</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-soft">Les élèves de l’école reçoivent un code d’invitation personnel.</p>
        <form onSubmit={redeem} className="mt-5 grid gap-3">
          <Field label="Code d’invitation" autoComplete="off" required value={code} onChange={(event) => setCode(event.target.value)} placeholder="ABCD-EFGH" />
          <SubmitButton busy={busy === 'code'}>Utiliser ce code</SubmitButton>
        </form>
      </section>
    </div>
    <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>
    <p className="mt-8 text-[14px] text-mute">Le <Link to="/studio" className="font-semibold text-accent hover:underline">studio 3D</Link> reste ouvert gratuitement, en version limitée.</p>
  </div>
}

export function PaymentReturnPage() {
  const [params] = useSearchParams()
  const setUser = useAccount((state) => state.setUser)
  const [state, setState] = useState<'checking' | 'success' | 'pending' | 'failed' | 'error'>('checking')
  const [error, setError] = useState('')
  const reference = params.get('reference') ?? params.get('trxref') ?? ''

  useEffect(() => {
    let cancelled = false
    let tries = 0
    const check = async () => {
      try {
        const result = await api<{ status: 'success' | 'pending' | 'failed'; user: User }>('/api/pay/verify', { body: { reference } })
        if (cancelled) return
        setUser(result.user)
        // Le mobile money peut mettre quelques instants à confirmer : on revérifie.
        if (result.status === 'pending' && tries++ < 10) { window.setTimeout(check, 4000); return }
        setState(result.status)
      } catch (caught) { if (!cancelled) { setState('error'); setError(message(caught)) } }
    }
    check()
    return () => { cancelled = true }
  }, [reference, setUser])

  return <Card title={state === 'success' ? 'Bienvenue à FOCUS Academy' : 'Paiement'}>
    {state === 'checking' && <p className="flex items-center gap-2 text-soft"><Loader2 size={16} className="animate-spin" /> Vérification du paiement…</p>}
    {state === 'success' && <div className="grid gap-4"><p className="flex items-center gap-2 text-emerald-300"><ShieldCheck size={18} /> Paiement confirmé, votre accès est ouvert.</p><Link to="/parcours" className="flex h-11 items-center justify-center rounded-xl bg-accent text-[14px] font-semibold text-black">Commencer</Link></div>}
    {state === 'pending' && <p className="text-soft">Le paiement n’est pas encore confirmé. Si vous avez validé sur votre téléphone, revenez sur cette page dans une minute.</p>}
    {state === 'failed' && <div className="grid gap-4"><p className="text-soft">Le paiement n’a pas abouti. Aucun accès n’a été ouvert.</p><Link to="/acces" className="font-semibold text-accent hover:underline">Réessayer</Link></div>}
    {state === 'error' && <ErrorNote>{error}</ErrorNote>}
  </Card>
}

// ---------- Mon compte ----------

const ACCESS_LABEL: Record<User['access'], string> = { none: 'Pas encore d’accès aux cours', invited: 'Élève (code d’invitation)', paid: 'Accès payé', manual: 'Accès accordé par l’école' }

export function AccountPage() {
  const { user, logout } = useAccount()
  const setUser = useAccount((state) => state.setUser)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ current: '', next: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  if (!user) return <Navigate to="/connexion" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setError(''); setDone(false)
    try {
      await api('/api/auth/password', { body: form })
      setForm({ current: '', next: '' }); setDone(true)
      setUser({ ...user, mustChangePassword: false })
    } catch (caught) { setError(message(caught)) } finally { setBusy(false) }
  }

  return <Card title="Mon compte" subtitle={<>{user.name} · {user.email}</>}>
    {(user.mustChangePassword || params.get('nouveau')) && !done && <p className="mb-6 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-[14px] text-ink">Vous êtes connecté avec un mot de passe provisoire : choisissez-en un nouveau.</p>}
    <div className="rounded-2xl border border-line bg-panel px-5 py-4 text-[14px]">
      <div className="text-mute">Statut</div>
      <div className="mt-1 font-semibold text-ink">{user.role === 'admin' ? 'Administration' : ACCESS_LABEL[user.access]}</div>
      {!user.full && <Link to="/acces" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"><Lock size={14} /> Débloquer l’accès</Link>}
    </div>

    <form onSubmit={submit} className="mt-8 grid gap-4">
      <h2 className="text-[17px] font-semibold text-ink">Changer de mot de passe</h2>
      <Field label="Mot de passe actuel" type="password" autoComplete="current-password" required value={form.current} onChange={(event) => setForm({ ...form, current: event.target.value })} />
      <Field label="Nouveau mot de passe" type="password" autoComplete="new-password" required minLength={8} value={form.next} onChange={(event) => setForm({ ...form, next: event.target.value })} hint="8 caractères minimum." />
      <ErrorNote>{error}</ErrorNote>
      {done && <p className="text-[13px] text-emerald-300">Mot de passe modifié.</p>}
      <SubmitButton busy={busy}>Enregistrer</SubmitButton>
    </form>

    <button type="button" onClick={async () => { await logout(); navigate('/') }} className="mt-10 flex items-center gap-2 text-[14px] text-mute hover:text-ink"><LogOut size={15} /> Se déconnecter</button>
  </Card>
}

// ---------- Confidentialité (brouillon à faire valider) ----------

export function PrivacyPage() {
  return <div className="mx-auto max-w-3xl px-5 py-14">
    <h1 className="text-[32px] font-semibold tracking-tight text-ink">Confidentialité</h1>
    <div className="prose prose-invert mt-6 max-w-none text-[15px]">
      <p>FOCUS Academy conserve uniquement ce qui sert à votre formation :</p>
      <ul>
        <li>votre nom et votre adresse e-mail, pour votre compte ;</li>
        <li>votre mot de passe, sous forme chiffrée (personne, pas même l’école, ne peut le lire) ;</li>
        <li>votre progression : leçons terminées, résultats aux quiz, exercices cochés, missions du studio ;</li>
        <li>l’historique de vos paiements (montant, date, statut). Les numéros de carte et de mobile money sont traités par le prestataire de paiement et ne passent pas par FOCUS Academy.</li>
      </ul>
      <p>Ces données sont visibles par vous et par l’équipe pédagogique de l’école, qui s’en sert pour suivre votre progression. Elles ne sont ni vendues ni partagées. Elles sont hébergées par Cloudflare, qui fait fonctionner le site.</p>
      <p>Pour consulter, corriger ou supprimer vos données, contactez l’école.</p>
    </div>
  </div>
}
