// Shared app shell: offline service worker and PDF saving outside claude.ai.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
// The toolkits save PDFs through Claude's downloads API. Outside claude.ai, provide the same
// save() using the iOS share sheet (Save to Files, AirDrop, Mail), or a normal download elsewhere.
if (!window.claude) {
  const downloads = {
    async save({ filename, data }) {
      const file = new File([data], filename, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: filename }); return; }
        catch (err) { if (err && err.name === "AbortError") { const e = new Error("declined"); e.code = "declined"; throw e; } }
      }
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  };
  window.claude = { use: async name => (name === "downloads" ? downloads : null) };
}
