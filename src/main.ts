import { CV_PDF_BASE64 } from './cvData';
import {
  initSmoothScroll,
  smoothScrollTo,
  smoothScrollToElement,
  stopSmoothScroll,
} from './smoothScroll';

type RouteView = 'landing' | 'academy' | 'cases' | 'cv';
type AcademyTab = 'dashboard' | 'courses' | 'projects' | 'records' | 'library';
type CasesTab = 'sql' | 'csv' | 'ops' | 'health';
type CvTab = 'summary' | 'pdf';

interface SlideItem {
  id: AcademyTab;
  src: string;
  alt: string;
  title: string;
  desc: string;
  notes: string;
  highlights: string[];
}

interface SqlCheck {
  title: string;
  detail: string;
  result: string;
}

interface CsvSampleRow {
  row: string;
  sku: string;
  outcome: 'Clean' | 'Review' | 'Duplicate';
  reason: string;
}

interface OpsLogRow {
  ref: string;
  task: string;
  owner: string;
  channel: string;
  status: 'Pending' | 'Follow-up' | 'Completed';
  nextAction: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'dashboard',
    src: './portfolio-assets/screenshots/dashboard.png',
    alt: 'MBANI Learning Studio upgraded dashboard with active streaks and multi-track progress',
    title: 'Dashboard (Upgraded)',
    desc: 'Upgraded learning hub with activity streaks and multi-track progress',
    notes: 'Recently overhauled with cloud sync, daily goals, and unified tracking across Data Science, Data Analytics, Mathematics for Data & AI, and AI Masterclass.',
    highlights: ['Cloud sync & offline state', 'Daily streak & goal tracker', '4 core study tracks'],
  },
  {
    id: 'courses',
    src: './portfolio-assets/screenshots/courses.png',
    alt: 'Upgraded desktop course catalogue with interactive lab badges',
    title: 'Course paths',
    desc: 'Expanded catalogue with SQL, Python & Math lab badges',
    notes: 'Upgraded course modules featuring structured lessons, interactive coding badges, and modular difficulty filters for targeted study.',
    highlights: ['Interactive lab badges', 'Structured path modules', 'Targeted skill levels'],
  },
  {
    id: 'projects',
    src: './portfolio-assets/screenshots/project-workspace.png',
    alt: 'Upgraded project workspace with AI tutoring assistant and quality review checks',
    title: 'Project workspace',
    desc: 'Side-by-side briefs, Just-in-Time AI tutoring & automated quality checks',
    notes: 'Newly added Just-in-Time AI briefings and automated quality review checks give learners instant feedback on data integrity, code quality, and model validation.',
    highlights: ['Just-in-Time AI tutoring assistant', 'Interactive SQL & Python editors', 'Automated quality review checks'],
  },
  {
    id: 'records',
    src: './portfolio-assets/screenshots/certificates.png',
    alt: 'Verifiable cloud-synced certificates and learning records',
    title: 'Learning records',
    desc: 'Firebase cloud-synced verifiable certificates and milestone badges',
    notes: 'Upgraded completion tracking featuring cryptographically verified certificates issued via Firebase, verifiable online, and exportable to CSV/JSON/PDF.',
    highlights: ['Cryptographic verification', 'Firebase cloud synchronization', 'Exportable audit records'],
  },
  {
    id: 'library',
    src: './portfolio-assets/screenshots/learning-library.png',
    alt: 'Upgraded offline-ready written learning library and LaTeX formulas',
    title: 'Written learning',
    desc: 'Offline-ready study library with AI briefings & LaTeX mathematical formulas',
    notes: 'Enhanced reading library featuring AI-grounded topic summaries, low-bandwidth articles, and LaTeX equations designed for rigorous data study.',
    highlights: ['AI-grounded briefing summaries', 'LaTeX mathematical formulas', 'Low-bandwidth offline mode'],
  },
];

const SQL_CHECKS: SqlCheck[] = [
  {
    title: 'Changed source data',
    detail: 'Verified row totals remain stable when order records are updated mid-period.',
    result: 'Pass',
  },
  {
    title: 'Overlapping price windows',
    detail: 'Isolated the effective-date overlap causing each order line to match 6 historical rows.',
    result: 'Fixed',
  },
  {
    title: 'Missing values',
    detail: 'Confirmed null timestamps or missing SKUs surface clearly instead of silently dropping.',
    result: 'Pass',
  },
  {
    title: 'Currency consistency',
    detail: 'Checked that joined prices respect the order currency rather than mixing units.',
    result: 'Pass',
  },
  {
    title: 'Partial offline run',
    detail: 'Verified interrupted exports do not append duplicated totals on re-run.',
    result: 'Pass',
  },
];

const CSV_ROWS: CsvSampleRow[] = [
  { row: '01', sku: 'CUR-104', outcome: 'Clean', reason: 'Whitespace trimmed; valid identifier kept' },
  { row: '02', sku: 'CUR-208', outcome: 'Clean', reason: 'Consistent casing applied; ready for import' },
  { row: '03', sku: '(blank)', outcome: 'Review', reason: 'Missing identifier — queued for manual check' },
  { row: '04', sku: 'CUR-311*', outcome: 'Review', reason: 'Conflicting identifier — kept out of clean output' },
  { row: '05', sku: 'CUR-419', outcome: 'Review', reason: 'Incomplete record — flagged with review reason' },
  { row: '06', sku: 'CUR-104', outcome: 'Duplicate', reason: 'Exact match with Row 01 — removed from output' },
];

const OPS_LOG_ROWS: OpsLogRow[] = [
  {
    ref: 'ORD-402',
    task: 'Confirm blackout fabric roll width & cut list',
    owner: 'Sales desk',
    channel: 'WhatsApp',
    status: 'Pending',
    nextAction: 'Verify shelf count before quoting delivery slot',
  },
  {
    ref: 'STK-118',
    task: 'Update eyelet ring stock count after supplier drop',
    owner: 'Stockroom',
    channel: 'Sheet',
    status: 'Follow-up',
    nextAction: 'Check packing slip discrepancy (2 boxes missing)',
  },
  {
    ref: 'ORD-399',
    task: 'Send revised invoice with updated rail length',
    owner: 'Admin',
    channel: 'Email',
    status: 'Completed',
    nextAction: 'Archived PDF receipt & logged payment ref',
  },
  {
    ref: 'CUS-084',
    task: 'Follow up on delayed courier collection notice',
    owner: 'Sales desk',
    channel: 'Phone',
    status: 'Follow-up',
    nextAction: 'Confirm driver ETA with customer by 15:00',
  },
  {
    ref: 'STK-121',
    task: 'Flag low stock on 2.4 m matte black rods',
    owner: 'Stockroom',
    channel: 'Sheet',
    status: 'Pending',
    nextAction: 'Prepare reorder line for Friday supplier run',
  },
  {
    ref: 'ORD-395',
    task: 'Close completed installation & record feedback',
    owner: 'Admin',
    channel: 'Phone',
    status: 'Completed',
    nextAction: 'Marked fulfilled in daily tracking log',
  },
];

const SQL_BEFORE_SNIPPET = `-- Before repair: unbounded effective-date join multiplies rows (100 -> 600)
SELECT
  o.order_line_id,
  o.sku,
  o.order_date,
  p.unit_price,
  p.currency
FROM order_lines AS o
LEFT JOIN price_history AS p
  ON p.sku = o.sku
  AND o.order_date >= p.effective_from; -- missing upper bound matches all prior rows`;

const SQL_AFTER_SNIPPET = `-- After repair: half-open window + deterministic latest pick (100 -> 100)
WITH matched AS (
  SELECT
    o.order_line_id,
    o.sku,
    o.order_date,
    p.unit_price,
    p.currency,
    ROW_NUMBER() OVER (
      PARTITION BY o.order_line_id
      ORDER BY p.effective_from DESC
    ) AS rn
  FROM order_lines AS o
  LEFT JOIN price_history AS p
    ON p.sku = o.sku
    AND p.currency = o.currency
    AND o.order_date >= p.effective_from
    AND (p.effective_to IS NULL OR o.order_date < p.effective_to)
)
SELECT order_line_id, sku, order_date, unit_price, currency
FROM matched
WHERE rn = 1;`;

const PYTHON_CSV_SNIPPET = `import csv

def clean_and_route(rows):
    seen_skus, clean, review, duplicates = set(), [], [], []
    for idx, raw in enumerate(rows, start=1):
        sku = (raw.get("sku") or "").strip().upper()
        if not sku:
            review.append((idx, "(blank)", "Missing identifier"))
        elif "*" in sku or not sku.replace("-", "").isalnum():
            review.append((idx, sku, "Conflicting identifier"))
        elif raw.get("incomplete") == "true":
            review.append((idx, sku, "Incomplete record"))
        elif sku in seen_skus:
            duplicates.append((idx, sku, "Exact match — removed"))
        else:
            seen_skus.add(sku)
            clean.append((idx, sku, "Normalized & ready for import"))
    return clean, review, duplicates`;

interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  desc: string;
}

const WEBSITE_GALLERY: LightboxItem[] = [
  {
    src: './portfolio-assets/screenshots/maison-sillage.png',
    alt: 'Maison Sillage live perfume website hero showing Noir Obsidienne and La Nuit Arctique bottles',
    title: 'Maison Sillage — Storefront Hero (1/3)',
    desc: 'Live capture of the deployed editorial fragrance storefront hero',
  },
  {
    src: './portfolio-assets/screenshots/maison-sillage-offer.png',
    alt: 'Maison Sillage signature duo offer with USD/ZAR currency toggle, olfactory notes, size selectors, and Add Both bundle button',
    title: 'Maison Sillage — Duo Offer & Sizes (2/3)',
    desc: 'Same website: signature pair offer with USD/ZAR toggle, scent notes, bottle sizes & bundle pricing',
  },
  {
    src: './portfolio-assets/screenshots/maison-sillage-collection.png',
    alt: 'Maison Sillage filterable perfume collection grid with category filters and note search bar',
    title: 'Maison Sillage — Collection & Search (3/3)',
    desc: 'Same website: complete fragrance catalogue with scent-family filters and live note search',
  },
  {
    src: './assets/aistudio/image_025ce216.png',
    alt: 'Kiln & Loom architectural beds storefront landing page with USD/ZAR currency switch and featured beds',
    title: 'Kiln & Loom — Storefront Homepage (1/3)',
    desc: 'Architectural beds, sofas & bedding landing page with USD/ZAR switch',
  },
  {
    src: './assets/aistudio/image_44389b2a.png',
    alt: 'Kiln & Loom Kyoto Mortise Joinery Bed configurator modal with finish, size, and build options',
    title: 'Kiln & Loom — Bed Configurator (2/3)',
    desc: 'Same website: interactive Kyoto Mortise Joinery Bed option configurator',
  },
  {
    src: './assets/aistudio/image_47eb1a7b.png',
    alt: 'Kiln & Loom 3D Room Visualizer showing the Modern Countryside bedroom scene with rotation, finish, and bundle controls',
    title: 'Kiln & Loom — 3D Room Visualizer (3/3)',
    desc: 'Same website: interactive 3D room staging with finishes, rotation, walkway check & bundle checkout',
  },
];

const EMAIL_ADDRESS = 'muhammadokouya@gmail.com';
const STORAGE_MOTION = 'mbani.motion.v1';

let activeSlide = 0;
let activeMaisonScreen = 0;
let activeKilnScreen = 0;
let lightboxMode: 'academy' | 'websites' = 'academy';
let lightboxWebIndex = 0;
let isPlaying = false;
let playTimer: number | null = null;
let currentRoute: RouteView = 'landing';
let academyTab: AcademyTab = 'dashboard';
let casesTab: CasesTab = 'sql';
let cvTab: CvTab = 'summary';
let sqlMode: 'before' | 'after' = 'before';
let csvFilter: 'All' | 'Clean' | 'Review' | 'Duplicate' = 'All';
let showCsvCode = false;
let opsFilter: 'All' | 'Pending' | 'Follow-up' | 'Completed' = 'All';
let toastTimer: number | null = null;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function showToast(msg: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 2400);
}

function copyEmail(): void {
  const finish = () => showToast(`Copied ${EMAIL_ADDRESS}`);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(EMAIL_ADDRESS).then(finish).catch(() => {
      fallbackCopy(EMAIL_ADDRESS);
      finish();
    });
  } else {
    fallbackCopy(EMAIL_ADDRESS);
    finish();
  }
}

function fallbackCopy(value: string): void {
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {
    // ignore copy fallback errors
  }
  ta.remove();
}

function bindCopyEmailButtons(root: ParentNode = document): void {
  root.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
    if (btn.dataset.copyBound === '1') return;
    btn.dataset.copyBound = '1';
    btn.addEventListener('click', copyEmail);
  });
}

function exportCsvFile(filename: string, content: string, toastMsg: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(toastMsg);
}

/* Motion Governance (mbani-landing syncMotion pattern) */
function isMotionEnabled(): boolean {
  return document.documentElement.getAttribute('data-motion') !== 'off';
}

function syncMotion(): void {
  const enabled = isMotionEnabled();
  const btn = document.getElementById('motionToggleBtn');
  const label = document.getElementById('motionToggleLabel');
  if (btn) btn.setAttribute('aria-pressed', String(enabled));
  if (label) label.textContent = enabled ? 'Motion on' : 'Motion off';
  if (!enabled) {
    stopSmoothScroll();
    if (isPlaying) setPlaying(false);
  }
}

function toggleMotion(): void {
  const next = isMotionEnabled() ? 'off' : 'on';
  document.documentElement.setAttribute('data-motion', next);
  try {
    localStorage.setItem(STORAGE_MOTION, next);
  } catch {
    // ignore storage errors
  }
  syncMotion();
}

/* Landing Gallery Slides */
function showSlide(index: number): void {
  const clamped = ((index % SLIDES.length) + SLIDES.length) % SLIDES.length;
  activeSlide = clamped;
  const s = SLIDES[clamped];

  const img = document.getElementById('activeSlideImg') as HTMLImageElement | null;
  const title = document.getElementById('activeSlideTitle');
  const desc = document.getElementById('activeSlideDesc');
  const bar = document.getElementById('galleryProgressBar');

  if (img) {
    img.src = s.src;
    img.alt = s.alt;
  }
  if (title) title.textContent = s.title;
  if (desc) desc.textContent = s.desc;
  if (bar) bar.style.transform = `scaleX(${(clamped + 1) / SLIDES.length})`;

  document.querySelectorAll<HTMLButtonElement>('[data-slide-target]').forEach((el) => {
    const active = Number(el.dataset.slideTarget) === clamped;
    el.classList.toggle('is-active', active);
    if (el.getAttribute('role') === 'tab') {
      el.setAttribute('aria-selected', String(active));
    }
  });

  if (document.getElementById('lightbox')?.classList.contains('is-open')) {
    syncLightbox();
  }
}

function stopTour(): void {
  isPlaying = false;
  if (playTimer !== null) {
    window.clearInterval(playTimer);
    playTimer = null;
  }
  const btn = document.getElementById('slidePlayBtn');
  const playUse = document.getElementById('playUse');
  const pauseUse = document.getElementById('pauseUse');
  if (btn) {
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Play walkthrough');
  }
  if (playUse) playUse.style.display = 'block';
  if (pauseUse) pauseUse.style.display = 'none';
}

function setPlaying(next: boolean): void {
  if (!next) {
    stopTour();
    return;
  }
  isPlaying = true;
  const btn = document.getElementById('slidePlayBtn');
  const playUse = document.getElementById('playUse');
  const pauseUse = document.getElementById('pauseUse');
  if (btn) {
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Pause walkthrough');
  }
  if (playUse) playUse.style.display = 'none';
  if (pauseUse) pauseUse.style.display = 'block';
  playTimer = window.setInterval(() => showSlide(activeSlide + 1), 3400);
}

/* Lightbox */
function syncLightbox(): void {
  const list: LightboxItem[] = lightboxMode === 'websites' ? WEBSITE_GALLERY : SLIDES;
  const idx = lightboxMode === 'websites' ? lightboxWebIndex : activeSlide;
  const item = list[idx];
  const img = document.getElementById('lightboxImg') as HTMLImageElement | null;
  const title = document.getElementById('lightboxTitle');
  const counter = document.getElementById('lightboxCounter');
  if (img && item) {
    img.src = item.src;
    img.alt = item.alt;
  }
  if (title && item) title.textContent = `${item.title} — ${item.desc}`;
  if (counter) counter.textContent = `${idx + 1} / ${list.length}`;
}

function openLightbox(index?: number): void {
  lightboxMode = 'academy';
  if (typeof index === 'number') activeSlide = index;
  stopTour();
  syncLightbox();
  document.getElementById('lightbox')?.classList.add('is-open');
  document.body.classList.add('modal-open');
}

function openWebsiteLightbox(index: number): void {
  lightboxMode = 'websites';
  lightboxWebIndex = ((index % WEBSITE_GALLERY.length) + WEBSITE_GALLERY.length) % WEBSITE_GALLERY.length;
  stopTour();
  syncLightbox();
  document.getElementById('lightbox')?.classList.add('is-open');
  document.body.classList.add('modal-open');
}

function stepLightbox(delta: number): void {
  if (lightboxMode === 'websites') {
    lightboxWebIndex = (lightboxWebIndex + delta + WEBSITE_GALLERY.length) % WEBSITE_GALLERY.length;
    syncLightbox();
  } else {
    showSlide(activeSlide + delta);
  }
}

function setMaisonScreen(screenIdx: number): void {
  activeMaisonScreen = Math.max(0, Math.min(2, screenIdx));
  const item = WEBSITE_GALLERY[activeMaisonScreen];
  const img = document.getElementById('maisonActiveImg') as HTMLImageElement | null;
  const caption = document.getElementById('maisonCaption');
  const shotBtn = document.getElementById('maisonMainShotBtn');
  const zoomBtn = document.getElementById('maisonZoomBtn');
  const footerZoomBtn = document.getElementById('maisonFooterZoomBtn');

  const captions = [
    'Live hero capture featuring Noir Obsidienne and La Nuit Arctique with editorial navigation',
    'Same website — signature duo offer with USD/ZAR toggle, olfactory notes, bottle sizes, and Add Both bundle',
    'Same website — filterable fragrance catalogue by scent family with live note search and wishlist controls',
  ];

  if (img && item) {
    img.src = item.src;
    img.alt = item.alt;
  }
  if (caption) {
    caption.textContent = captions[activeMaisonScreen];
  }
  const galleryIdx = String(activeMaisonScreen);
  if (shotBtn) shotBtn.dataset.webLightbox = galleryIdx;
  if (zoomBtn) zoomBtn.dataset.webLightbox = galleryIdx;
  if (footerZoomBtn) footerZoomBtn.dataset.webLightbox = galleryIdx;

  document.querySelectorAll<HTMLButtonElement>('[data-maison-screen]').forEach((btn) => {
    const active = Number(btn.dataset.maisonScreen) === activeMaisonScreen;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function setKilnScreen(screenIdx: number): void {
  activeKilnScreen = Math.max(0, Math.min(2, screenIdx));
  const item = WEBSITE_GALLERY[activeKilnScreen + 3];
  const img = document.getElementById('kilnActiveImg') as HTMLImageElement | null;
  const caption = document.getElementById('kilnCaption');
  const shotBtn = document.getElementById('kilnMainShotBtn');
  const zoomBtn = document.getElementById('kilnZoomBtn');
  const footerZoomBtn = document.getElementById('kilnFooterZoomBtn');

  const captions = [
    'Storefront homepage with featured bed cards, USD/ZAR currency switch, and 3D Room Studio entry',
    'Same website — Kyoto Mortise Joinery Bed configurator with finish, dimensions, build options, and live pricing',
    'Same website — 3D room visualizer with item rotation, finish swatches, walkway clearance, and Buy Entire Room bundle',
  ];

  if (img && item) {
    img.src = item.src;
    img.alt = item.alt;
  }
  if (caption) {
    caption.textContent = captions[activeKilnScreen];
  }
  const galleryIdx = String(activeKilnScreen + 3);
  if (shotBtn) shotBtn.dataset.webLightbox = galleryIdx;
  if (zoomBtn) zoomBtn.dataset.webLightbox = galleryIdx;
  if (footerZoomBtn) footerZoomBtn.dataset.webLightbox = galleryIdx;

  document.querySelectorAll<HTMLButtonElement>('[data-kiln-screen]').forEach((btn) => {
    const active = Number(btn.dataset.kilnScreen) === activeKilnScreen;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function closeLightbox(): void {
  document.getElementById('lightbox')?.classList.remove('is-open');
  document.body.classList.remove('modal-open');
}

/* Scroll-linked Story Progress */
function updateStoryProgress(stepNum: number): void {
  const clamped = Math.max(1, Math.min(4, stepNum));
  document.querySelectorAll<HTMLElement>('.story-row').forEach((row) => {
    row.classList.toggle('is-active', Number(row.dataset.storyStep) === clamped);
  });
  const fill = document.getElementById('storyTrackFill');
  const meta = document.getElementById('storyProgressMeta');
  if (fill) fill.style.transform = `scaleY(${clamped / 4})`;
  if (meta) meta.textContent = `Step ${clamped} of 4`;
}

const ACADEMY_LANDING_URL = 'https://officialknighttv.github.io/Mbani-academy-landing-page/';

/* Render Academy Studio App Shell (#academy/...) */
function renderAcademy(): void {
  const container = document.getElementById('academyMain');
  if (!container) return;

  const idx = Math.max(0, SLIDES.findIndex((s) => s.id === academyTab));
  const slide = SLIDES[idx];

  document.querySelectorAll<HTMLButtonElement>('#academyNav [data-academy-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.academyTab === academyTab);
  });

  container.innerHTML = `
    <header class="app-head">
      <div>
        <p class="kicker" style="margin-bottom:8px;">MBANI Academy Learning Studio · Upgraded production release</p>
        <h1>${slide.title}</h1>
        <p>${slide.notes}</p>
      </div>
      <div class="band-head-actions">
        <a
          class="btn btn-primary btn-sm"
          href="${ACADEMY_LANDING_URL}"
          target="_blank"
          rel="noopener noreferrer"
        >Visit landing page ↗</a>
        <button class="btn btn-secondary btn-sm" type="button" id="academyZoomBtn">Open full size ↗</button>
        <a
          class="btn btn-secondary btn-sm"
          href="mailto:${EMAIL_ADDRESS}?subject=Access%20request%3A%20MBANI%20Academy%20Studio%20repository&amp;body=Hi%20Merveille%2C%0A%0AI%20would%20like%20to%20request%20access%20to%20the%20private%20MBANI%20Academy%20Learning%20Studio%20repository.%0A%0AName%2FOrganisation%3A%20"
        >Request repo access ↗</a>
      </div>
    </header>

    <section class="panel-card" style="padding:14px;">
      <button class="shot-btn" type="button" id="academyShotBtn" aria-label="Open ${slide.title} full size">
        <img src="${slide.src}" alt="${slide.alt}" />
      </button>
      <div class="shot-caption" style="margin-top:12px;padding-inline:4px;">
        <div>
          <strong>${slide.title}</strong>
          <span>${slide.desc}</span>
        </div>
        <span style="font-family:var(--font-mono);font-size:11px;color:var(--dim);">Live site capture</span>
      </div>
    </section>

    <div class="kpi-strip">
      ${slide.highlights
        .map(
          (item, i) => `
        <div class="kpi-box">
          <small style="margin-top:0;font-family:var(--font-mono);font-size:11px;color:var(--dim);">0${i + 1}</small>
          <strong style="font-size:15px;font-family:var(--font-display);margin-top:6px;">${item}</strong>
        </div>`
        )
        .join('')}
    </div>

    <p class="availability" style="margin-top:0;">
      Access MBANI Academy through its
      <a href="${ACADEMY_LANDING_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--text);text-decoration:underline;text-underline-offset:3px;">official landing page ↗</a>.
      Upgraded with cloud sync and offline support; mobile build in internal testing. The source
      repository is private — email
      <a href="mailto:${EMAIL_ADDRESS}?subject=Access%20request%3A%20MBANI%20Academy%20Studio%20repository" style="color:var(--text);text-decoration:underline;text-underline-offset:3px;">${EMAIL_ADDRESS}</a>
      to request access. My role: frame the learning and product needs, orchestrate AI-assisted
      implementation, and review changes.
    </p>
  `;

  document.getElementById('academyZoomBtn')?.addEventListener('click', () => openLightbox(idx));
  document.getElementById('academyShotBtn')?.addEventListener('click', () => openLightbox(idx));
}

/* Render Verification Lab App Shell (#cases/...) */
function drawHealthGraph(): string {
  const points = [
    { label: 'Source', val: 100, x: 70, y: 185 },
    { label: 'Join bug', val: 600, x: 255, y: 38 },
    { label: 'Re-run', val: 600, x: 420, y: 38 },
    { label: 'Fixed join', val: 100, x: 590, y: 185 },
    { label: 'Verified', val: 100, x: 750, y: 185 },
  ];
  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const area = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map((p) => `L ${p.x} ${p.y}`).join(' ') + ` L ${points[points.length - 1].x} 215 L ${points[0].x} 215 Z`;

  return `
    <div class="health-chart-wrap">
      <svg class="health-svg" viewBox="0 0 820 255" role="img" aria-label="Row count anomaly graph dropping from 600 multiplied rows back to 100 verified order lines">
        <defs>
          <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f5f5f5" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#f5f5f5" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Hairline horizontal grid -->
        <line x1="46" y1="38" x2="786" y2="38" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4" />
        <line x1="46" y1="112" x2="786" y2="112" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4" />
        <line x1="46" y1="185" x2="786" y2="185" stroke="rgba(255,255,255,0.12)" />
        <line x1="46" y1="215" x2="786" y2="215" stroke="rgba(255,255,255,0.14)" />

        <text x="38" y="42" text-anchor="end" fill="#9e9ea6" font-family="JetBrains Mono, monospace" font-size="11">600</text>
        <text x="38" y="116" text-anchor="end" fill="#9e9ea6" font-family="JetBrains Mono, monospace" font-size="11">350</text>
        <text x="38" y="189" text-anchor="end" fill="#9e9ea6" font-family="JetBrains Mono, monospace" font-size="11">100</text>

        <path d="${area}" fill="url(#healthFill)" />
        <polyline class="health-line-anim" points="${polyline}" fill="none" stroke="#f5f5f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />

        ${points
          .map(
            (p) => `
          <g>
            <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#0e0e0e" stroke="#f5f5f5" stroke-width="2" />
            <text x="${p.x}" y="${p.y - 12}" text-anchor="middle" fill="#f5f5f5" font-family="JetBrains Mono, monospace" font-size="11">${p.val}</text>
            <text x="${p.x}" y="238" text-anchor="middle" fill="#9e9ea6" font-family="DM Sans, sans-serif" font-size="12">${p.label}</text>
          </g>`
          )
          .join('')}
      </svg>
    </div>
  `;
}

function renderCases(): void {
  const container = document.getElementById('casesMain');
  if (!container) return;

  document.querySelectorAll<HTMLButtonElement>('#casesNav [data-cases-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.casesTab === casesTab);
  });

  if (casesTab === 'sql') {
    const isBefore = sqlMode === 'before';
    container.innerHTML = `
      <header class="app-head">
        <div>
          <p class="kicker" style="margin-bottom:8px;">Data investigation · Practice case</p>
          <h1>Why did 100 order lines become 600 rows?</h1>
          <p>
            A historical-price SQL join matched overlapping price windows and multiplied source
            rows. Toggle below to compare the broken result against the verified repair.
          </p>
        </div>
        <div class="seg-bar" role="group" aria-label="Join state">
          <button class="seg-btn ${isBefore ? 'is-active' : ''}" type="button" data-sql-mode="before">Before repair (600)</button>
          <button class="seg-btn ${!isBefore ? 'is-active' : ''}" type="button" data-sql-mode="after">After repair (100)</button>
        </div>
      </header>

      <div class="kpi-strip">
        <div class="kpi-box">
          <strong>100</strong>
          <small>source order lines</small>
        </div>
        <div class="kpi-box">
          <strong>${isBefore ? '600' : '100'}</strong>
          <small>${isBefore ? 'returned rows (6× fan-out)' : 'returned rows (1:1 match)'}</small>
        </div>
        <div class="kpi-box">
          <strong>${isBefore ? 'Overlap' : '5 / 5'}</strong>
          <small>${isBefore ? 'unbounded date join' : 'edge-case checks verified'}</small>
        </div>
      </div>

      <section class="steps-grid" aria-label="Investigation summary">
        <div class="step-card">
          <span class="step-card-label">01 · Problem</span>
          <strong>6× inflated row count</strong>
          <p>100 order lines expanded to 600 rows when joined against historical prices.</p>
        </div>
        <div class="step-card">
          <span class="step-card-label">02 · Cause</span>
          <strong>Unbounded date window</strong>
          <p>Missing upper date bound &amp; currency guard matched multiple prior records per SKU.</p>
        </div>
        <div class="step-card">
          <span class="step-card-label">03 · Fix</span>
          <strong>Bounded 1:1 join</strong>
          <p>Added half-open effective dates, currency match, and ROW_NUMBER() = 1 tie-break.</p>
        </div>
        <div class="step-card">
          <span class="step-card-label">04 · Check</span>
          <strong>5 edge cases verified</strong>
          <p>Re-checked changed rows, overlaps, nulls, mixed currencies, and partial re-runs.</p>
        </div>
      </section>

      <section class="code-panel" aria-label="SQL query comparison">
        <div class="code-panel-head">
          <strong>${isBefore ? 'before_join.sql' : 'after_join_fixed.sql'}</strong>
          <span>${isBefore ? 'Returns 600 rows · fan-out defect' : 'Returns 100 rows · 1:1 verified'}</span>
        </div>
        <pre class="code-block"><code>${escapeHtml(isBefore ? SQL_BEFORE_SNIPPET : SQL_AFTER_SNIPPET)}</code></pre>
      </section>

      <section class="panel-card">
        <p class="kicker" style="margin-bottom:12px;">Verification checks</p>
        <div class="check-list">
          ${SQL_CHECKS.map(
            (c) => `
            <div class="check-item">
              <span class="check-mark"><svg class="icon icon--sm"><use href="#i-check" /></svg></span>
              <div>
                <strong>${c.title}</strong>
                <small>${c.detail}</small>
              </div>
              <span class="check-status">${c.result}</span>
            </div>`
          ).join('')}
        </div>
      </section>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-sql-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sqlMode = btn.dataset.sqlMode === 'after' ? 'after' : 'before';
        renderCases();
      });
    });
  } else if (casesTab === 'csv') {
    const filtered = csvFilter === 'All' ? CSV_ROWS : CSV_ROWS.filter((r) => r.outcome === csvFilter);
    container.innerHTML = `
      <header class="app-head">
        <div>
          <p class="kicker" style="margin-bottom:8px;">Data cleaning · Practice sample</p>
          <h1>CSV cleanup with a review queue</h1>
          <p>
            A Python workflow cleans safe formatting issues, removes exact duplicates, and routes
            missing or conflicting IDs to a review file with an explicit reason.
          </p>
        </div>
        <div class="band-head-actions">
          <button class="btn btn-secondary btn-sm" type="button" id="toggleCsvCodeBtn">
            ${showCsvCode ? 'Hide Python logic' : 'Show Python logic'}
          </button>
          <button class="btn btn-primary btn-sm" type="button" id="exportCsvBtn">Export CSV ↓</button>
        </div>
      </header>

      <div class="kpi-strip">
        <div class="kpi-box"><strong>2</strong><small>clean rows</small></div>
        <div class="kpi-box"><strong>3</strong><small>review rows</small></div>
        <div class="kpi-box"><strong>1</strong><small>duplicate removed</small></div>
      </div>

      ${
        showCsvCode
          ? `
      <section class="code-panel" aria-label="Python CSV cleanup logic">
        <div class="code-panel-head">
          <strong>clean_and_route.py</strong>
          <span>Deterministic trim · dedupe · review queue</span>
        </div>
        <pre class="code-block"><code>${escapeHtml(PYTHON_CSV_SNIPPET)}</code></pre>
      </section>`
          : ''
      }

      <section class="panel-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div class="seg-bar" role="group" aria-label="Filter CSV outcome">
            <button class="seg-btn ${csvFilter === 'All' ? 'is-active' : ''}" type="button" data-csv-filter="All">All (6)</button>
            <button class="seg-btn ${csvFilter === 'Clean' ? 'is-active' : ''}" type="button" data-csv-filter="Clean">Clean (2)</button>
            <button class="seg-btn ${csvFilter === 'Review' ? 'is-active' : ''}" type="button" data-csv-filter="Review">Review (3)</button>
            <button class="seg-btn ${csvFilter === 'Duplicate' ? 'is-active' : ''}" type="button" data-csv-filter="Duplicate">Duplicate (1)</button>
          </div>
          <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--dim);">2 + 3 + 1 = 6 rows accounted for</span>
        </div>

        <div class="table-scroll">
          <table class="data-table" aria-label="CSV reconciliation outcome">
            <thead>
              <tr><th>Row</th><th>Identifier</th><th>Outcome</th><th>Reason</th></tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  (r) => `
                <tr>
                  <td class="mono">${r.row}</td>
                  <td class="mono">${r.sku}</td>
                  <td class="mono">${r.outcome}</td>
                  <td>${r.reason}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-csv-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        csvFilter = (btn.dataset.csvFilter as typeof csvFilter) || 'All';
        renderCases();
      });
    });

    document.getElementById('toggleCsvCodeBtn')?.addEventListener('click', () => {
      showCsvCode = !showCsvCode;
      renderCases();
    });

    document.getElementById('exportCsvBtn')?.addEventListener('click', () => {
      const header = 'row,identifier,outcome,reason\n';
      const body = CSV_ROWS.map((r) => `${r.row},"${r.sku}",${r.outcome},"${r.reason}"`).join('\n');
      exportCsvFile('mbani-csv-reconciliation-sample.csv', header + body, 'Exported CSV reconciliation sample');
    });
  } else if (casesTab === 'ops') {
    const filtered = opsFilter === 'All' ? OPS_LOG_ROWS : OPS_LOG_ROWS.filter((r) => r.status === opsFilter);
    const pendingCount = OPS_LOG_ROWS.filter((r) => r.status === 'Pending').length;
    const followUpCount = OPS_LOG_ROWS.filter((r) => r.status === 'Follow-up').length;
    const completedCount = OPS_LOG_ROWS.filter((r) => r.status === 'Completed').length;

    container.innerHTML = `
      <header class="app-head">
        <div>
          <p class="kicker" style="margin-bottom:8px;">Operations · Daily tracking template</p>
          <h1>Daily Order &amp; Stock Follow-Up Sheet</h1>
          <p>
            An illustrative Excel / Google Sheets-style handover log showing how I keep daily
            orders, supplier checks, and customer follow-ups organized for the next shift.
          </p>
        </div>
        <button class="btn btn-primary btn-sm" type="button" id="exportOpsCsvBtn">Export CSV ↓</button>
      </header>

      <div class="kpi-strip">
        <div class="kpi-box"><strong>${pendingCount}</strong><small>pending actions</small></div>
        <div class="kpi-box"><strong>${followUpCount}</strong><small>follow-ups open</small></div>
        <div class="kpi-box"><strong>${completedCount}</strong><small>completed &amp; archived</small></div>
      </div>

      <section class="panel-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div class="seg-bar" role="group" aria-label="Filter operations log status">
            <button class="seg-btn ${opsFilter === 'All' ? 'is-active' : ''}" type="button" data-ops-filter="All">All (${OPS_LOG_ROWS.length})</button>
            <button class="seg-btn ${opsFilter === 'Pending' ? 'is-active' : ''}" type="button" data-ops-filter="Pending">Pending (${pendingCount})</button>
            <button class="seg-btn ${opsFilter === 'Follow-up' ? 'is-active' : ''}" type="button" data-ops-filter="Follow-up">Follow-up (${followUpCount})</button>
            <button class="seg-btn ${opsFilter === 'Completed' ? 'is-active' : ''}" type="button" data-ops-filter="Completed">Completed (${completedCount})</button>
          </div>
          <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--dim);">Illustrative sample · spreadsheet-ready CSV</span>
        </div>

        <div class="table-scroll">
          <table class="data-table" aria-label="Daily operations and stock follow-up log">
            <thead>
              <tr><th>Ref</th><th>Task / Item</th><th>Owner</th><th>Channel</th><th>Status</th><th>Next Action</th></tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  (r) => `
                <tr>
                  <td class="mono">${r.ref}</td>
                  <td>${r.task}</td>
                  <td>${r.owner}</td>
                  <td class="mono">${r.channel}</td>
                  <td class="mono">${r.status}</td>
                  <td>${r.nextAction}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-ops-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        opsFilter = (btn.dataset.opsFilter as typeof opsFilter) || 'All';
        renderCases();
      });
    });

    document.getElementById('exportOpsCsvBtn')?.addEventListener('click', () => {
      const header = 'ref,task,owner,channel,status,next_action\n';
      const body = OPS_LOG_ROWS.map(
        (r) => `${r.ref},"${r.task}","${r.owner}",${r.channel},${r.status},"${r.nextAction}"`
      ).join('\n');
      exportCsvFile('mbani-operations-log-sample.csv', header + body, 'Exported Operations Log CSV');
    });
  } else {
    container.innerHTML = `
      <header class="app-head">
        <div>
          <p class="kicker" style="margin-bottom:8px;">Verification Lab · Data integrity</p>
          <h1>Row integrity across investigation</h1>
          <p>
            Visualizing the SQL join row count from initial order lines (100), through the
            overlapping-date fan-out (600), back to the verified 1:1 output (100).
          </p>
        </div>
        <button class="btn btn-secondary btn-sm" type="button" id="replayGraphBtn">Replay check</button>
      </header>

      <section class="panel-card">
        ${drawHealthGraph()}
      </section>

      <div class="kpi-strip">
        <div class="kpi-box"><strong>100</strong><small>expected baseline rows</small></div>
        <div class="kpi-box"><strong>6×</strong><small>peak multiplication caught</small></div>
        <div class="kpi-box"><strong>100%</strong><small>rows reconciled after fix</small></div>
      </div>
    `;

    document.getElementById('replayGraphBtn')?.addEventListener('click', () => renderCases());
  }
}

const CV_PDF_PATH = './portfolio-assets/Merveille_Okouya_Mbani_CV.pdf';
const CV_PREVIEW_IMG = './portfolio-assets/cv-preview.png';
const WHATSAPP_URL = 'https://api.whatsapp.com/message/KRYKB54XLMRWL1?autoload=1&app_absent=0';
const KAGGLE_IRIS_URL = 'https://www.kaggle.com/code/merveillembani/mbani-iris-reproducible-model-practice';
const KAGGLE_RF_URL = 'https://www.kaggle.com/code/merveillembani/exercise-random-forests';

function buildCvPdfBlob(): Blob {
  const binary = atob(CV_PDF_BASE64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

function downloadCvPdf(): void {
  const blob = buildCvPdfBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Merveille_Okouya_Mbani_CV.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Downloaded Merveille_Okouya_Mbani_CV.pdf');
}

function bindDownloadCvButtons(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('[data-download-cv]').forEach((link) => {
    if (link.dataset.cvBound === '1') return;
    link.dataset.cvBound = '1';
    link.addEventListener('click', (e) => {
      e.preventDefault();
      downloadCvPdf();
    });
  });
}

function renderCv(): void {
  const container = document.getElementById('cvMain');
  if (!container) return;

  document.querySelectorAll<HTMLButtonElement>('#cvNav [data-cv-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.cvTab === cvTab);
  });

  if (cvTab === 'pdf') {
    container.innerHTML = `
      <header class="app-head">
        <div>
          <p class="kicker" style="margin-bottom:8px;">Curriculum Vitae · Original PDF (Page 1 of 1)</p>
          <h1>Merveille Okouya Mbani — CV</h1>
          <p>Cape Town, South Africa · Available immediately · On-site / Hybrid / Remote · 070 585 2016 · ${EMAIL_ADDRESS}</p>
        </div>
        <div class="band-head-actions">
          <a class="btn btn-secondary btn-sm" href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
          <button class="btn btn-secondary btn-sm" type="button" data-copy-email>Copy email</button>
          <a class="btn btn-secondary btn-sm" href="${CV_PDF_PATH}" target="_blank" rel="noopener">Open PDF ↗</a>
          <a class="btn btn-primary btn-sm" href="${CV_PDF_PATH}" download="Merveille_Okouya_Mbani_CV.pdf" data-download-cv>Download PDF ↓</a>
        </div>
      </header>
      <div class="cv-page-shell" aria-label="Rendered preview of Merveille Okouya Mbani CV PDF">
        <img
          class="cv-page-img"
          src="${CV_PREVIEW_IMG}"
          alt="Merveille Okouya Mbani CV — Operations, Administration, Digital Support (Page 1 of 1)"
        />
      </div>
      <p class="availability" style="margin-top:0;">
        High-resolution preview of page 1 of 1 from the original CV PDF. Use
        <a href="${CV_PDF_PATH}" download="Merveille_Okouya_Mbani_CV.pdf" data-download-cv style="color:var(--text);font-weight:600;">Download PDF ↓</a>
        for the original ATS-readable PDF file.
      </p>
    `;
    bindCopyEmailButtons(container);
    bindDownloadCvButtons(container);
    return;
  }

  container.innerHTML = `
    <header class="app-head">
      <div>
        <p class="kicker" style="margin-bottom:8px;">Operations · Administration · Digital Support</p>
        <h1>Merveille Okouya Mbani</h1>
        <p>Cape Town, South Africa · Available immediately · On-site / Hybrid / Remote · 070 585 2016 · ${EMAIL_ADDRESS}</p>
      </div>
      <div class="band-head-actions">
        <a class="btn btn-secondary btn-sm" href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        <button class="btn btn-secondary btn-sm" type="button" data-copy-email>Copy email</button>
        <button class="btn btn-secondary btn-sm" type="button" id="switchToPdfBtn">Preview PDF</button>
        <a class="btn btn-primary btn-sm" href="${CV_PDF_PATH}" download="Merveille_Okouya_Mbani_CV.pdf" data-download-cv>Download CV (PDF) ↓</a>
      </div>
    </header>

    <section class="panel-card">
      <p class="cv-group-label">Professional summary</p>
      <p style="font-size:14.5px;line-height:1.65;color:var(--muted);max-width:68ch;">
        Organised and adaptable professional with practical experience in retail operations,
        customer service, order processing, record-keeping and IT support. Skilled in
        coordinating daily tasks, communicating clearly, resolving problems and maintaining
        accurate information. Comfortable working independently, learning new systems and using
        digital tools to support efficient, reliable work.
      </p>
    </section>

    <div class="exp-grid" style="margin-top:0;">
      <article class="exp-card">
        <div class="exp-card-head">
          <h3>Salesperson / Manager</h3>
          <span class="exp-dates">2022 – 2025</span>
        </div>
        <p>Muhammad’s Curtains</p>
        <ul class="exp-bullets">
          <li>Coordinated daily retail operations, customer enquiries, order processing and stock information.</li>
          <li>Maintained organised business records and supported team coordination and operational decisions.</li>
          <li>Clarified product and order details, addressed customer issues and followed through on requests.</li>
        </ul>
      </article>
      <article class="exp-card">
        <div class="exp-card-head">
          <h3>Volunteer IT Specialist</h3>
          <span class="exp-dates">2020 – 2021</span>
        </div>
        <p>Greenview College</p>
        <ul class="exp-bullets">
          <li>Provided hardware, software and connectivity troubleshooting for staff and students.</li>
          <li>Investigated support requests, explained practical fixes and documented recurring issues and solutions.</li>
        </ul>
      </article>
    </div>

    <div class="cv-dossier" style="margin-top:0;">
      <div class="cv-dossier-body">
        <div>
          <p class="cv-group-label">Core skills</p>
          <div class="cv-kv-list">
            <div class="cv-kv-item"><strong>Operations &amp; administration</strong><span>Order processing, stock records, task follow-up, information organisation, daily business support</span></div>
            <div class="cv-kv-item"><strong>Customer &amp; team support</strong><span>Customer enquiries, issue resolution, clear communication, team coordination</span></div>
            <div class="cv-kv-item"><strong>Digital &amp; technical</strong><span>Microsoft Excel, Google Sheets, IT troubleshooting, online research, technical documentation</span></div>
            <div class="cv-kv-item"><strong>Additional capabilities</strong><span>AI-assisted research and drafting with human review; Python, SQL and pandas coursework</span></div>
          </div>
        </div>
        <div>
          <p class="cv-group-label">Education &amp; development</p>
          <div class="cv-kv-list">
            <div class="cv-kv-item"><div class="cv-edu-row"><strong>ALX Africa</strong><span class="exp-dates">2025 – Aug 2026</span></div><span>Data Science programme coursework — Python, SQL, pandas and applied data analysis</span></div>
            <div class="cv-kv-item"><div class="cv-edu-row"><strong>Greenview College</strong><span class="exp-dates">2020 – 2021</span></div><span>Information Technology · 25 Helen Joseph, Johannesburg</span></div>
            <div class="cv-kv-item"><div class="cv-edu-row"><strong>Lenz Public School</strong><span class="exp-dates">2014 – 2019</span></div><span>General Sciences · Ext 11, Lenasia</span></div>
          </div>
          <div class="cv-meta-bar">
            <span>Languages: <strong style="color:var(--text);">English</strong> (Fluent) · <strong style="color:var(--text);">isiZulu</strong> (Conversational) · References available on request</span>
          </div>
          <div class="cv-meta-bar" style="margin-top:12px;">
            <span>Published notebooks:</span>
            <span style="display:inline-flex;align-items:center;gap:14px;flex-wrap:wrap;">
              <a href="${KAGGLE_IRIS_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--text);font-weight:500;">Iris Reproducible Model ↗</a>
              <a href="${KAGGLE_RF_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--text);font-weight:500;">Random Forests Exercise ↗</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  `;

  bindCopyEmailButtons(container);
  bindDownloadCvButtons(container);
  document.getElementById('switchToPdfBtn')?.addEventListener('click', () => {
    window.location.hash = '#cv/pdf';
  });
}

/* Hash Router (mirrors mbani-landing's route() switching) */
function route(): void {
  const hash = (window.location.hash || '#landing').replace(/^#/, '');

  if (hash.startsWith('academy')) {
    const sub = hash.split('/')[1] as AcademyTab | undefined;
    currentRoute = 'academy';
    academyTab = SLIDES.some((s) => s.id === sub) ? (sub as AcademyTab) : 'dashboard';
    renderAcademy();
  } else if (hash.startsWith('cases')) {
    const sub = hash.split('/')[1] as CasesTab | undefined;
    currentRoute = 'cases';
    casesTab = sub === 'csv' || sub === 'ops' || sub === 'health' || sub === 'sql' ? sub : 'sql';
    renderCases();
  } else if (hash.startsWith('cv')) {
    const sub = hash.split('/')[1] as CvTab | undefined;
    currentRoute = 'cv';
    cvTab = sub === 'pdf' ? 'pdf' : 'summary';
    renderCv();
  } else {
    currentRoute = 'landing';
  }

  document.getElementById('view-landing')?.classList.toggle('is-active', currentRoute === 'landing');
  document.getElementById('view-academy')?.classList.toggle('is-active', currentRoute === 'academy');
  document.getElementById('view-cases')?.classList.toggle('is-active', currentRoute === 'cases');
  document.getElementById('view-cv')?.classList.toggle('is-active', currentRoute === 'cv');

  document.querySelectorAll<HTMLAnchorElement>('[data-route-nav]').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.routeNav === currentRoute);
  });

  if (currentRoute === 'landing') {
    const target = document.getElementById(hash);
    if (target && hash !== 'landing' && hash !== 'top') {
      smoothScrollToElement(target);
    } else if (hash === 'landing' || hash === 'top' || hash === '') {
      smoothScrollTo(0, true);
    }
  } else {
    smoothScrollTo(0, true);
  }
}

function init(): void {
  syncMotion();
  initSmoothScroll();
  showSlide(0);
  updateStoryProgress(1);
  bindCopyEmailButtons(document);
  bindDownloadCvButtons(document);

  document.getElementById('motionToggleBtn')?.addEventListener('click', toggleMotion);

  // Mobile nav
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileMenuBtn?.addEventListener('click', () => {
    const open = mobileNav?.classList.toggle('is-open') ?? false;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll-links that work cleanly even from sub-views
  document.querySelectorAll<HTMLAnchorElement>('[data-scroll-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.scrollLink || '';
      if (currentRoute !== 'landing') {
        window.location.hash = `#${targetId}`;
      } else {
        smoothScrollToElement(document.getElementById(targetId));
      }
    });
  });

  // Landing process strip jump
  document.querySelectorAll<HTMLButtonElement>('[data-story-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.process-step-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const step = Number(btn.dataset.storyJump || 1);
      updateStoryProgress(step);
      smoothScrollToElement(document.getElementById('story'));
    });
  });

  // Story rows click + IntersectionObserver progress
  document.querySelectorAll<HTMLElement>('.story-row').forEach((row) => {
    const activate = () => updateStoryProgress(Number(row.dataset.storyStep || 1));
    row.addEventListener('click', activate);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  const storyObserver = new IntersectionObserver(
    (entries) => {
      if (currentRoute !== 'landing') return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const step = Number((entry.target as HTMLElement).dataset.storyStep || 1);
          updateStoryProgress(step);
        }
      });
    },
    { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
  );
  document.querySelectorAll('.story-row').forEach((row) => storyObserver.observe(row));

  // Landing gallery controls
  document.querySelectorAll<HTMLButtonElement>('[data-slide-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      showSlide(Number(btn.dataset.slideTarget));
    });
  });
  document.getElementById('slidePrevBtn')?.addEventListener('click', () => {
    stopTour();
    showSlide(activeSlide - 1);
  });
  document.getElementById('slideNextBtn')?.addEventListener('click', () => {
    stopTour();
    showSlide(activeSlide + 1);
  });
  document.getElementById('slidePlayBtn')?.addEventListener('click', () => setPlaying(!isPlaying));

  // Landing Nexus case rows
  document.querySelectorAll<HTMLElement>('[data-landing-case]').forEach((row) => {
    const trigger = row.querySelector<HTMLButtonElement>('.nexus-trigger');
    trigger?.addEventListener('click', () => {
      const open = row.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    });
  });

  // App Shell tab navigation
  document.querySelectorAll<HTMLButtonElement>('#academyNav [data-academy-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = `#academy/${btn.dataset.academyTab}`;
    });
  });
  document.querySelectorAll<HTMLButtonElement>('#casesNav [data-cases-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = `#cases/${btn.dataset.casesTab}`;
    });
  });
  document.querySelectorAll<HTMLButtonElement>('#cvNav [data-cv-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = `#cv/${btn.dataset.cvTab}`;
    });
  });

  // Website builds (Maison Sillage & Kiln & Loom screen switchers + website lightbox triggers)
  document.querySelectorAll<HTMLButtonElement>('[data-maison-screen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMaisonScreen(Number(btn.dataset.maisonScreen || 0));
    });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-kiln-screen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setKilnScreen(Number(btn.dataset.kilnScreen || 0));
    });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-web-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openWebsiteLightbox(Number(btn.dataset.webLightbox || 0));
    });
  });

  // Lightbox
  document.getElementById('openLightboxBtn')?.addEventListener('click', () => openLightbox());
  document.getElementById('captionZoomBtn')?.addEventListener('click', () => openLightbox());
  document.getElementById('closeLightboxBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrevBtn')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightboxNextBtn')?.addEventListener('click', () => stepLightbox(1));
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    const lbOpen = document.getElementById('lightbox')?.classList.contains('is-open');
    if (e.key === 'Escape') {
      closeLightbox();
      mobileNav?.classList.remove('is-open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    } else if (lbOpen && e.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (lbOpen && e.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });

  // Back to top
  document.getElementById('backTopBtn')?.addEventListener('click', () => {
    smoothScrollTo(0, false);
  });

  // Subtle hero emblem hover parallax
  const emblemStage = document.getElementById('emblemStage');
  const hero = document.getElementById('top');
  if (emblemStage && hero) {
    hero.addEventListener('pointermove', (e) => {
      if (!isMotionEnabled()) return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      emblemStage.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 10).toFixed(1)}px, 0)`;
    });
    hero.addEventListener('pointerleave', () => {
      emblemStage.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  window.addEventListener('hashchange', route);
  route();
}

init();
