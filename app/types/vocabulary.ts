export type Language = 'indonesia' | 'english' | 'korean';
export type Category = 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase';

export interface Vocabulary {
  id: string;
  word: string;
  meaning: string;
  example: string;
  category: Category;
  sourceLanguage: Language;
  targetLanguage: Language;
  notes?: string;
  synonyms?: string[];
  createdAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  correctAnswer: string;
  options: string[];
  type: 'multiple-choice' | 'typing';
}