"use strict";

/* ====== Settings: change these for your institute ====== */
const WHATSAPP_NUMBER = "919894865423"; // country code + number, no + or spaces
const COURSES = {
  "Arts and Science: Programming": [
    "C Programming",
    "C++ Programming",
    "Java Programming (Core Java)",
    "Advanced Java (JSP, Servlets, Spring Boot)",
    "Python Programming",
    "Python for Data Science",
    "Machine Learning and AI Basics",
    "Web Design (HTML, CSS and JavaScript)",
    "JavaScript and React",
    "PHP and MySQL",
    "Full Stack Web Development (MERN)",
    "SQL and Database (MySQL, Oracle)",
    "C# and .NET",
    "Data Structures and Algorithms",
    "Android App Development",
    "Software Testing (Manual and Selenium)",
    "Visual Basic"
  ],
  "Arts and Science: Computer, Accounting and Office": [
    "DCA (Diploma in Computer Applications)",
    "MS Office and Office Automation",
    "Advanced Excel",
    "Tally Prime with GST",
    "Computerized Accounting and Taxation",
    "SAP FICO (Finance and Controlling)",
    "Basic Tally ERP 9",
    "Diploma Tally ERP 9",
    "Professional Tally ERP 9 + GST",
    "MS Access (Database)",
    "Typewriting"
  ],
  "Arts and Science: Graphic Designing": [
    "Photoshop",
    "Illustrator",
    "InDesign",
    "PageMaker",
    "CorelDRAW",
    "Sound and Video Editing"
  ],
  "Civil Engineering": [
    "AutoCAD 2D and 3D",
    "Revit Architecture",
    "STAAD.Pro Structural Design",
    "ETABS for Buildings",
    "Civil 3D (Roads and Surveying)",
    "Estimation and Costing",
    "Primavera P6 and MS Project",
    "3ds Max and SketchUp",
    "Revit MEP",
    "Revit Structural",
    "ProSteel (Steel Detailing)",
    "SAP2000 (Structural Analysis)",
    "SAFE (Slab and Foundation Design)",
    "ANSYS Civil",
    "Quantity Take-Off",
    "MicroStation",
    "Maya (3D Modelling and Animation)",
    "V-Ray Rendering",
    "Lumion",
    "PPM Concept"
  ],
  "Mechanical Engineering": [
    "AutoCAD Mechanical",
    "SolidWorks",
    "CATIA",
    "Creo Parametric",
    "Autodesk Inventor",
    "ANSYS (Analysis)",
    "CNC Programming (Mastercam)",
    "Fusion 360",
    "NX CAD / CAM / CAE",
    "HVAC Design",
    "GD&T",
    "AutoCAD Plant 3D",
    "Solid Edge",
    "PDMS (Plant Design)",
    "Tekla Structures"
  ],
  "Electrical and Electronics Engineering": [
    "AutoCAD Electrical",
    "ETAP (Power System Analysis)",
    "MATLAB and Simulink",
    "PLC and SCADA",
    "DIALux Lighting Design",
    "PVsyst Solar Design",
    "Proteus and PCB Design",
    "Embedded Systems (Arduino)"
  ]
};
/* Real software logos: save the PNG in the logos folder (see logos/README.txt)
   and add its file name (without .png) here, for example: const LOGOS = ["autocad", "revit"]; */
const LOGOS = [];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ====== Mobile menu ====== */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

/* ====== Course filter (course.html) ====== */
const chips = document.querySelectorAll(".chip");
const courseGroups = document.querySelectorAll(".course-group");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    courseGroups.forEach((g) => g.classList.toggle("hide", f !== "all" && !g.dataset.cat.split(" ").includes(f)));
  });
});

/* ====== Course dropdown (contact.html) ====== */
const courseSelect = document.getElementById("course");
if (courseSelect) {
  Object.keys(COURSES).forEach((group) => {
    const og = document.createElement("optgroup");
    og.label = group;
    COURSES[group].forEach((t) => {
      const o = document.createElement("option");
      o.value = t; o.textContent = t;
      og.appendChild(o);
    });
    courseSelect.appendChild(og);
  });
  // coming from a course card: contact.html?course=Photoshop selects that course
  const wanted = new URLSearchParams(window.location.search).get("course");
  if (wanted) courseSelect.value = wanted;
}

/* ====== Count-up numbers ====== */
function runCounter(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target + suffix; return; }
  const start = performance.now();
  (function tick(now) {
    const p = Math.min((now - start) / 1400, 1);
    el.textContent = Math.floor(target * p) + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const counterEls = document.querySelectorAll("[data-count]");
if ("IntersectionObserver" in window) {
  const co = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
    });
  }, { threshold: 0.4 });
  counterEls.forEach((el) => co.observe(el));
} else {
  counterEls.forEach(runCounter);
}

/* ====== Testimonial slider (index.html) ====== */
const slides = document.querySelectorAll(".slide");
if (slides.length) {
  let current = 0, timer;
  const show = (i) => {
    slides[current].classList.remove("active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("active");
  };
  const auto = () => {
    clearInterval(timer);
    if (!reduceMotion) timer = setInterval(() => show(current + 1), 6000);
  };
  document.getElementById("next").addEventListener("click", () => { show(current + 1); auto(); });
  document.getElementById("prev").addEventListener("click", () => { show(current - 1); auto(); });
  auto();
}

/* ====== Form helper ====== */
function setError(form, field, message) {
  const box = form.querySelector('.error[data-for="' + field.id + '"]');
  if (box) box.textContent = message;
  field.classList.toggle("invalid", Boolean(message));
}

function shake(el) {
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}

/* ====== Enquiry form (contact.html): validate, then open WhatsApp ====== */
const enquiryForm = document.getElementById("enquiryForm");
if (enquiryForm) {
  const note = document.getElementById("formNote");
  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "";
    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const course = document.getElementById("course");
    let ok = true;
    if (name.value.trim().length < 3) { setError(enquiryForm, name, "Enter your full name."); ok = false; } else setError(enquiryForm, name, "");
    if (!/^[6-9]\d{9}$/.test(phone.value.trim())) { setError(enquiryForm, phone, "Enter a valid 10 digit mobile number."); ok = false; } else setError(enquiryForm, phone, "");
    if (!course.value) { setError(enquiryForm, course, "Select a course."); ok = false; } else setError(enquiryForm, course, "");
    if (!ok) { shake(enquiryForm); return; }
    const msg = "Hello CADPOINT Kumbakonam,\nName: " + name.value.trim() + "\nMobile: " + phone.value.trim() +
      "\nCourse: " + course.value + "\nMessage: " + (document.getElementById("message").value.trim() || "-");
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    note.textContent = "Thank you. WhatsApp opened with your details. Press send to finish.";
    enquiryForm.reset();
  });
}

/* ====== Login form (login.html): front-end check only ====== */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  const note = document.getElementById("loginNote");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "";
    const user = document.getElementById("username");
    const pass = document.getElementById("password");
    let ok = true;
    if (user.value.trim().length < 3) { setError(loginForm, user, "Enter your student ID or email."); ok = false; } else setError(loginForm, user, "");
    if (pass.value.length < 6) { setError(loginForm, pass, "Password must be at least 6 characters."); ok = false; } else setError(loginForm, pass, "");
    if (!ok) { shake(loginForm); return; }
    // A real login needs a server (PHP, Node.js, etc.). Connect it here later.
    note.textContent = "Form is valid. Student portal is not connected yet.";
  });
}

/* ====== Footer year ====== */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =====================================================
   HOME PAGE EFFECTS
   ===================================================== */
document.documentElement.classList.add("js");

/* scroll progress bar + header shadow */
const progressBar = document.getElementById("progress");
const header = document.querySelector(".site-header");
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && max > 0) progressBar.style.width = (window.scrollY / max) * 100 + "%";
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* reveal on scroll */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const el = en.target;
        el.classList.add("in");
        io.unobserve(el);
        const delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
        setTimeout(() => el.classList.remove("reveal", "reveal-left", "reveal-right", "reveal-zoom"), (delay + 1) * 1000);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("in"));
}

/* rotating word in hero heading: types and deletes next to "Learn" */
const rotator = document.getElementById("rotator");
if (rotator && !reduceMotion) {
  const words = ["Coding", "AutoCAD", "Tally", "CATIA", "Python", "Excel", "Revit", "SAP", "PLC", "Java", "React", "MATLAB"];
  let w = 0, n = words[0].length, deleting = true;
  const step = () => {
    const word = words[w];
    if (deleting) {
      if (n > 0) { n--; rotator.textContent = word.slice(0, n); setTimeout(step, 55); }
      else { deleting = false; w = (w + 1) % words.length; setTimeout(step, 280); }
    } else {
      if (n < words[w].length) { n++; rotator.textContent = words[w].slice(0, n); setTimeout(step, 105); }
      else { deleting = true; setTimeout(step, 1700); }
    }
  };
  setTimeout(step, 2000);
}

/* =====================================================
   HOME PAGE: hero parallax and spotlight, card tilt, hover glow
   ===================================================== */
if (document.body.classList.contains("pg-index") && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
  const hero = document.querySelector(".hm-hero");
  if (hero) {
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      hero.style.setProperty("--mx", x + "px");
      hero.style.setProperty("--my", y + "px");
      hero.style.setProperty("--px", ((x / r.width) - 0.5) * 40);
      hero.style.setProperty("--py", ((y / r.height) - 0.5) * 40);
    });
  }
  document.querySelectorAll(".hm-streams .stream").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(700px) rotateY(" + x * 10 + "deg) rotateX(" + -y * 10 + "deg) translateY(-8px)";
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
  document.querySelectorAll(".feature").forEach((f) => {
    f.addEventListener("mousemove", (e) => {
      const r = f.getBoundingClientRect();
      f.style.setProperty("--mx", e.clientX - r.left + "px");
      f.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
}


/* =====================================================
   COURSES PAGE: duration ring and course count per group
   ===================================================== */
document.querySelectorAll(".course .meta").forEach((m) => {
  const hit = m.textContent.trim().match(/^Duration:\s*(\d+)\s*(\w+)$/i);
  if (!hit) return;
  m.setAttribute("aria-label", m.textContent.trim());
  m.innerHTML = '<span class="ring" aria-hidden="true"><b>' + hit[1] + "</b><i>" + hit[2] + "</i></span>";
});
document.querySelectorAll(".course-group").forEach((g) => {
  const head = g.querySelector(".group-head");
  const n = g.querySelectorAll(".course").length;
  if (head && n) {
    const tag = document.createElement("span");
    tag.className = "gcount";
    tag.textContent = n + (n === 1 ? " course" : " courses");
    head.appendChild(tag);
  }
});


/* =====================================================
   COURSES PAGE: card footer with the duration and an "Enquire" link (opens Contact with this course selected)
   ===================================================== */
document.querySelectorAll(".course").forEach((c) => {
  const meta = c.querySelector(".meta");
  const h = c.querySelector("h3");
  if (!meta || !h) return;
  const title = h.textContent.trim();
  const foot = document.createElement("div");
  foot.className = "c-foot";
  const link = document.createElement("a");
  link.className = "enq";
  link.href = "contact.html?course=" + encodeURIComponent(title);
  link.setAttribute("aria-label", "Enquire about " + title);
  link.innerHTML = 'Enquire <span aria-hidden="true">&rarr;</span>';
  c.appendChild(foot);
  foot.appendChild(meta);
  foot.appendChild(link);
});

/* =====================================================
   COURSES PAGE: use a real logo image when one is listed in LOGOS
   ===================================================== */
LOGOS.forEach((name) => {
  document.querySelectorAll('.course .ci[data-logo="' + name + '"]').forEach((el) => {
    const img = new Image();
    img.alt = "";
    img.onload = () => { el.textContent = ""; el.classList.add("has-img"); el.appendChild(img); };
    img.src = "logos/" + name + ".png";
  });
});
