import jsPDF from "jspdf";
import type { Stop } from "../../ui/context/TripContext";

const MARGIN_X = 20;
const PAGE_BOTTOM = 270;

export function exportItineraryToPdf(itinerary: Stop[]) {
  const doc = new jsPDF();
  let y = 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Western Air Experiences — Your Itinerary", MARGIN_X, y);
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(140);
  doc.text(`Generated ${new Date().toLocaleDateString()}`, MARGIN_X, y);
  doc.setTextColor(0);
  y += 14;

  if (itinerary.length === 0) {
    doc.setFontSize(11);
    doc.text("No stops added yet.", MARGIN_X, y);
  } else {
    itinerary.forEach((stop, i) => {
      if (y > PAGE_BOTTOM) {
        doc.addPage();
        y = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(`${i + 1}. ${stop.name}`, MARGIN_X, y);
      y += 7;

      if (stop.description) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        const lines: string[] = doc.splitTextToSize(stop.description, 170);
        doc.text(lines, MARGIN_X, y);
        y += lines.length * 5 + 6;
      } else {
        y += 6;
      }
    });
  }

  doc.save("western-air-itinerary.pdf");
}
