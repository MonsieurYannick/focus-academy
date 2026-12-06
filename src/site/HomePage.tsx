import { Link } from 'react-router-dom'
import { ArrowRight, Aperture, Clapperboard, Palette, Sparkles } from 'lucide-react'
import { ATELIERS, COURSES, coursePath, TEACHER_COURSES } from '../courses/catalog'
import { useProgress } from '../courses/progress'
import { useAccount } from '../account/store'
import { CourseCard } from './CatalogPage'

const PILLARS = [
  { title: 'Lumière', text: 'Y a-t-il assez de lumière — et surtout, est-elle belle ?' },
  { title: 'Exposition & netteté', text: 'Est-ce exposé juste, net là où il faut, au bon moment ?' },
  { title: 'Composition', text: 'Le regard sait-il où aller, et reçoit-il un message ?' },
  { title: 'Post-production', text: 'Le fichier est-il traité, cohérent, au bon format pour sa cible ?' },
]

export function HomePage() {
  const last = useProgress((state) => state.last)
  const user = useAccount((state) => state.user)
  const lastLesson = last ? COURSES.find((item) => item.id === last.course)?.modules.flatMap((module) => module.lessons).find((item) => item.id === last.lesson) : null
  return <>
    <section className="relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[12px] text-soft"><Sparkles size={13} className="text-accent" /> Photo · Vidéo · Retouche · Étalonnage</div>
          <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[56px]">Apprendre l’image<br /><span className="text-accent">en la fabriquant.</span></h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-soft">Des cours exigeants, des exercices concrets et un studio photo 3D où chaque réglage se comporte comme sur un vrai plateau : posemètre, flashs, modificateurs, objectifs.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {!user
              ? <Link to="/inscription" className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-black">Créer mon compte <ArrowRight size={16} /></Link>
              : !user.full
              ? <Link to="/acces" className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-black">Débloquer les cours <ArrowRight size={16} /></Link>
              : lastLesson && last
              ? <Link to={coursePath(last.course, last.lesson)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-black">Reprendre : {lastLesson.title} <ArrowRight size={16} /></Link>
              : <Link to="/parcours/photo" className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-black">Commencer le parcours photo <ArrowRight size={16} /></Link>}
            <Link to="/studio" className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-5 text-[14px] font-semibold text-ink hover:bg-raised"><Aperture size={16} /> {user?.full ? 'Ouvrir le studio 3D' : 'Essayer le studio 3D gratuitement'}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img src="/assets/site/portrait.jpg" alt="Portrait réalisé dans le studio 3D" className="row-span-2 h-full w-full rounded-2xl object-cover" />
          <img src="/assets/site/lifestyle.jpg" alt="Image lifestyle en lumière de fenêtre" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <img src="/assets/site/food.jpg" alt="Photo culinaire en contre-jour" className="aspect-[4/3] w-full rounded-2xl object-cover object-center" />
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">La méthode</h2>
      <p className="mt-3 max-w-2xl text-[24px] font-semibold leading-snug tracking-tight text-ink">Toute image se juge sur quatre piliers. On peut exceller sur trois et échouer sur le quatrième.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar, index) => <div key={pillar.title} className="rounded-2xl border border-line bg-panel p-5">
          <div className="font-mono text-[12px] text-accent">0{index + 1}</div>
          <div className="mt-2 text-[16px] font-semibold text-ink">{pillar.title}</div>
          <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{pillar.text}</p>
        </div>)}
      </div>
      <p className="mt-6 max-w-3xl text-[14px] leading-relaxed text-mute">Chaque parcours suit trois vitesses : <b className="text-soft">lente</b> pour comprendre un paramètre à la fois, <b className="text-soft">moyenne</b> pour s’entraîner sur consignes, <b className="text-soft">rapide</b> pour produire en conditions réelles.</p>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-4">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-[28px] font-semibold tracking-tight text-ink">Cours du formateur</h2>
        <Link to="/cours" className="text-[14px] font-semibold text-accent">Tout voir →</Link>
      </div>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-mute">Le cours de référence, de débutant à expert, rédigé d’après les supports de formation de Yannick Eliysha (XTUDIOO).</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{TEACHER_COURSES.map((item) => <CourseCard key={item.id} course={item} />)}</div>
    </section>

    <section className="mx-auto mt-12 max-w-6xl px-5 py-4">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-[28px] font-semibold tracking-tight text-ink">Ateliers pratiques</h2>
        <Link to="/parcours" className="text-[14px] font-semibold text-accent">Tout voir →</Link>
      </div>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-mute">Tutos, astuces, labos et exercices pour mettre le cours en pratique.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{ATELIERS.map((item) => <CourseCard key={item.id} course={item} />)}</div>
    </section>

    <section className="mx-auto mt-16 max-w-6xl px-5">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-panel lg:grid-cols-2">
        <img src="/assets/site/interview.jpg" alt="Plateau d’interview vidéo dans le studio 3D" className="h-full min-h-64 w-full object-cover" />
        <div className="p-8 lg:p-10">
          <div className="flex gap-2 text-accent"><Aperture size={18} /><Clapperboard size={18} /><Palette size={18} /></div>
          <h2 className="mt-4 text-[26px] font-semibold tracking-tight text-ink">Un vrai plateau, dans le navigateur</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-soft">12 modèles, 5 décors, du flash cobra au générateur de 2400 Ws, du reflex d’initiation à la caméra cinéma. Le posemètre, l’histogramme et la profondeur de champ reposent sur des modèles simplifiés de la lumière et de l’optique : un terrain d’entraînement avant le vrai studio.</p>
          <p className="mt-3 text-[14px] leading-relaxed text-mute">Ouvert à tous gratuitement, en version limitée ; les élèves inscrits ont toutes les missions, tous les décors et tout le matériel.</p>
          <Link to="/studio" className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-black">Entrer dans le studio <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  </>
}
