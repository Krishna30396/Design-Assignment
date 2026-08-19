import html2canvas from "html2canvas";

// Captures a real screenshot of one section's live DOM node (matched by
// WebsitePreview's data-section-id) as a PNG data URL. html2canvas clones
// the subtree synchronously at call time, so calling this right before a
// state update reliably captures the "before" state even though the actual
// canvas render happens async. Cross-origin template images (Unsplash) that
// don't send CORS headers just get skipped by html2canvas rather than
// failing the whole capture, so text content still comes through.
export async function captureSection(sectionId) {
  const el = document.querySelector(`[data-section-id="${sectionId}"]`);
  if (!el) return null;
  try {
    const canvas = await html2canvas(el, {
      backgroundColor: null,
      useCORS: true,
      scale: 1,
      logging: false,
    });
    return canvas.toDataURL("image/png");
  } catch {
    return null;
  }
}
