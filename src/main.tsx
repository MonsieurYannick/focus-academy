import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { useStudio } from './studio/store'

// Accès de débogage en développement uniquement.
if (import.meta.env.DEV) (window as unknown as { __studio: typeof useStudio }).__studio = useStudio

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
