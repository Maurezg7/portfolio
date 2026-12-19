export type Lang = "es" | "en";

const messages: Record<Lang, Record<string, string>> = {
  es: {},
  en: {
    "nav.menu": "Menu",
    "nav.home": "HOME",
    "nav.about": "ABOUT ME",
    "nav.skills": "SKILLS",
    "nav.projects": "PROJECTS",
    "nav.contact": "CONTACT",
    "nav.lang": "Language",
    "nav.cv": "Download CV",

    "home.role": "Full stack developer",
    "home.line":
      "I master Java with Spring Boot and SQL on the backend, and React on the frontend. I have used Go, C and C++ in projects and I’m learning Rust.",
    "home.cta": "About me",
    "home.cta2": "View projects",
    "home.award": "1st place · Argentina Space Hackathon",
    "home.nodus": "The sentinel that connects backend, frontend and data.",
    "home.feat.title": "Featured projects",
    "home.feat.meet.tag": "Work experience",
    "home.feat.tein.tag": "Rust · Native app",
    "home.feat.den.tag": "Public health",
    "home.feat.meet": "Video call app with a waiting room and hosts, built with an agile team at No Country.",
    "home.feat.ach": "Live blocking of pirate streams: a duty judge approves and signs every order. 1st place in the Football Challenge.",
    "home.feat.tein": "Native music player in Rust for Android and PC, with live FFT spectrum, 69 themes, Winamp skins and downloads.",
    "home.feat.sem": "Metered parking payments with MercadoPago and an admin panel. Built for the Municipality of Salta.",
    "home.feat.caz": "On-chain record of who believed in an artist first, with an immutable Solidity contract.",
    "home.feat.den": "Dengue risk heat map for Salta, from WhatsApp reports and AI classification.",
    "home.feat.all": "SEE ALL PROJECTS",
    "home.learning": "learning",
    "home.stat.1": "backend",
    "home.stat.2": "frontend",
    "home.stat.3": "place at a hackathon",
    "home.cta.title": "Let's build something together",
    "home.cta.btn": "CONTACT ME",
    "home.status": "Available for new projects",

    "about.kicker": "About me",
    "about.title": "FULL STACK DEVELOPER",
    "about.tab.me": "About me",
    "about.tab.back": "Backend",
    "about.tab.front": "Frontend",
    "about.me.title":
      "I'm Mauro, a full stack developer and UPATECO graduate. I turn ideas into products that are live and working, and I look for a team where I can contribute from day one.",
    "about.me.text":
      "I work on the product end to end: 1st place at the Argentina Space Hackathon (Football Challenge), 2nd place at the PunaTech Hackathon and several deployed projects, with Java and Spring Boot backends and React interfaces. I am now learning Rust. English B1.",
    "about.back.title": "Java + Spring Boot + SQL",
    "about.back.text":
      "I design secure REST APIs in Java with Spring Boot, Spring Security and Spring Data JPA: JWT, validation and clear error handling. DTO and SOLID keep the code easy to maintain, with SQL databases in PostgreSQL. In projects I have also used Go (Gin, Echo, Fiber, Chi, GORM and gRPC), C and C++, and I am learning Rust (Tokio, Axum, Actix Web, SQLx and Serde): I have already deployed a smart contract on Casper Testnet with Odra.",
    "about.front.title": "React",
    "about.front.text":
      "Fast, accessible interfaces that adapt from a smartwatch to a TV, connected to REST APIs with predictable state.",
    "about.cta": "SKILLS",

    "skills.label": "Skills",
    "skills.systems": "C AND C++ · IN PROJECTS",
    "skills.filters": "Filter by area",
    "skills.backend": "BACKEND · JAVA",
    "skills.frontend": "FRONTEND",
    "skills.all": "ALL",
    "skills.stat.tech": "technologies",
    "skills.stat.areas": "areas",
    "skills.learning": "RUST · LEARNING",
    "skills.javalearning": "JAVA · LEARNING",
    "skills.next": "JAVA · UP NEXT",
    "skills.math": "MATH",
    "skills.games": "GAME DEV · IN PROJECTS",
    "skills.languages": "LANGUAGES",
    "skills.name.spanish": "Spanish",
    "skills.name.english": "English",
    "skills.level.native": "NATIVE",
    "skills.level.b1": "B1",
    "skills.name.algebra": "Algebra",
    "skills.name.calculus": "Calculus",
    "skills.tag.learning": "LEARNING",
    "skills.tag.used": "IN PROJECTS",
    "skills.tag.known": "MASTERED",
    "skills.stat.mastered": "mastered",
    "home.tick.used": "GO · C · C++ · IN PROJECTS",
    "skills.tag.next": "UP NEXT",

    "projects.kicker": "Projects",
    "projects.details": "SEE DETAILS",
    "projects.site": "WEBSITE",
    "projects.repo": "REPOSITORY",
    "projects.back": "PROJECTS",
    "projects.visit": "VISIT SITE",
    "projects.code": "SEE CODE",
    "projects.desc": "DESCRIPTION",
    "projects.video": "PROMO VIDEO",
    "projects.features": "FEATURES",
    "projects.team": "TEAM",

    "projects.group.work": "WORK EXPERIENCE",
    "projects.group.work.sub": "No Country · work simulation · agile team · October 2026",
    "projects.group.argspace": "My latest hackathon · 2 projects · 1st place in the Football Challenge",
    "project.domesticpay.badge": "HACKATHON · STELLAR",
    "project.domesticpay.date": "DECEMBER_2026",
    "project.domesticpay.desc":
      "DomesticPay is payroll for domestic workers on Stellar, built for Stellar Hacks: Full Orbit. The employer pays the salary in USDC and, in a single atomic Soroban transaction, the contract repays any open salary advance, moves a share into the worker's emergency fund and sends her the rest. Each payment adds to an on-chain record that becomes a public credit passport and unlocks interest-free advances that repay themselves from the next salary.",
    "project.domesticpay.points":
      "One payment, three destinations, one atomic transaction: advance repaid, emergency fund and net to the worker||Rust contract with soroban-sdk 29: 65 tests and CI with rustfmt, clippy and Wasm build||Public 0 to 1000 credit passport with tiers A–D, read on-chain with no API keys or permissions||Interest-free advances deducted automatically from the next salary||Passkey (WebAuthn) accounts for the worker, with a relay that pays the fee through OpenZeppelin Channels||Next.js web app with Freighter, deployed on testnet with payments and advances verifiable on stellar.expert",

    "project.dropi-copilot.badge": "HACKATHON · DROPI",
    "project.dropi-copilot.date": "DECEMBER_2026",
    "project.dropi-copilot.desc":
      "Dropi Copilot is a copilot for cash-on-delivery dropshipping, built for the Dropi Hackathon. Claude writes sales copy for TikTok, Facebook and WhatsApp and drafts the confirmation message and call script, while a return-risk score with fixed, visible rules shows which orders to call before shipping. The app fits in a single HTML file with no CDN or dependencies, imports orders from CSV and accepts your own product sheet.",
    "project.dropi-copilot.points":
      "Copy generator for TikTok, Facebook and WhatsApp with Claude, without inventing features or guarantees||Return risk with fixed, visible rules: high (≥ 60), medium (35–59) and low (< 35)||WhatsApp message and call script for high and medium risk orders||Imports orders from CSV and lets you try your own product sheet||A single HTML file with no CDN: runs as a Claude Artifact or locally with an API key||Sample catalog and orders; the Dropi MCP connection is still pending",

    "project.tein.badge": "NATIVE APP · RUST",
    "project.tein.date": "DECEMBER_2026",
    "project.tein.desc":
      "Tein is a native cross-platform music player written in Rust, with no Electron or WebView, available for Android (8.0 to 15, 32-bit and 64-bit), Windows, Linux and FreeBSD. It brings your local library, multi-platform search and downloads into one lightweight app (22.3 MB universal APK), with no accounts, no ads and no tracking. It includes a 10-band equalizer, a live FFT audio visualizer, synced lyrics (.lrc), 69 built-in themes and Winamp .wsz skin import.",
    "project.tein.points":
      "Native Rust core with Slint UI, Rodio (audio) and Lofty (tags and cover art), no Electron or WebView||True cross-platform: universal Android APK (32- and 64-bit ARM), Windows x64, Linux packages (.deb, .rpm, Arch, Void) and FreeBSD||10-band equalizer + preamp with 10 presets, crossfade, playback speed, L/R balance and sleep timer||Live FFT spectrum visualizer and oscilloscope driven by real audio, synced lyrics (.lrc) and Android home widget||69 built-in themes (including Winamp, Frutiger Aero and themed skins) + Winamp .wsz skin import||Multi-platform search and downloads from YouTube, SoundCloud, Audius, Spotify and Apple Music straight into your offline library",
    "project.achique.badge": "1ST PLACE — FOOTBALL CHALLENGE",
    "project.achique.award": "1ST PLACE — FOOTBALL CHALLENGE · ARGENTINA SPACE 2026 HACKATHON",
    "project.achique.date": "NOVEMBER_2026",
    "project.achique.desc":
      "Achique is a platform for live blocking orders against pirate football streaming, built for the Football Challenge at the Argentina Space 2026 Hackathon. During a match, every detected pirate stream reaches a duty judge as a case file with verifiable evidence, and the judge approves it with one click. The platform signs the order at that moment, sends it to each provider in the kind of block it accepts, tracks the confirmation, retries the ones that fail and lets IP blocks expire on their own when the match ends. It is written in Python with only the standard library and runs against the official challenge simulator.",
    "project.achique.points":
      "Full circuit: detection, case file, duty judge, providers, confirmation and expiry||No collateral damage: if the IP is shared or behind a CDN, the order targets the domain||Verifiable evidence with SHA-256 and a hash-chained audit log||Only the judge who logged in and is still on duty signs; pending cases pass to the incoming judge||Public transparency log with every order||Final match: 8 pirate streams detected and 8 blocked, 0 legitimate sites affected, 2.3 minutes on average from detection to block",
    "project.trasluz.badge": "AVALANCHE TRACK",
    "project.trasluz.date": "NOVEMBER_2026",
    "project.trasluz.desc":
      "Trasluz is confidential B2B settlement on Avalanche eERC, built for the Avalanche track at the Argentina Space 2026 Hackathon. A company pays its supplier on delivery and the amount stays encrypted on-chain: nobody in the market sees how much is paid or to whom. A designated auditor has a read-only window to decrypt and reconcile every operation, and only approved entities can use the rail. The official EncryptedERC contracts and circuits are used unmodified.",
    "project.trasluz.points":
      "Payment on delivery with one eERC vault per obligation (EIP-1167 clone)||Amounts encrypted on-chain: events and reverts expose no figures||Auditor portal that runs 100% locally: decrypts, reconciles and exports to CSV||Groth16 proofs generated in a Web Worker, without blocking the interface||React frontend with wagmi (EIP-6963), Vite and Tailwind||Deployed on Avalanche Fuji, with a public demo on Cloudflare Pages",
    "project.dengue-centinela.badge": "HACKATHON · PUBLIC HEALTH",
    "project.dengue-centinela.date": "2026",
    "project.dengue-centinela.desc":
      "Dengue Centinela is early detection and risk mapping of dengue in the city of Salta. People report symptoms or breeding sites over WhatsApp, an AI classifies each report, the system crosses it with the weather and builds a risk score per neighborhood on a heat map. It is a monorepo with an Express, Prisma and PostgreSQL backend and a React 19 frontend with TanStack Start, Tailwind, Leaflet and H3. The app is deployed on Cloudflare Workers.",
    "project.dengue-centinela.points":
      "Reports over WhatsApp with Twilio, classified with AI||Risk score per neighborhood crossed with weather data||Heat map with Leaflet and H3 hexagons||React 19 with TanStack Start (Router + SSR) and Tailwind||Express and Prisma over PostgreSQL (Neon), with Docker Compose as a local fallback||Mock mode in the frontend to work without the backend",
    "project.cazatalentos.badge": "HACKATHON · MONAD",
    "project.cazatalentos.date": "OCTOBER_2026",
    "project.cazatalentos.desc":
      "Cazatalentos is the public record of who believed in an artist first. Early supporters sign on-chain, and if the artist succeeds they share a reward pool in proportion to how early they backed. It is a monorepo built for the Monad hackathon: an immutable Solidity contract with no admin or proxy, a React web app with wallet login, and a NestJS API with Prisma and PostgreSQL.",
    "project.cazatalentos.points":
      "Immutable Solidity contract: no proxy, no owner, no admin, with 87+ tests and 6 invariants||Early backers are protected from dilution: weight is computed with an O(1) snapshot||Pull payments and strict approval rules with a 20% quorum||React web app with wallet login (Privy, wagmi, viem)||NestJS API on Fastify with Prisma, rate limiting and structured logs||Deployed on Monad Testnet, with documented technical decisions",
    "project.sem.badge": "2ND PLACE — PUNATECH HACKATHON",
    "project.sem.date": "MAY_2026",
    "project.estelares.badge": "HACKATHON · ARGENTINA CHALLENGE",
    "project.estelares.date": "SEPTEMBER_2026",
    "project.invoice.badge": "HACKATHON · ALEPH",
    "project.invoice.date": "AUGUST_2026",
    "project.meetflow.badge": "WORK EXPERIENCE · NO COUNTRY",
    "project.meetflow.work": "WORK EXPERIENCE · NO COUNTRY",
    "project.meetflow.date": "OCTOBER_2026",
    "project.hermes.date": "MARCH_2026",
    "project.portfolio.date": "MAY_2026",

    "project.estelares.desc":
      "Estelares is a remittance app on the Stellar testnet, made for the Argentina Challenge. You can send money that arrives in seconds, receive it with a QR, collect a pool with your community and create a family box. The key never leaves Freighter: you sign in the wallet.",
    "project.estelares.points":
      "Payments on Horizon testnet, and you always sign in Freighter||Receive money with a QR||Community pool: on-chain vault and a leaderboard read from the contract||Family box with Stellar multisig and deposit and withdraw roles||Reference swap between XLM, USDC and EURC||Django backend for the product modules",

    "project.invoice.desc":
      "INVOICE compares an invoice with its purchase order and explains every difference. All the work stays on your computer. The React and Vite frontend sends the file to an Express backend. That backend reads PDFs or images and compares them with fixed rules and an on-device model using QVAC. Nothing goes to the cloud. Built for the Aleph Hackathon.",
    "project.invoice.points":
      "Upload a PDF or an image and extract the text on your computer with OCR||Compare it with the purchase order on the same machine||On-device model with QVAC, with no API keys and no cost per token||Every difference is explained, and manual review is marked||Session history in the frontend",

    "project.meetflow.desc":
      "MeetFlow is an app to start and join video calls. I built it with a team in the No Country work simulation. The host opens a room, shares the link and approves people waiting to enter. A guest can join without an account. The frontend is Next.js. The API is Express, with Prisma and PostgreSQL. The call uses GetStream, and the waiting room tells the host through Socket.IO.",
    "project.meetflow.points":
      "An instant meeting or a scheduled one, with a code to join||Waiting room: the host approves each person, with an account or as a guest||Several hosts, screen share, chat and reactions||Local recording and one microphone per account||Frontend on Vercel and API on Render, with Prisma on PostgreSQL",

    "project.agrocentinela.desc":
      "Offline-first PWA of weather alerts for farmers in Northwest Argentina, built for the Código Facilito Kiro + AWS Hackathon. It checks frost risk and water stress and gives clear alerts. Offline is the normal case, not a backup: it works with no signal and syncs when the connection comes back.",
    "project.agrocentinela.points":
      "Real offline-first setup: Service Worker + Background Sync + IndexedDB||AI in three layers with a fallback: cloud (Amazon Bedrock), on-device (Prompt API) and a rules engine as the guarantee||8 browser APIs with a real job (Geolocation, getUserMedia, Canvas, Web Push, Network Information and others)||End-to-end Web Push with VAPID||Leaf check from a photo, with a histogram on canvas, processed on the device",

    "project.yieldvault.desc":
      "Autonomous yield farming agent on Casper, built during the Casper Agentic Buildathon. I worked as Smart Contracts Lead. The smart contract is in Rust with the Odra framework, deployed and easy to check on Casper Testnet. It saves the agent's decisions on-chain for audit.",
    "project.yieldvault.points":
      "Rust/Odra contract (v2.7.2), deployed and easy to check on Casper Testnet||On-chain action log (log_action) so the history cannot be changed||execute_swap is the core of the rebalance, and the deposit reads the value with attached_value()||Deploy fixed after an out-of-gas error (gas limit changed from 200 to 500 CSPR)",

    "project.hermes.desc":
      "Hermes is a platform for company management and communication. The backend is Java and Spring Boot, with a safe REST API and JWT login. The Angular frontend uses that API and shows a clear, responsive interface.",
    "project.hermes.points":
      "Login and permissions with JWT||REST API documented with Swagger||Responsive design with SASS/SCSS||Relational database with PostgreSQL||Deployed on Vercel",

    "project.portfolio.desc":
      "Personal portfolio with a retro mecha look, built with Astro as a static site. It is piloted by NODUS, a mecha modeled in Blender that you can inspect in 3D with Three.js. It shows projects, skills and contact in Spanish and English, and loads fast even on modest phones.",
    "project.portfolio.points":
      "Static site with Astro and native view transitions||NODUS modeled in Blender: animated loop as AV1 video and a Three.js 3D viewer that only downloads when you ask for it||Bilingual (Spanish and English) and responsive, from a watch to a 4K screen||Lightweight: all CSS is inlined in the HTML and the home page JavaScript weighs about 12 KB||Respects reduced motion and data saver||Installed and built with Bun, deployed on GitHub Pages",

    "project.sem.desc":
      "SEM Salta is a metered parking system. People pay for parking time online. It uses MercadoPago and has an admin panel for zones, prices and users. Built for the Municipality of Salta and awarded 2nd place at the PunaTech Hackathon.",
    "project.sem.points":
      "MercadoPago integration||Admin panel||Backend with NestJS and PostgreSQL||Frontend with React, Vite and Tailwind||Deployed on Vercel",
    "project.sem.award": "2ND PLACE — PUNATECH HACKATHON",

    "contact.tag": "CONTACT_",
    "contact.line":
      "Do you have a project in mind, or do you want to talk about a job? I am available.",
    "cv.title": "DOWNLOAD CV",
    "cv.java": "Java + React",
    "cv.hint": "PDF · Spanish and English",
    "contact.ready": "OPEN TO WORK",
    "contact.email": "YOUR_EMAIL",
    "contact.message": "MESSAGE",
    "contact.emailPh": "hello@example.com",
    "contact.messagePh": "Tell me your idea...",
    "contact.send": "SEND MESSAGE",

    "a11y.skip": "Skip to content",
    "nav.brand": "Mauro Gomez, home",
    "nav.main": "Main",
    "nav.menuLabel": "MENU",
    "nav.system": "SYSTEM MENU",
    "nav.channels": "CHANNELS",
    "nav.cvShort": "CV (PDF)",
    "foot.line": "Full stack · Java + Spring Boot + SQL · React · learning Rust",
    "foot.nav": "Footer",
    "foot.navTitle": "NAVIGATION",
    "foot.home": "Home",
    "foot.about": "About me",
    "foot.skills": "Skills",
    "foot.projects": "Projects",
    "foot.contact": "Contact",
    "foot.trackers": "NO TRACKERS",
    "foot.top": "Back to top",

    "home.genre.systems": "SQL",
    "home.stat.u1": "ST PLACE",
    "home.stat.l1": "Argentina Space Hackathon",
    "home.stat.u2": "ND PLACE",
    "home.stat.l2": "PunaTech Hackathon",
    "home.stat.u3": "PROJECTS",
    "home.stat.l3": "Hackathons, work and personal",
    "home.nodus.alt": "NODUS, the sentinel mecha of this portfolio",
    "home.inspect": "INSPECT 3D",
    "home.inspect.exit": "EXIT 3D",
    "home.inspect.loading": "LOADING…",
    "home.inspect.error": "3D UNAVAILABLE",
    "home.tick.rust": "RUST · LEARNING",
    "home.tick.first": "1ST PLACE · ARGENTINA SPACE",
    "home.tick.second": "2ND PLACE · PUNATECH",
    "home.scroll": "Explore",
    "home.loadout.kicker": "Loadout",
    "home.loadout.title": "Main stack",
    "home.loadout.all": "See full arsenal",
    "home.loadout.equipped": "EQUIPPED",
    "home.feat.kicker": "Mission log",
    "home.cta.kicker": "Open channel",
    "home.cta.lead": "Tell me about your idea or what you are looking for, and let's talk.",

    "about.title.a": "Full stack",
    "about.title.b": "developer",
    "about.tabs": "Profile",
    "about.photo": "Mauro Gomez, full stack developer",
    "about.id.title": "PILOT FILE",
    "about.id.verified": "ID VERIFIED",
    "about.id.name": "NAME",
    "about.id.class": "CLASS",
    "about.id.classValue": "Full stack",
    "about.id.core": "MASTERED",
    "about.id.systems": "IN PROJECTS",
    "about.id.school": "EDUCATION",
    "about.id.langs": "LANGUAGES",
    "about.id.langsValue": "ES native · EN B1",
    "about.id.status": "STATUS",
    "about.next": "Keep exploring",
    "about.log.title": "Service record",
    "about.log.tein": "Tein: native music player in Rust",
    "about.log.ach": "1st place · Argentina Space Hackathon (Football Challenge)",
    "about.log.meet": "Work experience at No Country with MeetFlow",
    "about.log.sem": "2nd place · PunaTech Hackathon with SEM Salta",
    "about.log.school": "UPATECO graduate · Software Development degree",

    "skills.kicker": "Arsenal",
    "skills.lead": "What I master, what I have used in projects, what I am learning and what comes next.",
    "skills.go": "GO · IN PROJECTS",
    "skills.stat.learning": "learning",
    "skills.legend": "Status",

    "projects.lead": "Hackathons, work experience and personal projects: from idea to deployment.",
    "projects.stat.total": "missions",
    "projects.stat.awards": "awards",
    "projects.group.more": "MORE MISSIONS",
    "projects.group.more.sub": "Hackathons, native apps and personal projects",
    "projects.stack": "Technologies",
    "projects.crumbs": "Breadcrumb",
    "projects.file": "MISSION FILE",
    "projects.f.code": "CODE",
    "projects.f.date": "DATE",
    "projects.f.type": "TYPE",
    "projects.f.tech": "TECHNOLOGIES",
    "projects.f.site": "SITE",
    "projects.f.live": "ONLINE",
    "projects.f.repo": "SOURCE CODE",
    "projects.f.public": "PUBLIC",
    "projects.more": "More projects",
    "projects.prev": "PREVIOUS MISSION",
    "projects.next": "NEXT MISSION",
    "project.agrocentinela.badge": "HACKATHON · KIRO + AWS",
    "project.yieldvault.badge": "BUILDATHON · CASPER",
    "project.hermes.badge": "FULL STACK · JAVA",
    "project.portfolio.badge": "ASTRO · THIS SITE",

    "contact.kicker": "Contact",
    "contact.title1": "LET'S ",
    "contact.title2": "TALK",
    "contact.direct": "DIRECT EMAIL",
    "contact.copy": "Copy email",
    "contact.copied": "Copied",
    "contact.socials": "Social networks",
    "contact.form.title": "Send a message",
    "contact.min": "At least 10 characters.",
    "contact.via": "Sent with Formspree.",
  },
};

let lang: Lang = "es";

export function getLang(): Lang {
  return lang;
}

export function t(key: string): string {
  if (lang === "es") return "";
  return messages.en[key] ?? "";
}

function apply(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const value = t(key);
    if (lang === "en" && value) el.textContent = value;
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-list]").forEach((list) => {
    const key = list.dataset.i18nList;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (!value) return;
    const parts = value.split("||");
    const items = list.querySelectorAll("li");
    parts.forEach((part, index) => {
      if (items[index]) items[index].textContent = part;
    });
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (value && "placeholder" in el) (el as HTMLInputElement).placeholder = value;
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (value) el.setAttribute("aria-label", value);
  });

  root.querySelectorAll<HTMLImageElement>("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (value) el.alt = value;
  });

  root.querySelectorAll<HTMLAnchorElement>("[data-href-es][data-href-en]").forEach((el) => {
    const href = lang === "en" ? el.dataset.hrefEn : el.dataset.hrefEs;
    if (href) el.setAttribute("href", href);
  });

  document.documentElement.lang = lang === "en" ? "en" : "es";
  document.querySelectorAll<HTMLButtonElement>("[data-set-lang]").forEach((button) => {
    button.classList.toggle("is-on", button.dataset.setLang === lang);
    button.setAttribute("aria-pressed", button.dataset.setLang === lang ? "true" : "false");
  });
}

export function setLang(next: Lang) {
  if (next === lang) return;
  lang = next;
  localStorage.setItem("portfolio-lang", next);
  if (next === "es") window.location.reload();
  else apply();
}

export function installGlobals() {
  const runtime = window as Window & {
    __portfolioT?: (key: string) => string;
    __portfolioLang?: () => Lang;
  };
  runtime.__portfolioT = t;
  runtime.__portfolioLang = () => lang;
}

export function initLanguage() {
  installGlobals();
  const saved = localStorage.getItem("portfolio-lang");
  lang = saved === "en" ? "en" : "es";
  apply();

  const runtime = window as Window & {
    __langClick?: (event: Event) => void;
    __setPortfolioLang?: (next: Lang) => void;
  };
  runtime.__setPortfolioLang = setLang;
  if (runtime.__langClick) document.removeEventListener("click", runtime.__langClick);
  runtime.__langClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("[data-set-lang]");
    if (!button?.dataset.setLang) return;
    const next = button.dataset.setLang === "en" ? "en" : "es";
    runtime.__setPortfolioLang?.(next);
  };
  document.addEventListener("click", runtime.__langClick);
}

export function translateElement(el: HTMLElement, key: string) {
  el.dataset.i18n = key;
  const value = t(key);
  if (lang === "en" && value) el.textContent = value;
}
