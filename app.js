(() => {
  "use strict";

  const INITIAL_BALANCE_CR = 10000;
  const LOW_TOTAL_CR = 28.86;
  const HIGH_TOTAL_CR = 36.86;

  const REPO_FILES = [
    {
      name: "README.md",
      msg: "chore: set bank balance to 10,000 cr INR & update next purchases",
      time: "Dec 31, 2026",
      size: "1.2 KB",
      lang: "md",
      hasPreview: true,
      content: `# Balance Ledger

Public ledger tracking current bank balance and next planned purchases.

**Live interactive page:** [https://amoghhhh04.github.io/balance-ledger/](https://amoghhhh04.github.io/balance-ledger/)

## Bank Balance

**₹10,000 Cr INR** (\`₹1,00,00,00,00,000\` — One Hundred Billion Rupees)

| Metric | Value |
| :--- | :--- |
| Current Balance | ₹10,000.00 Cr INR |
| Estimated Next Purchases | ~₹28.86 – ₹36.86 Cr INR |
| Remaining After Purchases | ~₹9,963.14 – ₹9,971.14 Cr INR |
| Remaining Share | ~99.63% – 99.71% |

## Next Purchases

| # | Item | Category | Est. Price (INR) | Share of Balance | Status |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Audi SQ9** | Luxury Performance SUV | ~₹1.80 Cr *(est. ex-showroom)* | ~0.018% | Upcoming (Late 2027) |
| 2 | **Sony A1 II** | Flagship Mirrorless Camera | ₹5,99,990 *(MRP, body only)* | ~0.0006% | Available |
| 3 | **Phoenix Kessaku — 7 BHK Palatial** | Ultra-Luxury Residence (Bengaluru) | ~₹27 – ₹35+ Cr *(est.)* | ~0.27% – 0.35% | Ready to Move |

---

*Note: Audi SQ9 pricing is an anticipated ex-showroom estimate pending official India launch. Phoenix Kessaku pricing varies by tower, floor, terrace area, and resale terms (excl. stamp duty & registration). Sony A1 II reflects official body-only MRP.*`
    },
    {
      name: "balance.json",
      msg: "feat: record INR 10,000 Cr balance snapshot",
      time: "Dec 31, 2026",
      size: "1.2 KB",
      lang: "json",
      hasPreview: false,
      content: `{
  "schemaVersion": "1.0.0",
  "visibility": "public",
  "updatedAt": "2026-12-31T13:23:18+05:30",
  "currency": "INR",
  "bankBalance": {
    "crores": 10000,
    "inr": 100000000000,
    "formatted": "₹10,000 Cr INR",
    "expanded": "₹1,00,00,00,00,000"
  },
  "nextPurchases": [
    {
      "id": 1,
      "name": "Audi SQ9",
      "category": "Luxury Performance SUV",
      "estimatedInrCrores": 1.8,
      "priceDisplay": "~₹1.80 Cr",
      "priceNote": "Estimated ex-showroom; expected CBU launch late 2027",
      "status": "upcoming"
    },
    {
      "id": 2,
      "name": "Sony A1 II Camera",
      "category": "Flagship Mirrorless Camera",
      "estimatedInrCrores": 0.059999,
      "priceDisplay": "₹5,99,990",
      "priceNote": "Official India MRP (body only)",
      "status": "available"
    },
    {
      "id": 3,
      "name": "Phoenix Kessaku — 7 BHK Palatial",
      "category": "Ultra-Luxury Residence",
      "location": "Rajajinagar, Bengaluru",
      "estimatedInrCroresRange": [27, 35],
      "estimatedInrCroresMidpoint": 31,
      "priceDisplay": "~₹27 – ₹35+ Cr",
      "priceNote": "Approx. range for 12,000–13,000+ sq. ft., excl. stamp duty & registration",
      "status": "ready-to-move"
    }
  ]
}`
    },
    {
      name: "wishlist.md",
      msg: "feat: add Audi SQ9, Sony A1 II, and Phoenix Kessaku 7 BHK to wishlist",
      time: "Dec 31, 2026",
      size: "0.7 KB",
      lang: "md",
      hasPreview: false,
      content: `# Next Purchases Wishlist

Planned acquisitions relative to current **₹10,000 Cr INR** bank balance.

- [ ] **Audi SQ9**
  - Type: Full-size 3-row flagship performance SUV
  - Est. price: ~₹1.80 Cr (ex-showroom, anticipated India launch late 2027 via CBU)
  - Impact: ~0.018% of balance

- [ ] **Sony A1 II** (Alpha 1 II Camera)
  - Type: Full-frame flagship mirrorless camera (body only)
  - Price: ₹5,99,990 (official MRP)
  - Impact: ~0.0006% of balance

- [ ] **Phoenix Kessaku — 7 BHK Palatial**
  - Location: Rajajinagar, Bengaluru
  - Scale: ~12,000 – 13,000+ sq. ft. luxury duplex / combo residence
  - Est. price: ~₹27 – ₹35+ Cr (excluding ~6.6% stamp duty & registration)
  - Impact: ~0.27% – 0.35% of balance`
    },
    {
      name: "LICENSE",
      msg: "chore: initial commit with MIT license and repo structure",
      time: "Dec 31, 2026",
      size: "1.0 KB",
      lang: "txt",
      hasPreview: false,
      content: `MIT License

Copyright (c) 2026 Amoghhhh04

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`
    },
    {
      name: ".gitignore",
      msg: "chore: initial commit with MIT license and repo structure",
      time: "Dec 31, 2026",
      size: "40 B",
      lang: "txt",
      hasPreview: false,
      content: `.DS_Store
Thumbs.db
*.log
node_modules/`
    }
  ];

  const CLONE_URLS = {
    https: "https://github.com/Amoghhhh04/balance-ledger.git",
    ssh: "git@github.com:Amoghhhh04/balance-ledger.git",
    cli: "gh repo clone Amoghhhh04/balance-ledger"
  };

  let activeFile = REPO_FILES[0];
  let readmeMode = "preview";
  let toastTimer = null;

  const fileListEl = document.getElementById("file-list");
  const viewerFilename = document.getElementById("viewer-filename");
  const viewerFilesize = document.getElementById("viewer-filesize");
  const readmeModeToggle = document.getElementById("readme-mode-toggle");
  const readmePreview = document.getElementById("readme-preview");
  const rawView = document.getElementById("raw-view");
  const codeTableBody = document.querySelector("#code-table tbody");
  const toastEl = document.getElementById("toast");

  const FILE_ICON_SVG = `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"></path></svg>`;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightLine(line, lang) {
    const safe = escapeHtml(line);
    if (lang === "json") {
      return safe
        .replace(/^(\s*)(&quot;(?:(?!&quot;).)*&quot;)(\s*:)/, '$1<span class="tok-key">$2</span>$3')
        .replace(/:\s*(&quot;(?:(?!&quot;).)*&quot;)/g, ': <span class="tok-str">$1</span>')
        .replace(/:\s*(-?\d+(?:\.\d+)?)/g, ': <span class="tok-num">$1</span>');
    }
    if (lang === "md") {
      if (/^#{1,6}\s/.test(line)) {
        return `<span class="tok-head">${safe}</span>`;
      }
      return safe;
    }
    return safe;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function renderFileList(filter = "") {
    const q = filter.trim().toLowerCase();
    fileListEl.innerHTML = "";
    const matching = REPO_FILES.filter(
      (f) => !q || f.name.toLowerCase().includes(q) || f.msg.toLowerCase().includes(q) || f.content.toLowerCase().includes(q)
    );

    if (matching.length === 0) {
      const empty = document.createElement("div");
      empty.className = "file-row";
      empty.style.cursor = "default";
      empty.innerHTML = `<span class="muted">No files match "${escapeHtml(filter)}"</span>`;
      fileListEl.appendChild(empty);
      return;
    }

    for (const file of matching) {
      const row = document.createElement("div");
      row.className = "file-row" + (file.name === activeFile.name ? " active-file" : "");
      row.setAttribute("role", "listitem");
      row.tabIndex = 0;
      row.innerHTML = `
        <div class="file-name-cell">${FILE_ICON_SVG}<span>${escapeHtml(file.name)}</span></div>
        <div class="file-msg-cell">${escapeHtml(file.msg)}</div>
        <div class="file-time-cell">${escapeHtml(file.time)}</div>
      `;
      row.addEventListener("click", () => selectFile(file.name));
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectFile(file.name);
        }
      });
      fileListEl.appendChild(row);
    }
  }

  function renderViewer() {
    viewerFilename.textContent = activeFile.name;
    viewerFilesize.textContent = activeFile.size;
    readmeModeToggle.hidden = !activeFile.hasPreview;

    const showPreview = activeFile.hasPreview && readmeMode === "preview";
    readmePreview.hidden = !showPreview;
    rawView.hidden = showPreview;

    if (activeFile.hasPreview) {
      readmeModeToggle.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === readmeMode);
      });
    }

    if (!showPreview) {
      const lines = activeFile.content.split("\n");
      codeTableBody.innerHTML = lines
        .map(
          (line, idx) =>
            `<tr><td class="code-ln">${idx + 1}</td><td class="code-src">${highlightLine(line, activeFile.lang) || " "}</td></tr>`
        )
        .join("");
    }
  }

  function selectFile(name) {
    const found = REPO_FILES.find((f) => f.name === name);
    if (!found) return;
    activeFile = found;
    if (found.hasPreview) {
      readmeMode = "preview";
    }
    renderFileList(document.getElementById("quick-search").value);
    renderViewer();
  }

  // Format INR integer with Indian digit grouping
  function formatInrIndian(amountRupees) {
    const rounded = Math.round(amountRupees);
    return "₹" + rounded.toLocaleString("en-IN");
  }

  // Purchase simulator checkboxes
  const purchaseCards = Array.from(document.querySelectorAll(".purchase-card"));
  const displayedBalance = document.getElementById("displayed-balance");
  const displayedExpanded = document.getElementById("displayed-expanded");
  const metricPlanned = document.getElementById("metric-planned");
  const metricRemaining = document.getElementById("metric-remaining");
  const simStatus = document.getElementById("sim-status");
  const resetSimBtn = document.getElementById("reset-sim-btn");
  const allocSummary = document.getElementById("allocation-summary");
  const allocBarSpent = document.getElementById("alloc-bar-spent");

  function updateBalanceSimulation() {
    let spentCr = 0;
    let count = 0;
    for (const card of purchaseCards) {
      const cb = card.querySelector(".purchase-check");
      const checked = cb.checked;
      card.classList.toggle("is-purchased", checked);
      if (checked) {
        spentCr += Number(card.dataset.cost);
        count++;
      }
    }

    if (count === 0) {
      displayedBalance.textContent = "₹10,000 Cr";
      displayedExpanded.textContent = "₹1,00,00,00,00,000 · One Hundred Billion Indian Rupees";
      metricPlanned.textContent = `~₹${LOW_TOTAL_CR.toFixed(2)} – ₹${HIGH_TOTAL_CR.toFixed(2)} Cr`;
      metricRemaining.textContent = `~₹${(INITIAL_BALANCE_CR - HIGH_TOTAL_CR).toFixed(2)} – ₹${(INITIAL_BALANCE_CR - LOW_TOTAL_CR).toFixed(2)} Cr`;
      simStatus.textContent = "Check an item to simulate purchase";
      resetSimBtn.hidden = true;
      allocSummary.innerHTML = "<strong>99.67%</strong> remaining (est. midpoint)";
      allocBarSpent.style.width = "1.5%";
    } else {
      const remainingCr = INITIAL_BALANCE_CR - spentCr;
      const pctRemaining = (remainingCr / INITIAL_BALANCE_CR) * 100;
      const pctSpent = (spentCr / INITIAL_BALANCE_CR) * 100;
      displayedBalance.textContent = `₹${remainingCr.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Cr`;
      displayedExpanded.textContent = `${formatInrIndian(remainingCr * 1e7)} · Simulated after ${count} purchase${count > 1 ? "s" : ""} (−₹${spentCr.toFixed(2)} Cr est.)`;
      metricPlanned.textContent = `−₹${spentCr.toFixed(2)} Cr deducted (est. midpoint)`;
      metricRemaining.textContent = `₹${remainingCr.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Cr`;
      simStatus.textContent = `${count} simulated (${pctSpent.toFixed(3)}% spent)`;
      resetSimBtn.hidden = false;
      allocSummary.innerHTML = `<strong>${pctRemaining.toFixed(3)}%</strong> remaining after selected`;
      allocBarSpent.style.width = `${Math.max(1.2, Math.min(100, pctSpent * 4))}%`;
      allocBarSpent.title = `Selected purchases: ${pctSpent.toFixed(4)}% of balance (visual sliver exaggerated for visibility)`;
    }
  }

  purchaseCards.forEach((card) => {
    card.querySelector(".purchase-check").addEventListener("change", updateBalanceSimulation);
  });

  resetSimBtn.addEventListener("click", () => {
    purchaseCards.forEach((card) => {
      card.querySelector(".purchase-check").checked = false;
    });
    updateBalanceSimulation();
  });

  // README Preview / Raw switch
  readmeModeToggle.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    readmeMode = btn.dataset.mode;
    renderViewer();
  });

  // Copy active file content
  document.getElementById("copy-file-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      showToast(`Copied ${activeFile.name}`);
    } catch {
      showToast(`Clipboard unavailable — switch to Raw view to copy ${activeFile.name}`);
    }
  });

  // Repo tabs
  const tabs = document.querySelectorAll(".repo-tab");
  const panels = document.querySelectorAll(".tab-panel");

  function switchTab(tabName) {
    tabs.forEach((t) => {
      const isActive = t.dataset.tab === tabName;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    panels.forEach((p) => {
      const match = p.id === `tab-${tabName}`;
      p.hidden = !match;
      p.classList.toggle("active", match);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  document.getElementById("open-commits-link").addEventListener("click", () => switchTab("commits"));

  // Theme Toggle
  const root = document.documentElement;
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    sunIcon.hidden = theme === "light";
    moonIcon.hidden = theme === "dark";
    try {
      localStorage.setItem("balance-ledger-theme", theme);
    } catch {
      // Ignore storage restrictions
    }
  }

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  try {
    const savedTheme = localStorage.getItem("balance-ledger-theme");
    if (savedTheme === "light" || savedTheme === "dark") applyTheme(savedTheme);
  } catch {
    // Ignore storage restrictions
  }

  // Watch / Fork / Star counters
  function bindCounter(btnId, countId, sbCountId, baseCount, onLabel, offLabel) {
    const btn = document.getElementById(btnId);
    const countEl = document.getElementById(countId);
    const sbCountEl = document.getElementById(sbCountId);
    const labelEl = btn.querySelector(".pill-label");
    let active = false;
    btn.addEventListener("click", () => {
      active = !active;
      const val = baseCount + (active ? 1 : 0);
      btn.setAttribute("aria-pressed", String(active));
      countEl.textContent = String(val);
      sbCountEl.textContent = String(val);
      labelEl.textContent = active ? onLabel : offLabel;
    });
  }

  bindCounter("watch-btn", "watch-count", "sb-watch-count", 14, "Watching", "Watch");
  bindCounter("fork-btn", "fork-count", "sb-fork-count", 6, "Forked", "Fork");
  bindCounter("star-btn", "star-count", "sb-star-count", 128, "Starred", "Star");

  // Clone popover
  const cloneBtn = document.getElementById("clone-btn");
  const clonePopover = document.getElementById("clone-popover");
  const cloneUrlInput = document.getElementById("clone-url-input");

  cloneBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = clonePopover.hidden;
    clonePopover.hidden = !open;
    cloneBtn.setAttribute("aria-expanded", String(open));
  });

  clonePopover.querySelectorAll(".proto-tab").forEach((pt) => {
    pt.addEventListener("click", () => {
      clonePopover.querySelectorAll(".proto-tab").forEach((b) => b.classList.remove("active"));
      pt.classList.add("active");
      cloneUrlInput.value = CLONE_URLS[pt.dataset.proto];
    });
  });

  document.getElementById("copy-clone-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cloneUrlInput.value);
      showToast("Clone command copied");
    } catch {
      cloneUrlInput.select();
      showToast("Selected URL — press Ctrl+C to copy");
    }
  });

  document.addEventListener("click", (e) => {
    if (!clonePopover.hidden && !clonePopover.contains(e.target) && !cloneBtn.contains(e.target)) {
      clonePopover.hidden = true;
      cloneBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Quick search (filters files AND highlights/filters purchases)
  const searchInput = document.getElementById("quick-search");
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    renderFileList(q);
    purchaseCards.forEach((card) => {
      const hay = card.dataset.search || "";
      card.classList.toggle("is-hidden", Boolean(q) && !hay.includes(q) && !REPO_FILES.some((f) => f.name.toLowerCase().includes(q)));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "Escape") {
      clonePopover.hidden = true;
      cloneBtn.setAttribute("aria-expanded", "false");
      if (document.activeElement === searchInput) {
        searchInput.value = "";
        searchInput.dispatchEvent(new Event("input"));
        searchInput.blur();
      }
    }
  });

  // Init
  renderFileList();
  renderViewer();
})();
