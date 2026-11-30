import type { PastPaper, SubjectId, SubjectMeta, Topic } from '@/lib/types';
import { english } from './english';
import { mathematics } from './mathematics';
import { management } from './management';
import rawPastPapers from './past-papers.json';

/** Priority order: English (1), MIL (2), Maths (3). */
export const subjects: SubjectMeta[] = [english, management, mathematics].sort(
  (a, b) => a.priority - b.priority,
);

export const subjectById: Record<SubjectId, SubjectMeta> = {
  english,
  mathematics,
  management,
};

export const allTopics: Topic[] = subjects.flatMap((s) => s.topics);

export const pastPapers = rawPastPapers as PastPaper[];

export const totalPastItems = pastPapers.reduce((n, p) => n + p.items.length, 0);

export function topicsForSubject(subjectId: SubjectId): Topic[] {
  return subjectById[subjectId]?.topics ?? [];
}

export function findTopic(topicId: string): Topic | undefined {
  return allTopics.find((t) => t.id === topicId);
}

/** URL segment for a topic: `english:lexis` → `lexis`. */
export function topicSlug(topicId: string): string {
  return topicId.includes(':') ? topicId.split(':').pop()! : topicId;
}

export function findTopicBySlug(subjectId: SubjectId, slug: string): Topic | undefined {
  return topicsForSubject(subjectId).find((t) => topicSlug(t.id) === slug);
}

export function topicPath(topic: Topic): string {
  return `/subjects/${topic.subject}/${topicSlug(topic.id)}/`;
}

export function papersForSubject(subjectId: SubjectId): PastPaper[] {
  return pastPapers.filter((p) => p.subject === subjectId);
}

export function flashcardsForSubject(subjectId: SubjectId) {
  return subjectById[subjectId].topics.flatMap((t) => t.flashcards);
}

export const allFlashcards = allTopics.flatMap((t) => t.flashcards);

export function countQuizQuestions(subjectId: SubjectId): number {
  return subjectById[subjectId].topics.reduce((n, t) => n + t.quiz.length, 0);
}
