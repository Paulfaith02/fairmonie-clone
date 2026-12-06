document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("savingsCalculatorForm");
  const amountInput = document.getElementById("savingsAmount");
  const durationInput = document.getElementById("savingsDuration");
  const clearButton = document.getElementById("clearSavingsCalculator");
  const productName = document.getElementById("calculatorProductName");
  const rateOutput = document.getElementById("calculatorRate");
  const totalOutput = document.getElementById("savingsTotal");
  const principalOutput = document.getElementById("savingsPrincipal");
  const durationOutput = document.getElementById("savingsDurationOutput");
  const interestOutput = document.getElementById("savingsInterest");
  const totalDetailOutput = document.getElementById("savingsTotalDetail");
  const message = document.getElementById("savingsCalcMessage");
  const productButtons = document.querySelectorAll("[data-savings-product]");
  const productLinks = document.querySelectorAll("[data-product-selector]");

  if (
    !form || !amountInput || !durationInput || !clearButton || !productName ||
    !rateOutput || !totalOutput || !principalOutput || !durationOutput ||
    !interestOutput || !totalDetailOutput || !message
  ) {
    return;
  }

  const products = {
    fairlock: { name: "FairLock", rate: 20 },
    fairsave: { name: "FairSave", rate: 14 },
    fairtarget: { name: "FairTarget", rate: 20 }
  };
  const initialAmount = "1,000,000";
  let activeProduct = "fairlock";

  const formatNaira = (value) => `₦${new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0
  }).format(value)}`;

  const parseAmount = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(trimmed)) return NaN;
    return Number(trimmed.replace(/,/g, ""));
  };

  const showEmptyResult = () => {
    totalOutput.textContent = "—";
    principalOutput.textContent = "—";
    durationOutput.textContent = "—";
    interestOutput.textContent = "—";
    totalDetailOutput.textContent = "—";
  };

  const calculate = () => {
    const amount = parseAmount(amountInput.value);
    const days = Number(durationInput.value);
    const product = products[activeProduct];

    if (Number.isNaN(amount)) {
      showEmptyResult();
      message.textContent = "Enter a whole amount in NGN, for example 1,000,000.";
      return;
    }

    if (amount === 0) {
      showEmptyResult();
      message.textContent = "Enter a savings amount to calculate your estimated return.";
      return;
    }

    if (!Number.isSafeInteger(amount) || amount < 1000 || amount > 1000000000000) {
      showEmptyResult();
      message.textContent = "Enter an amount between ₦1,000 and ₦1,000,000,000,000.";
      return;
    }

    if (!Number.isInteger(days) || days < 7 || days > 365 || !product) {
      showEmptyResult();
      message.textContent = "Choose a savings duration from 7 to 365 days.";
      return;
    }

    const interest = Math.round(amount * product.rate * days / (100 * 365));
    const total = amount + interest;
    principalOutput.textContent = formatNaira(amount);
    durationOutput.textContent = `${days} Days`;
    interestOutput.textContent = formatNaira(interest);
    totalOutput.textContent = formatNaira(total);
    totalDetailOutput.textContent = formatNaira(total);
    message.textContent = "";
  };

  const selectProduct = (productId) => {
    if (!Object.prototype.hasOwnProperty.call(products, productId)) return;
    activeProduct = productId;
    const product = products[productId];
    productName.textContent = product.name;
    rateOutput.textContent = `${product.rate}% Per annum`;
    productButtons.forEach((button) => {
      const selected = button.dataset.savingsProduct === productId;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    calculate();
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });

  amountInput.addEventListener("input", calculate);
  amountInput.addEventListener("blur", () => {
    const amount = parseAmount(amountInput.value);
    if (Number.isSafeInteger(amount) && amount > 0) {
      amountInput.value = new Intl.NumberFormat("en-NG", {
        maximumFractionDigits: 0
      }).format(amount);
    }
  });
  durationInput.addEventListener("change", calculate);

  productButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectProduct(button.dataset.savingsProduct);
    });
  });

  productLinks.forEach((link) => {
    link.addEventListener("click", () => {
      selectProduct(link.dataset.productSelector);
    });
  });

  clearButton.addEventListener("click", () => {
    amountInput.value = "";
    durationInput.value = "365";
    showEmptyResult();
    message.textContent = "Enter a savings amount to calculate your estimated return.";
    amountInput.focus();
  });

  amountInput.value = initialAmount;
  selectProduct(activeProduct);
});
