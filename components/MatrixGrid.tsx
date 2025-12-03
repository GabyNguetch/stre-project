import { Matrix } from "@/types";
import LedBulb from "./LedBulb";

interface MatrixGridProps {
  data: Matrix;
  matrixIndex: number;
  activeColor: string;
  activeGlow: string;
  onToggle: (matrixIdx: number, rowIdx: number, colIdx: number) => void;
  isDrawingMode: boolean; // Si faux (animation), on désactive le clic
}

export default function MatrixGrid({
  data,
  matrixIndex,
  activeColor,
  activeGlow,
  onToggle,
  isDrawingMode
}: MatrixGridProps) {
  return (
    <div className="relative group p-3 bg-zinc-950 rounded-xl border border-emerald-900/30 shadow-2xl backdrop-blur-md">
      {/* Reflet décoratif cadre */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
      
      <div className="flex flex-col gap-1 sm:gap-1.5 relative z-10">
        {data.map((row, rIdx) => (
          <div key={rIdx} className="flex gap-1 sm:gap-1.5">
            {row.map((val, cIdx) => (
              <LedBulb
                key={`${matrixIndex}-${rIdx}-${cIdx}`}
                isOn={val === 1}
                colorClass={activeColor}
                glowClass={activeGlow}
                disabled={!isDrawingMode}
                onClick={() => isDrawingMode && onToggle(matrixIndex, rIdx, cIdx)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}