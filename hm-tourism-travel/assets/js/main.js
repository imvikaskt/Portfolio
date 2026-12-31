{
const WA = "919211020794";
/* Social media: paste the full profile links here. Top bar and footer both use them. */
const SOCIAL = {
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
  linkedin: "https://www.linkedin.com/"
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

$$("[data-social]").forEach(a => { if (SOCIAL[a.dataset.social]) a.href = SOCIAL[a.dataset.social]; });

/* ---------- Packages ---------- */
const grid = $("#packGrid"), more = $("#packMore"), FIRST = matchMedia("(max-width:767px)").matches ? 6 : 9;
let region = "All", open = false, moved = false;
const length = p => p.nights ? `${p.nights} night${p.nights > 1 ? "s" : ""}, ${p.days} days` : "1 day";
const incs = p => p.nights
  ? [["bi-house-door","Room"],["bi-bus-front","Transport"],["bi-cup-hot","Breakfast"],["bi-moon-stars","Dinner"]]
  : [["bi-car-front","Cab with driver"]];
function draw() {
  const all = PACKAGES.filter(p => region === "All" || p.region === region);
  grid.innerHTML = (open ? all : all.slice(0, FIRST)).map((p, n) => {
    const i = PACKAGES.indexOf(p);
    return `<div class="col-md-6 col-lg-4"><article class="pack${moved ? " enter" : ""}" style="--d:${(n % FIRST) * .05}s">
      <div class="pic"><img src="assets/img/${p.img}.jpg" alt="${p.title}, ${p.region}" loading="lazy" width="900" height="600"><span class="nights">${length(p)}</span></div>
      <div class="txt"><h3>${p.title}</h3><p class="route">${p.route}</p>${p.price ? `<p class="mb-2"><strong>${p.price}</strong> per person</p>` : ""}
      <ul class="inc">${incs(p).map(([c, t]) => `<li><i class="bi ${c}" aria-hidden="true"></i>${t}</li>`).join("")}</ul>
      <div class="act"><button class="btn btn-line" data-plan="${i}" aria-label="Day plan for ${p.title}">Day plan</button><button class="btn btn-red" data-quote="${i}" aria-label="Get price for ${p.title}">Get price</button></div></div>
    </article></div>`;
  }).join("");
  more.hidden = open || all.length <= FIRST;
  more.textContent = `Show all ${all.length} packages`;
  $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.region === region));
}
const setRegion = r => { moved = true; region = r; open = false; draw(); };
$$("#filters button").forEach(b => b.addEventListener("click", () => setRegion(b.dataset.region)));
$$("[data-go]").forEach(a => a.addEventListener("click", () => setRegion(a.dataset.go)));
more.addEventListener("click", () => { moved = true; open = true; draw(); });

/* ---------- Enquiry ---------- */
const form = $("#enquiryForm"), note = $("#formNote"), wa = $("#waSend"), f = form.elements;
function toForm(v) {
  for (const k in v) if (v[k]) f[k].value = v[k];
  syncWa();
  $("#enquiry").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"});
  f.full_name.focus({preventScroll: true});
}
const text = () => ["Hello HM Tourism & Travel, I have an enquiry.",
  ["Name", f.full_name.value], ["Phone", f.phone.value], ["Email", f.email.value], ["Need", f.travel_type.value],
  ["Place", f.destination.value], ["Date", f.travel_date.value], ["People", f.travelers.value], ["Message", f.message.value]]
  .map(x => Array.isArray(x) ? (x[1].trim() ? `${x[0]}: ${x[1].trim()}` : "") : x).filter(Boolean).join("\n");
function syncWa() { wa.href = waLink(text()); }
form.addEventListener("input", syncWa); syncWa();

const quote = p => toForm({travel_type: p.nights ? "Tour package" : "Cab booking", destination: `${p.title} (${length(p)})`});
const modalEl = $("#planModal");
let shown = null;
grid.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.quote) return quote(PACKAGES[b.dataset.quote]);
  shown = PACKAGES[b.dataset.plan];
  $("#planTitle").textContent = `${shown.title}, ${length(shown)}`;
  $("#planList").innerHTML = shown.plan.map((d, i) => `<li><b>Day ${i + 1}</b><span>${d}</span></li>`).join("");
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
});
$("#planQuote").addEventListener("click", () => {
  modalEl.addEventListener("hidden.bs.modal", () => quote(shown), {once: true});
  bootstrap.Modal.getInstance(modalEl).hide();
});
$$("[data-need]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toForm({travel_type: a.dataset.need}); }));

$("#planner").addEventListener("submit", e => {
  e.preventDefault(); const p = e.target.elements;
  toForm({travel_type: p.p_need.value, destination: p.p_place.value, travel_date: p.p_date.value, travelers: p.p_people.value});
});
const d = new Date(), today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
$$('input[type=date]').forEach(i => i.min = today);

form.addEventListener("submit", async e => {
  e.preventDefault();
  f.phone.setCustomValidity(f.phone.value.replace(/\D/g, "").length < 10 ? "short" : "");
  form.classList.add("was-validated");
  if (!form.checkValidity()) { $(":invalid:not(fieldset)", form).focus(); return; }
  const btn = $("#sendBtn"); btn.disabled = true; btn.textContent = "Sending…";
  let ok = false;
  try { const r = await fetch("send-mail.php", {method: "POST", body: new FormData(form)}); ok = r.ok && (await r.json()).ok === true; } catch { ok = false; }
  btn.disabled = false; btn.textContent = "Send enquiry";
  note.hidden = false;
  note.className = "alert mt-3 mb-0 " + (ok ? "alert-success" : "alert-warning");
  if (ok) { note.textContent = "Enquiry sent. We will call you on the number you gave."; form.reset(); form.classList.remove("was-validated"); syncWa(); }
  else note.textContent = "The enquiry did not go through by email. Press “Send on WhatsApp”: your details are already filled in there. Or call +91 92110 20794.";
});
f.phone.addEventListener("input", () => f.phone.setCustomValidity(""));

/* ---------- Mobile menu closes after a tap ---------- */
const menu = $("#menu");
$$(".nav-link", menu).forEach(a => a.addEventListener("click", () => { if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide(); }));
$("#year").textContent = new Date().getFullYear();
draw();

/* ---------- Motion ---------- */
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const nav = $(".site-nav"), bar = $("#progress"), route = $("#route"), stepEls = $$(".steps li"), root = document.documentElement;
const links = $$("#menu .nav-link").map(a => [a, $(a.getAttribute("href"))]);
let queued = false;
function onScroll() {
  queued = false;
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle("stuck", y > 45);
  bar.style.transform = `scaleX(${y / Math.max(1, root.scrollHeight - vh)})`;
  let now = null;
  links.forEach(([a, s]) => { if (s.getBoundingClientRect().top < vh * .4) now = a; });
  links.forEach(([a]) => { a.classList.toggle("active", a === now); a === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  if (!calm) {
    const b = route.getBoundingClientRect(), tall = innerWidth < 992;
    const p = Math.min(1, Math.max(0, tall ? (vh * .6 - b.top) / b.height : (vh * .88 - b.top) / (vh * .5)));
    route.style.setProperty("--p", p.toFixed(4));
    stepEls.forEach((li, i) => li.classList.toggle("ahead", p < i / stepEls.length));
  }
}
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
addEventListener("scroll", ask, {passive: true}); addEventListener("resize", ask); onScroll();

/* Only blocks below the first screen are hidden, and only when the browser can reveal them again */
if (!calm && "IntersectionObserver" in window) {
  const eye = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target.pic || e.target; eye.unobserve(e.target);
    el.classList.add("seen"); requestAnimationFrame(() => el.classList.remove("wait"));
    setTimeout(() => el.classList.remove("seen", "pic-in"), 1700);
  }), {threshold: .12, rootMargin: "0px 0px -6% 0px"});
  const below = el => el.getBoundingClientRect().top > innerHeight;
  const add = (sel, pic) => $$(sel).forEach(el => {
    if (!below(el)) return;
    el.style.setProperty("--d", `${Math.min([...el.parentElement.children].indexOf(el), 5) * .08}s`);
    el.classList.add("wait"); if (pic) el.classList.add("pic-in");
    /* a fully clipped photo never counts as visible, so its column is watched instead */
    if (pic) { el.parentElement.pic = el; eye.observe(el.parentElement); } else eye.observe(el);
  });
  add(".inc-list li, .head, .dest, #packGrid > div, .cabs .align-self-center, .svc li, .india, .fleet > div, .way, .steps li, .contact-list li, .form-box, .accordion-item");
  add(".cabs .photo, .ways .photo", true);
}
}
