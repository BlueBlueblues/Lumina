/* ─────────────────────────────────────────────────────────────
   光影志 · 胶囊滑动导航控制脚本（.tabs / .viewTabs / .periodChips / #koiMoodBar）
   ───────────────────────────────────────────────────────────── */
(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const TRACK_SELECTOR = ".tabs, .viewTabs, .periodChips, #koiMoodBar, .sg-mode-switch";
  const ITEM_SELECTOR = ".tab, .viewTab, .period, button[data-mood], .sg-mode-btn";
  const tracks = new Set();

  function positionTrack(track, instant) {
    if (!track || !track.isConnected) return;
    let pill = track.querySelector(":scope > .lui-pill");
    if (!pill) {
      pill = document.createElement("span");
      pill.className = "lui-pill";
      pill.setAttribute("aria-hidden", "true");
      track.insertBefore(pill, track.firstChild);
    }

    const active = track.querySelector(
      ':scope > .tab.active, :scope > .viewTab.active, :scope > .period.active, :scope > button[data-mood][aria-pressed="true"], :scope > .sg-mode-btn[aria-pressed="true"]',
    );
    if (!active) {
      delete pill.dataset.mood;
      track.classList.remove("lui-ready");
      return;
    }

    const width = active.offsetWidth;
    const left = active.offsetLeft;
    if (width <= 0) return;

    if (active.dataset && active.dataset.mood) {
      pill.dataset.mood = active.dataset.mood;
    } else {
      delete pill.dataset.mood;
    }

    const wasReady = track.classList.contains("lui-ready");
    if (instant || !wasReady) {
      track.classList.add("lui-no-anim");
    }

    pill.style.width = `${width}px`;
    pill.style.transform = `translateX(${left}px)`;
    track.classList.add("lui-ready");

    if (instant || !wasReady) {
      void pill.offsetWidth;
      track.classList.remove("lui-no-anim");
    }
  }

  function syncAll(instant) {
    for (const track of tracks) {
      positionTrack(track, instant);
    }
  }

  const ro =
    typeof ResizeObserver === "function"
      ? new ResizeObserver((entries) => {
          for (const entry of entries) {
            positionTrack(entry.target, true);
          }
        })
      : null;

  const classObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "childList" && m.addedNodes.length > 0) {
        document.querySelectorAll(TRACK_SELECTOR).forEach(registerTrack);
        continue;
      }
      const target = m.target;
      if (!(target instanceof Element)) continue;
      if (target.matches(ITEM_SELECTOR) && target.parentElement?.matches(TRACK_SELECTOR)) {
        positionTrack(target.parentElement, false);
      } else if (
        target === document.body ||
        target.classList.contains("screen") ||
        target.classList.contains("reviewPane") ||
        target.classList.contains("archivePane")
      ) {
        requestAnimationFrame(() => syncAll(true));
      }
    }
  });

  function registerTrack(track) {
    if (!(track instanceof Element) || tracks.has(track)) return;
    tracks.add(track);
    positionTrack(track, true);
    if (ro) ro.observe(track);
  }

  function init() {
    document.querySelectorAll(TRACK_SELECTOR).forEach(registerTrack);

    classObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "aria-pressed", "hidden", "data-screen"],
    });

    document.addEventListener("click", (event) => {
      const btn = event.target instanceof Element ? event.target.closest(ITEM_SELECTOR) : null;
      if (!btn || !btn.parentElement?.matches(TRACK_SELECTOR)) return;
      requestAnimationFrame(() => positionTrack(btn.parentElement, false));
    });

    window.addEventListener("resize", () => syncAll(true), { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncAll(true)).catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
