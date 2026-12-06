export interface QuizQuestion {
  question: string
  choices: string[]
  answer: number
  explanation: string
}

export interface Lesson {
  id: string
  title: string
  /** Durée de lecture et de pratique (minutes). */
  minutes: number
  summary: string
}

export interface Module {
  id: string
  title: string
  summary: string
  lessons: Lesson[]
}

export interface Course {
  id: string
  title: string
  tagline: string
  level: string
  hours: number
  status: 'available' | 'soon'
  accent: string
  /** Logiciels ou outils utilisés. */
  tools: string[]
  outcomes: string[]
  modules: Module[]
  /** 'formateur' : cours rédigé d'après les supports du formateur (rubrique « Cours du formateur »).
   *  Absent : atelier pratique (tutos, labos, exercices) de la rubrique « Ateliers pratiques ». */
  section?: 'formateur'
  /** Ressource de consultation (glossaire, tables, fiches) : pas de quiz ni de certificat. */
  reference?: boolean
}

/** Part de bonnes réponses pour valider un quiz (le serveur utilise la même valeur). */
export const QUIZ_PASS = 0.8

/** Question telle que l'élève la reçoit : la réponse et l'explication restent sur le serveur. */
export interface QuizQuestionPublic {
  question: string
  choices: string[]
}

export interface QuizGrade {
  score: number
  total: number
  results: { answer: number; explanation: string; correct: boolean }[]
}
