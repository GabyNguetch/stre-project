"use client";

import { useState, useEffect, useRef } from "react";
import { BoardState, ColorOption } from "@/types";
import { generateProteusBinary } from "@/lib/utils";
import MatrixGrid from "@/components/MatrixGrid";
import ControlBar from "@/components/ControlPanel";
import toast, { Toaster } from "react-hot-toast";
import { Leaf } from "lucide-react"; // Élément déco

// Définition des couleurs thème Pharmacie
const COLORS: ColorOption[] = [
  { id: 'classic', name: 'Vert Pharmacie', class: 'bg-emerald-500', glowClass: 'shadow-[0_0_15px_#10b981]' },
  { id: 'neon', name: 'Vert Néon', class: 'bg-green-400', glowClass: 'shadow-[0_0_20px_#4ade80]' },
  { id: 'cross', name: 'Rouge Croix', class: 'bg-red-500', glowClass: 'shadow-[0_0_15px_#ef4444]' }, // Rare mais utilisé
  { id: 'info', name: 'Bleu Information', class: 'bg-cyan-400', glowClass: 'shadow-[0_0_15px_#22d3ee]' },
];

const ROWS = 8;
const COLS = 8;
const MATRICES_COUNT = 4;

const createEmptyBoard = (): BoardState => 
  Array(MATRICES_COUNT).fill(null).map(() => Array(ROWS).fill(null).map(() => Array(COLS).fill(0)));

export default function PharmacieStrePage() {
  // --- États ---
  const [staticBoard, setStaticBoard] = useState<BoardState>(createEmptyBoard()); // Dessin de l'utilisateur
  const [displayBoard, setDisplayBoard] = useState<BoardState>(createEmptyBoard()); // Ce qui est affiché (animation ou dessin)
  const [currentColor, setCurrentColor] = useState<ColorOption>(COLORS[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef<NodeJS.Timeout | null>(null);
  
  // Compteur pour l'effet de défilement
  const frameTick = useRef(0);

  // Synchronisation : En mode dessin, l'affichage suit le dessin statique
  useEffect(() => {
    if (!isAnimating) {
      setDisplayBoard(staticBoard);
    }
  }, [staticBoard, isAnimating]);

  // --- Logique Métier ---

  const toggleLed = (matrixIdx: number, rowIdx: number, colIdx: number) => {
    if (isAnimating) return;
    const newBoard = [...staticBoard];
    // Copie profonde pour éviter mutation directe
    const matrix = newBoard[matrixIdx].map(row => [...row]);
    newBoard[matrixIdx] = matrix;
    
    // Toggle (0 -> 1, 1 -> 0)
    matrix[rowIdx][colIdx] = matrix[rowIdx][colIdx] ? 0 : 1;
    
    setStaticBoard(newBoard);
  };

  const clearBoard = () => {
    setStaticBoard(createEmptyBoard());
    toast.success("Tableau effacé avec succès !", {
      style: { background: '#064e3b', color: '#fff', border: '1px solid #10b981' },
      iconTheme: { primary: '#10b981', secondary: '#064e3b' }
    });
  };

  const handleDownload = () => {
    try {
      const blob = generateProteusBinary(staticBoard);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `pharmacie_sequence_${Date.now()}.bin`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success("Fichier binaire généré !", {
        icon: '💾',
        style: { background: '#ecfccb', color: '#14532d', fontWeight: 'bold' }
      });
    } catch (e) {
      toast.error("Erreur lors de la génération");
    }
  };

  // --- Logique d'Animation "Magique" ---
  // Défilement du dessin vers la droite (effet panneau déroulant) + Cycle couleur
  const toggleAnimation = () => {
    if (isAnimating) {
      // Arrêt
      setIsAnimating(false);
      if (animationRef.current) clearInterval(animationRef.current);
      frameTick.current = 0;
      toast("Animation stoppée", { icon: 'Kd' });
    } else {
      // Démarrage
      setIsAnimating(true);
      toast.success("Animation lancée !", { icon: '🚀' });
      
      animationRef.current = setInterval(() => {
        frameTick.current += 1;
        const tick = frameTick.current;

        // Effet de changement de couleur dynamique
        // Change la couleur toutes les 5 frames
        const colorIdx = Math.floor((tick / 10) % COLORS.length);
        setCurrentColor(COLORS[colorIdx]);

        // Calcul du nouvel état "animé" (Shift/Scroll vers la droite)
        // Pour simuler un long panneau de 4 matrices (32 colonnes total)
        const totalCols = MATRICES_COUNT * COLS;
        const shiftAmount = tick % totalCols;

        setDisplayBoard(prevBoard => {
            // Reconstruire une vue "plate" de toutes les lignes concaténées
            const newBoardState: BoardState = createEmptyBoard();

            // Pour chaque ligne de hauteur (0 à 7)
            for (let r = 0; r < ROWS; r++) {
                // Récupérer la ligne entière étendue sur les 4 matrices (ex: 32 bits)
                let fullRow: number[] = [];
                for(let m=0; m < MATRICES_COUNT; m++) {
                    fullRow = [...fullRow, ...staticBoard[m][r]];
                }

                // Appliquer le décalage circulaire (Scroll)
                const shiftedRow = [
                    ...fullRow.slice(fullRow.length - shiftAmount),
                    ...fullRow.slice(0, fullRow.length - shiftAmount)
                ];

                // Redistribution dans les 4 matrices
                for(let m=0; m < MATRICES_COUNT; m++) {
                    const colStart = m * COLS;
                    newBoardState[m][r] = shiftedRow.slice(colStart, colStart + COLS) as (0 | 1)[];
                }
            }
            return newBoardState;
        });

      }, 150); // Vitesse de l'animation
    }
  };

  // Nettoyage au démontage
  useEffect(() => {
    return () => {
      if (animationRef.current) clearInterval(animationRef.current);
    };
  }, []);


  return (
    <div className="min-h-screen bg-[#051814] text-white font-sans overflow-x-hidden relative selection:bg-emerald-500/30">
      <Toaster position="top-center" reverseOrder={false} />

      {/* Fond Déco - Nuages verts ambiance */}
      <div className="fixed top-[-20%] left-[-10%] w-[800px] h-[800px] bg-emerald-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-teal-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* En-tête */}
      <header className="pt-12 pb-8 flex flex-col items-center justify-center relative z-10">
        <div className="flex items-center gap-3 mb-2">
            <Leaf className="text-emerald-500 animate-pulse" size={32} />
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 tracking-tighter drop-shadow-[0_2px_10px_rgba(16,185,129,0.3)]">
            PHARMACIE STRE
            </h1>
            <Leaf className="text-emerald-500 animate-pulse scale-x-[-1]" size={32} />
        </div>
        <p className="text-emerald-200/50 text-sm font-medium tracking-widest uppercase mt-2">
            Suite Technique de Rendu Électronique
        </p>
      </header>

      {/* Corps Principal - Les Matrices */}
      <main className="container mx-auto px-4 pb-40 flex flex-col items-center justify-center min-h-[50vh]">
        
        {/* Grille Flex pour les matrices - responsive */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 perspective-1000">
          {displayBoard.map((matrixData, idx) => (
            <MatrixGrid 
              key={idx}
              matrixIndex={idx}
              data={matrixData}
              isDrawingMode={!isAnimating}
              onToggle={toggleLed}
              activeColor={currentColor.class}
              activeGlow={currentColor.glowClass}
            />
          ))}
        </div>
        
        {/* Message d'aide discret */}
        {!isAnimating && (
          <p className="mt-12 text-zinc-500 text-sm animate-pulse">
            Cliquez sur les ampoules pour dessiner votre motif
          </p>
        )}
      </main>

      {/* Barre de Contrôle */}
      <ControlBar 
        currentColor={currentColor}
        colors={COLORS}
        onSetColor={setCurrentColor}
        isAnimating={isAnimating}
        onToggleAnim={toggleAnimation}
        onClear={clearBoard}
        onDownload={handleDownload}
      />
    </div>
  );
}