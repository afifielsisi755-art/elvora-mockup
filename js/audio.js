/* ELVORA — the ambient track: quiet, opt-in, remembered.
   Uses a plain <audio> element (not fetch + Web Audio) so it also works when
   index.html is opened straight from disk with no server. */
function initAmbient(){
  const btn = document.getElementById("soundBtn");
  if(!btn) return;
  const KEY = "elvora-sound";
  const TARGET = 0.30, FADE_IN = 2800, FADE_OUT = 1400;
  let el = null, raf = 0, wanted = false, failing = false;

  const setUI = on => {
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Mute ambient sound" : "Play ambient sound");
  };
  const remember = on => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {} };

  function track(){
    if (el) return el;
    el = new Audio("assets/audio/ambient.mp3");
    el.loop = true;
    el.preload = "auto";
    el.volume = 0;
    el.addEventListener("error", fail);
    return el;
  }

  function fail(){
    failing = true; wanted = false; remember(false); setUI(false);
    btn.disabled = true; btn.title = "Ambient sound unavailable";
  }

  function fade(to, ms, done){
    const a = track();
    const from = a.volume;
    const t0 = performance.now();
    cancelAnimationFrame(raf);
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) raf = requestAnimationFrame(step);
      else if (done) done();
    };
    raf = requestAnimationFrame(step);
  }

  function play(){
    if (failing) return;
    const a = track();
    const p = a.play();
    if (p && p.catch) p.catch(fail);
    fade(TARGET, FADE_IN);
    setUI(true);
  }

  function pause(){
    const a = el;
    setUI(false);
    if (!a) return;
    fade(0, FADE_OUT, () => { try { a.pause(); } catch (e) {} });
  }

  function set(on){
    wanted = on; remember(on);
    on ? play() : pause();
  }

  btn.addEventListener("click", e => { e.preventDefault(); if (!failing) set(!wanted); });

  // pause while the tab is hidden, pick it up again when it comes back
  document.addEventListener("visibilitychange", () => {
    if (!el) return;
    if (document.hidden) { try { el.pause(); } catch (e) {} }
    else if (wanted) { const p = el.play(); if (p && p.catch) p.catch(() => {}); }
  });

  // remembered choice: browsers block sound until a gesture, so wait for the first one
  if (localStorage.getItem(KEY) === "on") {
    const resume = () => {
      document.removeEventListener("pointerdown", resume, true);
      document.removeEventListener("keydown", resume, true);
      set(true);
    };
    document.addEventListener("pointerdown", resume, true);
    document.addEventListener("keydown", resume, true);
  } else {
    setUI(false);
  }
}
