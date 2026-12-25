import { CheckCircle2, HelpCircle, RefreshCw, Sparkles } from 'lucide-react';
import { RACER_3D_IMAGES } from '../data/defaults';
import type { Student } from '../types/game';

interface WinnerModalProps {
  winner: Student;
  laneNumber: number;
  uncalledCount: number;
  onOpenQuestion: () => void;
  onConfirmCalled: () => void;
  onRepick: () => void;
}

export function WinnerModal({
  winner,
  laneNumber,
  uncalledCount,
  onOpenQuestion,
  onConfirmCalled,
  onRepick,
}: WinnerModalProps) {
  const heroImg = RACER_3D_IMAGES[winner.avatarIndex % RACER_3D_IMAGES.length];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="winner-title"
    >
      <div className="panel-3d animate-banner-zoom relative w-full max-w-2xl overflow-hidden rounded-[34px] p-6 text-center sm:p-8">
        {/* Glossy 3D rainbow top ribbon */}
        <div className="absolute inset-x-0 top-0 h-3.5 bg-gradient-to-r from-[#FF7E29] via-[#FACC15] to-[#22C55E]" />

        <div className="mt-2 flex items-center justify-center gap-4">
          <Sparkles className="h-9 w-9 text-[#F59E0B] drop-shadow" aria-hidden="true" />
          <div className="animate-winner-jump relative flex h-44 w-36 items-center justify-center sm:h-48 sm:w-40">
            <img
              src={heroImg}
              alt={winner.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(15,23,42,0.28)]"
              draggable={false}
            />
            <span className="absolute bottom-2 left-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-[#FF8F3A] to-[#D94608] font-display text-lg font-extrabold text-white shadow-md tabular-nums">
              {laneNumber}
            </span>
          </div>
          <Sparkles className="h-9 w-9 text-[#F59E0B] drop-shadow" aria-hidden="true" />
        </div>

        <p className="mt-4 font-display text-lg font-extrabold tracking-wide text-[#15803D] sm:text-xl">
          CHÚC MỪNG!
        </p>

        <h2
          id="winner-title"
          className="title-3d font-display mt-1 text-3xl font-extrabold leading-tight text-[#C2410C] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          BẠN <span className="text-[#1D4ED8]">{winner.name.toUpperCase()}</span> ĐÃ VỀ ĐÍCH!
        </h2>

        <p className="mt-3 text-sm font-medium text-[#475569] sm:text-base">
          Bạn vẫn ở trạng thái <strong>chưa được gọi</strong> cho đến khi cô/thầy bấm <strong>Xác nhận đã gọi</strong>.
          {uncalledCount === 1 && ' (Đây là bạn chưa được gọi duy nhất còn lại.)'}
        </p>

        {/* Primary 3D CTA: Open Question */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onOpenQuestion}
            className="btn-3d btn-3d-orange inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-9 py-4 font-display text-2xl font-extrabold text-white sm:w-auto"
          >
            <HelpCircle className="h-7 w-7" />
            MỞ CÂU HỎI
          </button>
        </div>

        {/* Secondary 3D Teacher Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onConfirmCalled}
            className="btn-3d btn-3d-green inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-2.5 text-base font-extrabold text-white"
          >
            <CheckCircle2 className="h-5 w-5" />
            XÁC NHẬN ĐÃ GỌI
          </button>
          <button
            type="button"
            onClick={onRepick}
            className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-2.5 text-base font-extrabold text-[#1E293B]"
          >
            <RefreshCw className="h-5 w-5" />
            CHỌN LẠI
          </button>
        </div>
      </div>
    </div>
  );
}
