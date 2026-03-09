// Test script for PDF utilities
import { downloadPdfFromUrl, loadPdfDocument } from './config/pdfUtils.js';

async function testPdfUtils() {
  try {
    console.log('Testing PDF utilities...');

    // Test with a sample PDF URL (you can replace this with a real PDF URL)
    const testUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

    console.log('1. Testing downloadPdfFromUrl...');
    const pdfBytes = await downloadPdfFromUrl(testUrl);
    console.log('✅ PDF downloaded successfully');

    console.log('2. Testing loadPdfDocument...');
    const pdfDoc = await loadPdfDocument(testUrl);
    console.log('✅ PDF document loaded successfully');

    console.log('All tests passed! 🎉');
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

// Run test if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  testPdfUtils();
}

export { testPdfUtils };