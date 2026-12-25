import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  RefreshCw,
  Shuffle,
  X,
  XCircle,
} from 'lucide-react';
import { QUIZ_MASCOT_3D } from '../data/defaults';
import type { AnswerKey, Question, QuestionStep, Student } from '../types/game';
import { CartoonCharacter } from './CartoonCharacter';

interface QuestionModalProps {
  winner: Student;
  question: Question | null;
  questionNumberLabel: string;
  usedCount: number;
  totalQuestions: number;
  selectedAnswer: AnswerKey | null;
  step: QuestionStep;
  onSelectAnswer: (key: AnswerKey) => void;
  onCheckAnswer: () => void;
  onNextQuestion: () => void;
  onShuffleReplayQuestions: () => void;
  onConfirmCalled: () => void;
  onRepick: () => void;
  onClose: () => void;
}

const OPTION_STYLES: Record<AnswerKey, { base: string; selected: string; badge: string }> = {
  A: {
    base: 'bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE] border-white text-[#1E3A8A] shadow-[0_5px_0_#93C5FD,0_8px_16px_rgba(37,99,235,0.14)] hover:brightness-105',
    selected: 'btn-3d-blue text-white scale-[1.01]',
    badge: 'bg-gradient-to-b from-[#60A5FA] to-[#2563EB] text-white shadow-[0_3px_0_#1E3A8A]',
  },
  B: {
    base: 'bg-gradient-to-b from-[#FFFBEB] to-[#FEF3C7] border-white text-[#78350F] shadow-[0_5px_0_#FCD34D,0_8px_16px_rgba(217,119,6,0.14)] hover:brightness-105',
    selected: 'btn-3d-gold text-[#1E293B] scale-[1.01]',
    badge: 'bg-gradient-to-b from-[#FBBF24] to-[#D97706] text-white shadow-[0_3px_0_#92400E]',
  },
  C: {
    base: 'bg-gradient-to-b from-[#FDF2F8] to-[#FCE7F3] border-white text-[#831843] shadow-[0_5px_0_#F9A8D4,0_8px_16px_rgba(219,39,119,0.14)] hover:brightness-105',
    selected: 'btn-3d-pink text-white scale-[1.01]',
    badge: 'bg-gradient-to-b from-[#F472B6] to-[#DB2777] text-white shadow-[0_3px_0_#831843]',
  },
};

export function QuestionModal({
  winner,
  question,
  questionNumberLabel,
  usedCount,
  totalQuestions,
  selectedAnswer,
  step,
  onSelectAnswer,
  onCheckAnswer,
  onNextQuestion,
  onShuffleReplayQuestions,
  onConfirmCalled,
  onRepick,
  onClose,
}: QuestionModalProps) {
  const [mascotFailed, setMascotFailed] = useState(false);
  const isCorrect = Boolean(question && step === 'checked' && selectedAnswer === question.correct);
  const isWrong = Boolean(question && step === 'checked' && selectedAnswer && selectedAnswer !== question.correct);
  const hasRemainingQuestions = usedCount < totalQuestions;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-[3px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-modal-title"
    >
      <div className="panel-3d animate-modal-pop nice-scroll relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-[32px]">
        {/* Glossy 3D Sky Blue Header Bar */}
        <div className="flex items-center justify-between gap-4 bg-gradient-to-b from-[#3DAEFF] via-[#1B80D9] to-[#135DA8] px-5 py-4 text-white shadow-[inset_0_3px_0_rgba(255,255,255,0.45),0_4px_0_rgba(15,23,42,0.16)] sm:px-7">
          <div className="min-w-0">
            <h2 id="question-modal-title" className="font-display truncate text-xl font-extrabold drop-shadow sm:text-2xl">
              Bài 3: Máy tính và em · Bạn trả lời: <span className="text-[#FEF08A]">{winner.name}</span>
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-sm font-bold text-white/95 tabular-nums">
              Đã mở {usedCount}/{totalQuestions} câu
            </span>
            <button
              type="button"
              onClick={onClose}
              className="btn-3d flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border-2 border-white/70 bg-white/20 text-white hover:bg-white/30"
              aria-label="Đóng khung câu hỏi"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          {step === 'bank_empty' || !question ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <CartoonCharacter avatarIndex={winner.avatarIndex} mood="happy" size={108} />
              <h3 className="title-3d font-display mt-5 text-3xl font-extrabold text-[#15803D] sm:text-4xl">
                Đã hoàn thành bộ câu hỏi!
              </h3>
              <p className="mt-2 max-w-lg text-base font-semibold text-[#475569] sm:text-lg">
                Cả {totalQuestions} câu hỏi ôn tập Bài 3: Máy tính và em đã được sử dụng trong vòng này. Cô/thầy có thể xáo trộn để chơi lại nhé!
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onShuffleReplayQuestions}
                  className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-2 rounded-2xl px-7 py-3.5 font-display text-xl font-extrabold text-[#1E293B]"
                >
                  <Shuffle className="h-5 w-5" />
                  XÁO TRỘN &amp; CHƠI LẠI CÂU HỎI
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[225px_1fr] md:items-start">
              {/* 3D Quiz Mascot Showcase (cropped cleanly above podium plaque) */}
              <div className="hidden flex-col items-center rounded-[26px] border-[3px] border-white bg-gradient-to-b from-[#E0F2FE] to-[#F0F9FF] p-3 text-center shadow-[0_8px_0_rgba(14,116,144,0.16),inset_0_3px_0_rgba(255,255,255,0.85)] md:flex">
                <div className="relative h-48 w-full overflow-hidden rounded-[20px] border-[3px] border-white bg-[#BAE6FD] shadow-inner">
                  {!mascotFailed ? (
                    <img
                      src={QUIZ_MASCOT_3D}
                      alt="Bạn nhỏ 3D cầm bảng câu hỏi"
                      referrerPolicy="no-referrer"
                      onError={() => setMascotFailed(true)}
                      className="h-[135%] w-full object-cover object-[center_8%]"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <CartoonCharacter avatarIndex={winner.avatarIndex} mood="thinking" size={96} />
                    </div>
                  )}
                </div>

                <div
                  className={`mt-3 w-full rounded-2xl border-2 border-white px-3 py-2 font-display text-base font-extrabold shadow-[0_4px_0_rgba(15,23,42,0.12)] ${
                    isCorrect
                      ? 'bg-gradient-to-b from-[#86EFAC] to-[#22C55E] text-white'
                      : isWrong
                        ? 'bg-gradient-to-b from-[#FDE68A] to-[#F59E0B] text-[#1E293B]'
                        : 'bg-gradient-to-b from-[#FEF08A] to-[#FACC15] text-[#1E293B]'
                  }`}
                >
                  {isCorrect
                    ? 'Tuyệt vời quá!'
                    : isWrong
                      ? 'Cố lên bạn nhé!'
                      : 'Chọn đáp án nhé!'}
                </div>
              </div>

              {/* Question Text + Chunky 3D A/B/C Buttons */}
              <div>
                <p className="font-display text-base font-extrabold text-[#1B7AC9]">{questionNumberLabel}</p>
                <h3
                  className="font-display mt-1 text-2xl font-extrabold leading-snug text-[#1E293B] sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  {question.prompt}
                </h3>

                <div className="mt-5 flex flex-col gap-3.5">
                  {(['A', 'B', 'C'] as AnswerKey[]).map((key) => {
                    const isSelected = selectedAnswer === key;
                    const isOptionCorrect = step === 'checked' && key === question.correct;
                    const isOptionWrongSelected = step === 'checked' && isSelected && key !== question.correct;
                    const style = OPTION_STYLES[key];

                    let cardClass = isSelected ? style.selected : style.base;
                    if (step === 'checked') {
                      if (isOptionCorrect) {
                        cardClass = 'btn-3d-green text-white';
                      } else if (isOptionWrongSelected) {
                        cardClass = 'btn-3d-red text-white';
                      } else {
                        cardClass = 'bg-slate-100 border-white text-slate-500 opacity-70 shadow-none';
                      }
                    }

                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={step === 'checked'}
                        onClick={() => onSelectAnswer(key)}
                        className={`btn-3d flex w-full cursor-pointer items-center gap-4 rounded-2xl border-[3px] px-4 py-3.5 text-left text-lg font-bold sm:px-5 sm:py-4 sm:text-xl ${cardClass} ${
                          step === 'checked' ? 'cursor-default' : ''
                        }`}
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-white font-display text-2xl font-extrabold ${
                            isOptionCorrect
                              ? 'bg-white text-[#15803D]'
                              : isOptionWrongSelected
                                ? 'bg-white text-[#BE123C]'
                                : isSelected
                                  ? 'bg-white text-[#1E293B]'
                                  : style.badge
                          }`}
                        >
                          {key}
                        </span>
                        <span className="flex-1 leading-snug">{question.options[key]}</span>
                        {step === 'checked' && isOptionCorrect && (
                          <CheckCircle2 className="h-7 w-7 shrink-0 text-white" aria-label="Đáp án đúng" />
                        )}
                        {step === 'checked' && isOptionWrongSelected && (
                          <XCircle className="h-7 w-7 shrink-0 text-white" aria-label="Chưa đúng" />
                        )}
                        {step === 'answering' && isSelected && (
                          <span className="shrink-0 rounded-xl bg-white/95 px-2.5 py-1 text-xs font-extrabold text-[#1E293B] shadow-sm">
                            Đã chọn
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Result Banner */}
                {step === 'checked' && (
                  <div
                    className={`mt-5 rounded-2xl border-[3px] border-white px-5 py-4 text-center shadow-[0_6px_0_rgba(15,23,42,0.14)] ${
                      isCorrect
                        ? 'bg-gradient-to-b from-[#DCFCE7] to-[#BBF7D0] text-[#14532D]'
                        : 'bg-gradient-to-b from-[#FEF9C3] to-[#FDE68A] text-[#78350F]'
                    }`}
                  >
                    <p className="font-display text-2xl font-extrabold sm:text-3xl">
                      {isCorrect ? 'CHÍNH XÁC! GIỎI LẮM!' : 'CHƯA CHÍNH XÁC! CỐ GẮNG LẦN SAU NHÉ!'}
                    </p>
                    {!isCorrect && (
                      <p className="mt-1 text-base font-bold">
                        Đáp án đúng là: <span className="text-[#15803D]">{question.correct}. {question.options[question.correct]}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Question Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={!selectedAnswer || step === 'checked'}
                    onClick={onCheckAnswer}
                    className="btn-3d btn-3d-orange inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-3 font-display text-lg font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Eye className="h-5 w-5" />
                    KIỂM TRA ĐÁP ÁN
                  </button>

                  {step === 'checked' && (
                    hasRemainingQuestions ? (
                      <button
                        type="button"
                        onClick={onNextQuestion}
                        className="btn-3d btn-3d-blue inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-3 font-display text-lg font-extrabold text-white"
                      >
                        <ArrowRight className="h-5 w-5" />
                        CÂU HỎI TIẾP THEO
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onShuffleReplayQuestions}
                        className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-3 font-display text-lg font-extrabold text-[#1E293B]"
                      >
                        <Shuffle className="h-5 w-5" />
                        XÁO TRỘN CHƠI LẠI
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Teacher Confirmation Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-slate-300/80 pt-4">
            <span className="text-sm font-semibold text-[#475569]">
              Sau khi bạn trả lời xong, cô/thầy bấm xác nhận để cập nhật bảng theo dõi:
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onConfirmCalled}
                className="btn-3d btn-3d-green inline-flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-2.5 text-base font-extrabold text-white"
              >
                <CheckCircle2 className="h-5 w-5" />
                XÁC NHẬN ĐÃ GỌI
              </button>
              <button
                type="button"
                onClick={onRepick}
                className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-2.5 text-base font-extrabold text-[#1E293B]"
              >
                <RefreshCw className="h-5 w-5" />
                CHỌN LẠI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
