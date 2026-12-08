STELLAR PIZZA — COMPANY WEBSITE

This is a static company website for CSCN 352 Project 4, Step 1,
built with React + Vite. It compiles to plain static files, so the
server needs no Node.js, database, or internet connection to serve it.

BUILD
1. Install Node.js 18+ on your build machine.
2. Run: npm install
3. Run: npm run build      (output goes to the dist/ folder)
   Local development: npm run dev

IIS SETUP
1. Copy the CONTENTS of dist/ to C:\inetpub\company.
2. Add an IIS website pointing to that folder (not the assets subfolder).
3. Set the HTTP binding to port 80 and your team's chosen DNS hostname.
4. Add a DNS A record for that hostname pointing to the GUI server.
5. Ensure index.html is enabled in IIS Default Document.
6. Allow inbound TCP 80 and 443 through the server's firewall as needed.
7. Configure the matching certificate and HTTPS binding separately.
8. Test from another VM by hostname, including HTTPS certificate trust.

The Vite dev/preview servers run on the Mac only. The preview
server and its port are not part of the IIS deployment.

CONTENTS
index.html                    — HTML shell that loads the React app
src/App.jsx                   — Page sections: hero, menu, story, locations
src/data.js                   — Pizza, filter, and location content
src/components/Pizza.jsx      — Original SVG pizza illustrations
src/components/RecipeDialog.jsx — Pizza detail dialog
src/styles.css                — Responsive layout and font declarations
src/assets/                   — Local font files
public/                       — Favicon and font licenses (copied as-is)

CONTENT AND ASSET NOTES
Company premise, mission, ingredients, and locations are based on
CSCN 352 - Project 0.docx. Pizza names and recipes are creative additions.
No ordering, payment processing, inventory, or order tracking is included;
those require the separate web applications described in the assignment.
The wordmark, pizza illustrations, and planet artwork were created in code.
The document did not contain a usable company logo image.
Barlow Condensed and DM Sans are distributed under the SIL Open Font License;
their license files are included in public/. Original font sources:
https://github.com/google/fonts/tree/main/ofl/barlowcondensed
https://github.com/google/fonts/tree/main/ofl/dmsans

For your report, document and cite the tools and sources you actually used,
including AI assistance. Keep screenshots of your own IIS and DNS setup.
