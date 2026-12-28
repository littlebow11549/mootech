// Dark / white switch. The choice is remembered on this device.
(() => {
  const root = document.documentElement, button = document.getElementById("theme"), meta = document.querySelector('meta[name="theme-color"]');
  const isLight = () => root.dataset.theme === "light";
  const mark = () => button.setAttribute("aria-checked", String(isLight()));
  function apply(light) {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    meta.content = light ? "#ffffff" : "#15191c";
    mark();
  }
  button.addEventListener("click", () => {
    const light = !isLight();
    try { localStorage.setItem("vpn-simple-theme", light ? "light" : "dark"); } catch (e) {}
    // A ?theme= in the address would override the new choice on reload.
    const url = new URL(location.href);
    if (url.searchParams.has("theme")) { url.searchParams.delete("theme"); try { history.replaceState(null, "", url); } catch (e) {} }
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(light); return; }
    const box = button.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
    root.style.setProperty("--x", x + "px"); root.style.setProperty("--y", y + "px");
    root.style.setProperty("--r", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
    document.startViewTransition(() => apply(light));
  });
  mark();
})();
