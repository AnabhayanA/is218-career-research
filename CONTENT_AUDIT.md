# Portfolio content audit

## December 5, 2026 integrated-build audit

A recoverable snapshot was made before edits in the Codex workspace under `work/portfolio-backup-20261205-211653`. It includes Git metadata and the pre-existing untracked audit. The December 2 audit follows as historical evidence.

### Sources and corrections

| Area | Evidence and change |
| --- | --- |
| Career research | GitHub Issue #1 was fetched read-only. Its author is dlg309 and it was open with zero comments at the check. The name was already in the masthead. A byline now places the name, NJIT Information Systems and McNair roles, and the direct project link under the research title. The front page also identifies the role. Arizent's original URL returned 404 and is labeled historical. |
| Iron Flight | The local Midtown `city-flight.js` imports `iron-man.js`, which points at `app/static/models/mark3-v004/iron-man-mark3-v004.glb`. That runtime asset and `iron-flight-game/blender/exports/iron-man-mark3-v004.glb` match byte-for-byte. The editable source is `iron-flight-game/blender/source/iron-man-mark3-v004.blend` within the game checkout. SHA-256 of the runtime and portfolio GLBs is `928675ec279b4edd6427295e92524ba513b16b6770030b147d2082c76f3465f4`. The promotional script identifies the matching Mark III Blender rig. The homepage, case gallery, viewer fallback and GLB download now point to Mark III V004. The full GLB is requested on demand, with 21 authored clips available for explicit playback. |
| UX research | Re-extracted the five original study documents. Confirmed four diary participants over four days, eight fitness interviewees, an eight-person target for sports ethnography, the Poke interview proposal, and the Campus Buddy iteration and usability evidence. Added a recorded-sleep range graphic, a Poke research sequence, and a follow-up question for Campus Buddy. Existing source visuals, personas, journey map and original downloads remain available. |
| McNair | Checked the symposium and manuscript against the case study and verified the public companion simulator repository describes React and FastAPI. Added the simulator source link and distinguished it from the workflow documented in the symposium. The final poster and quantitative outcome evidence remain unconfirmed. |
| ALPFA app | Checked the public frontend link and project README against the existing Expo screenshots and native migration account. The case study explicitly flags TestFlight and App Store status as unverified. |
| Other projects | Verified public repository responses for CampusSpace, Laptop Inventory, Java Chatbox, IS117, the chapter site, the Calculator, and Rock Paper Scissors. Checked available repository structure and project documentation. Existing work descriptions and academic evidence remain linked. |
| Experience, credentials and photos | Reopened the most recent located résumé DOCX and extracted the four certificate originals. The web résumé matches the degree, minor, expected graduation, and source dates. The existing optimized credential images, original PDF downloads, and all 14 editorial photographs remain available. The August 2026 DOCX contains direct personal contact details, so the public site uses the web résumé pending a public PDF decision. |
| Customer Studio | No attributable project brief, repository, working slice or contribution evidence was found in the local IS218 files or the public repository list. The Review 3 record links to a clearly labeled evidence-pending section. |

### Verification and open items

- **Browser and layout:** Local Chromium sweep covered all 24 HTML pages at 320, 390, 768 and 1440 px. Checked image decoding, embedded viewers, horizontal overflow, page exceptions and console errors. The sweep found no broken images, embedded viewers, overflowing pages or browser errors. The check resolved 125 local URLs and fragment targets.
- **Reviewer path and navigation:** The role and portfolio link appeared near the title at 390 and 1440 px. Tab reached the link with a visible outline and Enter opened the project index. Checked the mobile menu and Escape focus return, Quick Find, both review anchors, and a 390 px emulated touch tap. Physical phone testing remains pending.
- **Assets and interaction:** Checked the web résumé, four certificate previews, 14 gallery photo links, keyboard opening and focus return for both galleries, one actual certificate download, and HTTP type/status for all 11 linked original PDFs. The Mark III GLB downloaded under the expected name. WebGL loaded on demand at 390 and 1440 px. Rotation, zoom, reset, Arm Raise playback and stop passed at both widths. A separate Chromium iPhone 13 touch emulation exercised the controls and Walk playback.
- **External links:** Of 39 web destinations, 37 returned HTTP 200. The historical Arizent listing returned 404. LinkedIn returned 999 for the supplied profile URL, so profile visibility still needs a manual check. GitHub project repositories and the reviewer issue responded successfully.
- **Code and tests:** All four first-party JavaScript files passed `node --check`. The portfolio has no package-based lint or test command. The calculator extension’s existing pytest suite passed 116 tests at 100% reported coverage. `git diff --check` passed.

- **Submission blockers:** Attach the Customer Studio brief, project title, team roster, source or demo, evidence of the delivered slice, personal PRs/commits or artifacts, and remaining work. Test on a physical phone and record dlg309's real retry result. Issue #1 remains open and the retry remains pending.
- **Owner confirmations:** Approve a public résumé PDF if desired and confirm current “present” roles. Provide ALPFA module ownership and native screenshots or distribution evidence if available. Confirm the latest McNair poster/manuscript and supply quantitative results if available. Confirm the completed ethnography sample if known. Ally's team, exact office and start date remain unspecified.
- Both Review 2 layouts, calculator evidence, career research, Creative research and SPEC, and the separate Creative reviews remain addressable at their existing URLs.

### Files changed during this pass

Modified under C:\Users\Anabhayan\is218-career-research

- `career-research/index.html`
- `CONTENT_AUDIT.md`
- `index.html`
- `portfolio/assets/iron-flight/viewer.js`
- `portfolio/index.html`
- `portfolio/navigation.js`
- `portfolio/projects/alpfa-njit-app/index.html`
- `portfolio/projects/iron-flight/index.html`
- `portfolio/projects/mcnair-ai/index.html`
- `PORTFOLIO_RECORD.md`
- `site.css`
- `ux/college-sleep-patterns-diary-study/index.html`
- `ux/facebook-poke-feature-ux-research/index.html`
- `ux/njit-campus-buddy/index.html`

Added under C:\Users\Anabhayan\is218-career-research

- `portfolio/assets/iron-flight/iron-man-mark3-v004.glb`
- `portfolio/assets/iron-flight/mark3-flight.webp`
- `portfolio/assets/iron-flight/mark3-portrait.webp`
- `portfolio/assets/iron-flight/mark3-repulsor.webp`

## Historical audit from December 2, 2026

Audit date: December 2, 2026. Scope: the 22 local HTML pages and the files they serve.

## Backup and scope

The pre-reset implementation was saved in `%TEMP%/is218-backups/is218-career-research-20261202-183248.zip`. The archive contains 93 working files, including untracked pages, imported PDFs and photos, screenshots, and the GLB model. Each entry was reopened and compared byte-for-byte with the source. SHA-256: `29988a6d40a3cd16340a99adb9792239d0c108233b8ea2c4e152de1f26f0797b`. Repository metadata and protected dot-directories were excluded. Keep the archive outside the served website when restoring it.

The neutral stylesheet replaces the previous front-page, editorial, navigation, and research stylesheets. The two Review 2 layouts keep their presentation differences as assignment evidence. The audit used local copies and the text of the Ally announcement supplied by the owner. The original professional portfolio and source checkouts were used as references.

## Sources used

- Newest located résumé copy: `~/Downloads/Anabhayan_Ahruran_Resume (1).docx`, with education, dates, tools, and project roles cross-checked against `Anabhayan_Ahruran_Resume (8).pdf` and `Anabhayan_Ahruran_Resume_1.pdf`. No raw contact details were copied.
- Original portfolio: `~/anabhayan-portfolio/src/lib/site-data.ts` for projects, case-study context, photo labels, credentials, and public links. Its About page says B.S., while all three more recent résumé copies say B.A.
- Imported material: the five distinct UX decks, Campus Buddy persona and journey map, four certificate PDFs, and 14 optimized photographs under `portfolio/assets/imported/`. The extra sleep-study PDF is byte-identical to the displayed source deck and remains on disk.
- McNair: local `Ahruran-Anabhayan_2026_URI_Symposium.pdf` and `Anabhayan Ahruan Research Paper .docx.pdf`. The case study uses the symposium presentation for the workflow and demonstrated scope and the manuscript for preliminary findings. A separate e-poster draft contains unrelated cardiomyocyte methodology and was excluded from the published evidence.
- Local project evidence: `~/app/alpfa-njit-app/frontend` screens, Expo web captures, architecture notes, and native iOS README. Iron Flight README, model documentation, export and validation files. Calculator checkout documentation and test tree. Rock Paper Scissors checkout source and course documentation.
- Summer 2027: [owner-supplied Ally announcement](https://www.linkedin.com/feed/update/urn:li:activity:7500921595276759040/), which states an accepted Software Engineering Internship in North Carolina and describes the ALPFA National Convention interview. No team, office city, or start date added.

## Pages reviewed

| Page | Source and action |
| --- | --- |
| `/` | Latest résumé, project evidence, and Ally announcement. Replaced repeated narrative and masthead with links to the relevant work, research, experience, and photo pages. Kept existing section anchors. |
| `/portfolio/` | Original portfolio project records, résumé and local project sources. Removed four duplicated UX index entries and kept Campus Buddy plus the research index link. Course materials remain separately linked. Checked Rock Paper Scissors against its starter README, Python winner function and test files. |
| `/ux/` | Imported UX decks and McNair files. Groups the five studies and separates the employer research and Creative SPEC links from research projects. |
| `/ux/college-sleep-patterns-diary-study/` | Sleep deck pp. 5–10, 16–17. Four participants over four days, 6–10.5 hours recorded sleep, descriptive mood and routine patterns, follow-up proposed. Kept the original bedtime plot and theme notes. |
| `/ux/facebook-poke-feature-ux-research/` | Poke deck pp. 2–5. Proposed interviews with active users ages 25–50 and a three-day survey alternative. Removed the unsupported description of Poke as lightly used and the repeated method diagram. The source records a proposal, with no completed participant data or product decision documented. |
| `/ux/sports-betting-ethnographic-study/` | Ethnographic deck pp. 5–6, 8–14. Eight was the proposed recruitment target. Retained source personas and affinity notes. The deck lacks a completed participant register. |
| `/ux/fitness-app-interview-study/` | Fitness deck pp. 4, 6–13, 16–18. Eight interviewees ages 19–23. Kept source affinity notes, persona and dashboard concept. Dashboard, streaks and QR maintenance reporting are proposals. |
| `/ux/njit-campus-buddy/` | Team report pp. 22–35 and 56–58 plus original PNGs. Kept team attribution, two prototype iterations and observed task issues. Paper sketches, Figma frames, persona, and map remain in the article. |
| `/portfolio/projects/alpfa-njit-app/` | Expo screens, architecture notes, native README and three existing local web captures. Distinguished the app from the chapter website. Verified calendar/cache, directory and camera flow in source and migration work in documentation. Store release and per-module authorship remain open. |
| `/portfolio/projects/iron-flight/` | Local README, project record, Blender renders and packaged GLB. Confirmed documented 2D modes and 3D movement, camera and flight. The account and persistence work stays described as planned in the Creative SPEC. The portfolio viewer loads the original model. |
| `/portfolio/projects/mcnair-ai/` | Symposium deck, manuscript and latest résumé. Added project title, faculty mentor, prompt approach, prototype workflow, candidate corpora, and preliminary results. Embedded the original workflow diagram as an image and added both PDF downloads. User testing and measured improvements remain unverified. |
| `/portfolio/projects/laptop-inventory/` | Latest résumé and original portfolio entry. PHP, MySQL, JavaScript, AJAX/XML, CRUD, search, reporting and authentication are reported. Kept the source link and removed the generic lesson. The similarly named local IT202 directory has a README only and is not corroboration for the linked implementation. |
| `/portfolio/projects/campus-space/` | Résumé and original portfolio description. Added wireframe-to-prototype role, removed repeated outcome and design summary, and distinguished prototype work from a deployed sensor network. |
| `/portfolio/projects/is117-web-portfolio/` | Résumé and original portfolio project record. Four interconnected static sites, responsive navigation and GitHub Pages. Retained linked repository. No Lighthouse score or compliance outcome claimed. |
| `/portfolio/projects/alpfa-chapter-website/` | Résumé and original project entry. Team frontend work with React, Next.js, Tailwind and Google Calendar. Kept the separate chapter source link. No membership reach or performance number claimed. |
| `/portfolio/projects/java-chatbox/` | Résumé and original project entry. Java sockets and a client-server architecture. Kept repository and demo links. No latency result claimed. |
| `/about/` | Three résumé copies, four original certificates, and supplied Ally announcement. Confirmed B.A., minor, expected May 2028 graduation, role start dates, and leadership entries. Kept a web résumé, removed the uncorroborated audience count, and used completion dates printed on the certificates. |
| `/life/` | All 14 original optimized photos and the original portfolio photo metadata. Retained scene-level captions and on-/off-campus organization without adding dates or identifying people beyond the source captions. |
| `/career-research/` | Existing IS218 report, planning record, calculator README, and technical links. Kept job descriptions, comparison, verification dates, source links, test and CI evidence. Original employer observations are historical. |
| `/creative-research/` | Existing IS218 Creative SPEC and Iron Flight project material. Kept requirements, acceptance criteria and original evidence links. |
| `/portfolio/review-2.html` | Layout A coursework snapshot. Retained its presentation and comparison link. Adjusted the repeated audience number and sensor wording to match the audited content. |
| `/portfolio/alternative.html` | Layout B coursework snapshot. Retained its presentation and comparison link and applied the same two content corrections as layout A. |

## Information for owner confirmation

- Confirm which résumé version can be offered as a public PDF. The portfolio links to the web résumé and offers a PDF request by email. Confirm current employment and leadership status where the newest copy uses “present.”
- Supply TestFlight or App Store status, an approved public listing if applicable, and the ALPFA app modules you personally owned. Local web screenshots are available. Native iOS screenshots and distribution confirmation are missing.
- Confirm the final McNair poster and manuscript versions and share evaluation data if you want model comparisons, counts, or comprehension outcomes stated quantitatively. The symposium PDF and locally found manuscript are available now. The draft poster's unrelated methodology was excluded.
- Confirm the sports ethnography’s completed participant count if it differed from or matched the protocol target. No aggregate UX participant count was inferred from the résumé.
- Provide native, runtime, or source artifacts for the laptop inventory, CampusSpace, IS117 sites, ALPFA chapter website, and Java chatbox if you want independent code or screenshot evidence alongside résumé and original-portfolio descriptions.
- Confirm the Customer Studio team, contributions, and completed slice before adding it to professional work. The coursework placeholder remains.

## Verification scope and remaining limits

The source audit applies to locally available material. External repositories, employer postings, and social links are retained for reference without a fresh live-status check. The site does not reproduce an App Store release, a measured McNair comprehension result, a deployed CampusSpace sensor network, or unpublished internship logistics.

- Served all 22 pages at localhost:3000. Checked 78 local URLs, including fragment targets, stylesheets, scripts, original downloads, image files, and the GLB. Checked the syntax of 30 external URLs and email links within the local-only scope.
- Checked all 22 pages in Edge at 320, 390, and 1440 px. Verified image loading and the absence of embedded PDF viewers. Tested the mobile menu, Quick Find and calculator jump, project filter, previous and next article links, reading progress, fullscreen galleries and focus return, and on-demand Blender model rotation, zoom, and reset.
- Verified all 61 pre-reset asset files against the backup and compared the career report and Creative SPEC body text against the pre-reset versions. Both Review 2 pages load.
