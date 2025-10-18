/* eslint-disable no-var */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PDFDocument, StandardFonts, rgb, PDFFont } from "pdf-lib";
import { toast } from "sonner";

function toInitials(name: string): string {
  const parts = name
    .split(/\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  const first = parts[0].charAt(0).toUpperCase();
  const last = parts[parts.length - 1].charAt(0).toUpperCase();
  return `${first}${last}`;
}

function getColumns(options: {
  nameFormat: "initials" | "full";
  includeTags: boolean;
  includeNotes: boolean;
  typewriterFont: boolean;
}) {
  const cols: string[] = [];
  cols.push(options.nameFormat === "full" ? "Name" : "Initials");
  cols.push("Table #");
  if (options.includeTags) cols.push("Tags");
  cols.push("Dietary");
  cols.push("Disability");
  if (options.includeNotes) cols.push("Notes");
  return cols;
}

function mapGuests(guests: any[]) {
  return guests.map((g) => ({
    initials: toInitials(g.name || "-"),
    name: g.name || "-",
    table_number: g.table_number ?? "-",
    tags: g.tags?.join(", ") || "-",
    dietary: g.dietary?.join(", ") || "-",
    disability: g.disability?.join(", ") || "-",
    notes: g.notes ?? "-",
  }));
}

function wrapText(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number,
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const textWidth = font.widthOfTextAtSize(testLine, fontSize);
    if (textWidth > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export async function exportGuestsToPdf(params: {
  guests: any[];
  projectTitle: string;
  orientation?: "portrait" | "landscape";
  nameFormat: "initials" | "full";
  includeTags: boolean;
  includeNotes: boolean;
  typewriterFont: boolean;
}) {
  const {
    guests,
    projectTitle,
    orientation = "portrait",
    nameFormat,
    includeTags,
    includeNotes,
    typewriterFont,
  } = params;

  const columns = getColumns({
    nameFormat,
    includeTags,
    includeNotes,
    typewriterFont,
  });
  const rows = mapGuests(guests);

  const pdfDoc = await PDFDocument.create();

  if (typewriterFont) {
    var font = await pdfDoc.embedFont(StandardFonts.Courier);
    var boldFont = await pdfDoc.embedFont(StandardFonts.CourierBold);
  } else {
    var font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    var boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  }

  const fontSize = 10;
  const margin = 40;
  const pageSize: [number, number] =
    orientation === "landscape" ? [842, 595] : [595, 842];

  let page = pdfDoc.addPage(pageSize);
  let y = page.getHeight() - margin;
  let rowHeight = 18;
  let pageNumber = 1;
  const pages: any[] = [page]; // track all pages

  const drawHeader = () => {
    page.drawText(`Guest List - ${projectTitle}`, {
      x: margin,
      y,
      size: 20,
      font: boldFont,
      color: rgb(0, 0, 0),
    });

    const text = "NimbusFlow";
    const textWidth = font.widthOfTextAtSize(text, 20);

    page.drawText(`${text}`, {
      x: page.getWidth() - textWidth - margin - 10,
      y,
      size: 20,
      font: boldFont,
      color: rgb(0.137, 0.612, 0.839),
    });

    y -= 40;

    // Column widths
    const totalCols = columns.length;
    const baseWidth =
      nameFormat === "initials"
        ? (page.getWidth() - 2 * margin) / (totalCols - 1)
        : (page.getWidth() - 2 * margin) / (totalCols - 0.5);

    const colWidths = Array(totalCols).fill(baseWidth);
    colWidths[1] = baseWidth / 2;
    if (nameFormat === "initials") colWidths[0] = baseWidth / 2;

    // Headers
    let x = margin;
    columns.forEach((col, i) => {
      page.drawText(col, {
        x,
        y,
        size: fontSize,
        font: boldFont,
        color: rgb(0, 0, 0),
      });
      x += colWidths[i];
    });
    y -= rowHeight;

    return colWidths;
  };

  const colWidths = drawHeader();

  for (const r of rows) {
    let x = margin;
    const vals = [nameFormat === "full" ? r.name : r.initials, r.table_number];
    if (includeTags) vals.push(r.tags);
    vals.push(r.dietary);
    vals.push(r.disability);
    if (includeNotes) vals.push(r.notes);

    let maxLines = 1;
    const cellLines: string[][] = [];

    vals.forEach((val, i) => {
      const wrapped = wrapText(
        val.toString(),
        font,
        fontSize,
        colWidths[i] - 4,
      );
      cellLines.push(wrapped);
      if (wrapped.length > maxLines) maxLines = wrapped.length;
    });

    rowHeight = maxLines * (fontSize + 2) + 4;

    // Check for new page
    if (y - rowHeight < margin + 40) {
      // Add page number before creating new page
      page.drawText(`Page ${pageNumber}`, {
        x: page.getWidth() / 2 - 20,
        y: margin / 2,
        size: 10,
        font,
        color: rgb(0.4, 0.4, 0.4),
      });

      page = pdfDoc.addPage(pageSize);
      pages.push(page);
      pageNumber++;
      y = page.getHeight() - margin;
      drawHeader();
    }

    // Draw text
    vals.forEach((_, i) => {
      let lineY = y - fontSize;
      for (const line of cellLines[i]) {
        page.drawText(line, { x, y: lineY, size: fontSize, font });
        lineY -= fontSize + 2;
      }
      x += colWidths[i];
    });

    y -= rowHeight;
  }

  // Add footer to the last page
  page.drawText(`Page ${pageNumber}`, {
    x: page.getWidth() / 2 - 20,
    y: margin / 2,
    size: 10,
    font,
    color: rgb(0.4, 0.4, 0.4),
  });

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([new Uint8Array(pdfBytes)], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `guest_list.pdf`;
  link.click();
  URL.revokeObjectURL(url);

  toast.success(`PDF exported successfully!`);
}
