STELLAR PIZZA — COMPANY WEBSITE

This is a static company website for CSCN 352 Project 4, Step 1.
Copy this entire folder to your Windows GUI server. No npm, Node.js,
database, build step, or internet connection is required to serve it.

IIS SETUP
1. Copy the folder to C:\inetpub\company.
2. Add an IIS website pointing to that folder (not the assets subfolder).
3. Set the HTTP binding to port 80 and your team's chosen DNS hostname.
4. Add a DNS A record for that hostname pointing to the GUI server.
5. Ensure index.html is enabled in IIS Default Document.
6. Allow inbound TCP 80 and 443 through the server's firewall as needed.
7. Configure the matching certificate and HTTPS binding separately.
8. Test from another VM by hostname, including HTTPS certificate trust.

The preview uses http://127.0.0.1:8084 on the Mac only. The preview
server and its port are not part of the IIS deployment.

CONTENTS
index.html   — Company homepage, menu, story, and locations
styles.css   — Responsive layout and bundled font declarations
script.js    — Original SVG pizza illustrations, filters, detail dialogs
assets/      — Favicon, local font files, and font licenses

CONTENT AND ASSET NOTES
Company premise, mission, ingredients, and locations are based on
CSCN 352 - Project 0.docx. Pizza names and recipes are creative additions.
No ordering, payment processing, inventory, or order tracking is included;
those require the separate web applications described in the assignment.
The wordmark, pizza illustrations, and planet artwork were created in code.
The document did not contain a usable company logo image.
Barlow Condensed and DM Sans are distributed under the SIL Open Font License;
their license files are included in assets/. Original font sources:
https://github.com/google/fonts/tree/main/ofl/barlowcondensed
https://github.com/google/fonts/tree/main/ofl/dmsans

For your report, document and cite the tools and sources you actually used,
including AI assistance. Keep screenshots of your own IIS and DNS setup.
