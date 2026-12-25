export interface Student {
  id: string;
  name: string;
  called: boolean;
  avatarIndex: number;
}

export type AnswerKey = 'A' | 'B' | 'C';

export interface Question {
  id: string;
  prompt: string;
  options: Record<AnswerKey, string>;
  correct: AnswerKey;
}

export type GamePhase = 'IDLE' | 'RACING' | 'WINNER' | 'QUESTION' | 'ALL_DONE';

export type QuestionStep = 'answering' | 'checked' | 'bank_empty';

export interface RacerState {
  studentId: string;
  laneNumber: number;
  name: string;
  avatarIndex: number;
  progress: number; // 0 to 100
  hopOffset: number; // px upward hop
  tiltDeg: number; // wiggle rotation
  scaleY: number; // squash & stretch
  finished: boolean;
  isWinner: boolean;
}

export interface CharacterPalette {
  sackMain: string;
  sackDark: string;
  sackStripe: string;
  shirt: string;
  hair: string;
  skin: string;
  hairStyle: 'ponytail' | 'spiky' | 'bob' | 'twinpuff' | 'cap' | 'curly' | 'parted' | 'bangs' | 'short' | 'braids';
  ribbon?: string;
}

export interface PersistedGameState {
  students: Student[];
  questions: Question[];
  usedQuestionIds: string[];
  roundsPlayed: number;
  soundEnabled: boolean;
  lastSkippedId: string | null;
}

export type ConfirmDialogConfig = {
  title: string;
  message: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void;
};
