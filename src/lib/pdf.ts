/**
 * Builds a small, valid single-document PDF in the browser (text pages only).
 * Used for demonstration brochures so Preview and Download work without a server.
 */
export function buildPdf(pages: string[]): Blob {
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const pageCount = pages.length;
  // Object layout: 1 catalog, 2 pages, 3 font, then per page: page obj + content obj
  const objects: string[] = [];
  const kids: string[] = [];
  for (let i = 0; i < pageCount; i++) kids.push(`${4 + i * 2} 0 R`);
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${pageCount} >>`;
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  pages.forEach((text, i) => {
    const pageObj = 4 + i * 2;
    const contentObj = pageObj + 1;
    const lines = text.split(/(?<=\.)\s+|\n/);
    let stream = "BT /F1 26 Tf 60 720 Td (" + esc(i === 0 ? "Lasers with Scotty" : "Page " + (i + 1)) + ") Tj ET\n";
    stream += "BT /F1 16 Tf 60 670 Td 22 TL\n";
    lines.forEach((l) => {
      stream += "(" + esc(l.trim()).slice(0, 110) + ") Tj T*\n";
    });
    stream += "ET\n";
    stream += "BT /F1 9 Tf 60 40 Td (Demonstration brochure. Not official Fotona product material.) Tj ET\n";
    objects[pageObj] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObj} 0 R >>`;
    objects[contentObj] = `<< /Length ${stream.length} >>\nstream\n${stream}endstream`;
  });
  let out = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = out.length;
    out += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref = out.length;
  out += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++) {
    out += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  out += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([out], { type: "application/pdf" });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
