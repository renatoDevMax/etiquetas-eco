import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

type GerarPdfOptions = {
  filename?: string;
};

export async function gerarPdfFolhaA4(
  element: HTMLElement,
  options: GerarPdfOptions = {},
) {
  const filename = options.filename ?? `etiquetas-ecoclean-${Date.now()}.pdf`;

  const dataUrl = await toPng(element, {
    cacheBust: true,
    pixelRatio: 3,
    backgroundColor: "#f4f6f8",
  });

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  pdf.addImage(dataUrl, "PNG", 0, 0, 210, 297, undefined, "FAST");

  const blob = pdf.output("blob");
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
