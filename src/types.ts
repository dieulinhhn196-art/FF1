export interface Vocabulary {
  id: string;
  word: string;
  phonics: string;
  meaning: string;
  meaning_vi?: string;
  example: string;
  image_prompt: string;
  audio_text: string;
  audio_url?: string;
  unit: string;
}

export interface QuizQuestion {
  id: string;
  unit: string;
  type?: string;
  question: string;
  options: string[];
  correct_answer: string;
  audio?: string;
  display?: string;
}

export interface MatchingItem {
  id: string;
  unit: string;
  word: string;
  match_item: string; // This could be an image prompt or a meaning
}

export type LessonActivityType = 'choose_meaning' | 'listen' | 'missing';

export interface LessonActivity {
  type: LessonActivityType;
  question?: string;
  options?: string[];
  correct?: string;
  audio?: string;
  display?: string;
  answer?: string;
  words?: string[];
  images?: string[];
}

export interface Lesson {
  name: string;
  activities: LessonActivity[];
}

export interface UnitModule {
  unit: string;
  vocabulary: Vocabulary[];
  lessons: Lesson[];
  activities: {
    flashcard: string[]; // IDs of vocabulary
    multiple_choice: QuizQuestion[];
    listening: {
      description: string;
      correct_answer: string;
      options: string[];
    }[];
  };
  speaking: string[];
  review: string[];
  values: string;
}

export interface UserProgress {
  mastery: Record<string, number>; // wordId -> score (0-100)
  streak: number;
  points: number;
  badges: string[];
  lastPractice: string; // ISO date
}
