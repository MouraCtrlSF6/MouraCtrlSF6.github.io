import type { pdfjs } from 'react-pdf';

const renderWidth = 2400;

export async function renderResumePage(pdf: pdfjs.PDFDocumentProxy, pageNumber: number) {
  const page = await pdf.getPage(pageNumber);
  const original = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: renderWidth / original.width });
  const canvas = document.createElement('canvas');

  canvas.width = renderWidth;
  canvas.height = Math.ceil(viewport.height);

  await page.render({ canvas, viewport }).promise;

  // StPageFlip clones pages during animation, so use an image to retain the rendered pixels.
  return canvas.toDataURL('image/png');
}
