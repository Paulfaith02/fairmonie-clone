# FairMoney Page Recreation

Open `index.html` directly in a browser or serve the folder with any static server. Several product and help links intentionally go to the corresponding official FairMoney pages.

## Structure

- `index.html` - landing page
- `business.html` - FairMoney Business
- `banking.html` - personal banking
- `savings.html` - savings products
- `asset-finance.html` - asset finance
- `download.html` - app download page
- `css/style.css` - all website styling
- `js/mobile-menu.js` - mobile navigation
- `js/asset-finance.js` - Asset Finance calculator, enquiry validation/demo feedback, and FAQ behavior
- `js/savings-calculator.js` - savings product selection and return estimates
- `assets/images/` - website images

No framework or build tool is required.

## GitHub Pages

The static site deploys from the `main` branch through `.github/workflows/deploy-pages.yml`.
For the first deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
After that, pushing a commit to `main` publishes the HTML pages and their assets; internal page links use local filenames and work under the `/fairmonie-clone/` project path.
# fairmonie-clone
