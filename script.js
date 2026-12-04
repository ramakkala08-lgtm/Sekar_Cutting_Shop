/* =====================================================
   Stylish Salon — site logic
   -----------------------------------------------------
   TO REUSE THIS TEMPLATE FOR A DIFFERENT SALON:
   Only edit the SALON_CONFIG object below. Every link,
   label and chatbot answer on the page is generated from
   these values — you do not need to touch index.html.
===================================================== */

const SALON_CONFIG = {
  name: "Devi Hair saloon",                 // shown in navbar, footer, chat header
  phone: "+91 831 758 0140",             // used for the Call button (tel:)
  whatsapp: "+91 831 758 0140",           // digits only, used for wa.me links
  address: {
    lines: ["muthyampet,", "dandepally,", "Telangana – 504206"],
    inline: "muthyampet, dandepally, Telangana – 504206",
    mapsQuery: "Shekar Cutting Shop, mancherial, Telangana"
  },
  timings: "Open every day, 10:00 AM – 9:00 PM",

  // Chatbot: greeting + the list of clickable questions.
  // Add, remove or edit entries here — buttons are built automatically.
  chatbot: {
    questions: [
      { label: "How much is a haircut?", answer: "A regular haircut starts at ₹250." },
      { label: "How much is shaving?", answer: "A clean shave starts at ₹150." },
      { label: "How much is a child haircut?", answer: "A kids haircut starts at ₹200." },
      { label: "How much is beard trimming?", answer: "Beard trimming starts at ₹150." },
      { label: "How much for hair + beard?", answer: "Haircut + beard starts at ₹350." },
      { label: "What are your timings?", answer: "We are open every day from 10:00 AM to 9:00 PM." },
      { label: "Where are you located?", answer: "We are located at 25 Main Road, Hanamkonda, Telangana." }
    ]
  }
};

/* ---------------------------------------------------
   Derive links from config and wire them into the page
--------------------------------------------------- */
(function hydrate() {
  const waLink = `https://wa.me/${SALON_CONFIG.whatsapp}`;
  const callLink = `tel:${SALON_CONFIG.phone}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SALON_CONFIG.address.mapsQuery)}`;

  document.querySelectorAll("[data-whatsapp]").forEach(el => {
    el.setAttribute("href", waLink);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-call]").forEach(el => el.setAttribute("href", callLink));
  document.querySelectorAll("[data-maps]").forEach(el => {
    el.setAttribute("href", mapsLink);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.querySelectorAll('[data-field="name"]').forEach(el => (el.textContent = SALON_CONFIG.name));
  document.querySelectorAll('[data-field="timings"]').forEach(el => (el.textContent = SALON_CONFIG.timings));
  document.querySelectorAll('[data-field="addressInline"]').forEach(el => (el.textContent = SALON_CONFIG.address.inline));

  const addressEl = document.querySelector('[data-field="address"]');
  if (addressEl) addressEl.innerHTML = SALON_CONFIG.address.lines.join("<br>");

  document.title = `${SALON_CONFIG.name} — Premium Grooming Studio`;
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* ---------------------------------------------------
   Navbar: scroll shadow + mobile toggle
--------------------------------------------------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a:not(.nav-wa)").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------------------------------------------------
   Chatbot (no input, no AI — predefined Q&A only)
--------------------------------------------------- */
const chatToggle = document.getElementById("chatToggle");
const chatClose = document.getElementById("chatClose");
const chatPanel = document.getElementById("chatPanel");
const chatMessages = document.getElementById("chatMessages");
const chatQuestions = document.getElementById("chatQuestions");

function buildQuestionButtons() {
  chatQuestions.innerHTML = "";
  SALON_CONFIG.chatbot.questions.forEach(q => {
    const btn = document.createElement("button");
    btn.className = "chat-q-btn";
    btn.type = "button";
    btn.textContent = q.label;
    btn.addEventListener("click", () => {
      const userBubble = document.createElement("div");
      userBubble.className = "msg msg-user";
      userBubble.textContent = q.label;

      const botBubble = document.createElement("div");
      botBubble.className = "msg msg-bot";
      botBubble.textContent = q.answer;

      chatMessages.appendChild(userBubble);
      chatMessages.appendChild(botBubble);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
    chatQuestions.appendChild(btn);
  });
}
buildQuestionButtons();

function openChat() {
  chatPanel.classList.add("open");
  chatPanel.setAttribute("aria-hidden", "false");
}
function closeChat() {
  chatPanel.classList.remove("open");
  chatPanel.setAttribute("aria-hidden", "true");
}

chatToggle.addEventListener("click", () => {
  chatPanel.classList.contains("open") ? closeChat() : openChat();
});
chatClose.addEventListener("click", closeChat);

document.addEventListener("click", e => {
  if (
    chatPanel.classList.contains("open") &&
    !chatPanel.contains(e.target) &&
    e.target !== chatToggle
  ) {
    closeChat();
  }
});

/* ---------------------------------------------------
   One entrance moment: reveal section headings on scroll
--------------------------------------------------- */
const revealTargets = document.querySelectorAll(".section-head, .about-content, .location-info");
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
revealTargets.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(16px)";
  el.style.transition = "opacity .6s ease, transform .6s ease";
  observer.observe(el);
});
