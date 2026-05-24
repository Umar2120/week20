import nodemailer from 'nodemailer';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export interface ReceiptDetails {
  invoiceId: string;
  clientEmail: string;
  description: string;
  amount: number;
  paidAt: string;
}

async function createReceiptPdf(details: ReceiptDetails): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]);
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const { height } = page.getSize();

  page.drawText('Fortress Billing Receipt', { x: 48, y: height - 72, size: 20, font: helveticaFont, color: rgb(0, 0, 0) });

  let y = height - 110;
  const labelFontSize = 12;
  page.drawText(`Invoice: ${details.invoiceId}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Client: ${details.clientEmail}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Description: ${details.description}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Amount: $${details.amount.toFixed(2)}`, { x: 48, y, size: labelFontSize, font: helveticaFont });
  y -= 18;
  page.drawText(`Paid on: ${details.paidAt}`, { x: 48, y, size: labelFontSize, font: helveticaFont });

  y -= 32;
  page.drawText('Thank you for your payment. This receipt confirms your purchase and serves as proof of payment.', { x: 48, y, size: labelFontSize, font: helveticaFont });

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

export async function sendReceiptEmail(details: ReceiptDetails) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASSWORD || '',
    },
  });

  const pdfBuffer = await createReceiptPdf(details);

  const message = {
    from: 'Fortress Billing <no-reply@fortress.example.com>',
    to: details.clientEmail,
    subject: `Receipt for invoice ${details.invoiceId}`,
    text: `Your payment for ${details.invoiceId} has been processed successfully.`,
    attachments: [
      {
        filename: `receipt-${details.invoiceId}.pdf`,
        content: pdfBuffer,
      },
    ],
  };

  await transporter.sendMail(message);
}
