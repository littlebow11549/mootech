// Banner strip: native scroll-snap does the swiping; this adds the dots, mouse dragging is left to the dots and arrow keys.
(() => {
  const track = document.querySelector("#bannerTrack"), dots = document.querySelector("#bannerDots");
  const count = track.children.length;
  if (count < 2) { dots.hidden = true; return; }
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const buttons = Array.from({ length: count }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", `Banner ${i + 1} of ${count}`);
    b.addEventListener("click", () => track.scrollTo({ left: i * step(), behavior: smooth() }));
    dots.append(b); return b;
  });
  const mark = () => {
    const now = Math.round(track.scrollLeft / step());
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === now)));
  };
  track.addEventListener("scroll", mark, { passive: true });
  track.addEventListener("keydown", e => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
    e.preventDefault(); track.scrollBy({ left: d * step(), behavior: smooth() });
  });
  mark();
})();
