import { AlertTriangle } from 'lucide-react';
import type { ConfirmDialogConfig } from '../types/game';

interface ConfirmModalProps {
  config: ConfirmDialogConfig;
  onCancel: () => void;
}

export function ConfirmModal({ config, onCancel }: ConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="panel-3d animate-modal-pop w-full max-w-md rounded-[30px] p-6">
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-white shadow-[0_4px_0_rgba(15,23,42,0.14)] ${
              config.danger
                ? 'bg-gradient-to-b from-[#FCA5A5] to-[#EF4444] text-white'
                : 'bg-gradient-to-b from-[#FDE68A] to-[#F59E0B] text-[#1E293B]'
            }`}
          >
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h3 id="confirm-title" className="font-display text-2xl font-extrabold text-[#1E293B]">
              {config.title}
            </h3>
            <p className="mt-1.5 text-base font-medium leading-relaxed text-[#475569]">
              {config.message}
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="btn-3d btn-3d-white cursor-pointer rounded-2xl px-5 py-2.5 text-base font-extrabold text-[#1E293B]"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={config.onConfirm}
            className={`btn-3d cursor-pointer rounded-2xl px-5 py-2.5 text-base font-extrabold text-white ${
              config.danger ? 'btn-3d-red' : 'btn-3d-orange'
            }`}
          >
            {config.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
