const dot = document.getElementById("cursor-dot");
const ring = document.getElementById("cursor-ring");
let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

if (dot && ring) {
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  (function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateCursor);
  })();
}

document.querySelectorAll("a, button, .brand-card, .hamburger").forEach((el) => {
  el.addEventListener("mouseenter", () => document.body.classList.add("hovering"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("hovering"));
});

const nav = document.getElementById("main-nav");
if (nav) {
  window.addEventListener(
    "scroll",
    () => {
      nav.classList.toggle("scrolled", window.scrollY > 60);
    },
    { passive: true }
  );
}

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const mobLinks = document.querySelectorAll(".mob-link");

if (hamburger && mobileMenu) {
  const toggleMenu = (open) => {
    hamburger.classList.toggle("open", open);
    mobileMenu.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  hamburger.addEventListener("click", () => toggleMenu(!hamburger.classList.contains("open")));
  hamburger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMenu(!hamburger.classList.contains("open"));
    }
  });
  mobLinks.forEach((l) => l.addEventListener("click", () => toggleMenu(false)));
}

const revealTargets = document.querySelectorAll(".brand-card, .stat-item");
if (revealTargets.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add("revealed"), delay);
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".brand-card").forEach((card, i) => {
    card.dataset.delay = String(i * 120);
    revealObserver.observe(card);
  });
  document.querySelectorAll(".stat-item").forEach((item, i) => {
    item.dataset.delay = String(i * 80);
    revealObserver.observe(item);
  });
}

function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    if (el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE) {
      el.firstChild.textContent = current.toLocaleString();
    }
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statNumbers = document.querySelectorAll(".stat-number[data-target]");
if (statNumbers.length) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target || "0", 10);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  statNumbers.forEach((el) => counterObserver.observe(el));
}

document.querySelectorAll(".brand-card").forEach((card) => {
  card.addEventListener("keydown", (e) => {
    if (e.key === " " && card.tagName.toLowerCase() === "a") {
      e.preventDefault();
      card.click();
    }
  });
});

const glow1 = document.querySelector(".hero-glow-1");
const glow2 = document.querySelector(".hero-glow-2");
if (glow1 && glow2) {
  window.addEventListener(
    "mousemove",
    (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      glow1.style.transform = `translate(${x}px, ${y}px)`;
      glow2.style.transform = `translate(${-x * 0.6}px, ${-y * 0.6}px)`;
    },
    { passive: true }
  );
}
// ============================================================
// CAR MODAL GALLERY LOGIC
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('carModal');
  if (!modal) return; // إذا النافذة مو موجودة بالصفحة، لا تسوي شي

  const closeBtn = document.querySelector('.close-btn');
  const mainView = document.getElementById('mainView');
  const thumbTrack = document.getElementById('thumbTrack');
  const title = document.getElementById('modalCarName');
  const specs = document.getElementById('modalCarSpecs');

  // تشغيل النافذة من تضغط على زر التفاصيل
  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // جلب البيانات من الزر
      title.innerText = btn.getAttribute('data-title');
      specs.innerText = btn.getAttribute('data-specs');
      const images = btn.getAttribute('data-images').split(',');

      // وضع أول صورة كصورة رئيسية
      mainView.src = images[0];

      // تفريغ وتوليد الصور المصغرة
      thumbTrack.innerHTML = '';
      images.forEach((imgSrc, index) => {
        const thumb = document.createElement('img');
        thumb.src = imgSrc;
        thumb.className = index === 0 ? 'thumb-img active-thumb' : 'thumb-img';
        
        // عند الضغط على صورة مصغرة، تتغير الصورة الرئيسية
        thumb.addEventListener('click', () => {
          mainView.src = imgSrc;
          // تغيير لون الإطار للصورة المحددة
          document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active-thumb'));
          thumb.classList.add('active-thumb');
        });
        
        thumbTrack.appendChild(thumb);
      });

      // إظهار النافذة
      modal.classList.add('active');
    });
  });

  // إغلاق النافذة
  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  
  // إغلاق النافذة إذا ضغطت على المساحة السوداء برا المربع
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
});
// ============================================================
// MOBILE MENU LOGIC (برمجة قائمة الهاتف)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    // فتح وإغلاق القائمة عند الضغط على الزر
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    // إغلاق القائمة تلقائياً عند الضغط على أي رابط بداخلها
    const mobLinks = document.querySelectorAll('.mob-link');
    mobLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }
});
