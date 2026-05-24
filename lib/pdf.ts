import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { Invoice } from './data';

export async function generateInvoicePdf(invoice: Invoice): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 in points

  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const { width, height } = page.getSize();

  const titleSize = 20;
  page.drawText('Invoice', { x: 48, y: height - 72, size: titleSize, font: helveticaFont, color: rgb(0, 0, 0) });

  let y = height - 110;
  const labelFontSize = 12;
  page.drawText(`Invoice ID: ${invoice.id}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Client: ${invoice.clientEmail}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Description: ${invoice.description}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Amount: $${invoice.amount.toFixed(2)}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Due Date: ${invoice.dueDate}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Status: ${invoice.status}`, { x: 48, y, size: labelFontSize, font: helveticaFont });

  y -= 32;
  page.drawText('Thank you for your business.', { x: 48, y, size: labelFontSize, font: helveticaFont });

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

export default generateInvoicePdf;
