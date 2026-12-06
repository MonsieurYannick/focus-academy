import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })
void q

export const VFX1_QUIZZES: Record<string, QuizQuestion[]> = {}
