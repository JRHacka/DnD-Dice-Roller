// Tavern Table · jumpbar.js
// The bar at the bottom of phone screens that jumps between Dice, Party and Log.
// css/mobile.css shows it only when the panels are stacked in one column.
(() => {
  const buttons = [...document.querySelectorAll("#jumpbar button")];
  const panelOf = b => $(b.dataset.jump).closest(".panel");    // data-jump holds the id of the panel's heading

  $("jumpbar").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelOf(b).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  // Light up the section you're looking at: the last panel whose top has passed 40% of the way down the screen.
  // The log is short and can't always get that high, so reaching the bottom of the page counts as the log.
  function mark() {
    const page = document.documentElement;
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 4;
    let now = buttons[0];
    for (const b of buttons) if (panelOf(b).getBoundingClientRect().top < window.innerHeight * .4) now = b;
    if (atEnd) now = buttons[buttons.length - 1];
    buttons.forEach(b => b === now ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  }
  let waiting = false;                           // at most once per frame, however fast the page scrolls
  const queue = () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; mark(); }); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  mark();
})();
