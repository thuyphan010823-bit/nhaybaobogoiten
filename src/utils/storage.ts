import { DEFAULT_QUESTIONS, MAX_STUDENTS, createDefaultStudents } from '../data/defaults';
import type { PersistedGameState, Question, Student } from '../types/game';

const STORAGE_KEY = 'nhay_bao_bo_tin_hoc_3_v1';

function isValidQuestion(q: unknown): q is Question {
  if (!q || typeof q !== 'object') return false;
  const cand = q as Partial<Question>;
  return (
    typeof cand.id === 'string' &&
    typeof cand.prompt === 'string' &&
    Boolean(cand.options && typeof cand.options.A === 'string' && typeof cand.options.B === 'string' && typeof cand.options.C === 'string') &&
    (cand.correct === 'A' || cand.correct === 'B' || cand.correct === 'C')
  );
}

function isValidStudent(s: unknown): s is Student {
  if (!s || typeof s !== 'object') return false;
  const cand = s as Partial<Student>;
  return (
    typeof cand.id === 'string' &&
    typeof cand.name === 'string' &&
    cand.name.trim().length > 0 &&
    typeof cand.called === 'boolean' &&
    typeof cand.avatarIndex === 'number'
  );
}

export function loadGameState(): PersistedGameState {
  const fallback: PersistedGameState = {
    students: createDefaultStudents(),
    questions: DEFAULT_QUESTIONS,
    usedQuestionIds: [],
    roundsPlayed: 0,
    soundEnabled: true,
    lastSkippedId: null,
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedGameState>;

    const students = Array.isArray(parsed.students)
      ? parsed.students.filter(isValidStudent).slice(0, MAX_STUDENTS)
      : fallback.students;

    const questions = Array.isArray(parsed.questions) && parsed.questions.every(isValidQuestion) && parsed.questions.length > 0
      ? parsed.questions
      : DEFAULT_QUESTIONS;

    const questionIds = new Set(questions.map((q) => q.id));
    const usedQuestionIds = Array.isArray(parsed.usedQuestionIds)
      ? parsed.usedQuestionIds.filter((id): id is string => typeof id === 'string' && questionIds.has(id))
      : [];

    const roundsPlayed = typeof parsed.roundsPlayed === 'number' && parsed.roundsPlayed >= 0 ? parsed.roundsPlayed : 0;
    const soundEnabled = typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true;
    const lastSkippedId = typeof parsed.lastSkippedId === 'string' ? parsed.lastSkippedId : null;

    return {
      students,
      questions,
      usedQuestionIds,
      roundsPlayed,
      soundEnabled,
      lastSkippedId,
    };
  } catch {
    return fallback;
  }
}

export function saveGameState(state: PersistedGameState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
