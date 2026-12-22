const HEADER_OFFSET = 76;
const LERP_LAMBDA = 9.0;
const SETTLE_THRESHOLD = 0.5;

let targetY = 0;
let currentY = 0;
let rafId: number | null = null;
let lastTime = 0;
let isAnimating = false;
let initialized = false;
let reducedMotionQuery: MediaQueryList | null = null;

function canSmoothScroll(): boolean {
  if (document.documentElement.getAttribute('data-motion') === 'off') return false;
  if (reducedMotionQuery?.matches) return false;
  return true;
}

function getMaxScroll(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function normalizeWheelDelta(event: WheelEvent): number {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

function canNestedElementScroll(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable = (overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1;
    if (isScrollable) {
      const scrollingDown = deltaY > 0;
      const scrollingUp = deltaY < 0;
      if (scrollingDown && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
      if (scrollingUp && node.scrollTop > 1) return true;
    }
    node = node.parentElement;
  }
  return false;
}

function cancelFrame(): void {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  isAnimating = false;
  lastTime = 0;
}

function tick(now: number): void {
  if (!canSmoothScroll()) {
    cancelFrame();
    return;
  }

  if (lastTime === 0) lastTime = now;
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  const max = getMaxScroll();
  if (targetY > max) targetY = max;
  if (targetY < 0) targetY = 0;

  const diff = targetY - currentY;
  if (Math.abs(diff) <= SETTLE_THRESHOLD) {
    currentY = targetY;
    window.scrollTo({ top: currentY, behavior: 'instant' });
    cancelFrame();
    return;
  }

  const alpha = 1 - Math.exp(-LERP_LAMBDA * dt);
  currentY += diff * alpha;
  window.scrollTo({ top: currentY, behavior: 'instant' });
  rafId = window.requestAnimationFrame(tick);
}

function startAnimation(): void {
  if (isAnimating) return;
  isAnimating = true;
  lastTime = 0;
  rafId = window.requestAnimationFrame(tick);
}

export function stopSmoothScroll(): void {
  cancelFrame();
  targetY = window.scrollY;
  currentY = window.scrollY;
}

export function smoothScrollTo(y: number, immediate = false): void {
  const clamped = Math.max(0, Math.min(getMaxScroll(), y));
  if (immediate || !canSmoothScroll()) {
    cancelFrame();
    targetY = clamped;
    currentY = clamped;
    window.scrollTo({ top: clamped, behavior: 'instant' });
    return;
  }
  if (!isAnimating) {
    currentY = window.scrollY;
  }
  targetY = clamped;
  startAnimation();
}

export function smoothScrollToElement(el: HTMLElement | null, offset = HEADER_OFFSET): void {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  smoothScrollTo(top, false);
}

export function initSmoothScroll(): void {
  if (initialized) return;
  initialized = true;
  reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  targetY = window.scrollY;
  currentY = window.scrollY;

  window.addEventListener(
    'wheel',
    (event: WheelEvent) => {
      if (!canSmoothScroll()) return;
      if (document.body.classList.contains('modal-open')) return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const deltaY = normalizeWheelDelta(event);
      if (deltaY === 0) return;
      if (canNestedElementScroll(event.target, deltaY)) return;

      event.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + deltaY));
      startAnimation();
    },
    { passive: false }
  );

  // Sync position when scrolling happens outside wheel (scrollbar drag, keyboard, touch)
  window.addEventListener(
    'scroll',
    () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    const max = getMaxScroll();
    if (targetY > max) targetY = max;
    if (currentY > max) currentY = max;
  });

  // Cancel momentum cleanly on keyboard navigation so arrows/PgDn/Home/End feel native
  window.addEventListener('keydown', (event: KeyboardEvent) => {
    if (
      event.key === 'ArrowDown' ||
      event.key === 'ArrowUp' ||
      event.key === 'PageDown' ||
      event.key === 'PageUp' ||
      event.key === 'Home' ||
      event.key === 'End' ||
      event.key === ' '
    ) {
      if (isAnimating) {
        cancelFrame();
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    }
  });
}
