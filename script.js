// ============================================
// PORTFOLIO CONFIGURATION
// Fill in your links below
// ============================================

const SOCIAL_LINKS = {
    github:    "https://github.com/Himanshuupadhyay398",
    linkedin:  "https://www.linkedin.com/in/himanshu398/",   
    instagram: "",   
    twitter:   "",   
};

const PROJECT_LINKS = {
    1: { live: "", github: "https://github.com/Himanshuupadhyay398/_Sudoku_" },
    2: { live: "", github: "" },
    3: { live: "", github: "" },
};

// ============================================
// TYPEWRITER EFFECT
// ============================================

function setupTypewriter() {
    const el = document.getElementById("typewriter");
    if (!el) return;

    const roles = [
        "Java Full Stack Developer",
        "Spring Boot Engineer",
        "React Developer",
        "Problem Solver",
        "Backend Architect",
    ];

    let roleIdx = 0, charIdx = 0, deleting = false;

    function type() {
        const current = roles[roleIdx];
        el.textContent = deleting
            ? current.slice(0, --charIdx)
            : current.slice(0, ++charIdx);

        let delay = deleting ? 50 : 100;
        if (!deleting && charIdx === current.length) { delay = 1800; deleting = true; }
        else if (deleting && charIdx === 0)           { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 300; }

        setTimeout(type, delay);
    }
    type();
}

// ============================================
// ACTIVE NAVBAR HIGHLIGHT ON SCROLL
// ============================================

function setupActiveNav() {
    const sections = document.querySelectorAll("section[id], h1[id]");
    const navLinks  = document.querySelectorAll(".nav-link");
    const header    = document.getElementById("header");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((l) => l.classList.remove("active"));
                    const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
                    if (active) active.classList.add("active");
                }
            });
        },
        { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));

    // Scroll shadow on header
    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 30);
        document.getElementById("scrollTopBtn").classList.toggle("visible", window.scrollY > 400);
    });
}

// ============================================
// SMOOTH SCROLL FOR NAV LINKS + LOGO
// ============================================

function setupSmoothScroll() {
    document.querySelectorAll("a[href^='#']").forEach((link) => {
        link.addEventListener("click", (e) => {
            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                // close mobile menu if open
                document.getElementById("navbar").classList.remove("open");
                document.getElementById("hamburger").setAttribute("aria-expanded", "false");
            }
        });
    });
}

// ============================================
// HAMBURGER MENU TOGGLE
// ============================================

function setupHamburger() {
    const btn    = document.getElementById("hamburger");
    const navbar = document.getElementById("navbar");

    btn.addEventListener("click", () => {
        const open = navbar.classList.toggle("open");
        btn.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
        if (!btn.contains(e.target) && !navbar.contains(e.target)) {
            navbar.classList.remove("open");
            btn.classList.remove("open");
            btn.setAttribute("aria-expanded", "false");
        }
    });
}

// ============================================
// SCROLL-REVEAL ANIMATIONS (IntersectionObserver)
// ============================================

function setupScrollReveal() {
    const els = document.querySelectorAll(
        ".reveal-section, .reveal-left, .reveal-right, .reveal-up"
    );

    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el    = entry.target;
                    const delay = el.style.getPropertyValue("--delay") || "0s";
                    el.style.animationDelay = delay;
                    el.classList.add("revealed");
                    obs.unobserve(el);
                }
            });
        },
        { threshold: 0.12 }
    );

    els.forEach((el) => obs.observe(el));
}

// ============================================
// ANIMATED STAT COUNTERS (About section)
// ============================================

function setupCounters() {
    const counters = document.querySelectorAll(".stat-num");
    if (!counters.length) return;

    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el     = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const dur    = 1200;
                const step   = Math.ceil(dur / target);
                let cur      = 0;
                const timer  = setInterval(() => {
                    cur++;
                    el.textContent = cur;
                    if (cur >= target) clearInterval(timer);
                }, step);
                obs.unobserve(el);
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((c) => obs.observe(c));
}

// ============================================
// SCROLL-TO-TOP BUTTON
// ============================================

function setupScrollTop() {
    document.getElementById("scrollTopBtn").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ============================================
// TOAST NOTIFICATION HELPER
// ============================================

function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className   = `toast toast-${type} show`;
    setTimeout(() => toast.classList.remove("show"), 4000);
}

// ============================================
// CONTACT FORM — INLINE VALIDATION + TOAST
// ============================================

function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const fields = {
        name:    { el: document.getElementById("name"),    err: document.getElementById("nameError"),  msg: "Name is required." },
        email:   { el: document.getElementById("email"),   err: document.getElementById("emailError"), msg: "Valid email is required." },
        message: { el: document.getElementById("message"), err: document.getElementById("msgError"),   msg: "Message cannot be empty." },
    };

    // Real-time inline validation
    Object.values(fields).forEach(({ el, err, msg }) => {
        el.addEventListener("blur", () => {
            const invalid = el.type === "email"
                ? !el.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
                : !el.value.trim();
            err.textContent = invalid ? msg : "";
            el.classList.toggle("invalid", invalid);
        });
        el.addEventListener("input", () => {
            err.textContent = "";
            el.classList.remove("invalid");
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        Object.entries(fields).forEach(([key, { el, err, msg }]) => {
            const bad = key === "email"
                ? !el.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
                : !el.value.trim();
            if (bad) {
                err.textContent = msg;
                el.classList.add("invalid");
                valid = false;
            }
        });

        if (!valid) return;

        const btn = document.getElementById("submitBtn");
        btn.disabled    = true;
        btn.innerHTML   = '<i class="bx bx-loader-alt bx-spin"></i> Sending…';

        // Simulate send (replace with EmailJS / Formspree)
        setTimeout(() => {
            form.reset();
            btn.disabled  = false;
            btn.innerHTML = 'Send Message <i class="bx bx-send"></i>';
            showToast("✅ Message sent! I'll get back to you soon.", "success");
        }, 1800);
    });
}

// ============================================
// APPLY SOCIAL / PROJECT LINKS FROM CONFIG
// ============================================

function applySocialLinks() {
    const map = { instagram: "instagram", linkedin: "linkedin", github: "github", twitter: "twitter" };
    [["hero", "contact"].map((pfx) =>
        Object.entries(map).forEach(([platform, key]) => {
            const el = document.getElementById(`${pfx}-${platform}`);
            if (el && SOCIAL_LINKS[key]) {
                el.href = SOCIAL_LINKS[key];
                el.target = "_blank";
                el.rel = "noopener noreferrer";
            }
        })
    )];
}

function applyProjectLinks() {
    document.querySelectorAll(".proj-btn[data-proj]").forEach((btn) => {
        const projNum = btn.dataset.proj;
        const type    = btn.dataset.type;
        const url     = PROJECT_LINKS[projNum]?.[type];
        if (url) {
            btn.href   = url;
            btn.target = "_blank";
            btn.rel    = "noopener noreferrer";
        }
    });
}

// ============================================
// YEAR IN FOOTER
// ============================================

function setFooterYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
}

// ============================================
// DOWNLOAD CV PLACEHOLDER
// ============================================

function setupDownloadCV() {
    const btn = document.getElementById("download-cv");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("📄 CV coming soon! Check back later.", "info");
    });
}

// ============================================
// SKILL BOX RIPPLE EFFECT ON CLICK
// ============================================

function setupSkillRipple() {
    document.querySelectorAll(".skill-box").forEach((box) => {
        box.addEventListener("click", function (e) {
            const ripple = document.createElement("span");
            ripple.className = "ripple";
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.cssText = `
                width:${size}px; height:${size}px;
                left:${e.clientX - rect.left - size / 2}px;
                top:${e.clientY - rect.top - size / 2}px;
            `;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ============================================
// INITIALIZE EVERYTHING ON PAGE LOAD
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    setupTypewriter();
    setupActiveNav();
    setupSmoothScroll();
    setupHamburger();
    setupScrollReveal();
    setupCounters();
    setupScrollTop();
    setupContactForm();
    applySocialLinks();
    applyProjectLinks();
    setFooterYear();
    setupDownloadCV();
    setupSkillRipple();
});
