import { Play, Square, Download, Trash2, Palette } from "lucide-react";
import { ColorOption } from "@/types";
import { cn } from "@/lib/utils";

interface ControlBarProps {
  onClear: () => void;
  onDownload: () => void;
  isAnimating: boolean;
  onToggleAnim: () => void;
  currentColor: ColorOption;
  colors: ColorOption[];
  onSetColor: (c: ColorOption) => void;
}

export default function ControlBar({
  onClear,
  onDownload,
  isAnimating,
  onToggleAnim,
  currentColor,
  colors,
  onSetColor,
}: ControlBarProps) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-8 py-5 bg-zinc-900/90 backdrop-blur-xl border-t border-emerald-900/30 fixed bottom-0 left-0 right-0 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      
      {/* Zone Gauche: Animation */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        <button
          onClick={onToggleAnim}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95",
            isAnimating 
              ? "bg-zinc-800 text-red-400 border border-red-900/50 hover:bg-zinc-700"
              : "bg-emerald-600 text-white hover:bg-emerald-500"
          )}
        >
          {isAnimating ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          <span>{isAnimating ? "STOPPER L'ANIMATION" : "LANCER L'ANIMATION"}</span>
        </button>
      </div>

      {/* Zone Centre: Palette Couleurs */}
      <div className="flex items-center gap-4 bg-black/40 px-6 py-2 rounded-full border border-emerald-900/20">
        <Palette size={18} className="text-zinc-500" />
        <div className="h-4 w-[1px] bg-zinc-700 mx-2" />
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c.id}
              onClick={() => onSetColor(c)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-transform duration-200",
                c.class,
                currentColor.id === c.id 
                  ? "border-white scale-110 shadow-lg ring-2 ring-offset-2 ring-offset-zinc-900 ring-emerald-500/50" 
                  : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
              )}
              aria-label={`Select ${c.name}`}
              title={c.name}
            />
          ))}
        </div>
      </div>

      {/* Zone Droite: Actions Fichier */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-end">
        <button
          onClick={onClear}
          disabled={isAnimating}
          className="p-3 text-zinc-400 hover:text-red-400 hover:bg-red-900/10 rounded-xl transition-colors disabled:opacity-30"
          title="Tout effacer"
        >
          <Trash2 size={20} />
        </button>

        <button
          onClick={onDownload}
          disabled={isAnimating}
          className="flex items-center gap-2 px-5 py-3 bg-zinc-100 text-emerald-950 font-bold text-sm rounded-xl hover:bg-white hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100 shadow-lg"
        >
          <Download size={18} />
          <span>EXPORTER BINAIRE</span>
        </button>
      </div>
    </div>
  );
}