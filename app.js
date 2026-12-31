(() => {
  "use strict";

  const INITIAL_BALANCE_CR = 10000;
  const LOW_TOTAL_CR = 28.86;
  const HIGH_TOTAL_CR = 36.86;

  const purchaseCards = Array.from(document.querySelectorAll(".purchase-card"));
  const displayedBalance = document.getElementById("displayed-balance");
  const displayedExpanded = document.getElementById("displayed-expanded");
  const statPlanned = document.getElementById("stat-planned");
  const statRemaining = document.getElementById("stat-remaining");
  const simStatus = document.getElementById("sim-status");
  const resetSimBtn = document.getElementById("reset-sim-btn");
  const allocSummary = document.getElementById("alloc-summary");
  const allocBarSpent = document.getElementById("alloc-bar-spent");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function formatInrIndian(amountRupees) {
    return "₹" + Math.round(amountRupees).toLocaleString("en-IN");
  }

  function updateSimulation() {
    let spentCr = 0;
    let count = 0;

    for (const card of purchaseCards) {
      const checked = card.querySelector(".purchase-check").checked;
      card.classList.toggle("is-purchased", checked);
      if (checked) {
        spentCr += Number(card.dataset.cost);
        count++;
      }
    }

    if (count === 0) {
      displayedBalance.textContent = "₹10,000 Cr";
      displayedExpanded.textContent = "₹1,00,00,00,00,000 · One Hundred Billion Indian Rupees";
      statPlanned.textContent = `~₹${LOW_TOTAL_CR.toFixed(2)} – ₹${HIGH_TOTAL_CR.toFixed(2)} Cr`;
      statRemaining.textContent = `~₹${(INITIAL_BALANCE_CR - HIGH_TOTAL_CR).toFixed(2)} – ₹${(INITIAL_BALANCE_CR - LOW_TOTAL_CR).toFixed(2)} Cr`;
      simStatus.textContent = "0 of 3 selected";
      resetSimBtn.hidden = true;
      allocSummary.innerHTML = "<strong>99.67%</strong> remaining (est. midpoint)";
      allocBarSpent.style.width = "1.5%";
      allocBarSpent.title = "Planned purchases: ~0.29%–0.37% of balance (visual sliver scaled for visibility)";
    } else {
      const remainingCr = INITIAL_BALANCE_CR - spentCr;
      const pctRemaining = (remainingCr / INITIAL_BALANCE_CR) * 100;
      const pctSpent = (spentCr / INITIAL_BALANCE_CR) * 100;
      const formattedRem = remainingCr.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      displayedBalance.textContent = `₹${formattedRem} Cr`;
      displayedExpanded.textContent = `${formatInrIndian(remainingCr * 1e7)} · After ${count} selected purchase${count > 1 ? "s" : ""} (−₹${spentCr.toFixed(2)} Cr est.)`;
      statPlanned.textContent = `−₹${spentCr.toFixed(2)} Cr (${pctSpent.toFixed(3)}%)`;
      statRemaining.textContent = `₹${formattedRem} Cr`;
      simStatus.textContent = `${count} of 3 selected`;
      resetSimBtn.hidden = false;
      allocSummary.innerHTML = `<strong>${pctRemaining.toFixed(3)}%</strong> remaining after selected`;
      allocBarSpent.style.width = `${Math.max(1.2, Math.min(100, pctSpent * 4))}%`;
      allocBarSpent.title = `Selected purchases: ${pctSpent.toFixed(4)}% of balance (visual sliver scaled for visibility)`;
    }
  }

  purchaseCards.forEach((card) => {
    card.querySelector(".purchase-check").addEventListener("change", updateSimulation);
  });

  resetSimBtn.addEventListener("click", () => {
    purchaseCards.forEach((card) => {
      card.querySelector(".purchase-check").checked = false;
    });
    updateSimulation();
  });

  document.getElementById("copy-balance-btn").addEventListener("click", async () => {
    const value = `${displayedBalance.textContent} INR`;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${value}`);
    } catch {
      showToast(value);
    }
  });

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
    const saved = localStorage.getItem("balance-ledger-theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
  } catch {
    // Ignore storage restrictions
  }
})();
