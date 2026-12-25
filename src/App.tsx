import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ClipboardList,
  Play,
  SlidersHorizontal,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { ConfirmModal } from './components/ConfirmModal';
import { QuestionBankModal } from './components/QuestionBankModal';
import { QuestionModal } from './components/QuestionModal';
import { RaceArena } from './components/RaceArena';
import { RosterModal } from './components/RosterModal';
import { TeacherPanel } from './components/TeacherPanel';
import { TrackingModal } from './components/TrackingModal';
import { WinnerModal } from './components/WinnerModal';
import {
  CHARACTER_PALETTES,
  DEFAULT_QUESTIONS,
  createDefaultStudents,
  createStudentId,
} from './data/defaults';
import type {
  AnswerKey,
  ConfirmDialogConfig,
  GamePhase,
  Question,
  QuestionStep,
  RacerState,
  Student,
} from './types/game';
import { soundEngine } from './utils/audio';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';
import { loadGameState, saveGameState } from './utils/storage';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildInitialRacers(students: Student[]): RacerState[] {
  const uncalled = students.filter((s) => !s.called);
  return uncalled.map((s, idx) => ({
    studentId: s.id,
    laneNumber: idx + 1,
    name: s.name,
    avatarIndex: s.avatarIndex,
    progress: 0,
    hopOffset: 0,
    tiltDeg: 0,
    scaleY: 1,
    finished: false,
    isWinner: false,
  }));
}

export default function App() {
  const initial = useMemo(() => loadGameState(), []);

  const [students, setStudents] = useState<Student[]>(initial.students);
  const [questions, setQuestions] = useState<Question[]>(initial.questions);
  const [usedQuestionIds, setUsedQuestionIds] = useState<string[]>(initial.usedQuestionIds);
  const [roundsPlayed, setRoundsPlayed] = useState<number>(initial.roundsPlayed);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initial.soundEnabled);
  const [lastSkippedId, setLastSkippedId] = useState<string | null>(initial.lastSkippedId);

  const [phase, setPhase] = useState<GamePhase>(() => {
    const uncalled = initial.students.filter((s) => !s.called);
    if (initial.students.length > 0 && uncalled.length === 0) return 'ALL_DONE';
    return 'IDLE';
  });

  const [racers, setRacers] = useState<RacerState[]>(() => buildInitialRacers(initial.students));
  const [winner, setWinner] = useState<Student | null>(null);
  const [winnerLaneNumber, setWinnerLaneNumber] = useState<number>(1);

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionOrderIndex, setQuestionOrderIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<AnswerKey | null>(null);
  const [questionStep, setQuestionStep] = useState<QuestionStep>('answering');

  const [rosterOpen, setRosterOpen] = useState(false);
  const [questionBankOpen, setQuestionBankOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogConfig | null>(null);

  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'normal' | 'big'>('big');
  const [toast, setToast] = useState<string | null>(null);

  const rafRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const uncalledStudents = useMemo(() => students.filter((s) => !s.called), [students]);
  const calledCount = students.length - uncalledStudents.length;
  const hasRemainingQuestions = usedQuestionIds.length < questions.length;

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  // Persist game state to localStorage
  useEffect(() => {
    saveGameState({
      students,
      questions,
      usedQuestionIds,
      roundsPlayed,
      soundEnabled,
      lastSkippedId,
    });
  }, [students, questions, usedQuestionIds, roundsPlayed, soundEnabled, lastSkippedId]);

  // Sync audio mute state
  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Cleanup animation frame & audio loops on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      soundEngine.stopRaceMusic();
    };
  }, []);

  const triggerConfetti = useCallback((intensity: 'normal' | 'big' = 'big') => {
    setConfettiIntensity(intensity);
    setConfettiKey((k) => k + 1);
  }, []);

  const resetTrackToIdle = useCallback(
    (nextStudents: Student[]) => {
      const nextUncalled = nextStudents.filter((s) => !s.called);
      setRacers(buildInitialRacers(nextStudents));
      setWinner(null);
      setCurrentQuestion(null);
      setSelectedAnswer(null);
      setQuestionStep('answering');
      if (nextStudents.length > 0 && nextUncalled.length === 0) {
        setPhase('ALL_DONE');
      } else {
        setPhase('IDLE');
      }
    },
    []
  );

  // Start the sack race!
  const handleStartRace = useCallback(() => {
    if (phase !== 'IDLE') return;
    if (students.length === 0) {
      showToast('Danh sách học sinh đang trống. Hãy mở Danh sách để thêm tên nhé!');
      return;
    }
    if (uncalledStudents.length === 0) {
      setPhase('ALL_DONE');
      return;
    }

    // Choose random winner from uncalled students (skip lastSkippedId when >= 2 remain)
    let eligiblePool = uncalledStudents;
    if (lastSkippedId && uncalledStudents.length > 1) {
      const filtered = uncalledStudents.filter((s) => s.id !== lastSkippedId);
      if (filtered.length > 0) eligiblePool = filtered;
    }
    const chosenWinner = eligiblePool[Math.floor(Math.random() * eligiblePool.length)];

    // Show ALL uncalled students in their roster order on the track!
    const heat = uncalledStudents;

    const heatRacers: RacerState[] = heat.map((s, idx) => ({
      studentId: s.id,
      laneNumber: idx + 1,
      name: s.name,
      avatarIndex: s.avatarIndex,
      progress: 0,
      hopOffset: 0,
      tiltDeg: 0,
      scaleY: 1,
      finished: false,
      isWinner: false,
    }));

    const laneNum = heat.findIndex((s) => s.id === chosenWinner.id) + 1;
    setWinner(chosenWinner);
    setWinnerLaneNumber(laneNum);
    setRacers(heatRacers);
    setPhase('RACING');

    // Race audio cues
    soundEngine.playWhistle();
    soundEngine.startRaceMusic();

    // Varied playful motion profiles per lane (~4 seconds race)
    const profiles = heatRacers.map((r) => {
      const isWin = r.studentId === chosenWinner.id;
      return {
        isWin,
        hopFreq: 6.5 + Math.random() * 2.8,
        hopAmp: 12 + Math.random() * 8,
        wobbleFreq: 9 + Math.random() * 4,
        phaseSeed: Math.random() * Math.PI * 2,
        targetProgress: isWin ? 100 : 66 + Math.random() * 26,
        midWave: (Math.random() - 0.5) * 14,
      };
    });

    const durationMs = 4100;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth playful ease out with dramatic final surge for the winner
      const baseEase = 1 - Math.pow(1 - t, 2.05);

      setRacers(
        heatRacers.map((r, idx) => {
          const p = profiles[idx];
          const midVariation = Math.sin(t * Math.PI * 2 + p.phaseSeed) * p.midWave * (1 - t);
          const winnerBoost = p.isWin && t > 0.62 ? Math.pow((t - 0.62) / 0.38, 1.5) * 12 : 0;
          const rawProgress = baseEase * (p.isWin ? 94 : p.targetProgress) + midVariation + winnerBoost;
          const clampedProgress = Math.max(0, Math.min(p.isWin ? 100 : p.targetProgress, rawProgress));

          const bounceSin = Math.sin(t * Math.PI * p.hopFreq + p.phaseSeed);
          const hopOffset = Math.abs(bounceSin) * p.hopAmp * (t < 0.96 ? 1 : 0.4);
          const tiltDeg = Math.sin(t * Math.PI * p.wobbleFreq + p.phaseSeed) * 8;
          const scaleY = 1 + (Math.abs(bounceSin) > 0.6 ? 0.06 : -0.04);

          return {
            ...r,
            progress: clampedProgress,
            hopOffset,
            tiltDeg,
            scaleY,
            finished: t >= 1,
            isWinner: t >= 1 && p.isWin,
          };
        })
      );

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setPhase('WINNER');
        soundEngine.playVictoryFanfare();
        triggerConfetti('big');
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [lastSkippedId, phase, showToast, students.length, triggerConfetti, uncalledStudents]);

  // Draw random unused question
  const drawNextQuestion = useCallback(
    (overrideUsedIds?: string[]) => {
      const used = overrideUsedIds ?? usedQuestionIds;
      const available = questions.filter((q) => !used.includes(q.id));
      if (available.length === 0) {
        setCurrentQuestion(null);
        setSelectedAnswer(null);
        setQuestionStep('bank_empty');
        return;
      }
      const next = available[Math.floor(Math.random() * available.length)];
      const nextUsed = [...used, next.id];
      setUsedQuestionIds(nextUsed);
      setCurrentQuestion(next);
      setQuestionOrderIndex(nextUsed.length);
      setSelectedAnswer(null);
      setQuestionStep('answering');
    },
    [questions, usedQuestionIds]
  );

  const handleOpenQuestion = useCallback(() => {
    if (!winner) return;
    soundEngine.playClick();
    setPhase('QUESTION');
    drawNextQuestion();
  }, [drawNextQuestion, winner]);

  const handleSelectAnswer = useCallback(
    (key: AnswerKey) => {
      if (questionStep === 'checked') return;
      soundEngine.playClick();
      setSelectedAnswer(key);
    },
    [questionStep]
  );

  const handleCheckAnswer = useCallback(() => {
    if (!currentQuestion || !selectedAnswer || questionStep === 'checked') return;
    setQuestionStep('checked');
    if (selectedAnswer === currentQuestion.correct) {
      soundEngine.playCorrectApplause();
      triggerConfetti('normal');
    } else {
      soundEngine.playEncourageSoft();
    }
  }, [currentQuestion, questionStep, selectedAnswer, triggerConfetti]);

  const handleNextQuestion = useCallback(() => {
    soundEngine.playClick();
    drawNextQuestion();
  }, [drawNextQuestion]);

  const handleShuffleReplayQuestions = useCallback(() => {
    soundEngine.playClick();
    const shuffled = shuffleArray(questions);
    setQuestions(shuffled);
    setUsedQuestionIds([]);
    drawNextQuestion([]);
    showToast('Đã xáo trộn bộ câu hỏi để chơi lại!');
  }, [drawNextQuestion, questions, showToast]);

  const handleConfirmCalled = useCallback(() => {
    if (!winner) return;
    soundEngine.playClick();
    const nextStudents = students.map((s) => (s.id === winner.id ? { ...s, called: true } : s));
    setStudents(nextStudents);
    setRoundsPlayed((r) => r + 1);
    setLastSkippedId(null);
    const remaining = nextStudents.filter((s) => !s.called).length;
    resetTrackToIdle(nextStudents);
    if (remaining === 0) {
      showToast('Hoan hô! Tất cả các bạn đã được tham gia!');
      triggerConfetti('big');
    } else {
      showToast(`Đã xác nhận bạn ${winner.name} đã tham gia!`);
    }
  }, [resetTrackToIdle, showToast, students, triggerConfetti, winner]);

  const handleRepick = useCallback(() => {
    if (!winner) return;
    soundEngine.playClick();
    setLastSkippedId(winner.id);
    const onlyOneLeft = uncalledStudents.length <= 1;
    resetTrackToIdle(students);
    if (onlyOneLeft) {
      showToast(`Chỉ còn duy nhất bạn ${winner.name} chưa được gọi. Trạng thái vẫn giữ nguyên chưa gọi.`);
    } else {
      showToast(`Giữ bạn ${winner.name} ở danh sách chưa gọi. Lượt sau sẽ bỏ qua bạn này!`);
    }
  }, [resetTrackToIdle, showToast, students, uncalledStudents.length, winner]);

  // Roster mutation handlers
  const handleReplaceAllStudents = (names: string[]) => {
    const next = names.map((name, idx) => ({
      id: createStudentId(idx),
      name,
      called: false,
      avatarIndex: idx % CHARACTER_PALETTES.length,
    }));
    setStudents(next);
    setRoundsPlayed(0);
    setLastSkippedId(null);
    resetTrackToIdle(next);
  };

  const handleAppendStudents = (names: string[]) => {
    const startIdx = students.length;
    const added = names.map((name, idx) => ({
      id: createStudentId(startIdx + idx),
      name,
      called: false,
      avatarIndex: (startIdx + idx) % CHARACTER_PALETTES.length,
    }));
    const next = [...students, ...added];
    setStudents(next);
    if (phase === 'IDLE' || phase === 'ALL_DONE') {
      resetTrackToIdle(next);
    }
  };

  const handleAddOneStudent = (name: string) => {
    const next = [
      ...students,
      {
        id: createStudentId(students.length),
        name,
        called: false,
        avatarIndex: students.length % CHARACTER_PALETTES.length,
      },
    ];
    setStudents(next);
    if (phase === 'IDLE' || phase === 'ALL_DONE') {
      resetTrackToIdle(next);
    }
  };

  const handleEditOneStudent = (id: string, name: string) => {
    const next = students.map((s) => (s.id === id ? { ...s, name } : s));
    setStudents(next);
    setRacers((prev) => prev.map((r) => (r.studentId === id ? { ...r, name } : r)));
    if (winner && winner.id === id) setWinner({ ...winner, name });
  };

  const handleDeleteOneStudent = (id: string) => {
    const next = students.filter((s) => s.id !== id);
    setStudents(next);
    if (lastSkippedId === id) setLastSkippedId(null);
    if (winner && winner.id === id) {
      resetTrackToIdle(next);
    } else if (phase === 'IDLE' || phase === 'ALL_DONE') {
      resetTrackToIdle(next);
    }
  };

  const requestClearRoster = () => {
    setConfirmDialog({
      title: 'Xóa toàn bộ danh sách?',
      message: 'Tất cả tên học sinh và trạng thái tham gia hiện tại sẽ bị xóa khỏi trình duyệt. Thao tác này không thể hoàn tác.',
      confirmLabel: 'Xóa danh sách',
      danger: true,
      onConfirm: () => {
        setStudents([]);
        setRoundsPlayed(0);
        setLastSkippedId(null);
        resetTrackToIdle([]);
        setConfirmDialog(null);
        showToast('Đã xóa toàn bộ danh sách học sinh.');
      },
    });
  };

  const handleLoadDefaultStudents = () => {
    const next = createDefaultStudents();
    setStudents(next);
    setRoundsPlayed(0);
    setLastSkippedId(null);
    resetTrackToIdle(next);
    showToast('Đã nạp lại 10 tên học sinh mẫu.');
  };

  // Question bank CRUD handlers
  const handleAddQuestion = (q: Omit<Question, 'id'>) => {
    const next: Question = {
      ...q,
      id: `q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    };
    setQuestions((prev) => [...prev, next]);
  };

  const handleUpdateQuestion = (updated: Question) => {
    setQuestions((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
    if (currentQuestion && currentQuestion.id === updated.id) {
      setCurrentQuestion(updated);
    }
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    setUsedQuestionIds((prev) => prev.filter((uid) => uid !== id));
    if (currentQuestion && currentQuestion.id === id) {
      setCurrentQuestion(null);
      setSelectedAnswer(null);
      setQuestionStep('answering');
    }
  };

  const handleShuffleQuestionBank = () => {
    soundEngine.playClick();
    setQuestions((prev) => shuffleArray(prev));
    setUsedQuestionIds([]);
    setCurrentQuestion(null);
    setSelectedAnswer(null);
    setQuestionStep('answering');
    showToast('Đã xáo trộn thứ tự các câu hỏi!');
  };

  const requestRestoreDefaultQuestions = () => {
    setConfirmDialog({
      title: 'Khôi phục 4 câu hỏi mặc định?',
      message: 'Ngân hàng câu hỏi hiện tại sẽ được thay bằng 4 câu hỏi ôn tập Bài 3: Máy tính và em mặc định.',
      confirmLabel: 'Khôi phục',
      onConfirm: () => {
        setQuestions(DEFAULT_QUESTIONS);
        setUsedQuestionIds([]);
        setCurrentQuestion(null);
        setSelectedAnswer(null);
        setQuestionStep('answering');
        setConfirmDialog(null);
        showToast('Đã khôi phục 4 câu hỏi mặc định!');
      },
    });
  };

  const requestResetAll = () => {
    setConfirmDialog({
      title: 'Chơi lại từ đầu?',
      message: 'Tất cả học sinh sẽ được đưa về trạng thái chưa được gọi, số lượt chơi về 0 và bộ câu hỏi sẽ được xáo trộn lại.',
      confirmLabel: 'Chơi lại từ đầu',
      onConfirm: () => {
        const next = students.map((s) => ({ ...s, called: false }));
        setStudents(next);
        setQuestions((prev) => shuffleArray(prev));
        setUsedQuestionIds([]);
        setRoundsPlayed(0);
        setLastSkippedId(null);
        setTrackingOpen(false);
        resetTrackToIdle(next);
        setConfirmDialog(null);
        showToast('Đã bắt đầu vòng chơi mới!');
      },
    });
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (!next) {
      soundEngine.stopRaceMusic();
    } else {
      soundEngine.setEnabled(true);
      soundEngine.playClick();
    }
  };

  // Keyboard shortcuts: Space starts race when idle; Escape closes secondary overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape') {
        if (confirmDialog) setConfirmDialog(null);
        else if (panelOpen) setPanelOpen(false);
        else if (questionBankOpen) setQuestionBankOpen(false);
        else if (rosterOpen) setRosterOpen(false);
        else if (trackingOpen) setTrackingOpen(false);
      } else if (
        e.key === ' ' &&
        phase === 'IDLE' &&
        !rosterOpen &&
        !questionBankOpen &&
        !trackingOpen &&
        !panelOpen &&
        !confirmDialog &&
        uncalledStudents.length > 0
      ) {
        e.preventDefault();
        handleStartRace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmDialog, handleStartRace, panelOpen, phase, questionBankOpen, rosterOpen, trackingOpen, uncalledStudents.length]);

  const canStartRace = phase === 'IDLE' && students.length > 0 && uncalledStudents.length > 0;

  return (
    <div className="min-h-screen w-full px-3 py-3 sm:px-6 sm:py-4">
      <ConfettiCanvas burstKey={confettiKey} intensity={confettiIntensity} />

      <div className="mx-auto flex max-w-[1360px] flex-col gap-3.5 sm:gap-4">
        {/* Top Bar */}
        <header className="panel-3d flex flex-col gap-3 rounded-[28px] px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div className="min-w-0">
            <h1
              className="title-3d font-display text-2xl font-extrabold leading-tight tracking-tight text-[#D9480F] sm:text-3xl lg:text-[36px]"
              style={{ textWrap: 'balance' }}
            >
              NHẢY BAO BỐ – AI NHANH HƠN?
            </h1>
            <p className="mt-0.5 text-sm font-semibold text-[#475569] sm:text-base">
              “Cùng tham gia cuộc đua nhảy bao bố để xem bạn nào may mắn được chọn nhé!”
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-2.5 shrink-0" aria-label="Tiện ích giáo viên">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setRosterOpen(true);
              }}
              className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-extrabold text-[#1E293B]"
            >
              <Users className="h-4 w-4 text-[#92400E]" />
              Danh sách
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTrackingOpen(true);
              }}
              className="btn-3d btn-3d-green inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-extrabold text-white"
            >
              <ClipboardList className="h-4 w-4" />
              Theo dõi
            </button>
            <button
              type="button"
              onClick={handleToggleSound}
              className="btn-3d btn-3d-white inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-extrabold text-[#1E293B]"
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#1B7AC9]" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-500" />
              )}
              {soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPanelOpen(true);
              }}
              className="btn-3d btn-3d-blue inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-extrabold text-white"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Điều khiển
            </button>
          </nav>
        </header>

        {/* Main Center 3D Arena */}
        <main>
          <RaceArena
            racers={racers}
            phase={phase}
            totalStudents={students.length}
            uncalledCount={uncalledStudents.length}
            onOpenRoster={() => setRosterOpen(true)}
            onResetAll={requestResetAll}
          />
        </main>

        {/* Bottom Primary 3D CTA & Live Stats */}
        <footer className="panel-3d flex flex-col items-center justify-between gap-4 rounded-[28px] px-5 py-4 md:flex-row md:px-7">
          <button
            type="button"
            disabled={!canStartRace}
            onClick={handleStartRace}
            className="btn-3d btn-3d-orange inline-flex w-full cursor-pointer items-center justify-center gap-3 whitespace-nowrap rounded-[22px] px-9 py-4 font-display text-2xl font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-45 sm:text-3xl md:w-auto"
          >
            <Play className="h-7 w-7 fill-white drop-shadow" />
            {phase === 'RACING' ? 'ĐANG THI ĐẤU...' : 'BẮT ĐẦU CUỘC ĐUA!'}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-5 text-base font-bold text-[#475569] sm:gap-8 sm:text-lg">
            <div className="flex items-baseline gap-2">
              <span>Chưa được gọi:</span>
              <span className="font-display text-3xl font-extrabold text-[#C2410C] tabular-nums">
                {uncalledStudents.length}
              </span>
            </div>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">·</span>
            <div className="flex items-baseline gap-2">
              <span>Đã tham gia:</span>
              <span className="font-display text-3xl font-extrabold text-[#15803D] tabular-nums">
                {calledCount}
              </span>
            </div>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">·</span>
            <div className="flex items-baseline gap-2">
              <span>Số lượt đã chơi:</span>
              <span className="font-display text-3xl font-extrabold text-[#1B7AC9] tabular-nums">
                {roundsPlayed}
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Winner Celebration Modal */}
      {phase === 'WINNER' && winner && (
        <WinnerModal
          winner={winner}
          laneNumber={winnerLaneNumber}
          uncalledCount={uncalledStudents.length}
          onOpenQuestion={handleOpenQuestion}
          onConfirmCalled={handleConfirmCalled}
          onRepick={handleRepick}
        />
      )}

      {/* Question Modal */}
      {phase === 'QUESTION' && winner && (
        <QuestionModal
          winner={winner}
          question={currentQuestion}
          questionNumberLabel={`Câu hỏi số ${questionOrderIndex} (Tin học lớp 3)`}
          usedCount={usedQuestionIds.length}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          step={questionStep}
          onSelectAnswer={handleSelectAnswer}
          onCheckAnswer={handleCheckAnswer}
          onNextQuestion={handleNextQuestion}
          onShuffleReplayQuestions={handleShuffleReplayQuestions}
          onConfirmCalled={handleConfirmCalled}
          onRepick={handleRepick}
          onClose={() => setPhase('WINNER')}
        />
      )}

      {/* Roster Management Modal */}
      {rosterOpen && (
        <RosterModal
          students={students}
          onClose={() => setRosterOpen(false)}
          onReplaceAll={handleReplaceAllStudents}
          onAppendNames={handleAppendStudents}
          onAddOne={handleAddOneStudent}
          onEditOne={handleEditOneStudent}
          onDeleteOne={handleDeleteOneStudent}
          onRequestClearAll={requestClearRoster}
          onLoadDefaults={handleLoadDefaultStudents}
        />
      )}

      {/* Question Bank Editor Modal */}
      {questionBankOpen && (
        <QuestionBankModal
          questions={questions}
          onClose={() => setQuestionBankOpen(false)}
          onAddQuestion={handleAddQuestion}
          onUpdateQuestion={handleUpdateQuestion}
          onDeleteQuestion={handleDeleteQuestion}
          onShuffleQuestions={handleShuffleQuestionBank}
          onRequestRestoreDefaults={requestRestoreDefaultQuestions}
        />
      )}

      {/* Tracking Board Modal */}
      {trackingOpen && (
        <TrackingModal
          students={students}
          roundsPlayed={roundsPlayed}
          onClose={() => setTrackingOpen(false)}
          onRequestResetAll={requestResetAll}
        />
      )}

      {/* Collapsible Teacher Control Drawer */}
      <TeacherPanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        phase={phase}
        questionStep={questionStep}
        hasSelectedAnswer={Boolean(selectedAnswer)}
        hasRemainingQuestions={hasRemainingQuestions}
        hasUncalledStudents={uncalledStudents.length > 0}
        totalStudents={students.length}
        soundEnabled={soundEnabled}
        onStartRace={handleStartRace}
        onOpenQuestion={handleOpenQuestion}
        onCheckAnswer={handleCheckAnswer}
        onNextQuestion={handleNextQuestion}
        onConfirmCalled={handleConfirmCalled}
        onRepick={handleRepick}
        onOpenRoster={() => setRosterOpen(true)}
        onOpenQuestionBank={() => setQuestionBankOpen(true)}
        onOpenTracking={() => setTrackingOpen(true)}
        onToggleSound={handleToggleSound}
        onResetAll={requestResetAll}
        onDownloadStandalone={() => {
          downloadStandaloneHtml();
          showToast('Đã tải file nhay-bao-bo-tin-hoc-3.html để mở offline!');
        }}
      />

      {/* In-app Confirmation Modal */}
      {confirmDialog && (
        <ConfirmModal config={confirmDialog} onCancel={() => setConfirmDialog(null)} />
      )}

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-modal-pop fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-2xl border-2 border-white/20 bg-[#1F2A37] px-5 py-3 text-sm font-bold text-white shadow-xl sm:text-base"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
