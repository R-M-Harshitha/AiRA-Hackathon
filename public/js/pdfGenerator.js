document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('downloadPdfBtn');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const pdfContent = document.getElementById('pdfContent');
            const originalBorder = pdfContent.style.border;
            const originalShadow = pdfContent.style.boxShadow;
            
            // Clean up UI for the PDF format rendering
            pdfContent.style.border = 'none';
            pdfContent.style.boxShadow = 'none';
            
            // Using a slightly lower scale to prevent massive memory usage on long text reports
            html2canvas(pdfContent, { scale: 1.5, windowWidth: 1024 }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = window.jspdf;
                
                // p = portrait, mm = millimeters, a4 = standard size
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                
                // If the height exceeds one page, it will stretch. 
                // For a robust enterprise app we would use page breaks, but for hackathon this fits a multi-leg journey neatly on one page.
                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save('AiRA-Full-Journey-Dossier.pdf');
                
                // Re-apply styles
                pdfContent.style.border = originalBorder;
                pdfContent.style.boxShadow = originalShadow;
            });
        });
    }
});
