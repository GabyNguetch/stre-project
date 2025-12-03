import { cn } from "@/lib/utils";

interface LedBulbProps {
  isOn: boolean;
  colorClass: string;
  glowClass: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function LedBulb({ isOn, colorClass, glowClass, onClick, disabled }: LedBulbProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type="button"
      className={cn(
        "relative w-4 h-4 sm:w-6 sm:h-6 rounded-full transition-all duration-300 ease-in-out border border-white/5 shadow-inner",
        // État ÉTEINT : aspect verre sombre
        "bg-zinc-800/80 hover:bg-zinc-700/80 active:scale-95",
        isOn && [
          "scale-105 border-transparent z-10",
          colorClass,  // ex: bg-emerald-500
          glowClass    // ex: shadow-emerald-500
        ],
        // Petit reflet blanc pour l'effet ampoule (glossy)
        "before:content-[''] before:absolute before:top-[15%] before:left-[15%] before:w-[25%] before:h-[25%] before:rounded-full before:bg-white/40 before:pointer-events-none"
      )}
      aria-label="Toggle LED"
    />
  );
}