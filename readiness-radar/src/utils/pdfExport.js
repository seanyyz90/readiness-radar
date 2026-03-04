import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function exportDashboardPDF(elementId = 'dashboard-export') {
  const el = document.getElementById(elementId);
  if (!el) throw new Error('Dashboard element not found.');

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#F8FAFC',
    logging: false,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const ratio = canvas.width / canvas.height;
  const imgW = pageW;
  const imgH = imgW / ratio;

  if (imgH <= pageH) {
    pdf.addImage(imgData, 'PNG', 0, 0, imgW, imgH);
  } else {
    // Multi-page: split canvas into page-height chunks
    const pxPerPage = (canvas.width / imgW) * pageH;
    let yOffset = 0;
    while (yOffset < canvas.height) {
      const sliceCanvas = document.createElement('canvas');
      sliceCanvas.width = canvas.width;
      sliceCanvas.height = Math.min(pxPerPage, canvas.height - yOffset);
      const ctx = sliceCanvas.getContext('2d');
      ctx.drawImage(canvas, 0, -yOffset);
      const sliceData = sliceCanvas.toDataURL('image/png');
      if (yOffset > 0) pdf.addPage();
      pdf.addImage(sliceData, 'PNG', 0, 0, imgW, (sliceCanvas.height / canvas.width) * imgW);
      yOffset += pxPerPage;
    }
  }

  const date = new Date().toISOString().split('T')[0];
  pdf.save(`readiness-radar-${date}.pdf`);
}
