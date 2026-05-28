// src/types/item.ts
export type Item = {
  /** Identificador único del ítem */
  id: string;
  /** Título breve del ítem */
  title: string;
  /** Descripción completa del ítem */
  description: string;
  /** Prioridad del ítem */
  priority: "baja" | "media" | "alta";
};
