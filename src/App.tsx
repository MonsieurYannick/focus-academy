import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './site/Layout'
import { HomePage } from './site/HomePage'
import { CatalogPage, TeacherCoursesPage } from './site/CatalogPage'
import { CoursePage } from './site/CoursePage'
import { LessonPage } from './site/LessonPage'
import { ProgressPage } from './site/ProgressPage'
import { NotFoundPage } from './site/NotFoundPage'
import { AccessPage, AccountPage, LoginPage, PaymentReturnPage, PrivacyPage, RequireAccess, RequireLogin, SignupPage } from './account/pages'
import { useAccount } from './account/store'
import { useProgress } from './courses/progress'
import { CertificatePage, CertificatesPage } from './account/certificates'

// Le studio 3D (Three.js, modèles), les labos et l'administration ne sont chargés que lorsqu'on les ouvre.
const ColorLab = lazy(() => import('./labs/ColorLab').then((module) => ({ default: module.ColorLab })))
const RetouchLab = lazy(() => import('./labs/RetouchLab').then((module) => ({ default: module.RetouchLab })))
const StudioPage = lazy(() => import('./studio/StudioPage').then((module) => ({ default: module.StudioPage })))
const AdminPage = lazy(() => import('./admin/AdminPage').then((module) => ({ default: module.AdminPage })))

function StudioLoading() {
  return <div className="grid h-full place-items-center bg-app text-[13px] text-mute">Chargement du studio 3D…</div>
}

const lazyPage = (page: ReactNode) => <Suspense fallback={<div className="p-10 text-mute">Chargement…</div>}>{page}</Suspense>

const router = createBrowserRouter([
  { path: '/studio', element: <Suspense fallback={<StudioLoading />}><StudioPage /></Suspense> },
  // Page publique et imprimable, hors de la mise en page du site (en-tête et pied de page absents à l’impression).
  { path: '/certificat/:code', element: <CertificatePage /> },
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'cours', element: <TeacherCoursesPage /> },
      { path: 'cours/:courseId', element: <CoursePage /> },
      { path: 'cours/:courseId/:lessonId', element: <RequireAccess><LessonPage /></RequireAccess> },
      { path: 'parcours', element: <CatalogPage /> },
      { path: 'parcours/:courseId', element: <CoursePage /> },
      { path: 'parcours/:courseId/:lessonId', element: <RequireAccess><LessonPage /></RequireAccess> },
      { path: 'progression', element: <RequireAccess><ProgressPage /></RequireAccess> },
      { path: 'certificats', element: <RequireAccess><CertificatesPage /></RequireAccess> },
      { path: 'labo/couleur', element: <RequireAccess>{lazyPage(<ColorLab />)}</RequireAccess> },
      { path: 'labo/retouche', element: <RequireAccess>{lazyPage(<RetouchLab />)}</RequireAccess> },
      { path: 'connexion', element: <LoginPage /> },
      { path: 'inscription', element: <SignupPage /> },
      { path: 'acces', element: <AccessPage /> },
      { path: 'paiement/retour', element: <RequireLogin><PaymentReturnPage /></RequireLogin> },
      { path: 'compte', element: <RequireLogin><AccountPage /></RequireLogin> },
      { path: 'confidentialite', element: <PrivacyPage /> },
      { path: 'admin', element: lazyPage(<AdminPage />) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

/** Charge la session au démarrage, puis la progression du compte connecté. */
function useSession() {
  const refresh = useAccount((state) => state.refresh)
  const userId = useAccount((state) => state.user?.id)
  useEffect(() => { refresh() }, [refresh])
  useEffect(() => {
    const progress = useProgress.getState()
    if (userId) progress.load().catch(() => undefined)
    else progress.clear()
  }, [userId])
}

export function App() {
  useSession()
  return <RouterProvider router={router} />
}
