export type ChapterId = 1 | 2 | 3 | 4 | 5;
export interface Lesson { title: string; facts: string[] }
export interface Topic { id: string; chapter: ChapterId; order: number; title: string; emoji: string; summary: string; story: string; lessons: Lesson[] }
export interface Place { name: string; lat: number; lon: number }
export interface Fact {
  id: string; title: string; text: string; hook: string; emoji: string; importance: 1 | 2 | 3;
  year?: number; yearEnd?: number; yearLabel?: string; place?: Place; contrast?: string; note?: string;
}
export interface Question { id: string; facts: string[]; type: 'single' | 'multi' | 'tf' | 'statement'; stem: string; options: string[]; answer: number[]; explain: string }
export interface TopicFile { topic: Topic; facts: Fact[]; questions: Question[] }
