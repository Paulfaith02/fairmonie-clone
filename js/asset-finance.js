document.addEventListener("DOMContentLoaded", () => {
  const repaymentPeriod = document.getElementById("repaymentPeriod");
  const loanPeriodValue = document.getElementById("loanPeriodValue");
  const monthlyPayment = document.getElementById("monthlyPayment");
  const principalAmount = document.getElementById("principalAmount");
  const totalInterest = document.getElementById("totalInterest");
  const totalPayable = document.getElementById("totalPayable");
  const loanAmount = 5000000;
  const monthlyRate = 0.04;
  const supportedTerms = [24, 30, 36];
  const naira = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

  const formatNaira = (amount) => `₦${naira.format(amount)}`;

  const updateCalculator = () => {
    const months = Number(repaymentPeriod.value);
    if (!supportedTerms.includes(months)) return;

    const exactPayment = loanAmount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    const payable = Math.round(exactPayment * months);
    loanPeriodValue.textContent = `${months} months`;
    monthlyPayment.textContent = formatNaira(Math.round(exactPayment));
    principalAmount.textContent = formatNaira(loanAmount);
    totalPayable.textContent = formatNaira(payable);
    totalInterest.textContent = formatNaira(payable - loanAmount);
  };

  repaymentPeriod.addEventListener("change", updateCalculator);
  updateCalculator();

  const faqItems = Array.from(document.querySelectorAll(".asset-faq-list details"));
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) otherItem.open = false;
      });
    });
  });

  const form = document.getElementById("assetEnquiryForm");
  const submitButton = document.getElementById("assetSubmitButton");
  const formStatus = document.getElementById("assetFormStatus");
  const fields = [
    {
      element: document.getElementById("fullName"),
      error: document.getElementById("fullNameError"),
      validate: (value) => value.trim().length >= 2,
      message: "Enter your full name."
    },
    {
      element: document.getElementById("phoneNumber"),
      error: document.getElementById("phoneNumberError"),
      validate: (value) => {
        const phone = value.trim().replace(/[\s()-]/g, "");
        return /^(0[789]\d{9}|\+234[789]\d{9})$/.test(phone);
      },
      message: "Enter a valid Nigerian mobile number."
    },
    {
      element: document.getElementById("emailAddress"),
      error: document.getElementById("emailAddressError"),
      validate: (value, element) => value.trim() !== "" && element.validity.valid,
      message: "Enter a valid email address."
    },
    {
      element: document.getElementById("vehicleType"),
      error: document.getElementById("vehicleTypeError"),
      validate: (value) => value === "keke" || value === "okada",
      message: "Choose a vehicle type."
    },
    {
      element: document.getElementById("desiredLoanAmount"),
      error: document.getElementById("desiredLoanAmountError"),
      validate: (value) => {
        const amount = value.trim().replace(/[,\s]/g, "");
        return /^\d+$/.test(amount) && Number(amount) > 0;
      },
      message: "Enter a valid loan amount using digits."
    },
    {
      element: document.getElementById("location"),
      error: document.getElementById("locationError"),
      validate: (value) => value.trim().length >= 2,
      message: "Enter your city or area."
    },
    {
      element: document.getElementById("employment"),
      error: document.getElementById("employmentError"),
      validate: (value) => value.trim().length >= 5,
      message: "Tell us a little about your current work."
    }
  ];
  let attemptedSubmit = false;

  const validateField = (field) => {
    const valid = field.validate(field.element.value, field.element);
    field.element.setAttribute("aria-invalid", String(!valid));
    field.error.textContent = valid ? "" : field.message;
    return valid;
  };

  fields.forEach((field) => {
    field.element.addEventListener("input", () => {
      if (attemptedSubmit) validateField(field);
    });
    field.element.addEventListener("change", () => {
      if (attemptedSubmit) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    attemptedSubmit = true;
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      formStatus.textContent = "Please review the highlighted fields. Nothing was submitted.";
      fields.find((field) => field.element.getAttribute("aria-invalid") === "true").element.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Checking details…";
    formStatus.textContent = "Checking your details…";

    window.setTimeout(() => {
      submitButton.disabled = false;
      submitButton.textContent = "Submit Enquiry";
      formStatus.textContent = "Your details passed local validation, but this demo has no submission service. Nothing was sent to FairMoney.";
    }, 350);
  });
});
