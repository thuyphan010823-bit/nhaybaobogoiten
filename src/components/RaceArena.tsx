import { useState } from 'react';
import { RotateCcw, Trophy, Users } from 'lucide-react';
import { SCHOOLYARD_3D_BG } from '../data/defaults';
import type { GamePhase, RacerState } from '../types/game';
import { CartoonCharacter } from './CartoonCharacter';

interface RaceArenaProps {
  racers: RacerState[];
  phase: GamePhase;
  totalStudents: number;
  uncalledCount: number;
  onOpenRoster: () => void;
  onResetAll: () => void;
}

export function RaceArena({
  racers,
  phase,
  totalStudents,
  uncalledCount,
  onOpenRoster,
  onResetAll,
}: RaceArenaProps) {
  const [bgFailed, setBgFailed] = useState(false);
  const count = racers.length;

  // ONE unified open schoolyard track (NO ugly split boxes, NO scrollbars!)
  // When > 10 students, arrange them naturally in staggered depth columns behind the start line
  // just like a real joyful schoolyard sack race!
  const packCols = count <= 10 ? 1 : count <= 22 ? 2 : count <= 36 ? 3 : 4;
  const rowsPerPack = Math.max(1, Math.ceil(count / packCols));

  // Starting zone width expands smoothly when packing multiple staggered columns behind the start line
  const startLineLeftPct = packCols === 1 ? 14 : packCols === 2 ? 24 : packCols === 3 ? 32 : 39;
  const finishLineRightPct = 7;

  // Arena height stays balanced & cinematic on 1280x720 and 1440x900 projectors
  const arenaFieldHeight = packCols === 1 ? Math.max(460, Math.min(540, count * 56 + 32)) : 520;
  const charHeight =
    count <= 6 ? 70 : count <= 10 ? 48 : count <= 20 ? 48 : count <= 34 ? 42 : 36;
  const isSideLabel = packCols === 1;

  // Unused var guard removed cleanly
  void rowsPerPack;

  return (
    <section
      className="relative w-full overflow-hidden rounded-[30px] border-[4px] border-white bg-[#7EC8F2] shadow-[0_12px_0_rgba(30,58,95,0.18),0_22px_40px_rgba(15,23,42,0.22)]"
      aria-label="Sân chơi nhảy bao bố 3D"
    >
      {/* One single panoramic 3D Pixar schoolyard */}
      <div className="relative w-full overflow-hidden">
        {!bgFailed ? (
          <img
            src={SCHOOLYARD_3D_BG}
            alt="Sân trường hoạt hình 3D với cây xanh, cờ màu và bóng bay"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            draggable={false}
          />
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#74C7FF] via-[#A8E3FF] to-[#68C24E]" />
        )}

        {/* Very gentle bottom tint so white name tags and 3D shadows stay crisp */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-emerald-950/22"
          aria-hidden="true"
        />

        {/* Upper Sunny Sky Bar */}
        <div className="relative z-20 flex h-16 items-end justify-between px-4 pb-2 sm:h-20 sm:px-7">
          <div className="rounded-2xl border-2 border-white bg-gradient-to-b from-[#22C55E] to-[#15803D] px-3.5 py-1 font-display text-xs font-extrabold tracking-wide text-white shadow-[0_4px_0_#14532D] sm:text-sm">
            XUẤT PHÁT
          </div>

          {uncalledCount > 0 && phase !== 'ALL_DONE' && (
            <div className="rounded-2xl border-2 border-white bg-white/92 px-3.5 py-1 text-xs font-extrabold text-[#1E293B] shadow-[0_4px_12px_rgba(0,0,0,0.14)] sm:text-sm tabular-nums">
              {racers.length} bạn sẵn sàng trên sân trường
            </div>
          )}

          <div className="rounded-2xl border-2 border-white bg-gradient-to-b from-[#F87171] to-[#DC2626] px-3.5 py-1 font-display text-xs font-extrabold tracking-wide text-white shadow-[0_4px_0_#991B1B] sm:text-sm">
            VẠCH ĐÍCH
          </div>
        </div>

        {/* Open Grass Race Field */}
        <div className="relative z-10 w-full px-3 pb-4 sm:px-6">
          {totalStudents === 0 ? (
            <div className="panel-3d flex min-h-[320px] flex-col items-center justify-center rounded-[26px] px-6 py-10 text-center">
              <Users className="mb-3 h-14 w-14 text-[#1D80D9]" />
              <h3 className="font-display text-2xl font-extrabold text-[#1E293B] sm:text-3xl">
                Chưa có danh sách học sinh
              </h3>
              <p className="mt-2 max-w-md text-base font-medium text-[#475569]">
                Cô/thầy hãy mở mục Danh sách học sinh để thêm hoặc dán tên các bạn nhỏ trước khi bắt đầu cuộc đua nhé!
              </p>
              <button
                type="button"
                onClick={onOpenRoster}
                className="btn-3d btn-3d-gold mt-5 inline-flex cursor-pointer items-center gap-2 rounded-2xl px-7 py-3 font-display text-lg font-extrabold text-[#1E293B]"
              >
                <Users className="h-5 w-5" />
                MỞ DANH SÁCH HỌC SINH
              </button>
            </div>
          ) : phase === 'ALL_DONE' ? (
            <div className="panel-3d flex min-h-[320px] flex-col items-center justify-center rounded-[26px] px-6 py-10 text-center">
              <div className="mb-3 flex items-center justify-center gap-6">
                <div className="animate-winner-jump">
                  <CartoonCharacter avatarIndex={0} mood="winner" size={118} sackNumber={1} />
                </div>
                <Trophy className="h-16 w-16 text-[#EAB308] drop-shadow-[0_6px_0_rgba(161,98,7,0.3)]" />
                <div className="animate-winner-jump" style={{ animationDelay: '0.2s' }}>
                  <CartoonCharacter avatarIndex={2} mood="winner" size={118} sackNumber={2} />
                </div>
              </div>
              <h3 className="title-3d font-display text-2xl font-extrabold text-[#C2410C] sm:text-4xl">
                HOAN HÔ! TẤT CẢ CÁC BẠN ĐÃ ĐƯỢC THAM GIA!
              </h3>
              <p className="mt-2 text-base font-semibold text-[#475569] sm:text-lg">
                Cả {totalStudents} bạn trong lớp đều đã hoàn thành lượt nhảy bao bố 3D!
              </p>
              <button
                type="button"
                onClick={onResetAll}
                className="btn-3d btn-3d-orange mt-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl px-8 py-3.5 font-display text-xl font-extrabold text-white"
              >
                <RotateCcw className="h-5 w-5" />
                CHƠI LẠI TỪ ĐẦU
              </button>
            </div>
          ) : (
            <div
              className="relative w-full"
              style={{ height: `${arenaFieldHeight}px` }}
            >
              {/* Subtle soft grassy lane stripes for classic ≤10 count only (no heavy boxes!) */}
              {packCols === 1 && (
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl" aria-hidden="true">
                  {racers.map((r, i) => (
                    <div
                      key={r.studentId}
                      className={`flex-1 border-b border-dashed border-white/30 last:border-b-0 ${
                        i % 2 === 0 ? 'bg-white/[0.04]' : 'bg-black/[0.03]'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* ONE shared white Starting Line */}
              <div
                className="pointer-events-none absolute inset-y-1 z-10 w-2 rounded-full bg-white/95 shadow-[0_0_12px_rgba(255,255,255,0.95)]"
                style={{ left: `${startLineLeftPct}%` }}
                aria-hidden="true"
              />

              {/* ONE shared Checkered Finish Line */}
              <div
                className="pointer-events-none absolute inset-y-1 z-10 w-6 rounded-sm border-x-2 border-white shadow-[0_0_16px_rgba(0,0,0,0.32)] sm:w-7"
                style={{
                  right: `${finishLineRightPct}%`,
                  backgroundImage:
                    'conic-gradient(#1E293B 90deg, #FFFFFF 90deg 180deg, #1E293B 180deg 270deg, #FFFFFF 270deg)',
                  backgroundSize: '14px 14px',
                }}
                aria-hidden="true"
              />

              {/* ALL Students Placed Directly on the Open 3D Lawn */}
              {racers.map((racer, idx) => {
                // Pack staggered depth columns behind the starting line (col 0 = front closest to start line)
                const colIdx = packCols === 1 ? 0 : idx % packCols;
                const rowIdx = packCols === 1 ? idx : Math.floor(idx / packCols);
                const totalRowsThisCol = Math.ceil((count - colIdx) / packCols);

                // Even vertical spread inside the open field with subtle stagger between columns
                const baseY =
                  totalRowsThisCol <= 1
                    ? 48
                    : 6 + (rowIdx / (totalRowsThisCol - 1)) * 84;
                const staggerY = packCols > 1 && colIdx % 2 === 1 ? Math.min(3.5, 42 / totalRowsThisCol) : 0;
                const yPct = Math.min(90, baseY + staggerY);

                // Horizontal starting slot cleanly behind the white starting line
                const colSpacingPct = packCols === 1 ? 0 : (startLineLeftPct - 6) / packCols;
                const startXPct =
                  packCols === 1
                    ? 7.5
                    : startLineLeftPct - 5.5 - colIdx * colSpacingPct;

                // Target finish X is right across the shared checkered line!
                const finishXPct = 100 - finishLineRightPct - (isSideLabel ? 7 : 3);
                const travelPct = finishXPct - startXPct;
                const currentXPct = startXPct + (Math.min(Math.max(racer.progress, 0), 100) / 100) * travelPct;

                const isRacing = phase === 'RACING';
                const isWinnerPose = racer.isWinner && (phase === 'WINNER' || phase === 'QUESTION');

                return (
                  <div
                    key={racer.studentId}
                    className={`pointer-events-none absolute flex items-center will-change-transform ${
                      isSideLabel ? 'flex-row' : 'flex-col'
                    }`}
                    style={{
                      left: `${currentXPct}%`,
                      top: `${yPct}%`,
                      zIndex: isWinnerPose ? 40 : 12 + rowIdx,
                      transform: isSideLabel ? 'translate3d(-32%, -50%, 0)' : 'translate3d(-50%, -45%, 0)',
                    }}
                  >
                    {/* Dust puff while hopping */}
                    {isRacing && (
                      <span
                        className="animate-dust-puff absolute bottom-3 -left-2 h-2.5 w-2.5 rounded-full bg-amber-100/95"
                        style={{ animationDelay: `${(idx % 5) * 0.1}s` }}
                        aria-hidden="true"
                      />
                    )}

                    {/* Winner golden sparkles */}
                    {isWinnerPose && (
                      <>
                        <span
                          className="animate-star-pop absolute -left-5 -top-4 text-2xl"
                          aria-hidden="true"
                        >
                          ⭐
                        </span>
                        <span
                          className="animate-star-pop absolute -right-4 -top-4 text-2xl"
                          style={{ animationDelay: '0.3s' }}
                          aria-hidden="true"
                        >
                          ✨
                        </span>
                      </>
                    )}

                    {/* Full-body 3D Sack-Race Student hopping directly on the sunny grass */}
                    <div
                      className={
                        isWinnerPose
                          ? 'animate-winner-jump'
                          : isRacing
                            ? ''
                            : 'animate-idle-hop'
                      }
                      style={
                        isRacing
                          ? {
                              transform: `translate3d(0, ${-racer.hopOffset * (packCols >= 3 ? 0.65 : 1)}px, 0) rotate(${racer.tiltDeg}deg) scaleY(${racer.scaleY})`,
                            }
                          : !isWinnerPose
                            ? { animationDelay: `${(idx * 0.13) % 1.2}s` }
                            : undefined
                      }
                    >
                      <CartoonCharacter
                        avatarIndex={racer.avatarIndex}
                        sackNumber={racer.laneNumber}
                        mood={isWinnerPose ? 'winner' : isRacing ? 'racing' : 'idle'}
                        size={isWinnerPose ? Math.round(charHeight * 1.32) : charHeight}
                      />
                    </div>

                    {/* Crisp Name Tag (beside character when ≤10, compact under feet when >10) */}
                    <span
                      className={`whitespace-nowrap rounded-lg px-1.5 font-extrabold leading-tight shadow-[0_2px_4px_rgba(0,0,0,0.22)] ${
                        isSideLabel
                          ? 'ml-1.5 py-0.5 text-xs sm:text-sm'
                          : 'mt-0.5 max-w-[92px] truncate py-0 text-center text-[10px]'
                      } ${
                        isWinnerPose
                          ? 'border border-white bg-gradient-to-b from-[#FEF08A] to-[#FACC15] text-[#1E293B]'
                          : 'bg-white/94 text-[#1E293B]'
                      }`}
                    >
                      {racer.name}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
