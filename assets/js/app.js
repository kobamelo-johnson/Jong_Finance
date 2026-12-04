const WHATSAPP_NUMBER = "267758270000";
const WHATSAPP_URL = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Dumela! I'd like to apply for a loan with Jong Finance.");

const PRODUCTS = {
  sos: {
    name: "SOS Loan",
    origin: "English — when life can't wait",
    tag: "Emergency",
    min: 1000, max: 60000, minTerm: 1, maxTerm: 60, termUnit: "months", termMaxCap: 6,
    flat: true,
    blurb: "Medical, funeral, burst geyser, rent gap. Same-day decision, usually within 2 working hours, and money in your account within 24 hours. No initiation fee — the flat rate is the whole cost, plus the P45 monthly service fee.",
    rates: { gold: [3.75, 3.75], silver: [4.25, 4.25], bronze: [4.75, 5.25] }
  },
  nala: {
    name: "Nala Loan",
    origin: "Setswana: abundance",
    tag: "Flagship",
    min: 2500, max: 400000, minTerm: 6, maxTerm: 84,
    blurb: "School fees, consolidation, weddings, vehicles — any planned life goal. Published APR, RatePromise on your quote, free Jong Care Cover above P10,000, and a Top-Up Bridge after 6 clean repayments.",
    rates: { gold: [9.75, 13.5], silver: [14, 18.5], bronze: [19, 24] }
  },
  foundation: {
    name: "Foundation Loan",
    origin: "English — brick by brick",
    tag: "Home",
    min: 20000, max: 500000, minTerm: 12, maxTerm: 120,
    blurb: "Build, extend, renovate, or buy a home when a bank mortgage won't. Lowest rates in the family. Construction is paid in staged tranches verified by a Jong field agent — you only pay interest on money actually drawn.",
    rates: { gold: [8.5, 12], silver: [12.5, 16], bronze: [16.5, 20] }
  },
  letamo: {
    name: "Letamo Loan",
    origin: "Setswana: a herd of cattle — the old measure of wealth",
    tag: "Business",
    min: 5000, max: 250000, minTerm: 6, maxTerm: 48,
    blurb: "Stock, equipment, livestock, working capital for traders, farmers, and manufacturers. Seasonal repayment plans for farmers, supplier-direct disbursement for equipment, and a free cash-flow review at every renewal.",
    rates: { gold: [12, 15], silver: [15, 19], bronze: [19, 24] }
  },
  golden: {
    name: "Golden Years Loan",
    origin: "English — you earned it",
    tag: "Pensioners",
    min: 2000, max: 200000, minTerm: 12, maxTerm: 60,
    blurb: "Credit repaid comfortably from monthly pension income. No guarantor, free Jong Care Cover, pension deduction available, and the age-75 rule means no pensioner is ever left with debt in later life.",
    rates: { gold: [10.5, 14], silver: [14, 19], bronze: [19, 24] }
  }
};

const STEPS = [
  ["Dumela Welcome", "Apply in a branch, on WhatsApp, or with a field agent. Ten minutes, one form."],
  ["Right-Loan Match", "We check the product fits your need and budget. If it doesn't fit, we tell you and show you what does."],
  ["Jong Score check", "Soft credit bureau check plus affordability assessment. Free, and it never affects your bureau score."],
  ["Quote and ClearCost Summary", "The whole cost in one box — total interest, fees, total repayable, monthly instalment — with your RatePromise APR."],
  ["Approval and signing", "Digital or in-branch signature. Spousal consent required if married in community of property."],
  ["Pula in your account", "Disbursed on the product's timeline, with your Everytime Repayment Plan set to your pay day."]
];

const FAQS = [
  ["How fast can I get money?", "SOS loans are decided the same day, usually within 2 working hours, and disbursed within 24 hours of approval. Nala loans are decided and disbursed within 48 hours."],
  ["What does a loan really cost?", "Every quote includes a ClearCost Summary: total interest, total fees, total repayable, and your monthly instalment, in one box, before you sign. The only standard fees are a 2.5% initiation fee (max P5,000, waived on SOS) and a P45 monthly service fee. Early settlement is always free."],
  ["What is the RatePromise?", "The APR in your quote is final. It never rises after approval — even if your circumstances change."],
  ["What is the One-Third Rule?", "No instalment will ever be approved above one-third of your net monthly income. If the numbers don't work, we say so and show you what does."],
  ["Can I settle early?", "Yes — free, no penalty, ever. On flat-rate SOS loans, unused interest is rebated pro-rata if you settle early."],
  ["What is Jong Care Cover?", "Credit life insurance included free on every loan above P10,000. If the worst happens — death, permanent disability, dread disease — your outstanding balance is settled up to P300,000, plus a P15,000 funeral benefit. The loan dies with you, never with your family."],
  ["What if I fall on hard times?", "Talk to us early. You can take a payment holiday of up to 2 months once per loan after 12 clean instalments, or extend your term by up to 24 months with a fresh affordability check. A hardship restructure never worsens your Jong Score, and we refer over-indebted customers to a free NBFIRA-recognised counsellor."],
  ["How do I apply?", "Chat with Dumela on WhatsApp, visit a branch, or meet a field agent. Bring your Omang and bank details; product-specific documents are listed under The Jong Way."]
];

const ICONS = {
  sos: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  nala: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 22c0-6 2-10 8-13-1 7-3 11-8 13zm0 0c0-6-2-10-8-13 1 7 3 11 8 13z" fill="currentColor"/><path d="M12 22V8" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
  foundation: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 3 2 11h3v9h6v-6h2v6h6v-9h3L12 3z"/></svg>',
  letamo: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M9 4h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3V6a2 2 0 0 1 2-2zm0 4h6V6H9v2z"/></svg>',
  golden: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
};

const APPROVALS = [
  { title: "SOS approved", amount: "P15,000", sub: "In the account within 24h" },
  { title: "Nala approved", amount: "P100,000", sub: "60 months · RatePromise locked" },
  { title: "Foundation approved", amount: "P500,000", sub: "Staged tranches, field-agent verified" },
  { title: "Letamo approved", amount: "P50,000", sub: "Working capital for your business" },
  { title: "Golden Years approved", amount: "P50,000", sub: "Repaid from pension income" }
];

const MARQUEE_TERMS = ["Right Loans", "Cheap Rates", "Everytime", "RatePromise", "ClearCost Summary", "One-Third Rule", "Jong Care Cover", "Everytime Repayment Plan", "Dumela Welcome", "The Jong Way"];

const LOAN_ACCENTS = {
  sos: "#c4552d",
  nala: "#282e7f",
  foundation: "#2e7d5b",
  letamo: "#b8860b",
  golden: "#7a5fa0"
};

const IMAGES = {
  sos: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=60",
  nala: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=60",
  foundation: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=60",
  letamo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=60",
  golden: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=60"
};

const fmtP = new Intl.NumberFormat("en-BW", { style: "currency", currency: "BWP", maximumFractionDigits: 0 });
const fmtP2 = new Intl.NumberFormat("en-BW", { style: "currency", currency: "BWP", maximumFractionDigits: 2 });

function setWhatsappLinks() {
  ["navWhatsapp", "heroWhatsapp", "scoreWhatsapp", "applyWhatsapp", "footerWhatsapp", "calcWhatsapp", "cardWhatsapp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = WHATSAPP_URL;
  });
}

const LOAN_KEYS = Object.keys(PRODUCTS);
let activeLoan = 1;

function renderLoans() {
  const track = document.getElementById("loanGrid");
  LOAN_KEYS.forEach((key, i) => {
    const p = PRODUCTS[key];
    const card = document.createElement("article");
    card.className = "loan-card";
    card.dataset.key = key;
    card.style.setProperty("--loan-accent", LOAN_ACCENTS[key]);
    card.innerHTML = `
      <div class="loan-img"><img src="${IMAGES[key]}" alt="" loading="lazy" onerror="this.remove()"></div>
      <div class="loan-body">
        <span class="loan-icon">${ICONS[key] || ""}</span>
        <span class="loan-tag">${p.tag}</span>
        <h3>${p.name}</h3>
        <span class="loan-origin">${p.origin}</span>
        <dl class="loan-stats">
          <div><dt>Range</dt><dd>${fmtP.format(p.min)} – ${fmtP.format(p.max)}</dd></div>
          <div><dt>Term</dt><dd>${p.minTerm} – ${p.maxTerm} mo</dd></div>
          <div><dt>Pricing</dt><dd>${p.flat ? "3.75–5.25% flat/mo" : "APR 8.5–24%"}</dd></div>
        </dl>
        <button class="btn btn-ghost" type="button" data-details="${key}">View details</button>
      </div>`;
    card.addEventListener("click", e => {
      if (e.target.closest("[data-details]")) return;
      if (i !== activeLoan) goToLoan(i);
    });
    track.appendChild(card);
  });
  track.querySelectorAll("[data-details]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      openLoanModal(btn.dataset.details);
    });
  });

  const dots = document.getElementById("loanDots");
  LOAN_KEYS.forEach((key, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", PRODUCTS[key].name);
    b.addEventListener("click", () => goToLoan(i));
    dots.appendChild(b);
  });
}

function goToLoan(i) {
  activeLoan = (i + LOAN_KEYS.length) % LOAN_KEYS.length;
  const track = document.getElementById("loanGrid");
  const cards = track.querySelectorAll(".loan-card");
  cards.forEach((c, idx) => c.classList.toggle("active", idx === activeLoan));
  document.querySelectorAll("#loanDots button").forEach((d, idx) => d.classList.toggle("active", idx === activeLoan));

  const carousel = track.parentElement;
  const card = cards[activeLoan];
  const offset = card.offsetLeft + card.offsetWidth / 2 - carousel.clientWidth / 2;
  track.style.transform = `translateX(${-offset}px)`;

  const p = PRODUCTS[LOAN_KEYS[activeLoan]];
  const title = document.getElementById("loanSectionTitle");
  const sub = document.getElementById("loanSectionSub");
  title.classList.add("fade");
  sub.classList.add("fade");
  setTimeout(() => {
    title.textContent = p.name;
    sub.textContent = p.origin + " — " + p.tag.toLowerCase() + " · " + fmtP.format(p.min) + " to " + fmtP.format(p.max);
    title.style.setProperty("--loan-title", LOAN_ACCENTS[LOAN_KEYS[activeLoan]]);
    title.classList.remove("fade");
    sub.classList.remove("fade");
  }, 220);
}

function openLoanModal(key) {
  const p = PRODUCTS[key];
  document.getElementById("modalTag").textContent = p.tag;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalOrigin").textContent = p.origin;
  document.getElementById("modalBlurb").textContent = p.blurb;
  document.getElementById("modalStats").innerHTML = `
    <div><dt>Range</dt><dd>${fmtP.format(p.min)} – ${fmtP.format(p.max)}</dd></div>
    <div><dt>Term</dt><dd>${p.minTerm} – ${p.maxTerm} months</dd></div>
    <div><dt>Pricing</dt><dd>${p.flat ? "3.75% – 5.25% flat per month" : "APR 8.5% – 24% by Jong Score tier"}</dd></div>`;
  const img = document.getElementById("modalImg");
  img.src = IMAGES[key];
  img.onerror = () => { document.getElementById("modalImgWrap").style.display = "none"; };
  document.getElementById("modalImgWrap").style.display = "";
  const apply = document.getElementById("modalApply");
  apply.textContent = "Apply for " + p.name + " on WhatsApp";
  apply.href = WHATSAPP_URL;
  apply.onclick = () => {
    const sel = document.getElementById("product");
    sel.value = key;
    syncCalculator();
  };
  document.getElementById("loanModal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLoanModal() {
  document.getElementById("loanModal").hidden = true;
  document.body.style.overflow = "";
}

function initLoansUI() {
  document.getElementById("carPrev").addEventListener("click", () => goToLoan(activeLoan - 1));
  document.getElementById("carNext").addEventListener("click", () => goToLoan(activeLoan + 1));
  document.getElementById("modalClose").addEventListener("click", closeLoanModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeLoanModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLoanModal(); });
  window.addEventListener("resize", () => goToLoan(activeLoan));
  goToLoan(activeLoan);
  const loansSection = document.getElementById("loans");
  const titleEl = document.getElementById("loanSectionTitle");
  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) titleEl.style.setProperty("--loan-title", LOAN_ACCENTS[LOAN_KEYS[activeLoan]]);
      else titleEl.style.removeProperty("--loan-title");
    });
  }, { threshold: 0.2 }).observe(loansSection);
}

function initQuickEstimate() {
  const slider = document.getElementById("quickAmount");
  if (!slider) return;
  const out = document.getElementById("quickAmountOut");
  const monthly = document.getElementById("quickMonthly");
  const total = document.getElementById("quickTotal");
  const beamP = document.getElementById("beamPrincipal");
  const beamI = document.getElementById("beamInterest");
  const beamPOut = document.getElementById("beamPrincipalOut");
  const beamIOut = document.getElementById("beamInterestOut");
  const p = PRODUCTS.nala;
  const rate = (p.rates.silver[0] + p.rates.silver[1]) / 2 / 100 / 12;
  const n = 36;
  function update() {
    const a = Number(slider.value);
    const m = a * rate / (1 - Math.pow(1 + rate, -n));
    const interest = m * n - a;
    out.textContent = fmtP.format(a);
    monthly.textContent = fmtP.format(m);
    total.textContent = fmtP.format(a + interest);
    const pct = Math.max(4, Math.min(96, (a / (a + interest)) * 100));
    beamP.style.width = pct + "%";
    beamI.style.width = (100 - pct) + "%";
    beamPOut.textContent = fmtP.format(a);
    beamIOut.textContent = fmtP.format(interest);
  }
  slider.addEventListener("input", update);
  update();
}

function initHeroTilt() {
  const stage = document.getElementById("heroStage");
  const visual = document.getElementById("heroVisual");
  if (!stage || !visual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stage.addEventListener("mousemove", e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    visual.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
  stage.addEventListener("mouseleave", () => { visual.style.transform = ""; });
}

function renderSteps() {
  const ol = document.getElementById("stepsGrid");
  STEPS.forEach(([title, body]) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${title}</strong><span>${body}</span>`;
    ol.appendChild(li);
  });
}

function renderRateTable() {
  const table = document.getElementById("rateTable");
  const rows = [
    ["Gold", "9.75% – 13.5%", "8.5% – 12%", "12% – 15%", "10.5% – 14%", "3.75% flat"],
    ["Silver", "14% – 18.5%", "12.5% – 16%", "15% – 19%", "14% – 19%", "4.25% flat"],
    ["Bronze", "19% – 24%", "16.5% – 20%", "19% – 24%", "19% – 24%", "4.75% – 5.25% flat"]
  ];
  table.innerHTML = `
    <thead><tr><th>Jong Score</th><th>Nala APR</th><th>Foundation APR</th><th>Letamo APR</th><th>Golden Years APR</th><th>SOS flat/mo</th></tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>`;
}

function renderFaq() {
  const list = document.getElementById("faqList");
  FAQS.forEach(([q, a]) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `<button class="faq-q" type="button">${q}</button><div class="faq-a"><p>${a}</p></div>`;
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
    });
    list.appendChild(item);
  });
}

let currentTier = "silver";

function productKeys() { return Object.keys(PRODUCTS); }

function initCalculator() {
  const sel = document.getElementById("product");
  productKeys().forEach(k => {
    const opt = document.createElement("option");
    opt.value = k;
    opt.textContent = PRODUCTS[k].name;
    sel.appendChild(opt);
  });
  sel.value = "nala";

  document.querySelectorAll(".tier").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tier").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTier = btn.dataset.tier;
      syncCalculator();
    });
  });

  ["product", "amount", "term", "income"].forEach(id => {
    document.getElementById(id).addEventListener("input", syncCalculator);
  });
  syncCalculator();
}

function syncCalculator() {
  const key = document.getElementById("product").value;
  const p = PRODUCTS[key];
  const amountEl = document.getElementById("amount");
  const termEl = document.getElementById("term");

  amountEl.min = p.min;
  amountEl.max = p.max;
  termEl.min = p.minTerm;
  termEl.max = p.maxTerm;

  let amount = Math.min(Math.max(Number(amountEl.value), p.min), p.max);
  let term = Math.min(Math.max(Number(termEl.value), p.minTerm), p.maxTerm);
  if (amount !== Number(amountEl.value)) amountEl.value = amount;
  if (term !== Number(termEl.value)) termEl.value = term;

  document.getElementById("amountOut").textContent = fmtP.format(amount);
  document.getElementById("termOut").textContent = term + (term === 1 ? " month" : " months");

  const [lo, hi] = p.rates[currentTier];
  const rate = (lo + hi) / 2;

  let monthly, totalInterest;
  if (p.flat) {
    totalInterest = amount * (rate / 100) * term;
    monthly = (amount + totalInterest) / term;
    document.getElementById("rateOut").textContent = rate.toFixed(2) + "% flat / month";
  } else {
    const r = rate / 100 / 12;
    monthly = r > 0 ? amount * r / (1 - Math.pow(1 + r, -term)) : amount / term;
    totalInterest = monthly * term - amount;
    document.getElementById("rateOut").textContent = rate.toFixed(2) + "% APR";
  }

  const total = amount + totalInterest;
  const monthlyEl = document.getElementById("monthlyOut");
  monthlyEl.textContent = fmtP2.format(monthly);
  monthlyEl.classList.remove("bump");
  void monthlyEl.offsetWidth;
  monthlyEl.classList.add("bump");
  document.getElementById("interestOut").textContent = fmtP.format(totalInterest);
  document.getElementById("totalOut").textContent = fmtP.format(total);
  const calcP = document.getElementById("calcBeamPrincipal");
  const calcI = document.getElementById("calcBeamInterest");
  if (calcP && total > 0) {
    const pct = Math.max(4, Math.min(96, (amount / total) * 100));
    calcP.style.width = pct + "%";
    calcI.style.width = (100 - pct) + "%";
  }

  const note = document.getElementById("affordNote");
  const income = Number(document.getElementById("income").value);
  if (income > 0) {
    if (monthly > income / 3) {
      note.textContent = "This instalment is above one-third of that income — under our One-Third Rule we'd show you a smaller amount or longer term instead.";
      note.className = "calc-note warn";
    } else {
      note.textContent = "Within the One-Third Rule — this instalment stays under ⅓ of that income.";
      note.className = "calc-note ok";
    }
  } else {
    note.textContent = "Estimate only. Your real quote includes a ClearCost Summary and RatePromise APR.";
    note.className = "calc-note";
  }
}

const CHAT_QUICK = ["Apply for a loan", "What's my rate?", "How do I repay?", "Hard times?", "Talk to a human"];

const CHAT_RULES = [
  {
    match: /apply|loan|borrow|sos|nala|foundation|letamo|golden/i,
    reply: "Dumela! To apply, tell me which loan fits: SOS (emergencies, P1,000–P60,000, 1–6 months), Nala (life goals, P2,500–P400,000), Foundation (home, P20,000–P500,000), Letamo (business, P5,000–P250,000), or Golden Years (pensioners, P2,000–P200,000). Bring your Omang and bank details — the form takes about 10 minutes. You can also continue this chat on WhatsApp: " + WHATSAPP_URL
  },
  {
    match: /rate|apr|interest|score|price|cost|fee/i,
    reply: "Your rate depends on your Jong Score (Gold / Silver / Bronze). Nala runs APR 9.75%–24%, Foundation 8.5%–20%, Letamo 12%–24%, Golden Years 10.5%–24%, SOS 3.75%–5.25% flat per month. Your quoted APR is locked by our RatePromise — it never rises after approval. Every quote shows the full cost in one ClearCost box."
  },
  {
    match: /repay|payment|debit|payday|salary|pension/i,
    reply: "Repayment is a monthly debit order aligned to your pay day with the Everytime Repayment Plan — salary deduction for government and participating employers, pension deduction for Golden Years. Early settlement is always free."
  },
  {
    match: /hard|holiday|restruct|struggl|late/i,
    reply: "Life has bad seasons and we plan for them. After 12 clean instalments you can take a payment holiday of up to 2 months or extend your term by up to 24 months. A hardship restructure never worsens your Jong Score. Just message us early."
  },
  {
    match: /human|agent|person|branch|call|phone|whatsapp/i,
    reply: "You can reach a human on WhatsApp any time: " + WHATSAPP_URL + " — or visit a Jong Finance branch. The same Dumela chatbot answers on WhatsApp 24/7."
  },
  {
    match: /hi|hello|dumela|hey|morning|afternoon/i,
    reply: "Dumela! Welcome to Jong Finance. Right loans, cheap rates, everytime. How can I help you today?"
  }
];

function initChat() {
  const fab = document.getElementById("chatFab");
  const panel = document.getElementById("chatPanel");
  const close = document.getElementById("chatClose");
  const body = document.getElementById("chatBody");
  const quick = document.getElementById("chatQuick");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatText");
  let greeted = false;

  function addMsg(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who;
    if (who === "bot" && /https?:/.test(text)) {
      div.innerHTML = text.replace(/(https?:\/\/\S+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    } else {
      div.textContent = text;
    }
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function botReply(text) {
    const typing = document.createElement("div");
    typing.className = "msg bot";
    typing.textContent = "…";
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    setTimeout(() => {
      typing.remove();
      const rule = CHAT_RULES.find(r => r.match.test(text));
      addMsg(rule ? rule.reply : "Thanks for your message! I can help with applying for a loan, rates and fees, repayment options, or hardship support. Or tap “Talk to a human” to reach us on WhatsApp: " + WHATSAPP_URL, "bot");
    }, 700);
  }

  function openChat() {
    panel.hidden = false;
    if (!greeted) {
      greeted = true;
      botReply("dumela");
    }
    input.focus();
  }

  fab.addEventListener("click", () => {
    panel.hidden ? openChat() : (panel.hidden = true);
  });
  close.addEventListener("click", () => { panel.hidden = true; });
  document.getElementById("openChatBtn").addEventListener("click", openChat);

  CHAT_QUICK.forEach(label => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", () => {
      addMsg(label, "user");
      botReply(label);
    });
    quick.appendChild(b);
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, "user");
    input.value = "";
    botReply(text);
  });
}

function renderMarquee() {
  const track = document.getElementById("marqueeTrack");
  const half = MARQUEE_TERMS.map(t => `<span>${t}</span>`).join("");
  track.innerHTML = half + half;
}

function initApproveCycler() {
  const card = document.getElementById("approveCard");
  const title = document.getElementById("approveTitle");
  const amount = document.getElementById("approveAmount");
  const sub = document.getElementById("approveSub");
  let i = 0;
  setInterval(() => {
    i = (i + 1) % APPROVALS.length;
    const a = APPROVALS[i];
    title.textContent = a.title;
    amount.textContent = a.amount;
    sub.textContent = a.sub;
    card.classList.remove("swap");
    void card.offsetWidth;
    card.classList.add("swap");
  }, 2600);
}

function initMotion() {
  const reveals = document.querySelectorAll(
    ".section .eyebrow, .section h2, .section-lede, .loan-card, .steps li, .docs-card, .rate-card, .fee-card, .care-card, .apply-panel, .faq-item, .strip-item"
  );
  reveals.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (idx % 4) * 0.07 + "s";
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      e.target.classList.toggle("visible", e.isIntersecting);
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));

  const counters = document.querySelectorAll("[data-count]");
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 1200;
      function tick(now) {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = prefix + Math.round(target * eased) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => cio.observe(el));
}

function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("jong-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("jong-theme", next);
  });
}

setWhatsappLinks();
renderLoans();
renderSteps();
renderRateTable();
renderFaq();
function initMotifs() {
  document.querySelectorAll(".eyebrow").forEach(el => {
    if (!el.querySelector(".lines")) {
      el.insertAdjacentHTML("afterbegin", '<span class="lines" aria-hidden="true"><i></i><i></i><i></i></span>');
    }
  });
}

function initNav() {
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 32);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initHeroCard() {
  const amount = document.getElementById("heroAmountSlider");
  const term = document.getElementById("heroTermSlider");
  if (!amount || !term) return;
  const p = PRODUCTS.nala;
  const rate = (p.rates.silver[0] + p.rates.silver[1]) / 2;
  const rateTag = document.getElementById("heroRateTag");
  if (rateTag) rateTag.textContent = `APR ${rate.toFixed(2)}% · Silver tier`;
  const fmtW = v => "P " + Math.round(v).toLocaleString("en-US");
  const fmtE = v => "P " + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function update() {
    const a = Number(amount.value);
    const n = Number(term.value);
    const r = rate / 100 / 12;
    const m = a * r / (1 - Math.pow(1 + r, -n));
    const total = m * n;
    const interest = total - a;
    document.getElementById("heroAmountDisplay").textContent = fmtW(a);
    document.getElementById("heroTermDisplay").textContent = n + (n === 1 ? " Month" : " Months");
    document.getElementById("heroTotalRepayable").textContent = fmtW(total);
    document.getElementById("heroPrincipalVal").textContent = fmtW(a);
    document.getElementById("heroInterestVal").textContent = fmtW(interest);
    document.getElementById("heroPrincipalPct").textContent = (a / total * 100).toFixed(1) + "%";
    document.getElementById("heroInterestPct").textContent = (interest / total * 100).toFixed(1) + "%";
    document.getElementById("heroBeamPrincipal").style.width = (a / total * 100).toFixed(2) + "%";
    document.getElementById("heroBeamInterest").style.width = (interest / total * 100).toFixed(2) + "%";
    document.getElementById("heroMonthlyInstallment").textContent = fmtE(m);
  }
  amount.addEventListener("input", update);
  term.addEventListener("input", update);
  update();

  const card = document.getElementById("heroClarityCard");
  const glare = document.getElementById("heroGlare");
  if (card && glare && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -3.5;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      glare.style.setProperty("--glare-x", ((x / rect.width) * 100).toFixed(1) + "%");
      glare.style.setProperty("--glare-y", ((y / rect.height) * 100).toFixed(1) + "%");
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
      glare.style.setProperty("--glare-x", "50%");
      glare.style.setProperty("--glare-y", "20%");
    });
  }
}

function initMobileMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }));
}

function initCursor() {
  const finePointer = window.matchMedia("(any-pointer: fine)").matches || window.matchMedia("(hover: hover)").matches;
  if (!finePointer) return;
  const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.18;
  const ring = document.createElement("div");
  ring.id = "cursorRing";
  document.body.appendChild(ring);
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let tx = x;
  let ty = y;
  window.addEventListener("mousemove", e => {
    tx = e.clientX;
    ty = e.clientY;
    ring.classList.add("on");
  }, { passive: true });
  (function loop() {
    x += (tx - x) * ease;
    y += (ty - y) * ease;
    ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
  const hoverSel = "a, button, .loan-card, .tier, input, select, label, .stage-dots button";
  document.addEventListener("mouseover", e => {
    if (e.target.closest(hoverSel)) ring.classList.add("cursor-hover");
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest(hoverSel)) ring.classList.remove("cursor-hover");
  });
  window.addEventListener("mousedown", () => ring.classList.add("cursor-down"));
  window.addEventListener("mouseup", () => ring.classList.remove("cursor-down"));
}

initTheme();
initNav();
initMobileMenu();
initHeroCard();
initCursor();
initMotifs();
renderMarquee();
initLoansUI();
initQuickEstimate();
initHeroTilt();
initMotion();
initCalculator();
initChat();
