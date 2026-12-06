import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, CheckCircle2, Circle, Clock, Lock, Wrench } from 'lucide-react'
import { useAccount } from '../account/store'
import { allLessons, course as findCourse, coursePath, hasQuiz } from '../courses/catalog'
import { QUIZ_PASS, useProgress } from '../courses/progress'
import { courseProgress } from './CatalogPage'
import { NotFoundPage } from './NotFoundPage'

export function CoursePage() {
  const { courseId = '' } = useParams()
  const current = findCourse(courseId)
  const lessons = useProgress((state) => state.lessons)
  const quizzes = useProgress((state) => state.quizzes)
  const user = useAccount((state) => state.user)
  const member = Boolean(user?.full)
  if (!current) return <NotFoundPage />
  const progress = courseProgress(current, lessons)
  const first = allLessons(current).find(({ lesson }) => !lessons[`${current.id}/${lesson.id}`]) ?? allLessons(current)[0]
  const available = current.status === 'available'

  return <div className="mx-auto max-w-6xl px-5 py-12">
    {current.section === 'formateur'
      ? <Link to="/cours" className="text-[13px] text-mute hover:text-ink">← Cours du formateur</Link>
      : <Link to="/parcours" className="text-[13px] text-mute hover:text-ink">← Ateliers pratiques</Link>}
    <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0">
        <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: current.accent }} /><span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">{current.level} · {current.hours} h</span></div>
        <h1 className="mt-3 text-[38px] font-semibold leading-tight tracking-tight text-ink">{current.title}</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-soft">{current.tagline}</p>
        {!available && <p className="mt-6 rounded-2xl border border-line bg-panel px-5 py-4 text-[14px] leading-relaxed text-soft">Ce parcours est en cours de rédaction. Voici son programme : les leçons, labos et exercices arrivent module par module.</p>}

        <div className="mt-10 grid gap-4">
          {current.modules.map((module, moduleIndex) => {
            const quiz = quizzes[`${current.id}/${module.id}`]
            const passed = quiz && quiz.score / quiz.total >= QUIZ_PASS
            return <section key={module.id} className="rounded-2xl border border-line bg-panel">
              <header className="flex items-start gap-4 px-5 py-4">
                <span className="font-mono text-[13px] text-mute">{String(moduleIndex + 1).padStart(2, '0')}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[17px] font-semibold text-ink">{module.title}</h2>
                  <p className="mt-0.5 text-[13px] text-mute">{module.summary}</p>
                </div>
                {hasQuiz(current, module) && <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${passed ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/5 text-mute'}`}>{passed ? `Quiz ${quiz.score}/${quiz.total}` : 'Quiz'}</span>}
              </header>
              {module.lessons.length > 0 && <ol className="border-t border-line">
                {module.lessons.map((item) => {
                  const done = Boolean(lessons[`${current.id}/${item.id}`])
                  return <li key={item.id}>
                    <Link to={coursePath(current, item.id)} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-raised">
                      {!member ? <Lock size={16} className="shrink-0 text-mute" /> : done ? <CheckCircle2 size={18} className="shrink-0 text-emerald-300" /> : <Circle size={18} className="shrink-0 text-line" />}
                      <span className="min-w-0 flex-1"><span className="block text-[14px] font-medium text-ink">{item.title}</span><span className="block truncate text-[12px] text-mute">{item.summary}</span></span>
                      <span className="flex shrink-0 items-center gap-1 text-[12px] text-mute"><Clock size={12} /> {item.minutes} min</span>
                    </Link>
                  </li>
                })}
              </ol>}
            </section>
          })}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-line bg-panel p-5">
          {available && !member && <>
            <div className="flex items-center gap-2 text-[15px] font-semibold text-ink"><Lock size={16} className="text-accent" /> Réservé aux élèves</div>
            <p className="mt-2 text-[13px] leading-relaxed text-soft">Leçons, quiz, exercices et labos sont ouverts aux élèves inscrits.</p>
            <Link to={user ? '/acces' : '/inscription'} className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-accent text-[14px] font-semibold text-black">{user ? 'Débloquer l’accès' : 'Créer mon compte'} <ArrowRight size={16} /></Link>
            {!user && <Link to="/connexion" className="mt-2 block text-center text-[13px] text-mute hover:text-ink">J’ai déjà un compte</Link>}
          </>}
          {available && member && <>
            <div className="text-[13px] text-mute">Progression</div>
            <div className="mt-1 text-[28px] font-semibold text-ink">{Math.round(progress.ratio * 100)} %</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full" style={{ width: `${progress.ratio * 100}%`, background: current.accent }} /></div>
            <div className="mt-1.5 text-[12px] text-mute">{progress.done} leçons sur {progress.total}</div>
            {first && <Link to={coursePath(current, first.lesson.id)} className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-accent text-[14px] font-semibold text-black">{progress.done ? 'Continuer' : 'Commencer'} <ArrowRight size={16} /></Link>}
          </>}
          <h3 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">Vous saurez</h3>
          <ul className="mt-3 grid gap-2">{current.outcomes.map((outcome) => <li key={outcome} className="flex gap-2 text-[13px] leading-snug text-soft"><Check size={15} className="mt-0.5 shrink-0" style={{ color: current.accent }} />{outcome}</li>)}</ul>
          <h3 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">Outils</h3>
          <ul className="mt-3 grid gap-1.5">{current.tools.map((tool) => <li key={tool} className="flex items-center gap-2 text-[13px] text-soft"><Wrench size={13} className="text-mute" />{tool}</li>)}</ul>
        </div>
      </aside>
    </div>
  </div>
}
