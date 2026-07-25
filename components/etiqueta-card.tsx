"use client";

import Image from "next/image";
import { EtiquetaProduto, formatarPreco } from "@/lib/etiquetas";

type EtiquetaCardProps = {
  etiqueta: EtiquetaProduto | null;
  index: number;
};

function FundoAbstrato() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base com profundidade */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#0f2244_0%,#152B52_42%,#1a3563_72%,#12304f_100%)]" />

      {/* Malha suave */}
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:14%_22%]" />

      {/* Glow verde superior direito */}
      <div className="absolute -top-[45%] -right-[18%] h-[95%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(114,191,68,0.28)_0%,rgba(114,191,68,0.08)_38%,transparent_68%)]" />

      {/* Glow azul profundo inferior esquerdo */}
      <div className="absolute -bottom-[55%] -left-[25%] h-[100%] w-[75%] rounded-full bg-[radial-gradient(circle,rgba(40,90,160,0.45)_0%,transparent_65%)]" />

      {/* Faixa diagonal translúcida */}
      <div className="absolute top-[-20%] right-[-10%] h-[140%] w-[38%] rotate-[18deg] bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-transparent" />

      {/* Arcos estilo swoosh da logo */}
      <svg
        className="absolute -top-[8%] -right-[6%] h-[120%] w-[70%] opacity-90"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M170 18C132 42 108 78 104 128"
          stroke="#72BF44"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M184 28C142 54 118 92 116 146"
          stroke="white"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M156 10C122 36 100 74 98 122"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.18"
        />
        <circle cx="104" cy="128" r="2.2" fill="#72BF44" opacity="0.7" />
      </svg>

      {/* Arco menor inferior */}
      <svg
        className="absolute -bottom-[30%] -left-[8%] h-[85%] w-[55%] opacity-80"
        viewBox="0 0 160 160"
        fill="none"
      >
        <path
          d="M12 120C38 86 74 64 118 58"
          stroke="#72BF44"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M8 132C40 94 82 70 130 62"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
        />
      </svg>

      {/* Sparkles / estrelas da identidade */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 190 70"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M168 12 L169.2 15.2 L172.4 16.4 L169.2 17.6 L168 20.8 L166.8 17.6 L163.6 16.4 L166.8 15.2 Z"
          fill="white"
          opacity="0.55"
        />
        <path
          d="M152 22 L152.7 24 L154.7 24.7 L152.7 25.4 L152 27.4 L151.3 25.4 L149.3 24.7 L151.3 24 Z"
          fill="#72BF44"
          opacity="0.65"
        />
        <path
          d="M22 48 L22.8 50.2 L25 51 L22.8 51.8 L22 54 L21.2 51.8 L19 51 L21.2 50.2 Z"
          fill="white"
          opacity="0.28"
        />
        <circle cx="178" cy="40" r="1.1" fill="white" opacity="0.35" />
        <circle cx="40" cy="18" r="0.9" fill="#72BF44" opacity="0.45" />
        <circle cx="95" cy="8" r="0.8" fill="white" opacity="0.25" />
      </svg>

      {/* Vinheta nas bordas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(8,18,36,0.55)_100%)]" />

      {/* Borda interna sofisticada */}
      <div className="absolute inset-[3.5%] rounded-[1.5%] border border-white/10" />
      <div className="absolute inset-[3.5%] rounded-[1.5%] border border-[#72BF44]/20 shadow-[inset_0_0_18px_rgba(114,191,68,0.08)]" />
    </div>
  );
}

export function EtiquetaCard({ etiqueta, index }: EtiquetaCardProps) {
  if (!etiqueta) {
    return (
      <div
        className="box-border h-full w-full rounded-[2%] border border-dashed border-[#152B52]/15"
        aria-label={`Espaço vazio ${index + 1}`}
      />
    );
  }

  return (
    <article
      className="relative box-border flex h-full w-full flex-col overflow-hidden rounded-[2%] text-white shadow-[0_2px_10px_rgba(15,34,68,0.28)]"
      aria-label={`Etiqueta ${etiqueta.nome}`}
    >
      <FundoAbstrato />

      {/* Logo discreta — canto superior esquerdo */}
      <div className="absolute top-[7%] left-[5%] z-10 h-[20%] w-auto max-w-[32%]">
        <div className="h-full rounded-[3px] bg-black/10 p-[2px] backdrop-blur-[1px]">
          <Image
            src="/logo-ajustada.JPG"
            alt="EcoClean"
            width={160}
            height={60}
            unoptimized
            className="h-full w-auto object-contain object-left opacity-95"
            priority={index < 2}
          />
        </div>
      </div>

      {/* Conteúdo: preço em foco + nome */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-[7%] pt-[12%] pb-[9%]">
        <div className="flex flex-col items-center rounded-[8px] bg-[linear-gradient(180deg,rgba(8,20,40,0.18)_0%,rgba(8,20,40,0.05)_100%)] px-[8%] py-[4%]">
          <p className="text-center text-[clamp(13px,4.3cqw,23px)] leading-none font-bold tracking-tight text-[#8FD65A] drop-shadow-[0_2px_12px_rgba(114,191,68,0.45)]">
            {formatarPreco(etiqueta.valorUnitario)}
          </p>

          <div className="mt-[4%] flex items-center gap-[6px]">
            <span className="h-px w-[10px] bg-gradient-to-r from-transparent to-[#72BF44]/80" />
            <span className="size-[3px] rotate-45 bg-[#72BF44]" />
            <span className="h-px w-[10px] bg-gradient-to-l from-transparent to-[#72BF44]/80" />
          </div>

          <p className="mt-[4%] line-clamp-2 max-w-[94%] text-center text-[clamp(6px,1.85cqw,10px)] leading-tight font-medium tracking-[0.06em] text-white/90 uppercase">
            {etiqueta.nome}
          </p>
        </div>
      </div>

      {/* Filete inferior em degradê da marca */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-10 h-[3.5%] bg-gradient-to-r from-[#72BF44]/15 via-[#72BF44] to-[#72BF44]/15"
      />
    </article>
  );
}
