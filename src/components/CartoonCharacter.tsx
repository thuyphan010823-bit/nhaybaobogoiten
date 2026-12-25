import { useState } from 'react';
import { CHARACTER_PALETTES, RACER_3D_IMAGES } from '../data/defaults';

export type CharacterMood = 'idle' | 'racing' | 'winner' | 'cheer' | 'thinking' | 'happy' | 'encourage';

interface CartoonCharacterProps {
  avatarIndex: number;
  sackNumber?: number;
  mood?: CharacterMood;
  size?: number;
  showSack?: boolean;
  waveArms?: boolean;
  className?: string;
}

export function CartoonCharacter({
  avatarIndex,
  sackNumber,
  mood = 'idle',
  size = 64,
  className = '',
}: CartoonCharacterProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const safeIndex = ((avatarIndex % CHARACTER_PALETTES.length) + CHARACTER_PALETTES.length) % CHARACTER_PALETTES.length;
  const palette = CHARACTER_PALETTES[safeIndex];
  const imageSrc = RACER_3D_IMAGES[safeIndex % RACER_3D_IMAGES.length];
  const isWinner = mood === 'winner' || mood === 'happy';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center select-none ${className}`}
      style={{
        height: `${size}px`,
        width: `${Math.round(size * 0.72)}px`,
      }}
    >
      {/* Clear full-body 3D Pixar student hopping in sack (transparent cutout, NO circle box!) */}
      {!imgFailed ? (
        <img
          src={imageSrc}
          alt="Học sinh 3D nhảy bao bố"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-contain ${
            isWinner
              ? 'drop-shadow-[0_0_10px_rgba(250,204,21,0.95)]'
              : 'drop-shadow-[0_4px_5px_rgba(15,23,42,0.34)]'
          }`}
          draggable={false}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center rounded-2xl border-2 border-white font-display text-lg font-extrabold text-white shadow-md"
          style={{ backgroundColor: palette.sackMain }}
        >
          {sackNumber ?? '★'}
        </div>
      )}

      {/* Compact glossy 3D number badge tucked at bottom-left of sack */}
      {typeof sackNumber === 'number' && (
        <span
          className="absolute -bottom-0.5 -left-1.5 flex items-center justify-center rounded-full border-2 border-white font-display font-extrabold text-white shadow-[0_2px_4px_rgba(0,0,0,0.35)] tabular-nums"
          style={{
            minWidth: `${Math.max(20, Math.round(size * 0.34))}px`,
            height: `${Math.max(20, Math.round(size * 0.34))}px`,
            paddingInline: '3px',
            fontSize: `${Math.max(10, Math.round(size * 0.19))}px`,
            background: `linear-gradient(180deg, ${palette.sackMain} 0%, ${palette.sackDark} 100%)`,
          }}
        >
          {sackNumber}
        </span>
      )}
    </div>
  );
}
