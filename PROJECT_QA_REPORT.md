# FairMoney Website QA Report

## Scope

Verified the six static pages: `index.html`, `business.html`, `banking.html`,
`asset-finance.html`, `savings.html`, and `download.html`. The Banking page was
reviewed against the supplied three-page PDF reference. The Asset Finance page
was reviewed against `products-asset-finance.pdf`.

## Checks completed

- Opened all six pages in the local browser at 1920, 1440, 1366, 1024, 768,
  430, 390, and 360 px widths (48 page/viewport checks). No horizontal
  overflow or incomplete local images were found.
- Audited local navigation and asset references; checked for duplicate IDs,
  missing image alt text, and unexpected script references.
- Checked `js/mobile-menu.js` and `js/asset-finance.js` with `node --check`.
- Exercised the mobile navigation open/close controls and desktop Personal /
  Business disclosure menus. Also checked CSS testimonial slide selection and
  native FAQ disclosure behavior.
- Visually reviewed the Banking page hero and its page structure against the
  supplied reference. This was a browser review, not a pixel-diff test.

## Limitations

- The Business callback form has no backend service, so successful delivery
  cannot be tested.
- Testimonial play buttons have no video source, and FAQ category buttons are
  static. These controls are not represented as working features.
- The physical-card benefit uses the available FairMoney card artwork rather
  than a customer photo.
- External FairMoney destination links and app-store links require network
  access and are not local destination pages.

The site remains static HTML/CSS with vanilla JavaScript limited to mobile
navigation and the page-specific Asset Finance interactions.

## Asset Finance follow-up

- Implemented the full FairMoto reference page with the supplied matching
  tricycle image, six benefits, enquiry form, FAQ, and FairMoney footer.
- Checked nine viewport widths: 1920, 1440, 1366, 1024, 900, 768, 430, 390,
  and 360 px. No horizontal overflow or incomplete page images were found.
- Confirmed the 24-month example matches the PDF: ₦327,934 monthly,
  ₦2,870,420 interest, and ₦7,870,420 total payable. The selected term updates
  the totals; the 36-month result was also checked.
- Exercised empty and invalid form submissions, valid local validation, the
  loading state, and the explicit demo response. The form does not transmit
  enquiries because no backend is configured.
- Exercised mobile menu open/close/link selection, desktop Personal and
  Business disclosures, and FAQ open/close using mouse and keyboard.
- The FAQ answers are labeled drafts for FairMoney review; they are not
  presented as official eligibility or contractual terms. No page errors,
  console errors, or failed network requests were observed during reload.
- Visual comparison was performed against the supplied PDF, but no automated
  pixel-difference test was run.

The project now uses vanilla JavaScript for the mobile menu, Asset Finance
calculator/enquiry validation/demo feedback/FAQ behavior, and the Savings
calculator; other page interactions remain HTML/CSS-based.

## Savings page follow-up

- Recreated the supplied Savings PDF sections: hero, FairLock, FairTarget,
  FairSave, comparison table, savings calculator, app-download CTA, and footer.
- Checked the Savings page's local asset/hash references and unique IDs.
  All referenced local images loaded in the browser.
- Confirmed the default FairLock calculation matches the PDF
  (₦1,000,000 at 20% for 365 days gives ₦200,000 interest and ₦1,200,000 total).
  Exercised FairSave/FairTarget rate changes, a 180-day estimate, invalid
  amount feedback, and the Clear action.
- Click-tested desktop Personal/Business dropdowns and mobile navigation
  open/close. At a 375 px mobile viewport, the document had no horizontal
  overflow. No browser page errors, console errors, or failed requests were
  observed during the reload check.
- Reviewed rendered page sections against the four-page reference. The
  browser screenshot tool clips wide desktop captures; an automated
  pixel-difference check was not performed.
