import { BoardState } from "@/types";

/**
 * Transforme l'état visuel des LEDs en un fichier binaire (.bin)
 * Compatible pour l'import dans Proteus.
 */
export const generateProteusBinary = (board: BoardState): Blob => {
  const byteArray: number[] = [];

  // Parcours : Matrice -> Ligne -> Calcul de l'octet
  board.forEach((matrix) => {
    matrix.forEach((row) => {
      let byte = 0;
      // Convertit un tableau [0, 1, 0, 0, 1...] en un octet
      row.forEach((led, bitIndex) => {
        if (led === 1) {
          // On assume ici que le bit 0 est à droite (MSB left).
          // Modifiable selon le câblage dans Proteus (byte += led << bitIndex)
          byte += led * Math.pow(2, 7 - bitIndex);
        }
      });
      byteArray.push(byte);
    });
  });

  // Création du tableau d'octets typé
  const buffer = new Uint8Array(byteArray);
  return new Blob([buffer], { type: "application/octet-stream" });
};