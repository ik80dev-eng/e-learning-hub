// @ts-check
/* R-101: rejestracja Service Workera (sw.js w katalogu głównym aplikacji).
 * Tylko z serwera po HTTPS albo z localhost (przeglądarka nie pozwala inaczej); z pliku na dysku nic się nie dzieje.
 */
(function () {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  if (location.protocol !== "https:" && location.protocol !== "http:") return;
  const at = location.pathname.indexOf("/apps/");
  const root = at >= 0 ? location.pathname.slice(0, at + 1) : location.pathname.replace(/[^/]*$/, "");
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(root + "sw.js", { scope: root }).catch(() => { /* aplikacja działa i bez tego */ });
  });
})();
