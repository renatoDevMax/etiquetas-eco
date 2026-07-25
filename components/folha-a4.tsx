"use client";

import { forwardRef } from "react";
import { EtiquetaCard } from "@/components/etiqueta-card";
import {
  A4_ALTURA_CM,
  A4_LARGURA_CM,
  ETIQUETA_ALTURA_CM,
  ETIQUETA_LARGURA_CM,
  EtiquetaProduto,
  MAX_ETIQUETAS,
} from "@/lib/etiquetas";

const LABEL_WIDTH_PCT = (ETIQUETA_LARGURA_CM / A4_LARGURA_CM) * 100;
const LABEL_HEIGHT_PCT = (ETIQUETA_ALTURA_CM / A4_ALTURA_CM) * 100;

type FolhaA4Props = {
  etiquetas: Array<EtiquetaProduto | null>;
};

export const FolhaA4 = forwardRef<HTMLDivElement, FolhaA4Props>(
  function FolhaA4({ etiquetas }, ref) {
    const slots = Array.from(
      { length: MAX_ETIQUETAS },
      (_, index) => etiquetas[index] ?? null,
    );

    return (
      <div
        ref={ref}
        className="@container aspect-[210/297] h-full max-h-full w-auto max-w-full bg-[#f4f6f8] shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
        aria-label="Folha A4"
      >
        <div
          className="h-full w-full"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(2, ${LABEL_WIDTH_PCT}%)`,
            gridTemplateRows: `repeat(7, ${LABEL_HEIGHT_PCT}%)`,
            justifyContent: "space-evenly",
            alignContent: "space-evenly",
          }}
        >
          {slots.map((etiqueta, index) => (
            <EtiquetaCard
              key={etiqueta?.instanceId ?? `slot-${index}`}
              etiqueta={etiqueta}
              index={index}
            />
          ))}
        </div>
      </div>
    );
  },
);
