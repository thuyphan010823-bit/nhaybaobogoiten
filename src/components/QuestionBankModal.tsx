import { useState } from 'react';
import {
  Check,
  HelpCircle,
  Pencil,
  Plus,
  RotateCcw,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import type { AnswerKey, Question } from '../types/game';

interface QuestionBankModalProps {
  questions: Question[];
  onClose: () => void;
  onAddQuestion: (q: Omit<Question, 'id'>) => void;
  onUpdateQuestion: (q: Question) => void;
  onDeleteQuestion: (id: string) => void;
  onShuffleQuestions: () => void;
  onRequestRestoreDefaults: () => void;
}

const EMPTY_FORM = {
  prompt: '',
  optionA: '',
  optionB: '',
  optionC: '',
  correct: 'A' as AnswerKey,
};

export function QuestionBankModal({
  questions,
  onClose,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
  onShuffleQuestions,
  onRequestRestoreDefaults,
}: QuestionBankModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [notice, setNotice] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleEditClick = (q: Question) => {
    setEditingId(q.id);
    setForm({
      prompt: q.prompt,
      optionA: q.options.A,
      optionB: q.options.B,
      optionC: q.options.C,
      correct: q.correct,
    });
    setNotice(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = form.prompt.trim();
    const A = form.optionA.trim();
    const B = form.optionB.trim();
    const C = form.optionC.trim();
    if (!prompt || !A || !B || !C) {
      setNotice('Vui lòng nhập đầy đủ nội dung câu hỏi và cả 3 đáp án A, B, C.');
      return;
    }

    if (editingId) {
      onUpdateQuestion({
        id: editingId,
        prompt,
        options: { A, B, C },
        correct: form.correct,
      });
      setNotice('Đã lưu thay đổi câu hỏi!');
    } else {
      onAddQuestion({
        prompt,
        options: { A, B, C },
        correct: form.correct,
      });
      setNotice('Đã thêm câu hỏi mới vào ngân hàng!');
    }
    resetForm();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-[3px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qbank-title"
    >
      <div className="panel-3d animate-modal-pop flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[32px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 bg-gradient-to-b from-[#3DAEFF] via-[#1B80D9] to-[#135DA8] px-5 py-4 text-white shadow-[inset_0_3px_0_rgba(255,255,255,0.45),0_4px_0_rgba(15,23,42,0.16)] sm:px-7">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="h-7 w-7" />
            <h2 id="qbank-title" className="font-display text-2xl font-extrabold drop-shadow sm:text-3xl">
              Quản lý câu hỏi ôn tập
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-3d flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 border-white/70 bg-white/20 text-white hover:bg-white/30"
            aria-label="Đóng quản lý câu hỏi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#EFF6FF] px-5 py-3 text-sm font-bold text-[#1E293B] sm:px-7">
          <span className="tabular-nums">
            Tổng số câu hỏi hiện có: <strong className="text-[#1D4ED8]">{questions.length} câu</strong> (tự động lưu trên trình duyệt)
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={questions.length < 2}
              onClick={() => {
                onShuffleQuestions();
                setNotice('Đã xáo trộn thứ tự các câu hỏi và làm mới vòng hỏi!');
              }}
              className="btn-3d btn-3d-blue inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <Shuffle className="h-4 w-4" />
              Xáo trộn câu hỏi
            </button>
            <button
              type="button"
              onClick={onRequestRestoreDefaults}
              className="btn-3d btn-3d-gold inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold text-[#1E293B] sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Khôi phục 4 câu mặc định
            </button>
          </div>
        </div>

        {/* Body: Left form + Right list */}
        <div className="nice-scroll grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-5 lg:grid-cols-[1.05fr_1fr] sm:p-7">
          {/* Add / Edit Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-[#1E293B]">
                {editingId ? 'Sửa câu hỏi đang chọn' : 'Thêm câu hỏi mới'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="cursor-pointer text-sm font-bold text-[#1B7AC9] underline hover:text-[#1E3A8A]"
                >
                  Hủy sửa
                </button>
              )}
            </div>

            <div>
              <label htmlFor="q-prompt" className="text-sm font-bold text-[#334155]">
                Nội dung câu hỏi
              </label>
              <textarea
                id="q-prompt"
                rows={3}
                value={form.prompt}
                onChange={(e) => setForm((f) => ({ ...f, prompt: e.target.value }))}
                placeholder="Ví dụ: Bộ phận nào giúp hiển thị hình ảnh trên máy tính?"
                className="mt-1 w-full rounded-2xl border-2 border-slate-300 bg-white p-3 text-base font-medium text-[#1E293B] focus:border-[#1B7AC9] focus:outline-none"
              />
            </div>

            {(['A', 'B', 'C'] as AnswerKey[]).map((key) => {
              const field = key === 'A' ? 'optionA' : key === 'B' ? 'optionB' : 'optionC';
              const isCorrect = form.correct === key;
              return (
                <div key={key} className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, correct: key }))}
                    className={`btn-3d flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl font-display text-xl font-extrabold ${
                      isCorrect ? 'btn-3d-green text-white' : 'btn-3d-white text-[#1E293B]'
                    }`}
                    title={`Chọn ${key} làm đáp án đúng`}
                    aria-label={`Chọn ${key} làm đáp án đúng`}
                  >
                    {isCorrect ? <Check className="h-5 w-5" /> : key}
                  </button>
                  <input
                    type="text"
                    value={form[field]}
                    onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                    placeholder={`Đáp án ${key}...`}
                    className="flex-1 rounded-xl border-2 border-slate-300 bg-white px-3.5 py-2.5 text-base font-medium text-[#1E293B] focus:border-[#1B7AC9] focus:outline-none"
                  />
                </div>
              );
            })}

            <p className="text-xs font-semibold text-[#475569]">
              Nhấn vào ô chữ <strong>A / B / C</strong> bên trái để chọn đáp án đúng (đang chọn: <strong className="text-[#15803D]">{form.correct}</strong>).
            </p>

            {notice && (
              <div className="rounded-xl border border-[#1B7AC9]/30 bg-[#EFF6FF] px-3.5 py-2 text-sm font-bold text-[#1E3A8A]">
                {notice}
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className={`btn-3d inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-2.5 font-display text-lg font-extrabold text-white ${
                  editingId ? 'btn-3d-blue' : 'btn-3d-orange'
                }`}
              >
                {editingId ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                {editingId ? 'Lưu câu hỏi' : 'Thêm câu hỏi'}
              </button>
            </div>
          </form>

          {/* Existing Questions List */}
          <div className="flex flex-col">
            <h3 className="font-display text-xl font-extrabold text-[#1E293B]">
              Danh sách câu hỏi ({questions.length})
            </h3>
            <div className="nice-scroll mt-2.5 flex-1 space-y-3 overflow-y-auto pr-1" style={{ maxHeight: '420px' }}>
              {questions.length === 0 ? (
                <p className="rounded-2xl border-2 border-dashed border-slate-300 py-10 text-center text-sm font-semibold text-slate-500">
                  Chưa có câu hỏi nào. Hãy thêm câu hỏi ở bên trái hoặc bấm Khôi phục 4 câu mặc định.
                </p>
              ) : (
                questions.map((q, idx) => (
                  <div
                    key={q.id}
                    className={`rounded-2xl border-2 p-3.5 transition-colors ${
                      editingId === q.id
                        ? 'border-[#1B7AC9] bg-[#EFF6FF]'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-extrabold leading-snug text-[#1E293B] sm:text-base">
                        <span className="text-[#1B7AC9]">Câu {idx + 1}:</span> {q.prompt}
                      </p>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEditClick(q)}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                          aria-label={`Sửa câu ${idx + 1}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (editingId === q.id) resetForm();
                            onDeleteQuestion(q.id);
                          }}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                          aria-label={`Xóa câu ${idx + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-2 space-y-1 text-xs font-semibold text-[#475569] sm:text-sm">
                      {(['A', 'B', 'C'] as AnswerKey[]).map((k) => (
                        <p key={k} className={q.correct === k ? 'font-extrabold text-[#15803D]' : ''}>
                          {k}. {q.options[k]} {q.correct === k ? '✓' : ''}
                        </p>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="btn-3d btn-3d-blue cursor-pointer rounded-2xl px-7 py-2.5 font-display text-lg font-extrabold text-white"
          >
            Xong &amp; quay lại sân chơi
          </button>
        </div>
      </div>
    </div>
  );
}
