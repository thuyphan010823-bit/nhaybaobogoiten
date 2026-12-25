import { useState } from 'react';
import { Check, Pencil, Plus, Trash2, Upload, X, Users } from 'lucide-react';
import { MAX_STUDENTS } from '../data/defaults';
import type { Student } from '../types/game';

interface RosterModalProps {
  students: Student[];
  onClose: () => void;
  onReplaceAll: (names: string[]) => void;
  onAppendNames: (names: string[]) => void;
  onAddOne: (name: string) => void;
  onEditOne: (id: string, name: string) => void;
  onDeleteOne: (id: string) => void;
  onRequestClearAll: () => void;
  onLoadDefaults: () => void;
}

export function RosterModal({
  students,
  onClose,
  onReplaceAll,
  onAppendNames,
  onAddOne,
  onEditOne,
  onDeleteOne,
  onRequestClearAll,
  onLoadDefaults,
}: RosterModalProps) {
  const [bulkText, setBulkText] = useState('');
  const [singleName, setSingleName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const calledCount = students.filter((s) => s.called).length;
  const uncalledCount = students.length - calledCount;

  const parseNames = (text: string): string[] =>
    text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

  const handleBulkReplace = () => {
    const names = parseNames(bulkText);
    if (names.length === 0) {
      setNotice('Vui lòng dán ít nhất 1 tên học sinh (mỗi tên một dòng).');
      return;
    }
    const capped = names.slice(0, MAX_STUDENTS);
    onReplaceAll(capped);
    setBulkText('');
    setNotice(
      names.length > MAX_STUDENTS
        ? `Đã cập nhật ${MAX_STUDENTS} học sinh đầu tiên (hỗ trợ tối đa ${MAX_STUDENTS} em).`
        : `Đã cập nhật danh sách gồm ${capped.length} học sinh.`
    );
  };

  const handleBulkAppend = () => {
    const names = parseNames(bulkText);
    if (names.length === 0) {
      setNotice('Vui lòng dán ít nhất 1 tên học sinh để thêm vào danh sách.');
      return;
    }
    const available = MAX_STUDENTS - students.length;
    if (available <= 0) {
      setNotice(`Danh sách đã đạt tối đa ${MAX_STUDENTS} học sinh.`);
      return;
    }
    const toAdd = names.slice(0, available);
    onAppendNames(toAdd);
    setBulkText('');
    setNotice(
      names.length > available
        ? `Đã thêm ${toAdd.length} học sinh (đã đủ giới hạn ${MAX_STUDENTS} em).`
        : `Đã thêm ${toAdd.length} học sinh vào danh sách.`
    );
  };

  const handleAddSingle = () => {
    const trimmed = singleName.trim();
    if (!trimmed) {
      setNotice('Hãy nhập tên học sinh trước khi nhấn Thêm.');
      return;
    }
    if (students.length >= MAX_STUDENTS) {
      setNotice(`Danh sách chỉ hỗ trợ tối đa ${MAX_STUDENTS} học sinh.`);
      return;
    }
    onAddOne(trimmed);
    setSingleName('');
    setNotice(`Đã thêm bạn "${trimmed}" vào danh sách.`);
  };

  const startEdit = (student: Student) => {
    setEditingId(student.id);
    setEditingName(student.name);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const trimmed = editingName.trim();
    if (!trimmed) return;
    onEditOne(editingId, trimmed);
    setEditingId(null);
    setEditingName('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-[2px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roster-title"
    >
      <div className="panel-3d animate-modal-pop flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#EAB308] px-5 py-4 shadow-[inset_0_3px_0_rgba(255,255,255,0.65),0_4px_0_rgba(161,98,7,0.2)] sm:px-7">
          <div className="flex items-center gap-2.5">
            <Users className="h-7 w-7 text-[#1E293B]" />
            <h2 id="roster-title" className="font-display text-2xl font-extrabold text-[#1E293B] sm:text-3xl">
              Quản lý danh sách học sinh
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-3d btn-3d-white flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#1E293B]"
            aria-label="Đóng quản lý danh sách"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#FEF9C3]/60 px-5 py-3 text-sm font-bold text-[#1F2A37] sm:px-7 sm:text-base">
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span>Tổng số: <strong className="text-[#1D4ED8]">{students.length}/{MAX_STUDENTS}</strong></span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Đã tham gia: <strong className="text-[#15803D]">{calledCount}</strong></span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Chưa được gọi: <strong className="text-[#C2410C]">{uncalledCount}</strong></span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onLoadDefaults}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#1F2A37] hover:bg-slate-100 sm:text-sm"
            >
              Dùng 10 tên mẫu
            </button>
            <button
              type="button"
              disabled={students.length === 0}
              onClick={onRequestClearAll}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DC2626] bg-[#FEE2E2] px-3 py-1.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FECACA] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Trash2 className="h-4 w-4" />
              Xóa danh sách
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="nice-scroll grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-5 md:grid-cols-2 sm:p-7">
          {/* Left: Bulk Import + Single Add */}
          <div className="flex flex-col gap-5">
            <div>
              <label htmlFor="bulk-names" className="font-display text-lg font-extrabold text-[#1F2A37]">
                Dán nhiều tên (mỗi tên một dòng)
              </label>
              <p className="mt-0.5 text-sm text-[#475569]">
                Tối đa {MAX_STUDENTS} học sinh. Tự động lưu trên trình duyệt.
              </p>
              <textarea
                id="bulk-names"
                rows={7}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={'Nguyễn Minh An\nTrần Bảo Châu\nLê Gia Huy\n...'}
                className="mt-2 w-full rounded-2xl border-2 border-[#CBD5E1] bg-white p-3.5 text-base font-medium text-[#1F2A37] focus:border-[#1B7AC9] focus:outline-none"
              />
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleBulkReplace}
                  className="btn-3d btn-3d-orange inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold text-white"
                >
                  <Upload className="h-4 w-4" />
                  Thay toàn bộ danh sách
                </button>
                <button
                  type="button"
                  onClick={handleBulkAppend}
                  className="btn-3d btn-3d-blue inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold text-white"
                >
                  <Plus className="h-4 w-4" />
                  Thêm vào cuối
                </button>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <label htmlFor="single-name" className="font-display text-lg font-extrabold text-[#1F2A37]">
                Thêm nhanh 1 học sinh
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="single-name"
                  type="text"
                  value={singleName}
                  onChange={(e) => setSingleName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddSingle();
                  }}
                  placeholder="Nhập tên học sinh..."
                  className="flex-1 rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-medium text-[#1F2A37] focus:border-[#1B7AC9] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSingle}
                  className="btn-3d btn-3d-green inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-extrabold text-white"
                >
                  <Plus className="h-4 w-4" />
                  Thêm
                </button>
              </div>
            </div>

            {notice && (
              <div className="rounded-xl border border-[#1B7AC9]/30 bg-[#EFF6FF] px-3.5 py-2.5 text-sm font-semibold text-[#1E3A8A]">
                {notice}
              </div>
            )}
          </div>

          {/* Right: Current Roster List with Inline Edit/Delete */}
          <div className="flex flex-col">
            <h3 className="font-display text-lg font-extrabold text-[#1F2A37]">
              Danh sách hiện tại ({students.length} bạn)
            </h3>
            <div className="nice-scroll mt-2 flex-1 space-y-2 overflow-y-auto rounded-2xl border-2 border-slate-200 bg-white p-3" style={{ maxHeight: '360px' }}>
              {students.length === 0 ? (
                <p className="py-12 text-center text-sm font-medium text-slate-500">
                  Danh sách đang trống. Hãy dán hoặc thêm tên học sinh ở bên trái.
                </p>
              ) : (
                students.map((student, idx) => (
                  <div
                    key={student.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
                      student.called
                        ? 'border-[#86EFAC] bg-[#F0FDF4]'
                        : 'border-slate-200 bg-[#FFFDF7]'
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <span className="w-6 shrink-0 text-right font-display text-sm font-extrabold text-slate-500 tabular-nums">
                        {idx + 1}.
                      </span>
                      {editingId === student.id ? (
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEdit();
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          autoFocus
                          className="min-w-0 flex-1 rounded-lg border-2 border-[#1B7AC9] bg-white px-2.5 py-1 text-base font-bold text-[#1F2A37] focus:outline-none"
                        />
                      ) : (
                        <span className="truncate text-base font-bold text-[#1F2A37]">
                          {student.name}
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className={`hidden text-xs font-bold sm:inline ${student.called ? 'text-[#15803D]' : 'text-[#C2410C]'}`}>
                        {student.called ? 'Đã gọi' : 'Chưa gọi'}
                      </span>
                      {editingId === student.id ? (
                        <button
                          type="button"
                          onClick={saveEdit}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#1D9B5E] text-white hover:bg-[#15803D]"
                          aria-label="Lưu tên mới"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEdit(student)}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                          aria-label={`Sửa tên ${student.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteOne(student.id)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                        aria-label={`Xóa ${student.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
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
