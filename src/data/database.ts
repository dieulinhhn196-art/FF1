import { unitsData } from './unitData';

// 1. Vocabulary Table
export const vocabularyTable = unitsData.flatMap(unit => unit.vocabulary.map(v => ({
  id: v.id,
  unit: v.unit,
  word: v.word,
  meaning: v.meaning,
  meaning_vi: v.meaning_vi,
  example: v.example,
  image_prompt: v.image_prompt,
  audio_text: v.audio_text,
  audio_url: v.audio_url
})));

// 2. Quiz Table
export const quizTable = unitsData.flatMap(unit => unit.activities.multiple_choice.map(q => ({
  id: q.id,
  unit: q.unit,
  question: q.question,
  options: q.options,
  correct_answer: q.correct_answer
})));

// 3. Matching Table (Removed)
export const matchingTable: any[] = [];
