# Sri Ganesh Construction — App Promotion Website

A responsive, single-page promotional website with a purple/yellow visual identity inspired by the supplied Sri Ganesh Construction logo. It includes CSS-based 3D phone presentation, animated decorative elements, mobile navigation, scroll-to-section navigation, feature sections, benefits, product differentiation, a manual-workflow comparison, role descriptions, FAQ and the supplied app screenshots.

## Run locally

**Option 1 — VS Code Live Server**
1. Extract the ZIP and open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

**Option 2 — Node.js**
1. Open a terminal in this folder.
2. Run `npx serve .` (or `npx http-server .`).
3. Open the local URL printed in the terminal.

No build step or package installation is required for the website itself. Google Fonts are loaded from Google Fonts; a system sans-serif fallback is included.

## Files

- `index.html` — all page sections and navigation
- `styles.css` — responsive layout, purple/yellow theme, 3D effects and animations
- `script.js` — mobile menu, reveal-on-scroll and footer year

## Included promotion sections

- Why use the app: practical benefits for coordination, site visibility, finances and records
- The Sri Ganesh difference: four role-based experiences and construction-focused workflows
- Manual workflow comparison: a qualified comparison with common scattered/manual methods, not named competitors
- FAQ: answers about roles, customer visibility, site reports, finances, access and availability
- `assets/logo.png` — supplied brand logo
- `assets/dashboard.png`, `projects.png`, `finance.png`, `users.png` — supplied app screenshots

## Before publishing

- Replace any wording that does not match the final shipped app.
- Add a real app download / Play Store URL when available.
- Add verified business contact details if you want a contact CTA.
- Optimise the supplied screenshots and logo for production hosting if page speed becomes an issue.
- Deploy the folder to your preferred static host (for example, Netlify, Vercel or GitHub Pages).

The page is a promotional front end; it does not itself connect to the mobile app backend or submit lead forms.

## Latest promotion update
- Added a 3D promotional visual showing a construction professional using a construction-management app (`assets/app-user-3d.png`).
- The selected promotional sections are Benefits, The Sri Ganesh Difference, One App / Three Roles, and Real-time Site Visibility.
- The three app roles shown are CEO/Admin, Site Engineer, and Customer. Workers are not presented as an app role.
- Added a Google Play-style Coming Soon label. Replace it with the official Play Store link and badge after publication; the current site does not claim the app is already available.


## Google Play promotional artwork
The `assets/google-play-promo.png` image is displayed in the Get the App section. The page labels it as a promotional preview and clarifies that store listing details in the artwork are illustrative until the app is officially published. Replace or update the artwork and connect the official Play Store URL after publication.

## Latest 3D visual update
- Replaced the top hero phone artwork with the supplied Google Play smartphone-and-hand visual.
- Removed the grey studio background and saved the cut-out as a transparent PNG (`assets/hero-playstore-transparent.png`).
- Added a Google Play-style launch cue in the hero. It says **Coming soon** because no official store listing URL has been supplied; connect the real listing after publication.
- Restyled the four app preview screenshots as individual 3D phone mockups with angled perspective, dimensional frames, highlights and deeper shadows. The original app screenshots remain unchanged inside the devices.
