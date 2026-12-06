import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, Clock, Loader2, RotateCcw, X } from 'lucide-react'
import { coursePath, findLesson } from '../courses/catalog'
import { api, ApiError } from '../account/api'
import { LessonBody } from '../courses/LessonBody'
import { LessonVideoPanel, LessonVideoProvider, lessonVideos, type MediaEntry } from '../courses/LessonVideo'
import { QUIZ_PASS, useProgress } from '../courses/progress'
import type { Module, QuizGrade, QuizQuestionPublic } from '../courses/types'
import { NotFoundPage } from './NotFoundPage'

function Quiz({ courseId, module, questions }: { courseId: string; module: Module; questions: QuizQuestionPublic[] }) {
  const setQuiz = useProgress((state) => state.setQuiz)
  const best = useProgress((state) => state.quizzes[`${courseId}/${module.id}`])
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [grade, setGrade] = useState<QuizGrade | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submitted = grade !== null
  const complete = answers.every((answer) => answer !== null)

  const submit = async () => {
    setBusy(true); setError('')
    try {
      // La correction est faite par le serveur, qui enregistre aussi le meilleur score.
      const result = await api<QuizGrade>(`/api/quiz/${courseId}/${module.id}`, { body: { answers } })
      setGrade(result)
      setQuiz(courseId, module.id, { score: result.score, total: result.total, at: Date.now() })
    } catch (caught) { setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.') } finally { setBusy(false) }
  }

  return <section className="mt-16 rounded-3xl border border-line bg-panel p-6 sm:p-8" aria-labelledby="quiz-title">
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <h2 id="quiz-title" className="text-[22px] font-semibold tracking-tight text-ink">Quiz du module · {module.title}</h2>
      {best && <span className="text-[13px] text-mute">Meilleur score : {best.score}/{best.total}</span>}
    </div>
    <p className="mt-1 text-[14px] text-mute">{questions.length} questions · réussite à {Math.round(QUIZ_PASS * 100)} %. Chaque réponse est expliquée.</p>
    <ol className="mt-6 grid gap-6">
      {questions.map((question, index) => <li key={question.question}>
        <div className="text-[15px] font-medium text-ink">{index + 1}. {question.question}</div>
        <div className="mt-3 grid gap-2">
          {question.choices.map((choice, choiceIndex) => {
            const selected = answers[index] === choiceIndex
            const right = grade?.results[index].answer === choiceIndex
            const state = submitted ? (right ? 'right' : selected ? 'wrong' : 'idle') : selected ? 'selected' : 'idle'
            return <button key={choice} type="button" disabled={submitted} onClick={() => setAnswers((current) => current.map((value, i) => (i === index ? choiceIndex : value)))}
              className={`flex items-start gap-3 rounded-xl border px-4 py-2.5 text-left text-[14px] transition-colors ${state === 'right' ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-100' : state === 'wrong' ? 'border-rose-400/60 bg-rose-400/10 text-rose-100' : state === 'selected' ? 'border-accent bg-accent/10 text-ink' : 'border-line bg-well text-soft hover:text-ink'}`}>
              <span className="mt-0.5 shrink-0">{state === 'right' ? <Check size={16} /> : state === 'wrong' ? <X size={16} /> : <Circle size={16} className={selected ? 'fill-current' : ''} />}</span>
              {choice}
            </button>
          })}
        </div>
        {grade && <p className="mt-2 rounded-xl bg-well px-4 py-2.5 text-[13px] leading-relaxed text-soft">{grade.results[index].explanation}</p>}
      </li>)}
    </ol>
    {error && <p role="alert" className="mt-6 text-[13px] text-rose-300">{error}</p>}
    <div className="mt-8 flex flex-wrap items-center gap-4">
      {!grade
        ? <button type="button" disabled={!complete || busy} onClick={submit} className="flex h-11 items-center gap-2 rounded-xl bg-accent px-6 text-[14px] font-semibold text-black disabled:opacity-40">{busy && <Loader2 size={16} className="animate-spin" />}Valider mes réponses</button>
        : <>
          <span className={`text-[18px] font-semibold ${grade.score / grade.total >= QUIZ_PASS ? 'text-emerald-300' : 'text-amber-300'}`}>{grade.score}/{grade.total} — {grade.score / grade.total >= QUIZ_PASS ? 'module validé' : 'relisez les explications et réessayez'}</span>
          <button type="button" onClick={() => { setAnswers(questions.map(() => null)); setGrade(null) }} className="flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-ink"><RotateCcw size={14} /> Recommencer</button>
        </>}
    </div>
  </section>
}

interface LessonContent { body: string | null; moduleId: string; quiz: QuizQuestionPublic[] | null; media?: Record<string, MediaEntry> }

/** Le texte de la leçon est demandé au serveur, qui vérifie l'accès du compte. */
function useLessonContent(courseId: string, lessonId: string) {
  const [state, setState] = useState<{ key: string; content: LessonContent | null; error: string }>({ key: '', content: null, error: '' })
  const key = `${courseId}/${lessonId}`
  useEffect(() => {
    let cancelled = false
    api<LessonContent>(`/api/lessons/${courseId}/${lessonId}`)
      .then((content) => { if (!cancelled) setState({ key, content, error: '' }) })
      .catch((caught) => { if (!cancelled) setState({ key, content: null, error: caught instanceof ApiError ? caught.message : 'Erreur inattendue.' }) })
    return () => { cancelled = true }
  }, [courseId, lessonId, key])
  return state.key === key ? state : { key, content: null, error: '' }
}

export function LessonPage() {
  const { courseId = '', lessonId = '' } = useParams()
  const found = findLesson(courseId, lessonId)
  const done = useProgress((state) => Boolean(state.lessons[`${courseId}/${lessonId}`]))
  const completeLesson = useProgress((state) => state.completeLesson)
  const visit = useProgress((state) => state.visit)
  useEffect(() => { if (found) visit(courseId, lessonId) }, [found, courseId, lessonId, visit])
  const { content, error } = useLessonContent(courseId, lessonId)
  // Vidéos YouTube de la leçon (œuvres analysées et emplacements remplis) : affichées à côté du texte.
  const videos = useMemo(() => content?.body ? lessonVideos(content.body, content.media ?? {}) : [], [content])
  if (!found) return <NotFoundPage />
  const body = content?.body
  const { course, module, lesson, previous, next } = found
  const lastOfModule = module.lessons[module.lessons.length - 1]?.id === lesson.id

  const articleBody = <>
      <div className="text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: course.accent }}>{module.title}</div>
      <h1 className="mt-2 text-[34px] font-semibold leading-tight tracking-tight text-ink">{lesson.title}</h1>
      <div className="mt-3 flex items-center gap-3 text-[13px] text-mute"><span className="flex items-center gap-1"><Clock size={13} /> {lesson.minutes} min</span><span>·</span><span>{lesson.summary}</span></div>
      <div className="mt-8">
        {error ? <p role="alert" className="rounded-xl border border-rose-400/40 bg-rose-400/10 px-4 py-3 text-[14px] text-rose-100">{error}</p>
          : !content ? <p className="flex items-center gap-2 text-mute"><Loader2 size={16} className="animate-spin" /> Chargement de la leçon…</p>
          : body ? <LessonBody markdown={body} checkPrefix={`${course.id}/${lesson.id}`} media={content.media} /> : <p className="text-soft">Cette leçon est en cours de rédaction.</p>}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-5 py-4">
        <button type="button" onClick={() => completeLesson(course.id, lesson.id, !done)}
          className={`flex h-10 items-center gap-2 rounded-xl px-4 text-[14px] font-semibold ${done ? 'bg-emerald-400/15 text-emerald-300' : 'bg-accent text-black'}`}>
          {done ? <><CheckCircle2 size={16} /> Leçon terminée</> : <><Check size={16} /> Marquer comme terminée</>}
        </button>
        <div className="flex gap-2">
          {previous && <Link to={coursePath(course, previous.lesson.id)} className="flex h-10 items-center gap-1.5 rounded-xl border border-line px-3 text-[13px] text-soft hover:text-ink"><ArrowLeft size={14} /> Précédente</Link>}
          {next && <Link to={coursePath(course, next.lesson.id)} onClick={() => { if (!done) completeLesson(course.id, lesson.id, true) }} className="flex h-10 items-center gap-1.5 rounded-xl border border-line px-3 text-[13px] text-ink hover:bg-raised">Suivante <ArrowRight size={14} /></Link>}
        </div>
      </div>

      {lastOfModule && content?.quiz && content.quiz.length > 0 && <Quiz key={module.id} courseId={course.id} module={module} questions={content.quiz} />}
  </>

  if (videos.length) return <LessonVideoProvider videos={videos}>
    <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:py-10 xl:gap-12">
      <div className="min-w-0">
        <div className="grid gap-3 lg:sticky lg:top-20">
          <Link to={coursePath(course)} className="text-[13px] font-semibold text-soft hover:text-accent">← {course.title}</Link>
          <LessonVideoPanel />
        </div>
      </div>
      <article className="min-w-0">{articleBody}</article>
    </div>
  </LessonVideoProvider>

  return <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[240px_1fr]">
    <aside className="hidden lg:block">
      <nav className="sticky top-24 grid gap-5 text-[13px]" aria-label="Leçons du parcours">
        <Link to={coursePath(course)} className="font-semibold text-ink hover:text-accent">← {course.title}</Link>
        {course.modules.filter((item) => item.lessons.length).map((item) => <div key={item.id}>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">{item.title}</div>
          <ul className="grid gap-0.5">{item.lessons.map((entry) => <li key={entry.id}>
            <Link to={coursePath(course, entry.id)} className={`block rounded-md px-2 py-1 leading-snug ${entry.id === lesson.id ? 'bg-raised text-ink' : 'text-mute hover:text-soft'}`}>{entry.title}</Link>
          </li>)}</ul>
        </div>)}
      </nav>
    </aside>

    <article className="min-w-0 max-w-3xl">{articleBody}</article>
  </div>
}
