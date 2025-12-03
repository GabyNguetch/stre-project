export type LedState = 0 | 1;
export type MatrixRow = LedState[]; // Array of 8 bits
export type Matrix = MatrixRow[]; // Array of 8 rows
export type BoardState = Matrix[]; // Array of N matrices

export interface ColorOption {
  id: string;
  name: string;
  class: string;     // Classe CSS pour bg
  glowClass: string; // Classe CSS pour l'ombre portée (glow)
}