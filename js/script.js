/* =========================================================
   SCRIPT.JS — Shem Ogendi Kebabe Portfolio
   ========================================================= */

/* ---------------------------------------------------------
   1. PROJECTS DATA
   To add a project: copy one { ... } object, paste it at the
   end of the array, and change the values.
   category must be: "web", "data" or "academic"
   Optional fields: video (demo recording), demo (live site), status
   --------------------------------------------------------- */
const projects = [
  {
    title: "Digital Police Occurrence Book System",
    description: "A secure digital occurrence book that replaces paper records at a police station. Officers sign in, log incidents with auto-numbered OB entries, and search and manage reports from a dashboard. Built with OWASP Top 10 security measures.",
    image: "assets/POLICEOB.png",
    tech: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
    category: "web",
    video: "assets/demos/police-ob-walkthrough.mp4",
    status: "Completed",
    statusType: "done",
  },
  {
    title: "Smart CBC: School Management System",
    description: "A CBC academic, attendance and parent communication platform for Silver Oak Educational Complex, PP1 to Grade 6. Separate Administrator, Teacher, Parent and Student portals with role-based access, KICD-aligned assessments, daily attendance alerts and verifiable digital report cards, designed around the Data Protection Act 2019.",
    image: "assets/SMARTCBC.png",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    category: "web",
    video: "assets/demos/smart-cbc-walkthrough.mp4",
    status: "In Progress",
    statusType: "wip",
  },
  {
    title: "Mediator Chandah: Mediation Services Website",
    description: "[A responsive website for a professional mediation practice in Nairobi, helping clients learn about services, understand the benefits of mediation, read blogs and book a session online. Built as a team project, where I was responsible for the design, the Services and Contact pages and the responsive layout]",
    image: "assets/mediatorchandahwebscreenshot.png",
    tech: ["React", "Bootsrap", "Teamwork"],
    category: "web",
    demo: "https://www.cpmchandah.co.ke/",
    
  },
  {
    title: "Silveroak Educational Complex : A School Website",
    description: "[A school website for a kindergarten, primary and junior secondary school, with an admissions announcement banner, pages for Admissions, Academics and Contact, a campus call-to-action and social media links. Hand-coded in HTML and CSS and made mobile-friendly for parents browsing on their phones.]",
    image: "assets/Silveroakeducomplex.png",
    tech: ["HTML", "CSS","Javascript"],
    category: "academic",
    demo: "https://silveroakeducationalcomplex.sc.ke/",
    
  },
];

/* ---------------------------------------------------------
   2. CERTIFICATES DATA — copy an object to add another.
   --------------------------------------------------------- */
const certificates = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "[December 2025]",
    image: "assets/Intro to cybersec.png",
    link: "assets/Introduction_to_Cybersecurity_certificate_1060596-cuea-edu_98adb742-10f5-4d1d-95a2-a2bdb37c8019.pdf",
  },
  {
    title: " AI Foundations Associate",
    issuer: "Oracle University",
    date: "[August 2025]",
    image: "assets/oci AI foundations.png",
    link: "assets/OCI AI foundations certificate.pdf",
  },
  /* to be added later on upon achievement{
    title: "[Certificate Name]",
    issuer: "[Issuer]",
    date: "[Month Year]",
    image: "assets/certificates/cert3.jpg",
    link: "#",
  },*/
];

/* Fallback image if a file is missing */
const PLACEHOLDER = "https://placehold.co/800x500/0b1f3a/14b8a6?text=Add+Image";

/* ---------------------------------------------------------
   3. RENDER PROJECT CARDS
   --------------------------------------------------------- */
const projectGrid = document.getElementById("project-grid");
projects.forEach((p) => {
  const card = document.createElement("article");
  card.className = "card reveal";
  card.dataset.category = p.category;
  card.innerHTML = `
    <img src="${p.image}" alt="Screenshot of ${p.title}" loading="lazy" onerror="this.src='${PLACEHOLDER}'">
    <div class="card-body">
      <h3>${p.title}${p.status ? ` <span class="status status-${p.statusType || "wip"}">${p.status}</span>` : ""}</h3>
      <p>${p.description}</p>
      <div class="tags">${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="card-links">
        ${p.video ? `<button type="button" class="btn btn-accent small demo-btn"><i class="fa-solid fa-circle-play"></i> Watch Demo</button>` : ""}
        ${p.demo ? `<a href="${p.demo}" class="btn ${p.video ? "btn-outline" : "btn-accent"} small" target="_blank" rel="noopener"><i class="fa-solid fa-up-right-from-square"></i> Live Demo</a>` : ""}
      
      </div>
    </div>`;
  const demoBtn = card.querySelector(".demo-btn");
  if (demoBtn) demoBtn.addEventListener("click", () => openDemo(p));
  projectGrid.appendChild(card);
});

/* Demo video modal: plays p.video; shows a message if the file is missing */
const demoModal = document.getElementById("demo-modal");
const demoVideo = document.getElementById("demo-video");
const demoFallback = document.getElementById("demo-fallback");
function openDemo(p) {
  document.getElementById("demo-title").textContent = p.title;
  demoFallback.hidden = true;
  demoVideo.hidden = false;
  demoVideo.poster = p.image;
  demoVideo.onerror = () => { demoVideo.hidden = true; demoFallback.hidden = false; };
  demoVideo.src = p.video;
  demoModal.hidden = false;
  document.getElementById("demo-close").focus();
}
function closeDemo() {
  demoVideo.onerror = null;
  demoVideo.pause();
  demoVideo.removeAttribute("src");
  demoVideo.load();
  demoModal.hidden = true;
}
document.getElementById("demo-close").addEventListener("click", closeDemo);
demoModal.addEventListener("click", (e) => { if (e.target === demoModal) closeDemo(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !demoModal.hidden) closeDemo(); });

/* Category filter buttons */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projectGrid.querySelectorAll(".card").forEach((c) => {
      c.classList.toggle("hide", f !== "all" && c.dataset.category !== f);
    });
  });
});

/* ---------------------------------------------------------
   4. RENDER CERTIFICATES + MODAL
   --------------------------------------------------------- */
const certGrid = document.getElementById("cert-grid");
const modal = document.getElementById("cert-modal");
certificates.forEach((c) => {
  const card = document.createElement("article");
  card.className = "card cert-card reveal";
  card.tabIndex = 0; // keyboard accessible
  card.setAttribute("role", "button");
  card.innerHTML = `
    <img src="${c.image}" alt="${c.title} certificate" loading="lazy" onerror="this.src='${PLACEHOLDER}'">
    <div class="card-body">
      <h3>${c.title}</h3>
      <p>${c.issuer} · ${c.date}</p>
      <div class="card-links"><a href="${c.link}" class="btn btn-outline small" target="_blank" rel="noopener" onclick="event.stopPropagation()">Credential</a></div>
    </div>`;
  const open = () => openModal(c);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  certGrid.appendChild(card);
});

function openModal(c) {
  const img = document.getElementById("modal-img");
  img.src = c.image;
  img.onerror = () => (img.src = PLACEHOLDER);
  img.alt = c.title + " certificate";
  document.getElementById("modal-title").textContent = c.title;
  document.getElementById("modal-meta").textContent = `${c.issuer} · ${c.date}`;
  document.getElementById("modal-link").href = c.link;
  modal.hidden = false;
  document.getElementById("modal-close").focus();
}
function closeModal() { modal.hidden = true; }
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------------------------------------------------------
   5. DARK / LIGHT THEME (saved in localStorage)
   --------------------------------------------------------- */
const themeBtn = document.getElementById("theme-toggle");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.innerHTML = t === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  localStorage.setItem("theme", t);
}
setTheme(localStorage.getItem("theme") || "light");
themeBtn.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ---------------------------------------------------------
   6. MOBILE HAMBURGER MENU
   --------------------------------------------------------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", open);
  hamburger.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  hamburger.setAttribute("aria-expanded", false);
  hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

/* ---------------------------------------------------------
   7. SCROLL PROGRESS BAR + SCROLL-SPY
   --------------------------------------------------------- */
const progress = document.getElementById("progress-bar");
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (window.scrollY / h) * 100 + "%";

  let current = "";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navLinks.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

/* ---------------------------------------------------------
   8. REVEAL ANIMATIONS + SKILL BARS (IntersectionObserver)
   --------------------------------------------------------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".bar").forEach((bar) => {
      bar.querySelector(".fill").style.width = bar.dataset.level + "%";
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------------------------------------------------------
   9. PRINT BUTTON + FOOTER YEAR
   --------------------------------------------------------- */
document.getElementById("print-btn").addEventListener("click", () => window.print());
document.getElementById("year").textContent = new Date().getFullYear();