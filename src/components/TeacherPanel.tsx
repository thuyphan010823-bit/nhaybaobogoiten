import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Download,
  Eye,
  HelpCircle,
  Play,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { GamePhase, QuestionStep } from '../types/game';

interface TeacherPanelProps {
  open: boolean;
  onClose: () => void;
  phase: GamePhase;
  questionStep: QuestionStep;
  hasSelectedAnswer: boolean;
  hasRemainingQuestions: boolean;
  hasUncalledStudents: boolean;
  totalStudents: number;
  soundEnabled: boolean;
  onStartRace: () => void;
  onOpenQuestion: () => void;
  onCheckAnswer: () => void;
  onNextQuestion: () => void;
  onConfirmCalled: () => void;
  onRepick: () => void;
  onOpenRoster: () => void;
  onOpenQuestionBank: () => void;
  onOpenTracking: () => void;
  onToggleSound: () => void;
  onResetAll: () => void;
  onDownloadStandalone: () => void;
}

export function TeacherPanel({
  open,
  onClose,
  phase,
  questionStep,
  hasSelectedAnswer,
  hasRemainingQuestions,
  hasUncalledStudents,
  totalStudents,
  soundEnabled,
  onStartRace,
  onOpenQuestion,
  onCheckAnswer,
  onNextQuestion,
  onConfirmCalled,
  onRepick,
  onOpenRoster,
  onOpenQuestionBank,
  onOpenTracking,
  onToggleSound,
  onResetAll,
  onDownloadStandalone,
}: TeacherPanelProps) {
  if (!open) return null;

  const canStartRace = phase === 'IDLE' && hasUncalledStudents && totalStudents > 0;
  const canOpenQuestion = phase === 'WINNER';
  const canCheckAnswer = phase === 'QUESTION' && questionStep === 'answering' && hasSelectedAnswer;
  const canNextQuestion = phase === 'QUESTION' && questionStep === 'checked' && hasRemainingQuestions;
  const canConfirm = phase === 'WINNER' || phase === 'QUESTION';
  const canRepick = phase === 'WINNER' || phase === 'QUESTION';
  const canResetAll = totalStudents > 0;

  const btnBase =
    'btn-3d flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm font-extrabold disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <aside
      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col border-l-[4px] border-white bg-gradient-to-b from-[#FFFFFF] to-[#F1F5F9] shadow-[-12px_0_32px_rgba(15,23,42,0.24)]"
      aria-label="Bảng điều khiển giáo viên"
    >
      <div className="panel-3d-dark flex items-center justify-between px-5 py-4 text-white">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-[#FACC15]" />
          <h2 className="font-display text-xl font-extrabold">Điều khiển giáo viên</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="btn-3d flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/40 bg-white/15 text-white hover:bg-white/25"
          aria-label="Đóng bảng điều khiển"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="nice-scroll flex-1 space-y-2.5 overflow-y-auto p-4">
        <button
          type="button"
          disabled={!canStartRace}
          onClick={() => {
            onStartRace();
            onClose();
          }}
          className={`${btnBase} btn-3d-orange text-white`}
        >
          <Play className="h-4 w-4 shrink-0" />
          1. BẮT ĐẦU CUỘC ĐUA!
        </button>

        <button
          type="button"
          disabled={!canOpenQuestion}
          onClick={() => {
            onOpenQuestion();
            onClose();
          }}
          className={`${btnBase} btn-3d-blue text-white`}
        >
          <HelpCircle className="h-4 w-4 shrink-0" />
          2. MỞ CÂU HỎI
        </button>

        <button
          type="button"
          disabled={!canCheckAnswer}
          onClick={onCheckAnswer}
          className={`${btnBase} btn-3d-gold text-[#1E293B]`}
        >
          <Eye className="h-4 w-4 shrink-0" />
          3. KIỂM TRA ĐÁP ÁN
        </button>

        <button
          type="button"
          disabled={!canNextQuestion}
          onClick={onNextQuestion}
          className={`${btnBase} btn-3d-blue text-white`}
        >
          <ArrowRight className="h-4 w-4 shrink-0" />
          4. CÂU HỎI TIẾP THEO
        </button>

        <button
          type="button"
          disabled={!canConfirm}
          onClick={() => {
            onConfirmCalled();
            onClose();
          }}
          className={`${btnBase} btn-3d-green text-white`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          5. XÁC NHẬN ĐÃ GỌI
        </button>

        <button
          type="button"
          disabled={!canRepick}
          onClick={() => {
            onRepick();
            onClose();
          }}
          className={`${btnBase} btn-3d-gold text-[#1E293B]`}
        >
          <RefreshCw className="h-4 w-4 shrink-0" />
          6. CHỌN LẠI
        </button>

        <div className="my-2 border-t border-dashed border-slate-300" />

        <button
          type="button"
          onClick={() => {
            onOpenRoster();
            onClose();
          }}
          className={`${btnBase} btn-3d-white text-[#1E293B]`}
        >
          <Users className="h-4 w-4 shrink-0 text-[#1B7AC9]" />
          7. DANH SÁCH HỌC SINH
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenQuestionBank();
            onClose();
          }}
          className={`${btnBase} btn-3d-white text-[#1E293B]`}
        >
          <HelpCircle className="h-4 w-4 shrink-0 text-[#D9480F]" />
          8. THAY ĐỔI CÂU HỎI
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenTracking();
            onClose();
          }}
          className={`${btnBase} btn-3d-white text-[#1E293B]`}
        >
          <ClipboardList className="h-4 w-4 shrink-0 text-[#1D9B5E]" />
          9. BẢNG THEO DÕI
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className={`${btnBase} btn-3d-white text-[#1E293B]`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 shrink-0 text-[#D97706]" />
          ) : (
            <VolumeX className="h-4 w-4 shrink-0 text-slate-400" />
          )}
          10. ÂM THANH: {soundEnabled ? 'BẬT' : 'TẮT'}
        </button>

        <button
          type="button"
          disabled={!canResetAll}
          onClick={() => {
            onResetAll();
            onClose();
          }}
          className={`${btnBase} btn-3d-red text-white`}
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          11. CHƠI LẠI TỪ ĐẦU
        </button>

        <div className="my-2 border-t border-dashed border-slate-300" />

        <button
          type="button"
          onClick={onDownloadStandalone}
          className={`${btnBase} btn-3d-white text-[#1E3A8A]`}
        >
          <Download className="h-4 w-4 shrink-0" />
          Tải file HTML độc lập
        </button>
        <p className="px-1 text-xs leading-relaxed text-slate-500">
          Lưu thành 1 file HTML duy nhất để mở trực tiếp bằng Chrome/Edge khi dạy offline.
        </p>
      </div>
    </aside>
  );
}
