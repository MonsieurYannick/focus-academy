import { Link } from 'react-router-dom'
import { Award, CheckCircle2 } from 'lucide-react'
import { COURSES, coursePath, hasQuiz } from '../courses/catalog'
import { QUIZ_PASS, useProgress } from '../courses/progress'
import { MISSIONS } from '../studio/missions'
import { courseProgress } from './CatalogPage'

export function ProgressPage() {
  const lessons = useProgress((state) => state.lessons)
  const quizzes = useProgress((state) => state.quizzes)
  const missions = Object.keys(useProgress((state) => state.missions))
  const saveError = useProgress((state) => state.saveError)
  const available = COURSES.filter((item) => item.status === 'available')
  return <div className="mx-auto max-w-6xl px-5 py-12">
    <h1 className="text-[34px] font-semibold tracking-tight text-ink">Ma progression</h1>
    <p className="mt-2 text-[15px] text-mute">Enregistrée sur votre compte : vous la retrouvez sur tous vos appareils.</p>
    <Link to="/certificats" className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl border border-accent/50 px-4 text-[14px] font-semibold text-accent hover:bg-accent/10"><Award size={16} /> Mes certificats de fin de formation</Link>

    <div className="mt-8 grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border border-line bg-panel p-5"><div className="text-[13px] text-mute">Leçons terminées</div><div className="mt-1 text-[30px] font-semibold text-ink">{Object.keys(lessons).length}</div></div>
      <div className="rounded-2xl border border-line bg-panel p-5"><div className="text-[13px] text-mute">Quiz validés</div><div className="mt-1 text-[30px] font-semibold text-ink">{Object.values(quizzes).filter((quiz) => quiz.score / quiz.total >= QUIZ_PASS).length}</div></div>
      <div className="rounded-2xl border border-line bg-panel p-5"><div className="text-[13px] text-mute">Missions du studio réussies</div><div className="mt-1 text-[30px] font-semibold text-ink">{missions.length}<span className="text-[16px] text-mute">/{MISSIONS.length}</span></div></div>
    </div>

    {available.map((course) => {
      const progress = courseProgress(course, lessons)
      return <section key={course.id} className="mt-10">
        <div className="flex items-baseline justify-between gap-4"><h2 className="text-[20px] font-semibold text-ink">{course.title}</h2><span className="text-[13px] text-mute">{progress.done}/{progress.total} leçons</span></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {course.modules.map((module) => {
            const quiz = quizzes[`${course.id}/${module.id}`]
            const passed = quiz && quiz.score / quiz.total >= QUIZ_PASS
            const done = module.lessons.filter((item) => lessons[`${course.id}/${item.id}`]).length
            const complete = done === module.lessons.length && (!hasQuiz(course, module) || passed)
            return <Link key={module.id} to={coursePath(course, module.lessons[0]?.id ?? '')} className={`rounded-2xl border p-4 transition-colors hover:border-white/25 ${complete ? 'border-emerald-400/40 bg-emerald-400/[0.05]' : 'border-line bg-panel'}`}>
              <div className="flex items-center justify-between gap-2"><span className="text-[14px] font-semibold text-ink">{module.title}</span>{complete ? <Award size={18} className="text-emerald-300" /> : null}</div>
              <div className="mt-2 flex items-center gap-3 text-[12px] text-mute"><span className="flex items-center gap-1"><CheckCircle2 size={12} /> {done}/{module.lessons.length} leçons</span>{hasQuiz(course, module) && <span>Quiz : {quiz ? `${quiz.score}/${quiz.total}` : '—'}</span>}</div>
            </Link>
          })}
        </div>
      </section>
    })}

    {saveError && <p className="mt-10 text-[13px] text-amber-300">Dernier enregistrement échoué : {saveError}</p>}
  </div>
}
