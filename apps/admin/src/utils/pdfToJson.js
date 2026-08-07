// Lightweight PDF to JSON text extractor for browser/frontend
// Usage:
// - from File input: await parsePdfToJson(file)
// - from URL: await parsePdfUrlToJson(url)

import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/build/pdf.mjs';
import PdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?worker';

// Configure worker instance for pdfjs in Vite environment
GlobalWorkerOptions.workerPort = new PdfWorker();

async function readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

export async function parsePdfToJson(file) {
    const arrayBuffer = await readFileAsArrayBuffer(file);
    const uint8 = new Uint8Array(arrayBuffer);
    const doc = await getDocument({ data: uint8 }).promise;

    const pages = [];
    for (let i = 1; i <= doc.numPages; i += 1) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();

        const items = content.items.map((item) => ({
            text: item.str,
            x: item.transform?.[4] ?? null,
            y: item.transform?.[5] ?? null,
            fontSize: item.transform?.[0] ?? null,
            fontName: item.fontName ?? null,
        }));

        pages.push({ pageNumber: i, items });
    }
    return { pages, pageCount: doc.numPages };
}

export async function parsePdfUrlToJson(url) {
    const doc = await getDocument(url).promise;
    const pages = [];
    for (let i = 1; i <= doc.numPages; i += 1) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const items = content.items.map((item) => ({
            text: item.str,
            x: item.transform?.[4] ?? null,
            y: item.transform?.[5] ?? null,
            fontSize: item.transform?.[0] ?? null,
            fontName: item.fontName ?? null,
        }));
        pages.push({ pageNumber: i, items });
    }
    return { pages, pageCount: doc.numPages };
}

