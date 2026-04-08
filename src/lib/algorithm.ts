import { Vocabulary, UserProgress } from '../types';

/**
 * Learning Algorithm for Kids Vocabulary App
 * 
 * 1. First-time learning:
 *    - Show image + audio first.
 *    - Then show the word.
 *    - Ask the child to repeat.
 * 
 * 2. Practice mode:
 *    - Focus on 5-8 words per session.
 *    - Mix new words with words that have low mastery scores.
 *    - If an answer is wrong, add it back to the queue for the same session.
 * 
 * 3. Review mode:
 *    - Spaced repetition: Review words after 1 day, 3 days, 7 days.
 *    - Quick sessions (3-5 minutes).
 */

export function getNextSessionWords(
  allWords: Vocabulary[],
  progress: UserProgress,
  limit: number = 5
): Vocabulary[] {
  // Sort words by mastery (lowest first)
  const sortedWords = [...allWords].sort((a, b) => {
    const scoreA = progress.mastery[a.id] || 0;
    const scoreB = progress.mastery[b.id] || 0;
    return scoreA - scoreB;
  });

  // Take the first 'limit' words
  return sortedWords.slice(0, limit);
}

export function updateMastery(
  progress: UserProgress,
  wordId: string,
  isCorrect: boolean
): UserProgress {
  const currentScore = progress.mastery[wordId] || 0;
  let newScore = currentScore;

  if (isCorrect) {
    newScore = Math.min(100, currentScore + 20);
  } else {
    newScore = Math.max(0, currentScore - 10);
  }

  return {
    ...progress,
    mastery: {
      ...progress.mastery,
      [wordId]: newScore
    },
    points: isCorrect ? progress.points + 10 : progress.points
  };
}
