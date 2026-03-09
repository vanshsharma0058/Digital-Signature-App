import axios from 'axios';
import { PDFDocument } from 'pdf-lib';

/**
 * Downloads a PDF from a URL and returns it as an ArrayBuffer
 * @param {string} url - The URL of the PDF to download
 * @returns {Promise<ArrayBuffer>} - The PDF as an ArrayBuffer
 * @throws {Error} - If the download fails or the response is not a PDF
 */
export async function downloadPdfFromUrl(url) {
  try {
    console.log(`Downloading PDF from: ${url}`);

    const response = await axios.get(url, {
      responseType: 'arraybuffer',
      timeout: 30000, // 30 second timeout
      headers: {
        'Accept': 'application/pdf,*/*',
      },
    });

    // Check if the response is actually a PDF
    const contentType = response.headers['content-type'];
    if (!contentType || !contentType.includes('application/pdf')) {
      throw new Error(`Invalid content type: ${contentType}. Expected application/pdf`);
    }

    console.log(`Successfully downloaded PDF. Size: ${response.data.byteLength} bytes`);
    return response.data;
  } catch (error) {
    console.error('Error downloading PDF:', error.message);
    throw new Error(`Failed to download PDF: ${error.message}`);
  }
}

/**
 * Loads a PDF from a URL and returns a PDFDocument instance
 * @param {string} url - The URL of the PDF to load
 * @returns {Promise<PDFDocument>} - The loaded PDF document
 * @throws {Error} - If loading fails
 */
export async function loadPdfDocument(url) {
  try {
    const pdfBytes = await downloadPdfFromUrl(url);
    const pdfDoc = await PDFDocument.load(pdfBytes);
   
    return pdfDoc;
  } catch (error) {
    console.error('Error loading PDF document:', error.message);
    throw new Error(`Failed to load PDF document: ${error.message}`);
  }
}