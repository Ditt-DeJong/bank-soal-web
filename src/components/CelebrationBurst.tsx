import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CelebrationBurstProps {
  triggerKey: number;
  accentHex?: string;
}

const PARTICLES = [
  { x: -64, y: -48, size: 8, rot: -35 },
  { x: -34, y: -74, size: 6, rot: 25 },
  { x: 0, y: -82, size: 9, rot: 0 },
  { x: 36, y: -72, size: 6, rot: 40 },
  { x: 66, y: -46, size: 8, rot: 55 },
  { x: -50, y: -22, size: 6, rot: -20 },
  { x: 52, y: -20, size: 6, rot: 20 },
];

export const CelebrationBurst = memo(function CelebrationBurst({
  triggerKey,
  accentHex = '#F59E0B',
}: CelebrationBurstProps) {
  const reduced = useReducedMotion();

  if (triggerKey <= 0 || reduced) {
    return null;
  }

  return (
    <div
      key={triggerKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-6 flex justify-center overflow-visible z-30"
    >
      <div className="relative w-1 h-1">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
            animate={{ x: p.x, y: p.y, scale: 1, opacity: 0, rotate: p.rot }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: idx * 0.025 }}
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: idx % 2 === 0 ? accentHex : '#34D399',
            }}
            className="absolute left-0 top-0 rounded-sm block"
          />
        ))}
      </div>
    </div>
  );
});
