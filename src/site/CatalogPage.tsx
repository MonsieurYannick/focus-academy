import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { allLessons, ATELIERS, coursePath, TEACHER_COURSES } from '../courses/catalog'
import { useProgress } from '../courses/progress'
import type { Course } from '../courses/types'

export function courseProgress(course: Course, lessons: Record<string, number>) {
  const list = allLessons(course)
  const done = list.filter(({ lesson }) => lessons[`${course.id}/${lesson.id}`]).length
  return { done, total: list.length, ratio: list.length ? done / list.length : 0 }
}

export function CourseCard({ course }: { course: Course }) {
  const lessons = useProgress((state) => state.lessons)
  const progress = courseProgress(course, lessons)
  const available = course.status === 'available'
  return <Link to={coursePath(course)} className="group flex flex-col rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-white/25">
    <div className="flex items-center justify-between gap-3">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: course.accent }} />
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${available ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/5 text-mute'}`}>{available ? 'Disponible' : 'En préparation'}</span>
    </div>
    <h3 className="mt-4 text-[20px] font-semibold tracking-tight text-ink">{course.title}</h3>
    <p className="mt-2 flex-1 text-[14px] leading-relaxed text-mute">{course.tagline}</p>
    <div className="mt-5 flex items-center gap-4 text-[12px] text-soft">
      <span>{course.level}</span>
      <span className="flex items-center gap-1"><Clock size={13} /> {course.hours} h</span>
      <span>{course.modules.length} modules</span>
    </div>
    {available && progress.total > 0 && <div className="mt-4">
      <div className="h-1.5 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full" style={{ width: `${progress.ratio * 100}%`, background: course.accent }} /></div>
      <div className="mt-1.5 text-[12px] text-mute">{progress.done}/{progress.total} leçons</div>
    </div>}
    <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold" style={{ color: course.accent }}>{!available ? 'Voir le programme' : course.section === 'formateur' ? 'Ouvrir le cours' : 'Voir l’atelier'} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></span>
  </Link>
}

/** Rubrique « Ateliers pratiques » : tutos, astuces, labos et exercices conçus pour le site. */
export function CatalogPage() {
  return <div className="mx-auto max-w-6xl px-5 py-14">
    <h1 className="text-[36px] font-semibold tracking-tight text-ink">Ateliers pratiques</h1>
    <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-soft">Tutos, astuces, labos et exercices pour mettre en pratique le cours : chaque atelier alterne leçons courtes, mini-simulateurs, ateliers guidés, exercices de terrain et quiz. Votre progression est enregistrée sur votre compte.</p>
    <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-mute">Le cours complet, lui, se trouve dans <Link to="/cours" className="font-semibold text-accent hover:underline">Cours du formateur</Link>.</p>
    <div className="mt-10 grid gap-4 md:grid-cols-2">{ATELIERS.map((item) => <CourseCard key={item.id} course={item} />)}</div>
  </div>
}

/** Rubrique « Cours du formateur » : le cours de référence, rédigé d’après les supports de formation. */
export function TeacherCoursesPage() {
  return <div className="mx-auto max-w-6xl px-5 py-14">
    <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">Yannick Eliysha · XTUDIOO</div>
    <h1 className="mt-2 text-[36px] font-semibold tracking-tight text-ink">Cours du formateur</h1>
    <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-soft">Le cours de référence utilisé en formation, de débutant à expert : photo, vidéo, son, lumière, développement, couleur, montage et métier. Il a été réécrit et mis en forme pour le site, chapitre par chapitre, avec ses ateliers, ses exercices et ses auto-évaluations.</p>
    <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-mute">Pour s’entraîner sur un point précis (tutos, astuces, labos, studio 3D), voir les <Link to="/parcours" className="font-semibold text-accent hover:underline">Ateliers pratiques</Link>.</p>
    <div className="mt-10 grid gap-4 md:grid-cols-2">{TEACHER_COURSES.map((item) => <CourseCard key={item.id} course={item} />)}</div>
  </div>
}
