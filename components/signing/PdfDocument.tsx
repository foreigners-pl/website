'use client';

import { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';

/** Renders a PDF as a clean continuous document — no viewer chrome.
    Re-renders when the container size or browser zoom changes so text
    stays crisp instead of upscaling bitmap pixels. */
export default function PdfDocument({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  const [rendering, setRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let renderTimer: ReturnType<typeof setTimeout> | null = null;
    let docPromise: Promise<PDFDocumentProxy> | null = null;

    async function loadDoc() {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      return pdfjs.getDocument(url).promise as Promise<PDFDocumentProxy>;
    }

    async function render() {
      const container = containerRef.current;
      if (!container || cancelled) return;
      if (!docPromise) docPromise = loadDoc();
      const doc = await docPromise;
      if (cancelled) return;

      container.innerHTML = '';
      const width = container.clientWidth;
      // Cap the ratio so zoomed-out default view doesn't create huge bitmaps;
      // browser zoom raises devicePixelRatio and the re-render keeps text crisp.
      const dpr = Math.min(window.devicePixelRatio || 1, 3);

      for (let n = 1; n <= doc.numPages; n++) {
        if (cancelled) return;
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const scale = width / base.width;
        const viewport = page.getViewport({ scale: scale * dpr });

        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        canvas.style.display = 'block';
        if (n > 1) canvas.style.borderTop = '1px solid #e5e7eb';
        container.appendChild(canvas);

        await page.render({ canvasContext: canvas.getContext('2d')!, viewport }).promise;
      }
      if (!cancelled) setRendering(false);
    }

    function scheduleRender() {
      setRendering(true);
      if (renderTimer) clearTimeout(renderTimer);
      renderTimer = setTimeout(() => {
        render().catch(e => {
          console.error('PDF render failed:', e);
          setError(true);
        });
      }, 250);
    }

    scheduleRender();

    // Browser zoom fires resize; window resizing obviously does too.
    window.addEventListener('resize', scheduleRender);
    return () => {
      cancelled = true;
      if (renderTimer) clearTimeout(renderTimer);
      window.removeEventListener('resize', scheduleRender);
    };
  }, [url]);

  if (error) {
    return (
      <p className="text-center text-sm text-gray-500 py-8">
        The document could not be displayed inline — please use the link below to open it.
      </p>
    );
  }

  return (
    <div>
      {rendering && (
        <p className="text-center text-sm text-gray-400 py-4">Loading document…</p>
      )}
      <div ref={containerRef} className="w-full overflow-hidden rounded" style={{ border: '1px solid #e5e7eb' }} />
    </div>
  );
}
