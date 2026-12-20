/* sabi. kit: illustration hover previews, the item lightbox and the 3D box */
(() => {
  "use strict";

  const fig = document.querySelector(".kit-figure");
  const lb = document.getElementById("kit-lb");
  if (!fig || !lb) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const raf = requestAnimationFrame;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const fineHover = matchMedia("(hover: hover) and (pointer: fine)");
  const EASE = "cubic-bezier(.22,.8,.24,1)";
  const range = (a, b, step) => { const o = []; for (let v = a; v <= b; v += step) o.push(v); return o; };

  /* ================================================================
     Content
     ================================================================ */
  const floor = (rx = 110) =>
    `<ellipse cx="200" cy="356" rx="${rx}" ry="11" fill="#2B2522" opacity=".14" filter="url(#lb-blur)"/>`;
  const defs = extra => `<defs>
      <filter id="lb-sh" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#2B2522" flood-opacity=".18"/></filter>
      <filter id="lb-blur" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="7"/></filter>
      <linearGradient id="lb-clay" x1="0" x2="1"><stop offset="0" stop-color="#8E6A5A"/><stop offset=".45" stop-color="#B8968A"/><stop offset="1" stop-color="#86624F"/></linearGradient>
      <linearGradient id="lb-glass" x1="0" x2="1"><stop offset="0" stop-color="#EFE8DE"/><stop offset=".4" stop-color="#FFFDF9"/><stop offset="1" stop-color="#E4DACC"/></linearGradient>
      ${extra || ""}</defs>`;
  const svg = (inner, extra) =>
    `<svg viewBox="28 28 344 344" font-family="Inter,sans-serif" aria-hidden="true">${defs(extra)}${inner}</svg>`;
  const badge = (x, y) =>
    `<g transform="translate(${x} ${y})"><g class="lb-ok"><circle r="14" fill="#2B2522"/><path d="m-5.5 0 3.8 3.8 7-7.6" stroke="#F6F1EA" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;

  const TESTS = ["HIV", "Syphilis", "Hepatitis B", "Hepatitis C"];
  const CODES = ["HIV", "SYP", "HBV", "HCV"];

  const art = {
    1: () => svg(floor(170) + CODES.map((code, i) => {
      const cx = 74 + i * 84, r = (i - 1.5) * 5;
      return `<g class="lb-cas" data-i="${i}" transform="rotate(${r} ${cx} 340) translate(${cx - 38} 70)"><g class="lb-cas-in" filter="url(#lb-sh)">
        <rect width="76" height="250" rx="16" fill="#FFFDF9"/>
        <rect x=".5" y=".5" width="75" height="249" rx="15.5" fill="none" stroke="#2B2522" stroke-opacity=".08"/>
        <text x="38" y="34" text-anchor="middle" font-size="13" font-weight="600" letter-spacing="1.6" fill="#40372F">${code}</text>
        <rect x="20" y="56" width="36" height="88" rx="8" fill="#EDE5DA"/>
        <rect x="26" y="62" width="24" height="76" rx="3" fill="#FBF8F3"/>
        <rect class="lb-cline" x="26" y="82" width="24" height="4" rx="1.5" fill="#9A7464" style="--i:${i}"/>
        <text x="62" y="87" font-size="9" fill="#7A6357">C</text>
        <text x="62" y="113" font-size="9" fill="#7A6357">T</text>
        <circle cx="38" cy="194" r="20" fill="#EDE5DA"/><circle cx="38" cy="194" r="10" fill="#E2D6C7"/>
        <text x="38" y="234" text-anchor="middle" font-size="9" fill="#7A6357">S</text>
      </g></g>`;
    }).join("")),

    2: () => svg(`${floor(96)}
      <g filter="url(#lb-sh)">
        <path d="M120 176 L280 176 L262 338 Q200 354 138 338 Z" fill="url(#lb-glass)"/>
        <path d="M120 176 L280 176 L262 338 Q200 354 138 338 Z" fill="none" stroke="#2B2522" stroke-opacity=".08"/>
        <g class="lb-rim"><ellipse cx="200" cy="176" rx="80" ry="13" fill="#F6F1EA"/><ellipse cx="200" cy="177" rx="72" ry="9.5" fill="#E6DCCF"/></g>
        <g stroke="#B5A291" stroke-width="1.4"><path d="M246 214h12M248 244h9M250 274h10M252 304h7"/></g>
        <g font-size="8" fill="#9C8A7B" text-anchor="end"><text x="242" y="217">60</text><text x="244" y="247">40</text><text x="246" y="277">20</text></g>
        <rect x="142" y="226" width="66" height="62" rx="4" fill="#F6F1EA"/>
        <path d="M152 244h40M152 254h30M152 264h36" stroke="#C9B8A6" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="130" y="190" width="6" height="140" rx="3" fill="#FFFFFF" opacity=".55" transform="rotate(-6 133 260)"/>
      </g>
      <g class="lb-lid" filter="url(#lb-sh)">
        <path d="M114 132 V170 Q200 190 286 170 V132 Z" fill="url(#lb-clay)"/>
        <g clip-path="url(#lb-band)"><g class="lb-ridges" stroke="#6F4F42" stroke-opacity=".38" stroke-width="2">${range(96, 310, 7).map(x => `<path d="M${x} 128v66"/>`).join("")}</g></g>
        <ellipse cx="200" cy="132" rx="86" ry="15" fill="#A88373"/>
        <ellipse cx="200" cy="132" rx="70" ry="10" fill="none" stroke="#FFFDF9" stroke-opacity=".18"/>
        <path d="M148 127 Q170 120 198 119" stroke="#FFFDF9" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" fill="none"/>
      </g>`,
      `<clipPath id="lb-band"><path d="M114 132 V170 Q200 190 286 170 V132 Z"/></clipPath>`),

    3: () => svg(`${floor(56)}
      <g class="lb-fill"><path d="M160 236h80" stroke="#9A7464" stroke-width="1.5" stroke-dasharray="4 4"/><text x="152" y="240" text-anchor="end" font-size="10" letter-spacing="1.6" font-weight="600" fill="#9A7464">FILL</text></g>
      <g filter="url(#lb-sh)">
        <rect x="182" y="108" width="36" height="238" rx="18" fill="url(#lb-glass)"/>
        <g clip-path="url(#lb-tube)"><rect class="lb-liquid" x="182" y="236" width="36" height="110" fill="#E8D9BF"/></g>
        <rect x="182" y="134" width="36" height="74" fill="#F6F1EA"/>
        <g stroke="#40372F" stroke-opacity=".6">${[0, 3, 5, 9, 11, 14, 18, 20, 23].map((d, j) => `<path d="M189 ${148 + d}h${j % 3 ? 22 : 16}" stroke-width="${j % 2 ? 1 : 1.8}"/>`).join("")}</g>
        <path d="M189 192h22M189 199h14" stroke="#C9B8A6" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="188" y="116" width="5" height="220" rx="2.5" fill="#FFFFFF" opacity=".55"/>
        <rect x="182.5" y="108.5" width="35" height="237" rx="17.5" fill="none" stroke="#2B2522" stroke-opacity=".1"/>
        <rect x="176" y="44" width="48" height="66" rx="9" fill="url(#lb-clay)"/>
        <g stroke="#6F4F42" stroke-opacity=".4" stroke-width="1.6">${range(182, 218, 5).map(x => `<path d="M${x} 50v54"/>`).join("")}</g>
        <rect x="179" y="104" width="42" height="10" rx="3" fill="#86624F"/>
      </g>
      ${badge(262, 236)}`,
      `<clipPath id="lb-tube"><rect x="182" y="108" width="36" height="238" rx="18"/></clipPath>`),

    5: () => svg(`${floor(60)}
      <path class="lb-needle" d="M200 146 v-16" stroke="#7A6357" stroke-width="1.6" stroke-linecap="round"/>
      <g class="lb-body" filter="url(#lb-sh)">
        <rect x="184" y="144" width="32" height="22" rx="6" fill="#EDE5DA"/>
        <rect x="168" y="160" width="64" height="182" rx="22" fill="#FFFDF9"/>
        <rect x="168.5" y="160.5" width="63" height="181" rx="21.5" fill="none" stroke="#2B2522" stroke-opacity=".08"/>
        <circle cx="200" cy="206" r="8" fill="#EDE5DA"/><circle class="lb-used" cx="200" cy="206" r="4" fill="#9A7464"/>
        <g stroke="#D3C5B4" stroke-width="2" stroke-linecap="round">${[256, 266, 276, 286, 296, 306].map(y => `<path d="M186 ${y}h28"/>`).join("")}</g>
        <rect x="176" y="172" width="6" height="150" rx="3" fill="#FFFFFF" opacity=".7"/>
      </g>
      <g class="lb-lcap" filter="url(#lb-sh)">
        <rect x="191" y="86" width="18" height="64" rx="4" fill="#C2A191"/>
        <rect x="170" y="60" width="60" height="32" rx="9" fill="#B08D7D"/>
        <path d="M180 76h40" stroke="#FFFDF9" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/>
      </g>
      ${badge(268, 206)}`),

    6: () => svg(`${floor(120)}
      <g class="lb-pad"><rect x="124" y="146" width="152" height="140" rx="5" fill="#FFFFFF"/><rect x="124" y="146" width="152" height="140" rx="5" fill="url(#lb-weave)"/></g>
      <g filter="url(#lb-sh)">
        <rect x="100" y="140" width="200" height="170" rx="4" fill="#FBF8F3"/>
        <path d="M108 146 V302 H292 V146" fill="none" stroke="#D3C5B4" stroke-dasharray="3 3"/>
        <text x="200" y="222" text-anchor="middle" font-size="11" letter-spacing="2.6" font-weight="600" fill="#40372F">ALCOHOL WIPE</text>
        <text x="200" y="242" text-anchor="middle" font-size="9.5" letter-spacing=".6" fill="#7A6357">Single use · Sterile</text>
        <path d="M188 262h24" stroke="#9A7464" stroke-width="1.4" stroke-linecap="round"/>
      </g>
      <g class="lb-tear" filter="url(#lb-sh)">
        <rect x="100" y="106" width="200" height="36" rx="4" fill="#FBF8F3"/>
        <path d="M108 141 V114 H292 V141" fill="none" stroke="#D3C5B4" stroke-dasharray="3 3"/>
        <path d="M300 128 l-9 6 l9 6" fill="#E5DBCE"/>
      </g>
      ${badge(318, 120)}`,
      `<pattern id="lb-weave" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".9" fill="#E9E0D3"/><circle cx="4.5" cy="4.5" r=".9" fill="#E9E0D3"/></pattern>`),

    7: () => svg(`${floor(124)}
      <g filter="url(#lb-sh)">
        <path d="M92 104 H308 V318 Q308 332 294 332 H106 Q92 332 92 318 Z" fill="#DCCBB8"/>
        <rect x="92" y="104" width="216" height="22" fill="#D2BFAA"/>
        <path d="M92 130 H308 M92 137 H308" stroke="#C4AE98" stroke-width="2"/>
        <path class="lb-seal" d="M96 133.5 H300" pathLength="1" stroke="#9A7464" stroke-width="4" stroke-linecap="round" fill="none"/>
        <rect x="276" y="104" width="14" height="228" fill="#9A7464" opacity=".16"/>
        <rect x="122" y="176" width="140" height="100" rx="6" fill="#FBF8F3"/>
        <text x="138" y="202" font-size="9" letter-spacing="2.4" font-weight="600" fill="#40372F">RETURN</text>
        <path d="M138 222h96M138 236h72M138 250h84" stroke="#C9B8A6" stroke-width="1.6" stroke-linecap="round"/>
      </g>
      <g class="lb-slider"><rect x="88" y="120" width="16" height="27" rx="4" fill="#9A7464"/><rect x="92" y="124" width="8" height="6" rx="2" fill="#FFFDF9" opacity=".4"/></g>
      ${badge(320, 100)}`)
  };

  const ITEMS = [
    {
      k: 1, title: "Four rapid tests", line: "One cassette each for HIV, syphilis, hepatitis B and hepatitis C.",
      body: "Each cassette tests for one infection from a single drop of blood from your fingertip. Add the drop to the well marked S, wait the time set out in your guide, then read the window yourself, in private.",
      facts: ["C line: shows the test has run correctly", "T line: appears only if the result is reactive", "A reactive result always needs confirming. Your guide explains what to do next."],
      act: ["Run the tests", "Reset"], peek: "Read at home, in private."
    },
    {
      k: 2, title: "Urine collection cup", line: "For your chlamydia and gonorrhoea sample.",
      body: "A sterile cup with a screw-top lid. You collect a small first-catch sample, the first part of the stream, which is what laboratory PCR testing looks for.",
      facts: ["Sterile and individually sealed", "Screw-top, leak-resistant lid", "Only a small amount needed"],
      act: ["Unscrew the lid", "Close the lid"], peek: "For your chlamydia and gonorrhoea sample."
    },
    {
      k: 3, title: "Sample tube", line: "Carries your sample safely to the laboratory.",
      body: "Transfer a little urine from the cup into the tube, up to the fill line, and close the cap firmly. It is then tested for chlamydia and gonorrhoea by PCR at our licensed laboratory partner.",
      facts: ["A clear fill line, so there's no guesswork", "Tight cap for the journey to the lab", "Tested by PCR, the laboratory standard"],
      act: ["Fill to the line", "Empty"], peek: "Goes to our laboratory partner for PCR."
    },
    {
      k: 4, title: "Your sabi. box", line: "Everything in one box, made to stay private.",
      body: "A rigid box in deep coffee that sits quietly in a drawer or on a shelf. It arrives inside a plain, unmarked mailer, so nothing on the outside says what is inside. Your step-by-step guide sits on top, so you always know what comes next.",
      facts: ["Delivered in plain, unbranded outer packaging", "Step-by-step guide included", "Every item in its own place"],
      act: ["Open the lid", "Close the lid"], peek: "The box and your step-by-step guide.", box: true
    },
    {
      k: 5, title: "Safety lancets", line: "Single-use, for a quick fingertip sample.",
      body: "Twist off the cap, press the tip against the side of your fingertip and it clicks once. The needle retracts straight away, so you never see it, and it can't be used again.",
      facts: ["Sterile and single-use", "Needle hidden before and after", "One quick, gentle click"],
      act: ["Twist and click", "Reset"], peek: "Single-use, needle hidden throughout."
    },
    {
      k: 6, title: "Alcohol wipes", line: "To clean your fingertip before you test.",
      body: "Individually sealed sachets. Wipe your fingertip, let it air-dry for a few seconds, then use the lancet. Clean, dry skin gives the clearest sample.",
      facts: ["Individually sealed", "Single use", "Let skin air-dry before you test"],
      act: ["Tear open", "Reset"], peek: "Clean your fingertip before you test."
    },
    {
      k: 7, title: "Sealed return bag", line: "For your sample's journey to the laboratory.",
      body: "Place your capped tube in the bag and press the seal closed along its length. We then arrange for it to be collected from you, and it travels to our licensed laboratory partner.",
      facts: ["Press-to-seal, leak-resistant closure", "Plain outside, nothing says what's inside", "Collected from you, no trip to a clinic"],
      act: ["Seal the bag", "Reset"], peek: "We arrange collection from you."
    }
  ];

  /* ================================================================
     Illustration: highlight + hover preview card
     ================================================================ */
  const stageEl = $(".kit-stage", fig);
  const peek = $(".kit-peek", fig);
  const keys = $$(".kit-key", fig);
  let peekK = null;

  function focusItem(k) {
    if (k) fig.dataset.focus = k; else delete fig.dataset.focus;
    keys.forEach(b => b.classList.toggle("on", b.dataset.k === k));
  }

  function showPeek(k) {
    const item = ITEMS[k - 1];
    const target = $(`.k-item[data-k="${k}"]`, fig);
    if (!item || !target) return;
    if (peekK !== k) {
      peek.innerHTML = `<span class="kp-n">${k}</span><strong>${item.title}</strong><span class="kp-line">${item.peek}</span><em>Click to explore<svg viewBox="0 0 20 20"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></em>`;
      peekK = k;
    }
    const s = stageEl.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    let x = r.left + r.width / 2 - s.left;
    const below = r.top - s.top < 120;
    const y = below ? r.bottom - s.top + 10 : r.top - s.top - 10;
    const half = Math.min(130, s.width / 2 - 8);
    x = Math.max(half + 8, Math.min(s.width - half - 8, x));
    peek.style.left = x + "px";
    peek.style.top = y + "px";
    peek.classList.toggle("below", below);
    peek.classList.add("on");
  }
  const hidePeek = () => peek.classList.remove("on");

  $$(".k-item", fig).forEach(g => {
    const k = g.dataset.k;
    g.addEventListener("pointerenter", e => {
      if (e.pointerType !== "mouse") return;
      focusItem(k); showPeek(k);
    });
    g.addEventListener("pointerleave", e => {
      if (e.pointerType !== "mouse") return;
      focusItem(null); hidePeek();
    });
    g.addEventListener("click", () => { hidePeek(); openLb(+k, g); });
  });
  $$(".k-pin", fig).forEach(p => p.addEventListener("click", () => openLb(+p.dataset.k, p)));
  keys.forEach(b => {
    const k = b.dataset.k;
    b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { focusItem(k); showPeek(k); } });
    b.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { focusItem(null); hidePeek(); } });
    b.addEventListener("focus", () => focusItem(k));
    b.addEventListener("blur", () => focusItem(null));
    b.addEventListener("click", () => { hidePeek(); openLb(+k, b); });
  });

  // After the entrance stagger, drop the delays so highlighting responds instantly
  const settle = () => setTimeout(() => fig.classList.add("settled"), 1800);
  if (fig.classList.contains("in")) settle();
  else new MutationObserver((_, mo) => {
    if (fig.classList.contains("in")) { settle(); mo.disconnect(); }
  }).observe(fig, { attributes: true, attributeFilter: ["class"] });

  /* ================================================================
     Lightbox
     ================================================================ */
  const panel = $(".lb-panel", lb);
  const stage = $("#lb-stage");
  const scene = $("#lb-scene");
  const hint = $("#lb-hint");
  const actBtn = $("#lb-act");
  const actT = $("#lb-act-t");
  const info = $("#lb-info");
  const chips = $("#lb-chips");
  const dots = $("#lb-dots");
  const live = $("#lb-live");
  const supportsDialog = typeof lb.showModal === "function";

  let cur = 0;          // index into ITEMS
  let on = false;       // current item's demo state
  let opener = null;
  let closing = false;
  let box = null;       // live 3D box controller
  let timers = [];

  dots.innerHTML = ITEMS.map((it, i) =>
    `<button type="button" class="lb-dot" data-i="${i}" aria-label="${it.title}"></button>`).join("");

  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function setOn(v) {
    const item = ITEMS[cur];
    on = v;
    actT.textContent = item.act[on ? 1 : 0];
    actBtn.setAttribute("aria-pressed", String(on));
    clearTimers();
    if (item.box) { box && box.setLid(on); return; }
    const sc = scene;
    if (item.k === 5) {
      sc.classList.remove("is-twist", "is-click", "is-on");
      if (on) {
        void sc.offsetWidth;
        sc.classList.add("is-twist");
        later(() => sc.classList.add("is-click"), reduce.matches ? 0 : 650);
        later(() => sc.classList.add("is-on"), reduce.matches ? 0 : 1000);
      }
      return;
    }
    sc.classList.toggle("is-on", on);
  }

  function liftTest(i) {
    $$(".lb-cas", scene).forEach(c => c.classList.toggle("lift", +c.dataset.i === i));
    $$(".lb-chip", chips).forEach(c => c.setAttribute("aria-pressed", String(+c.dataset.i === i)));
  }

  function fillInfo(item) {
    $("#lb-count").innerHTML = `<span>${String(item.k).padStart(2, "0")}</span> / ${String(ITEMS.length).padStart(2, "0")} &nbsp;In the box`;
    $("#lb-title").textContent = item.title;
    $("#lb-line").textContent = item.line;
    $("#lb-body").textContent = item.body;
    $("#lb-facts").innerHTML = item.facts.map(f => `<li>${f}</li>`).join("");
    chips.hidden = item.k !== 1;
    if (item.k === 1) {
      chips.innerHTML = TESTS.map((t, i) => `<button type="button" class="lb-chip" data-i="${i}" aria-pressed="false">${t}</button>`).join("");
    }
    hint.textContent = item.box ? "Drag to turn the box" : (fineHover.matches ? "Move to tilt · Click to try" : "Tap to try");
    $$(".lb-dot", dots).forEach((d, i) => d.toggleAttribute("aria-current", i === cur));
    live.textContent = `${item.title}, item ${item.k} of ${ITEMS.length}`;
  }

  function buildScene(item) {
    if (box) { box.destroy(); box = null; }
    scene.className = "lb-scene";
    scene.style.removeProperty("--rx");
    scene.style.removeProperty("--ry");
    if (item.box) {
      box = makeBox(scene, () => setOn(!on));
    } else {
      scene.innerHTML = `<div class="lb-tilt k${item.k}">${art[item.k]()}</div>`;
    }
    on = false;
    actT.textContent = item.act[0];
    actBtn.setAttribute("aria-pressed", "false");
  }

  function show(i, dir = 0) {
    clearTimers();
    cur = (i + ITEMS.length) % ITEMS.length;
    const item = ITEMS[cur];
    const animate = dir && !reduce.matches && scene.animate;
    const swap = () => {
      buildScene(item);
      fillInfo(item);
      if (animate) {
        scene.animate([{ opacity: 0, transform: `translateX(${dir * 60}px) scale(.96)` }, { opacity: 1, transform: "none" }],
          { duration: 520, easing: EASE });
      }
      staggerInfo();
      // Rapid tests develop on arrival: shows what the C line means
      if (item.k === 1) later(() => setOn(true), reduce.matches ? 0 : 450);
    };
    if (animate) {
      scene.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 50}px) scale(.97)` }],
        { duration: 180, easing: "ease-in", fill: "forwards" }).onfinish = e => { e.target.cancel(); swap(); };
    } else swap();
  }

  function staggerInfo() {
    if (reduce.matches || !info.animate) return;
    $$(".lb-count, #lb-title, .lb-line, .lb-chips:not([hidden]), .lb-body, .lb-facts li", info).forEach((el, n) =>
      el.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 600, delay: 60 + n * 45, easing: EASE, fill: "backwards" }));
  }

  function originOf(el) {
    const r = (el || fig).getBoundingClientRect();
    return { x: r.left + r.width / 2 - innerWidth / 2, y: r.top + r.height / 2 - innerHeight / 2 };
  }

  function openLb(k, from) {
    if (lb.open && !closing) { show(k - 1, k - 1 > cur ? 1 : -1); return; }
    closing = false;
    opener = from || document.activeElement;
    focusItem(null);
    document.documentElement.classList.add("modal-open");
    if (supportsDialog) lb.showModal(); else lb.setAttribute("open", "");
    show(k - 1);
    raf(() => {
      lb.classList.add("is-open");
      if (!reduce.matches && panel.animate) {
        const o = originOf(from);
        panel.animate([
          { opacity: 0, transform: `translate(${o.x * 0.6}px, ${o.y * 0.6}px) scale(.55)`, borderRadius: "40px" },
          { opacity: 1, transform: "none" }
        ], { duration: 640, easing: EASE });
      }
      $(".lb-close", lb).focus({ preventScroll: true });
    });
  }

  function finishClose() {
    clearTimers();
    if (box) { box.destroy(); box = null; }
    scene.innerHTML = "";
    lb.classList.remove("is-open");
    document.documentElement.classList.remove("modal-open");
    if (lb.open) { if (supportsDialog) lb.close(); else lb.removeAttribute("open"); }
    closing = false;
    if (opener && document.contains(opener)) {
      // Return focus to a real control: SVG shapes aren't focusable, so use the matching legend button
      const back = opener.closest(".kit-key") || $(`.kit-key[data-k="${ITEMS[cur].k}"]`, fig);
      back && back.focus({ preventScroll: true });
    }
  }

  function closeLb() {
    if (!lb.open || closing) return;
    closing = true;
    lb.classList.remove("is-open");
    if (reduce.matches || !panel.animate) { finishClose(); return; }
    const o = originOf($(`.k-item[data-k="${ITEMS[cur].k}"]`, fig));
    panel.animate([
      { opacity: 1, transform: "none" },
      { opacity: 0, transform: `translate(${o.x * 0.6}px, ${o.y * 0.6}px) scale(.55)` }
    ], { duration: 380, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).onfinish = e => {
      e.target.cancel();
      finishClose();
    };
  }

  lb.addEventListener("click", e => {
    if (e.target.closest("[data-lb-close]")) closeLb();
  });
  lb.addEventListener("cancel", e => { e.preventDefault(); closeLb(); });
  lb.addEventListener("close", () => { if (lb.classList.contains("is-open") || document.documentElement.classList.contains("modal-open")) { closing = true; finishClose(); } });
  if (!supportsDialog) document.addEventListener("keydown", e => { if (e.key === "Escape" && lb.open) closeLb(); });

  $("#lb-prev").addEventListener("click", () => show(cur - 1, -1));
  $("#lb-next").addEventListener("click", () => show(cur + 1, 1));
  dots.addEventListener("click", e => {
    const d = e.target.closest(".lb-dot");
    if (d && +d.dataset.i !== cur) show(+d.dataset.i, +d.dataset.i > cur ? 1 : -1);
  });
  chips.addEventListener("click", e => {
    const c = e.target.closest(".lb-chip");
    if (c) liftTest(c.getAttribute("aria-pressed") === "true" ? -1 : +c.dataset.i);
  });
  actBtn.addEventListener("click", () => setOn(!on));

  lb.addEventListener("keydown", e => {
    if (e.target.closest(".bx-view")) return; // the box uses the arrows to turn
    if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1, 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1, -1); }
  });

  // Stage gestures for the flat items: tilt with the pointer, tap to try, swipe to move on
  let down = null;
  stage.addEventListener("pointermove", e => {
    if (ITEMS[cur].box) return;
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    stage.style.setProperty("--sx", (px * 100).toFixed(1) + "%");
    stage.style.setProperty("--sy", (py * 100).toFixed(1) + "%");
    if (e.pointerType === "mouse" && !reduce.matches) {
      scene.style.setProperty("--ry", ((px - 0.5) * 16).toFixed(2) + "deg");
      scene.style.setProperty("--rx", ((0.5 - py) * 12).toFixed(2) + "deg");
    }
  });
  stage.addEventListener("pointerleave", () => { scene.style.removeProperty("--rx"); scene.style.removeProperty("--ry"); });
  stage.addEventListener("pointerdown", e => {
    if (ITEMS[cur].box || e.target.closest("button")) return;
    down = { x: e.clientX, y: e.clientY, t: e.target };
  });
  stage.addEventListener("pointerup", e => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    const t = down.t;
    down = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
    if (Math.hypot(dx, dy) > 10 || !t.closest("svg")) return;
    const cas = t.closest(".lb-cas");
    if (cas) { liftTest(cas.classList.contains("lift") ? -1 : +cas.dataset.i); return; }
    setOn(!on);
  });
  stage.addEventListener("pointercancel", () => { down = null; });

  // Swipe across the text on phones
  let sw = null;
  info.addEventListener("touchstart", e => { const t = e.touches[0]; sw = { x: t.clientX, y: t.clientY }; }, { passive: true });
  info.addEventListener("touchend", e => {
    if (!sw) return;
    const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
    sw = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ================================================================
     The 3D box: drag to turn, tap to open the hinged lid
     ================================================================ */
  function makeBox(host, onTap) {
    const W = 240, D = 200, B = 74, L = 32, LW = W + 8, LD = D + 8;
    const lidTop = -B / 2 - 3, lidCy = lidTop + L / 2, hingeZ = -LD / 2;
    const faces = [];

    const face = (w, h, tf, n, cls = "", html = "") => {
      faces.push({ n, cls });
      return `<div class="bx-f ${cls}" data-f="${faces.length - 1}" style="width:${w}px;height:${h}px;transform:translate(-50%,-50%) ${tf}">${html}</div>`;
    };
    const cuboid = (w, h, d, opt) =>
      face(w, h, `translateZ(${d / 2}px)`, [0, 0, 1], opt.side, opt.front || "") +
      face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, [0, 0, -1], opt.side, opt.back || "") +
      face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, [1, 0, 0], opt.side) +
      face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, [-1, 0, 0], opt.side) +
      face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, [0, -1, 0], opt.topCls, opt.top || "") +
      face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, [0, 1, 0], opt.botCls || opt.side, opt.bottom || "");

    const baseHtml = cuboid(W, B, D, {
      side: "bx-base-side", topCls: "bx-insert",
      front: `<span class="bx-ribbon"></span>`
    });
    const baseCount = faces.length;
    const lidHtml = cuboid(LW, L, LD, {
      side: "bx-lid-side", topCls: "bx-lid-top", botCls: "bx-lid-in",
      top: `<span class="bx-word">sabi<span>.</span></span><span class="bx-tag">On your terms.</span>`,
      bottom: `<p>Your space.<br>Your pace.<br><em>Your care.</em></p>`,
      back: `<span class="bx-url">getsabi.ng</span>`
    });

    host.innerHTML = `<div class="bx-view" tabindex="0" role="img" aria-label="Your sabi. box in 3D. Drag or use the arrow keys to turn it; press Enter to open the lid.">
      <div class="bx"><div class="bx-asm">
        <div class="bx-floor" style="width:${W * 1.7}px;height:${D * 1.7}px;transform:translate(-50%,-50%) translateY(${B / 2 + 1}px) rotateX(90deg)"></div>
        <div class="bx-base">${baseHtml}</div>
        <div class="bx-lid">${lidHtml}</div>
      </div></div></div>`;

    // Put the real illustration inside the box, as the moulded insert
    const src = $(".kit-art", fig);
    const insert = $(".bx-insert", host);
    if (src && insert) {
      const c = src.cloneNode(true);
      c.removeAttribute("class");
      c.removeAttribute("role");
      c.removeAttribute("aria-label");
      c.setAttribute("aria-hidden", "true");
      c.setAttribute("viewBox", "54 60 532 440");
      c.setAttribute("preserveAspectRatio", "xMidYMid slice");
      $$(".k-pins", c).forEach(n => n.remove());
      $$("defs", c).forEach(n => n.remove());
      $$("[class]", c).forEach(n => n.removeAttribute("class"));
      insert.appendChild(c);
    }

    const view = $(".bx-view", host);
    const asm = $(".bx-asm", host);
    const lidEl = $(".bx-lid", host);
    const faceEls = $$(".bx-f", host);
    const st = { rx: -30, ry: -170, vx: 0, vy: 0, lid: 0, target: 0, spinTo: -34, last: performance.now() };
    let drag = null, frame = 0, alive = true;

    const rad = d => d * Math.PI / 180;
    const rotX = (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; };
    const rotY = (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; };
    const LIGHT = (() => { const v = [-0.35, -0.85, 0.55], m = Math.hypot(...v); return v.map(x => x / m); })();
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function tick(now) {
      if (!alive) return;
      const idle = now - st.last;
      if (!drag) {
        if (st.spinTo != null) {
          st.ry += (st.spinTo - st.ry) * 0.07;
          if (Math.abs(st.spinTo - st.ry) < 0.2) st.spinTo = null;
        } else {
          st.ry += st.vy; st.rx = Math.max(-82, Math.min(-6, st.rx + st.vx));
          st.vy *= 0.93; st.vx *= 0.9;
          if (idle > 2600 && !reduce.matches) st.ry += 0.12;
        }
      }
      st.lid += (st.target - st.lid) * (reduce.matches ? 1 : 0.085);
      const a = ease(Math.min(1, Math.max(0, st.lid))) * 108;

      asm.style.transform = `rotateX(${st.rx}deg) rotateY(${st.ry}deg)`;
      lidEl.style.transform = `translate3d(0,${lidTop}px,${hingeZ}px) rotateX(${a}deg) translate3d(0,${lidCy - lidTop}px,${-hingeZ}px)`;

      const rx = rad(st.rx), ry = rad(st.ry), la = rad(a);
      faces.forEach((f, i) => {
        let n = i >= baseCount ? rotX(f.n, la) : f.n;
        n = rotX(rotY(n, ry), rx);
        const d = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
        faceEls[i].style.setProperty("--s", (0.62 - d * 0.6).toFixed(3));
      });
      frame = raf(tick);
    }
    frame = raf(tick);

    view.addEventListener("pointerdown", e => {
      drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
      st.spinTo = null;
      view.setPointerCapture(e.pointerId);
      view.classList.add("dragging");
    });
    view.addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      st.ry += dx * 0.5;
      st.rx = Math.max(-82, Math.min(-6, st.rx - dy * 0.35));
      st.vy = dx * 0.5; st.vx = -dy * 0.03;
      st.last = performance.now();
    });
    const end = e => {
      if (!drag) return;
      const moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy);
      drag = null;
      view.classList.remove("dragging");
      st.last = performance.now();
      if (moved < 6 && e.type === "pointerup") { st.vx = st.vy = 0; onTap(); }
    };
    view.addEventListener("pointerup", end);
    view.addEventListener("pointercancel", end);
    view.addEventListener("keydown", e => {
      const k = e.key;
      if (k === "ArrowLeft" || k === "ArrowRight") { st.spinTo = null; st.vy = 0; st.ry += k === "ArrowLeft" ? -15 : 15; }
      else if (k === "ArrowUp" || k === "ArrowDown") { st.spinTo = null; st.rx = Math.max(-82, Math.min(-6, st.rx + (k === "ArrowUp" ? -10 : 10))); }
      else if (k === "Enter" || k === " ") onTap();
      else return;
      e.preventDefault();
      st.last = performance.now();
    });

    return {
      setLid(open) { st.target = open ? 1 : 0; st.last = performance.now(); if (open) st.spinTo = st.spinTo ?? null; },
      destroy() { alive = false; cancelAnimationFrame(frame); }
    };
  }
})();
