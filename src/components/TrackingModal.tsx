import { useState } from 'react';
import { CheckCircle2, Clock, ClipboardList, RotateCcw, X } from 'lucide-react';
import type { Student } from '../types/game';

interface TrackingModalProps {
  students: Student[];
  roundsPlayed: number;
  onClose: () => void;
  onRequestResetAll: () => void;
}

type FilterMode = 'all' | 'uncalled' | 'called';

export function TrackingModal({
  students,
  roundsPlayed,
  onClose,
  onRequestResetAll,
}: TrackingModalProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const total = students.length;
  const calledCount = students.filter((s) => s.called).length;
  const uncalledCount = total - calledCount;
  const percent = total > 0 ? Math.round((calledCount / total) * 100) : 0;

  const filtered = students.filter((s) => {
    if (filter === 'called') return s.called;
    if (filter === 'uncalled') return !s.called;
    return true;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-[2px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-title"
    >
      <div className="panel-3d animate-modal-pop flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[32px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 bg-gradient-to-b from-[#4ADE80] via-[#16A34A] to-[#15803D] px-5 py-4 text-white shadow-[inset_0_3px_0_rgba(255,255,255,0.45),0_4px_0_rgba(20,83,45,0.22)] sm:px-7">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-7 w-7" />
            <h2 id="tracking-title" className="font-display text-2xl font-extrabold drop-shadow sm:text-3xl">
              Bảng theo dõi học sinh
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-3d flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 border-white/70 bg-white/20 text-white hover:bg-white/30"
            aria-label="Đóng bảng theo dõi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Metrics & Progress Bar */}
        <div className="border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-center">
              <p className="text-xs font-bold text-slate-600">Tổng số học sinh</p>
              <p className="font-display text-2xl font-extrabold text-[#1F2A37] tabular-nums">{total}</p>
            </div>
            <div className="rounded-2xl border-2 border-[#86EFAC] bg-[#F0FDF4] px-3 py-2.5 text-center">
              <p className="text-xs font-bold text-[#166534]">Đã tham gia</p>
              <p className="font-display text-2xl font-extrabold text-[#15803D] tabular-nums">{calledCount}</p>
            </div>
            <div className="rounded-2xl border-2 border-[#FED7AA] bg-[#FFF7ED] px-3 py-2.5 text-center">
              <p className="text-xs font-bold text-[#9A3412]">Chưa được gọi</p>
              <p className="font-display text-2xl font-extrabold text-[#C2410C] tabular-nums">{uncalledCount}</p>
            </div>
            <div className="rounded-2xl border-2 border-[#BAE6FD] bg-[#F0F9FF] px-3 py-2.5 text-center">
              <p className="text-xs font-bold text-[#075985]">Số lượt đã chơi</p>
              <p className="font-display text-2xl font-extrabold text-[#0369A1] tabular-nums">{roundsPlayed}</p>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-sm font-bold text-[#1F2A37]">
              <span>Tiến độ tham gia của cả lớp</span>
              <span className="tabular-nums text-[#15803D]">{percent}% ({calledCount}/{total})</span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[#1F2A37] bg-slate-100">
              <div
                className="h-full bg-gradient-to-r from-[#22C55E] to-[#16A34A] transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: 'all', label: `Tất cả (${total})` },
                  { id: 'uncalled', label: `Chưa gọi (${uncalledCount})` },
                  { id: 'called', label: `Đã tham gia (${calledCount})` },
                ] as { id: FilterMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                    filter === tab.id
                      ? 'bg-white text-[#1F2A37] shadow-sm'
                      : 'text-slate-600 hover:text-[#1F2A37]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={calledCount === 0 && roundsPlayed === 0}
              onClick={onRequestResetAll}
              className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-[#1E293B] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Chơi lại từ đầu
            </button>
          </div>
        </div>

        {/* Status Grid */}
        <div className="nice-scroll flex-1 overflow-y-auto p-5 sm:p-7">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-base font-medium text-slate-500">
              Không có học sinh nào trong mục này.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {filtered.map((student) => {
                const idx = students.findIndex((s) => s.id === student.id) + 1;
                return (
                  <div
                    key={student.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 ${
                      student.called
                        ? 'border-[#16A34A] bg-[#DCFCE7] text-[#14532D]'
                        : 'border-[#F59E0B] bg-[#FFFBEB] text-[#78350F]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="font-display text-base font-extrabold opacity-75 tabular-nums">
                        {idx}.
                      </span>
                      <span className="truncate text-base font-extrabold text-[#1F2A37]">
                        {student.name}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold sm:text-sm">
                      {student.called ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                          Đã tham gia
                        </>
                      ) : (
                        <>
                          <Clock className="h-4 w-4 text-[#D97706]" />
                          Chưa được gọi
                        </>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
