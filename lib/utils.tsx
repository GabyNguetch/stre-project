import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { BoardState } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Générateur binaire (convertit l'état statique du dessin)
export const generateProteusBinary = (board: BoardState): Blob => {
  const byteArray: number[] = [];

  // Structure du binaire: On concatène toutes les lignes de toutes les matrices
  board.forEach((matrix) => {
    matrix.forEach((row) => {
      let byte = 0;
      // Conversion LSB (Least Significant Bit) à droite (bit 0 = colonne 7)
      // Modifiez le sens de la boucle selon votre contrôleur dans Proteus
      row.forEach((led, index) => {
        if (led === 1) byte |= 1 << (7 - index);
      });
      byteArray.push(byte);
    });
  });

  const buffer = new Uint8Array(byteArray);
  return new Blob([buffer], { type: "application/octet-stream" });
};