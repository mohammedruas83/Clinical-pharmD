import React, { useState } from 'react';
import rxMortar3d from '../assets/images/rx_mortar_pestle_3d_1797714689736.jpg';
import { Maximize2, X } from 'lucide-react';

interface RxMortar3DCardProps {
  compact?: boolean;
}

export const RxMortar3DCard: React.FC<RxMortar3DCardProps> = ({ compact = false }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [zoomed, setZoomed] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <>
      <div
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        className={`group relative rounded-2xl overflow-hidden border border-teal-400/25 bg-gradient-to-br from-[#06111e] via-[#091c2b] to-[#0a2730] shadow-2xl transition-transform duration-300 ease-out will-change-transform ${
          compact ? 'aspect-[16/10]' : 'h-full min-h-[280px] sm:min-h-[340px]'
        }`}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <img
          src={rxMortar3d}
          alt="3D studio render of frosted glass mortar and pestle with brushed gold Rx pharmacy emblem, glowing teal capsules, and orbital rings"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Subtle editorial scrim & corner emblem caption */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050f1c]/85 via-transparent to-[#050f1c]/20" />

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold tracking-wider uppercase text-amber-300">
              Clinical Pharmacy Emblem
            </p>
            <p className="text-xs font-medium text-slate-100">
              3D Rx · Mortar &amp; Pestle Studio Visual
            </p>
          </div>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Zoom 3D Rx mortar and pestle visual"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#06111e]/80 border border-white/15 text-[11px] font-semibold text-white hover:bg-teal-700/90 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Zoom
          </button>
        </div>
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#06111e] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close zoomed visual"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-[#06111e]/80 border border-white/20 text-white flex items-center justify-center hover:bg-teal-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={rxMortar3d}
              alt="3D studio render of frosted glass mortar and pestle with brushed gold Rx emblem"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </>
  );
};
