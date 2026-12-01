# Pixuild Studio V1 — review/staging patch

Only two site files change: index.html and assets/pixuild-studio-v1.css. Original July 22 JavaScript bundles and CSS remain untouched. No database change, no config.js, no uploads, no credentials.

Use on a **staging copy** of the exact July 22 release. Confirm the deployed index.html references assets/index-C7homeSafeEmergency.js and assets/index-DTiMbhFR.css before applying. Backup its original index.html, copy the new CSS into assets/, then replace index.html. Roll back by restoring the original index.html. Do not deploy blindly to the live domain.

Design: portfolio-first editorial direction; original Pixuild logo, colours and existing copy/editor; dark interactive grid, responsive hero visual, two-column desktop projects with a lead image, larger service typography, calmer reduced-motion presentation. Based on recovered markup and Creative Engine website-design guidance. Bili vendor description confirms portfolio-first approach; live demo, exact Behance project and Pixuild live URL could not be accessed.

Checks: nested CSS syntax parsed; original index differs by one stylesheet link; four original JS bundles byte-identical. Browser navigation blocked by environment; rendered appearance, keyboard, project filtering, mobile menu, live data, contact and admin flows are unverified. No production deployment. Source recovery from July 16 remains separate; later homepage editor is only in the July 22 bundle.
