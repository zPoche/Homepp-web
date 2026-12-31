/**
 * Setzt das Copyright-Jahr im Footer auf das aktuelle lokale Jahr des
 * Besuchers. Das Build-Jahr im HTML bleibt als statischer Fallback stehen
 * (ohne JavaScript). Erneute Prüfung bei Mitternacht, Fokus und wenn der Tab
 * wieder sichtbar wird; es läuft immer höchstens ein Timer.
 */
function initCopyrightYear() {
  const els = document.querySelectorAll<HTMLElement>("[data-copyright-year]");
  if (!els.length) return;

  let timer: number | undefined;

  const update = () => {
    const now = new Date();
    const year = String(now.getFullYear());
    els.forEach((el) => {
      if (el.textContent !== year) el.textContent = year;
    });
    window.clearTimeout(timer);
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = window.setTimeout(
      update,
      Math.min(nextMidnight.getTime() - now.getTime() + 1000, 2 ** 31 - 1),
    );
  };

  update();
  window.addEventListener("focus", update);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") update();
  });
}

initCopyrightYear();
