/* =====================================================================
   LUMEN — Dental Studio Framework
   "Find Your Care" finder (signature feature), services, team, reviews,
   appointment form. All content lives in the arrays below.
   ===================================================================== */

const CONFIG = {
  officeQuery: "dental office interior",
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  ownerEmail: "hello@lumendentalstudio.example",
  businessName: "LUMEN Dental Studio",
  phone: "(905) 555-0149",
};

/* ---------- Categories (Find Your Care chips) ---------- */
const CATEGORIES = [
  { id: "whitening", label: "Whitening" },
  { id: "checkup", label: "Checkup & Cleaning" },
  { id: "invisalign", label: "Invisalign" },
  { id: "emergency", label: "Emergency" },
  { id: "cosmetic", label: "Cosmetic" },
  { id: "kids", label: "Kids & Family" },
];

/* ---------- Services ---------- */
const SERVICES = [
  { id: "exam-cleaning", name: "Exam & Cleaning", cat: "Preventive", desc: "A full check-up, gentle cleaning, and a plan for anything that needs attention — no surprises.", price: "$120", unit: "", time: "45 min", note: "Covered by most insurance plans", categories: ["checkup"], query: "dental checkup cleaning" },
  { id: "whitening", name: "Teeth Whitening", cat: "Cosmetic", desc: "In-studio whitening that lifts years of stains in a single visit, with a take-home top-up kit.", price: "$350", unit: "", time: "60 min", note: "No downtime", categories: ["whitening", "cosmetic"], query: "teeth whitening" },
  { id: "invisalign", name: "Invisalign / Clear Aligners", cat: "Orthodontics", desc: "Straighten your smile with custom clear aligners — nearly invisible, fully removable.", price: "$4,500", unit: "", time: "Ongoing plan", note: "Free scan & consult", categories: ["invisalign", "cosmetic"], query: "invisalign clear aligners" },
  { id: "emergency", name: "Emergency Visit", cat: "Urgent Care", desc: "Toothache, chip, or something that just doesn't feel right — we hold same-day slots for it.", price: "$150", unit: "", time: "Same-day", note: "Call first if it's urgent", categories: ["emergency"], query: "emergency dental care" },
  { id: "bonding", name: "Cosmetic Bonding", cat: "Cosmetic", desc: "Reshape a chip, close a gap, or even out your smile with tooth-coloured composite, in one sitting.", price: "$280", unit: "/ tooth", time: "45–60 min", note: "No downtime", categories: ["cosmetic"], query: "cosmetic bonding veneers" },
  { id: "kids-checkup", name: "Kids' Checkup", cat: "Kids & Family", desc: "A friendly, unhurried first look at your child's teeth — built around keeping them relaxed.", price: "$95", unit: "", time: "30 min", note: "Parents welcome in-room", categories: ["kids", "checkup"], query: "kids dentist checkup" },
];

/* ---------- Team ---------- */
const TEAM = [
  { name: "Dr. Mira Chen", role: "Lead Dentist", bio: "Twelve years of general and family dentistry — Mira leads every treatment plan at LUMEN and still does your first exam herself.", query: "female dentist portrait" },
  { name: "Dr. Adam Feroz", role: "Associate Dentist", bio: "Focused on restorative and cosmetic work — crowns, bonding, and the cases that need a steady, detail-first hand.", query: "male dentist portrait" },
  { name: "Priya Nair, RDH", role: "Registered Dental Hygienist", bio: "The person behind most of our cleanings, and the reason patients say it didn't hurt nearly as much as they expected.", query: "dental hygienist portrait" },
];

/* ---------- Reviews ---------- */
const REVIEWS = [
  { quote: "First dentist visit in four years where I wasn't lectured about it. Dr. Chen just made a plan and we worked through it.", name: "Ahmed R." },
  { quote: "Priya is unreal with kids — my son actually asks when his next cleaning is. Never thought I'd type that sentence.", name: "Kayla D." },
  { quote: "Chipped a tooth on a Friday night, got a same-day slot Saturday morning. Fixed in under an hour, looked natural within the day.", name: "Steve M." },
  { quote: "Did the whitening before my wedding. Honest about what it would and wouldn't do, and it looked exactly like they said it would.", name: "Priyanka V." },
];

/* ---------- Office hours ---------- */
const OFFICE_HOURS = [
  { day: "Monday", hours: "8 AM – 5 PM" },
  { day: "Tuesday", hours: "8 AM – 7 PM" },
  { day: "Wednesday", hours: "8 AM – 5 PM" },
  { day: "Thursday", hours: "8 AM – 7 PM" },
  { day: "Friday", hours: "8 AM – 3 PM" },
  { day: "Saturday", hours: "9 AM – 1 PM" },
  { day: "Sunday", hours: "Closed" },
];

// --- Demo photos: pinned Pexels shots, keyed by query -------------------
// Direct image URLs load with the page — no API call, no key, no pop-in.
// To change a photo: browse pexels.com, copy the image address, paste here.
const PEXELS_PHOTOS = {
  "dental office interior": { u: "https://images.pexels.com/photos/6812461/pexels-photo-6812461.jpeg", p: "Pavel Danilyuk" },
  "dental checkup cleaning": { u: "https://images.pexels.com/photos/5622270/pexels-photo-5622270.jpeg", p: "Gustavo Fring" },
  "teeth whitening": { u: "https://images.pexels.com/photos/5622271/pexels-photo-5622271.jpeg", p: "Gustavo Fring" },
  "invisalign clear aligners": { u: "https://images.pexels.com/photos/35000852/pexels-photo-35000852.jpeg", p: "tuan dang quoc" },
  "emergency dental care": { u: "https://images.pexels.com/photos/4269694/pexels-photo-4269694.jpeg", p: "Cedric Fauntleroy" },
  "cosmetic bonding veneers": { u: "https://images.pexels.com/photos/6627571/pexels-photo-6627571.jpeg", p: "kaboompics" },
  "kids dentist checkup": { u: "https://images.pexels.com/photos/8260438/pexels-photo-8260438.jpeg", p: "MM Dental" },
  "female dentist portrait": { u: "https://images.pexels.com/photos/31043312/pexels-photo-31043312.jpeg", p: "Manuel Toledo" },
  "male dentist portrait": { u: "https://images.pexels.com/photos/6812464/pexels-photo-6812464.jpeg", p: "Pavel Danilyuk" },
  "dental hygienist portrait": { u: "https://images.pexels.com/photos/4687340/pexels-photo-4687340.jpeg", p: "Polina Zimmerman" },
};
// Size an image via Pexels CDN params (w = width; pxCrop also crops to w×h)
const px = (u, w) => `${u}?auto=compress&cs=tinysrgb&w=${w}`;
const pxCrop = (u, w, h) => `${u}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Find Your Care (signature feature) ---------- */
let activeCategory = null;

function renderCategoryChips() {
  $("finderChips").innerHTML = CATEGORIES.map((c) =>
    `<button class="finder-chip ${c.id === activeCategory ? "active" : ""}" aria-pressed="${c.id === activeCategory}" onclick="setCategory('${c.id}')">${esc(c.label)}</button>`
  ).join("");
}

function renderFinderResults() {
  const results = $("finderResults");
  const note = $("finderNote");
  if (!activeCategory) {
    results.innerHTML = "";
    note.textContent = "Pick what brings you in — we'll show you what it actually involves and what it costs.";
    return;
  }
  const matches = SERVICES.filter((s) => s.categories.includes(activeCategory));
  const label = (CATEGORIES.find((c) => c.id === activeCategory) || {}).label || "";
  note.textContent = `${matches.length} match${matches.length === 1 ? "" : "es"} for “${label}” — every price is confirmed before any work starts.`;
  results.innerHTML = matches.map((s, i) => `
    <div class="finder-card" data-tilt style="--fx-delay:${i * 70}ms">
      <span class="service-tag">${esc(s.cat)}</span>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.desc)}</p>
      <div class="service-meta"><span>from <strong>${esc(s.price)}</strong>${esc(s.unit)}</span><span>${esc(s.time)}</span><span>${esc(s.note)}</span></div>
      <button class="btn btn-ghost btn-block" onclick="askAbout('${s.id}')">Ask about this at my visit</button>
    </div>`).join("");
  results.querySelectorAll(".finder-card").forEach((el) => requestAnimationFrame(() => el.classList.add("fx-in")));
}

function setCategory(id) {
  activeCategory = id;
  renderCategoryChips();
  renderFinderResults();
}

function askAbout(id) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return;
  $("service").value = s.name;
  document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
  toast(`Added ${s.name} to your appointment request — just fill in your details.`);
}

/* ---------- Services grid ---------- */
function renderServices() {
  $("servicesGrid").innerHTML = SERVICES.map((s, i) => {
    const ph = PEXELS_PHOTOS[s.query];
    return `
    <div class="service-card" data-tilt data-fx style="--fx-delay:${(i % 3) * 90}ms">
      ${ph ? `<img src="${esc(pxCrop(ph.u, 640, 480))}" alt="${esc(s.name)} at LUMEN Dental Studio" decoding="async" ${i < 3 ? "" : 'loading="lazy"'}>` : ""}
      <div class="service-body">
        <span class="service-tag">${esc(s.cat)}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        <div class="service-meta"><span>from <strong>${esc(s.price)}</strong>${esc(s.unit)}</span><span>${esc(s.time)}</span><span>${esc(s.note)}</span></div>
      </div>
    </div>`;
  }).join("");
}

/* ---------- Team ---------- */
function renderTeam() {
  $("teamGrid").innerHTML = TEAM.map((m, i) => {
    const ph = PEXELS_PHOTOS[m.query];
    return `
    <div class="team-card" data-tilt data-fx style="--fx-delay:${i * 90}ms">
      ${ph ? `<img src="${esc(pxCrop(ph.u, 600, 750))}" alt="${esc(m.name)}, ${esc(m.role)}" decoding="async" loading="lazy">` : ""}
      <div class="team-body">
        <h3>${esc(m.name)}</h3>
        <span class="team-role">${esc(m.role)}</span>
        <p>${esc(m.bio)}</p>
      </div>
    </div>`;
  }).join("");
}

/* ---------- Reviews ---------- */
function renderReviews() {
  $("reviewsGrid").innerHTML = REVIEWS.map((r, i) => `
    <div class="review-card" data-fx style="--fx-delay:${i * 90}ms">
      <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>“${esc(r.quote)}”</blockquote>
      <cite>— ${esc(r.name)}</cite>
    </div>`).join("");
}

/* ---------- Office hours ---------- */
function renderHours() {
  $("hoursList").innerHTML = OFFICE_HOURS.map((h) => `<li><span>${esc(h.day)}</span><strong>${esc(h.hours)}</strong></li>`).join("");
}

/* ---------- Appointment form selects ---------- */
function renderFormOptions() {
  $("service").innerHTML = `<option value="">Not sure yet</option>` +
    SERVICES.map((s) => `<option value="${esc(s.name)}">${esc(s.name)} (${esc(s.cat)})</option>`).join("");
}

/* ---------- Appointment form ---------- */
const appointmentForm = $("appointmentForm");
const appointmentNote = $("appointmentNote");
const KEY_PLACEHOLDER = "YOUR_WEB3FORMS_ACCESS_KEY";

async function submitAppointment(formData) {
  const firstName = String(formData.get("name") || "there").split(" ")[0];
  const btn = appointmentForm.querySelector('button[type="submit"]');

  if (formData.get("botcheck")) return; // honeypot

  if (!CONFIG.web3formsKey || CONFIG.web3formsKey === KEY_PLACEHOLDER) {
    // Demo sites use .example addresses: confirm on screen instead of opening an email app
    if (/\.example$/.test(CONFIG.ownerEmail)) {
      toast("Demo only: nothing was sent. On a live site, this goes to the business.");
      return;
    }
    const subject = encodeURIComponent(`Appointment request — ${formData.get("name") || ""} · ${formData.get("service") || ""}`);
    const body = encodeURIComponent([...formData.entries()].filter(([k]) => k !== "botcheck").map(([k, v]) => `${k}: ${v}`).join("\n"));
    window.location.href = `mailto:${CONFIG.ownerEmail}?subject=${subject}&body=${body}`;
    toast(`Opening your email app to send your appointment request…`);
    return;
  }

  const fd = new FormData();
  fd.append("access_key", CONFIG.web3formsKey);
  fd.append("subject", `🦷 NEW APPOINTMENT REQUEST`);
  fd.append("from_name", CONFIG.businessName);
  fd.append("botcheck", "");
  fd.append("Name", formData.get("name") || "");
  fd.append("Phone", formData.get("phone") || "");
  fd.append("Email", formData.get("email") || "");
  fd.append("Reason for visit", formData.get("service") || "Not sure yet");
  fd.append("Preferred day/time", formData.get("preferred_time") || "");
  fd.append("Patient status", formData.get("patient_status") || "");
  fd.append("Has insurance", formData.get("insurance") || "");
  fd.append("Notes", formData.get("notes") || "");

  btn.disabled = true;
  const orig = btn.textContent;
  btn.textContent = "Sending…";

  try {
    if (window.PSFormConsent) PSFormConsent.stamp(fd); // timestamped privacy/marketing consent
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: fd });
    const data = await res.json();
    if (res.ok && data.success) {
      appointmentForm.reset();
      toast(`Thanks ${firstName}! Your appointment request is in — we'll confirm a time within one business day.`);
      appointmentNote.textContent = "Sent ✓ — we'll reply within one business day to confirm a time.";
    } else {
      throw new Error(data.message || "Send failed");
    }
  } catch (_) {
    toast(`Couldn't send your request — please call ${CONFIG.phone} or email ${CONFIG.ownerEmail}.`);
    appointmentNote.textContent = `Something went wrong. Please call ${CONFIG.phone} or email ${CONFIG.ownerEmail}.`;
  } finally {
    btn.disabled = false;
    btn.textContent = orig;
  }
}

appointmentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  submitAppointment(new FormData(appointmentForm));
});

/* ---------- Mobile nav toggle ---------- */
const navToggle = $("navToggle");
const navLinks = $("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", false);
}));
document.addEventListener("pointerdown", (e) => {
  if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Toast notifications ---------- */
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => (t.hidden = true), 300);
  }, 3500);
}

/* ---------- Office strip background ---------- */
function loadOfficeStrip() {
  const ph = PEXELS_PHOTOS[CONFIG.officeQuery];
  if (ph) $("officeImg").style.backgroundImage = `url("${px(ph.u, 1600)}")`;
}

/* ---------- Init ---------- */
renderCategoryChips();
renderFinderResults();
renderServices();
renderTeam();
renderReviews();
renderHours();
renderFormOptions();
loadOfficeStrip();
