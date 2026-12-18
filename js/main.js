/* Amarachukwu Alphonsus portfolio */

// ---------- Tools (edit this list to change the skill tiles) ----------
const TOOLS = [
  ["Of", "Microsoft Office"], ["Bw", "Brandwatch"], ["At", "Airtable"],
  ["Hs", "Hootsuite"], ["m.", "monday.com"], ["Hb", "HubSpot"],
  ["GA", "Google Analytics"], ["Tt", "TikTok"], ["Sl", "Slack"],
  ["Cu", "ClickUp"], ["Zo", "Zoho"], ["N", "Notion"],
  ["Ca", "Canva"], ["Bh", "beehiiv"], ["Ig", "Instagram"],
  ["GW", "Google Workspace"], ["Sf", "Surfer SEO"], ["Cc", "CapCut"],
];
const grid = document.getElementById("toolGrid");
grid.innerHTML = TOOLS.map(([m, n]) => `<div class="tool"><span class="tool__mark">${m}</span>${n}</div>`).join("");

// ---------- Fill mockups: drop assets/work/<slot>.jpg|png|webp and it appears ----------
const EXTS = ["jpg", "png", "webp"];
document.querySelectorAll("[data-slot]").forEach((el) => {
  const slot = el.dataset.slot;
  const tryNext = (i) => {
    if (i >= EXTS.length) return;
    const img = new Image();
    img.onload = () => { el.innerHTML = ""; el.appendChild(img); el.classList.add("is-filled"); };
    img.onerror = () => tryNext(i + 1);
    img.alt = el.dataset.label || slot;
    img.src = `assets/work/${slot}.${EXTS[i]}`;
  };
  tryNext(0);
});

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Nav background on scroll ----------
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Split big words into letters ----------
function splitChars(el) {
  const text = el.textContent;
  el.innerHTML = [...text].map((c) => `<span class="ch" aria-hidden="true">${c === " " ? "&nbsp;" : c}</span>`).join("");
  return el.querySelectorAll(".ch");
}

// ---------- Marquee: duplicate items for a seamless loop ----------
const track = document.querySelector(".marquee__track");
[...track.children].forEach((c) => {
  const clone = c.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.appendChild(clone);
});

// ---------- Animations ----------
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  // Intro: stripes drop, word bounces up letter by letter, phone slides in
  const heroChars = splitChars(document.querySelector(".hero__word"));
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".hero .stripes span", { scaleY: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" })
    .from(".hero__kicker", { y: 20, opacity: 0, duration: 0.6 }, 0.45)
    .from(heroChars, { yPercent: 120, rotate: 12, opacity: 0, duration: 0.9, stagger: 0.045, ease: "back.out(1.8)" }, 0.5)
    .from(".hero__sub", { y: 24, opacity: 0, duration: 0.7 }, 1.1)
    .from(".hero__phone", { y: 260, rotate: 18, opacity: 0, duration: 1.2, ease: "back.out(1.3)" }, 1)
    .from(".deco--spark", { scale: 0, rotate: -180, duration: 0.9, stagger: 0.15, ease: "back.out(2)" }, 1.2)
    .from(".scroll-cue", { opacity: 0, duration: 0.6 }, 1.6);

  // Hero parallax as you scroll away
  gsap.to(".hero__word", { yPercent: -35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero .stripes span:nth-child(odd)", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__phone", { y: -160, rotate: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".deco--spark", { rotate: 220, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Helper: hide now, animate in once when scrolled into view.
  // (Triggers only *start* tweens, so a ScrollTrigger refresh can never reset them.)
  // Replays every time the section scrolls into view; resets when you scroll back above it.
  const inView = (trigger, start, makeTween) => {
    const tw = makeTween();
    tw.pause(0);
    ScrollTrigger.create({ trigger, start, onEnter: () => tw.restart(), onLeaveBack: () => tw.pause(0) });
  };

  // Text reveals
  const reveals = gsap.utils.toArray(".reveal:not(.design):not(.browser):not(.video-card)");
  gsap.set(reveals, { y: 40, opacity: 0 });
  ScrollTrigger.batch(reveals, { start: "top 90%",
    onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
    onLeaveBack: (b) => gsap.set(b, { y: 40, opacity: 0, overwrite: true }) });

  // Big section headings slide in sideways, tied to scroll
  gsap.utils.toArray(".slide-x").forEach((el) => {
    gsap.fromTo(el, { xPercent: -22, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 } });
  });

  // Phones tilt up into place, staggered per group
  const phoneGroups = new Map();
  gsap.utils.toArray(".tilt-in").forEach((el) => {
    const key = el.parentElement;
    if (!phoneGroups.has(key)) phoneGroups.set(key, []);
    phoneGroups.get(key).push(el);
  });
  phoneGroups.forEach((els) => {
    gsap.set(els, { y: 160, opacity: 0, rotate: (i) => (i % 2 ? 10 : -10) });
    inView(els[0], "top 95%", () => gsap.to(els, { y: 0, opacity: 1, rotate: 0, duration: 1.1, stagger: 0.14, ease: "back.out(1.4)" }));
  });

  // Gentle continuous float on phones (yPercent, so it stacks with the entry move)
  gsap.utils.toArray(".float").forEach((el, i) => {
    gsap.to(el, { yPercent: -3.5, duration: 2.4 + (i % 3) * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.3 });
  });

  // Bow drifts and spins with scroll
  gsap.fromTo(".deco--bow", { rotate: -20, y: 60 }, { rotate: 15, y: -60, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });

  // Skill tiles pop in
  gsap.set(".tool", { scale: 0.6, opacity: 0, y: 30 });
  inView(".skills__grid", "top 85%", () => gsap.to(".tool", { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.04 }));

  // Certificates fan out
  gsap.set(".cert", { y: 80, opacity: 0, rotate: (i) => [-14, 0, 14][i % 3] });
  inView(".certs", "top 92%", () => gsap.to(".cert", { y: 0, opacity: 1, rotate: 0, duration: 1, stagger: 0.12, ease: "back.out(1.5)" }));

  // Experience rows sweep in
  gsap.set(".exp__list li", { x: -60, opacity: 0 });
  inView(".exp__list", "top 85%", () => gsap.to(".exp__list li", { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }));

  // My-work band: endless scroll that speeds up and skews with scroll velocity
  const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
  const skewTo = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3" });
  let settle;
  ScrollTrigger.create({
    trigger: ".band", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const v = self.getVelocity();
      loop.timeScale(1 + Math.min(Math.abs(v) / 300, 5));
      skewTo(gsap.utils.clamp(-8, 8, v / -250));
      clearTimeout(settle);
      settle = setTimeout(() => { gsap.to(loop, { timeScale: 1, duration: 0.8 }); skewTo(0); }, 120);
    },
  });
  const bandDesigns = gsap.utils.toArray(".band .design");
  gsap.set(bandDesigns, { y: 100, opacity: 0, rotate: (i) => (i % 2 ? 6 : -6) });
  inView(".band", "top 75%", () => gsap.to(bandDesigns, { y: 0, opacity: 1, rotate: 0, duration: 1, stagger: 0.06, ease: "back.out(1.4)" }));

  // Design mockups fade in, then drift (parallax) inside case sections
  gsap.utils.toArray(".case .design, .case .browser").forEach((el) => {
    gsap.set(el, { opacity: 0 });
    inView(el, "top 92%", () => gsap.to(el, { opacity: 1, duration: 0.9 }));
    gsap.fromTo(el, { y: 50, rotate: -2 }, { y: -50, rotate: 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Video card scales up
  gsap.fromTo(".video-card", { scale: 0.85 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".video-card", start: "top bottom", end: "top 40%", scrub: true } });

  // Connect: stripes drop, letters bounce, phone swings in
  const connectChars = splitChars(document.querySelector(".connect__word"));
  const outro = gsap.timeline({ paused: true })
    .from(".connect .stripes span", { scaleY: 0, duration: 1, stagger: 0.06, ease: "expo.out" })
    .from(connectChars, { yPercent: 120, rotate: -12, opacity: 0, duration: 0.9, stagger: 0.05, ease: "back.out(1.8)" }, 0.3)
    .from(".connect__sub, .connect__links a", { y: 30, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.9)
    .from(".connect__phone", { x: -200, rotate: -40, opacity: 0, duration: 1.1, ease: "back.out(1.4)" }, 0.6);
  outro.progress(0.0001).progress(0); // render start state now
  ScrollTrigger.create({ trigger: ".connect", start: "top 70%", onEnter: () => outro.restart(), onLeaveBack: () => outro.pause(0) });
}
