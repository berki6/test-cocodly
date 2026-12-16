"use client";

// cocodly-motion-runtime:v6
/**
 * Cocodly motion runtime (platform-owned — regenerated when stale, do not hand-edit).
 *
 * Entrance motion is PURE CSS: wrappers carry the globals.css keyframe reveal classes
 * (reveal-fade, reveal-up, reveal-scale, reveal-blur — animation-fill-mode: both) so server HTML
 * animates on first paint with no JavaScript and always comes to rest VISIBLE. The start delay is
 * the --reveal-delay custom property. JavaScript is only used to REPLAY the keyframes inside the
 * Cocodly studio iframe, where the boot overlay hides the first run.
 *
 * Use from "use client" components only (non-component exports are client references on the server).
 */

import {
  Children,
  Fragment,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type MotionEpochContextValue = {
  isStudioIframe: boolean;
  motionEpoch: number;
};

const MotionEpochContext = createContext<MotionEpochContextValue>({
  isStudioIframe: false,
  motionEpoch: 0,
});

/** Tailwind classes for full-bleed decorative backgrounds that must not steal clicks. */
export const decorativeLayerClass = "absolute inset-0 pointer-events-none";

export type CocodlyRevealVariant = "up" | "fade" | "scale" | "blur";

/** Full literal class names (never concatenated) so CSS selectors and content scanners always match. */
const REVEAL_CLASS = {
  up: "reveal-up",
  fade: "reveal-fade",
  scale: "reveal-scale",
  blur: "reveal-blur",
} as const;

const REVEAL_SELECTOR = ".reveal-up, .reveal-fade, .reveal-scale, .reveal-blur";

/** Content waits at the keyframe start state during the delay, so delays stay short. */
const MAX_REVEAL_DELAY_MS = 1500;

const DEFAULT_STAGGER_MS = 90;

/** The studio parent may post this to replay entrance motion inside the preview iframe. */
const MOTION_REPLAY_MESSAGE_TYPE = "cocodly:preview-motion-replay";

function isRevealVariant(value: unknown): value is CocodlyRevealVariant {
  return value === "up" || value === "fade" || value === "scale" || value === "blur";
}

/** globals.css reveal class for a variant; unknown values fall back instead of throwing. */
export function cocodlyRevealClass(
  variant?: CocodlyRevealVariant,
  fallback: CocodlyRevealVariant = "up",
): string {
  return REVEAL_CLASS[isRevealVariant(variant) ? variant : fallback];
}

/** Milliseconds, clamped. Values under 10 are read as Framer-style seconds (0.2 → 200ms). */
function toRevealMs(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return 0;
  const ms = value < 10 ? value * 1000 : value;
  return Math.min(Math.round(ms), MAX_REVEAL_DELAY_MS);
}

function withRevealDelay(style: CSSProperties | undefined, delayMs: number): CSSProperties {
  return { ...style, ["--reveal-delay" as string]: String(delayMs) + "ms" } as CSSProperties;
}

/**
 * Inline style carrying the reveal delay, for hand-rolled reveal elements, e.g.
 * <li className="reveal-up" style={revealDelayStyle(i * 80)}>.
 */
export function revealDelayStyle(delay?: number, style?: CSSProperties): CSSProperties {
  return withRevealDelay(style, toRevealMs(delay));
}

function joinClassNames(...parts: Array<string | false | null | undefined>): string {
  const out: string[] = [];
  for (const part of parts) {
    if (typeof part === "string" && part.trim()) out.push(part.trim());
  }
  return out.join(" ");
}

function prefersReducedMotion(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
}

/** Restarts every reveal keyframe animation in the document (animation-name off → flush → on). */
function restartRevealAnimations(doc: Document): void {
  const targets = Array.from(doc.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
  if (targets.length === 0) return;
  const previous = targets.map((el) => el.style.animationName);
  for (const el of targets) el.style.animationName = "none";
  doc.documentElement.getBoundingClientRect();
  targets.forEach((el, i) => {
    el.style.animationName = previous[i] ?? "";
  });
}

// h1-h3 and the display sizes, plus any large text set with a size class: a stat or a label at 5xl and up
// broke mid-word on phones ("GOOGL / REVIEV", production Nov 2026), and a footer wordmark sized in vw ("text-[19vw]")
// ran past its column (paid round, Nov 2026). The fitter skips anything under 24px.
const FIT_HEADLINE_SELECTOR =
  "h1, h2, h3, .text-display-2xl, .text-display-xl, .text-display-lg, [class*='text-5xl'], [class*='text-6xl'], [class*='text-7xl'], [class*='text-8xl'], [class*='text-9xl'], [class*='text-[clamp'], [class*='vw]']";

/**
 * The page's own header: a header, banner or nav pinned to the top (sticky or fixed) across most of the width, and not
 * part of a section's content (a sticky tab bar or filter row inside a section is not the site header). A header or
 * banner is preferred over a bare nav. Its height is the
 * in-page link offset (--site-header-h, read by scroll-padding-top in globals.css). When it is see-through and the page
 * has scrolled, it gets data-cocodly-header-scrolled, which globals.css turns into a readable backdrop, so text that
 * scrolls under it never shows through it.
 */
function guardSiteHeader(doc: Document): void {
  const view = doc.defaultView;
  if (!view) return;
  const headers = Array.from(doc.querySelectorAll<HTMLElement>("body header, body [role='banner']"));
  const navs = Array.from(doc.querySelectorAll<HTMLElement>("body nav"));
  const candidates = headers.concat(navs).filter((el) => {
    if (el.parentElement && el.parentElement.closest("section, article, aside")) return false;
    const cs = view.getComputedStyle(el);
    if (cs.position !== "sticky" && cs.position !== "fixed") return false;
    const rect = el.getBoundingClientRect();
    return rect.top <= 1 && rect.height > 0 && rect.height < 240 && rect.width >= view.innerWidth * 0.6;
  });
  const header = candidates[0];
  const root = doc.documentElement;
  if (!header) {
    root.style.removeProperty("--site-header-h");
    return;
  }
  root.style.setProperty("--site-header-h", Math.round(header.getBoundingClientRect().height) + "px");
  const scrolled = view.scrollY > 8;
  if (!scrolled) {
    header.removeAttribute("data-cocodly-header-scrolled");
    return;
  }
  // See-through: no background colour of its own, or one mostly transparent (a backdrop set by the site stays).
  const bg = view.getComputedStyle(header).backgroundColor;
  // Computed colours read as "rgba(r, g, b, a)" (or "rgb(...)": opaque); no regex escapes inside this template.
  const alpha = bg.startsWith("rgba") ? bg.replace(/[^0-9.,]/g, "").split(",")[3] : undefined;
  const seeThrough = !bg || bg === "transparent" || (alpha !== undefined && parseFloat(alpha) < 0.85);
  if (seeThrough) header.setAttribute("data-cocodly-header-scrolled", "");
  else header.removeAttribute("data-cocodly-header-scrolled");
}

/** True when a word of the element wraps onto two lines (a mid-word break). */
function splitsAWord(el: HTMLElement): boolean {
  const doc = el.ownerDocument;
  const walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = doc.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    const words = /\S+/g;
    for (let m = words.exec(text); m; m = words.exec(text)) {
      range.setStart(node, m.index);
      range.setEnd(node, m.index + m[0].length);
      const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
      if (rects.length > 1 && Math.abs(rects[0]!.top - rects[rects.length - 1]!.top) > 2) return true;
    }
  }
  return false;
}

/**
 * A display headline whose longest word is wider than its column is cut off at the column edge or
 * split mid-word ("Oceanfr / ont"). Only that headline shrinks, until every word fits on a line
 * (never below 45% of its designed size); every other headline keeps the size it was given.
 */
const FITTING_ATTR = "data-cocodly-fitting";

function fitDisplayHeadlines(doc: Document): void {
  // Reduced-motion CSS gives every element a 0.01ms transition, so a new size — and the size its
  // spans inherit — read back as the old one until the next frame: the loop saw no change, and
  // reduced-motion visitors got headlines split mid-word or shrunk to the floor (Oct 2026). The
  // headline and everything inside it are measured with transitions off.
  if (!doc.getElementById("cocodly-fitting-style")) {
    const style = doc.createElement("style");
    style.id = "cocodly-fitting-style";
    style.textContent = "[" + FITTING_ATTR + "], [" + FITTING_ATTR + "] * { transition: none !important; }";
    doc.head.appendChild(style);
  }
  for (const el of Array.from(doc.querySelectorAll<HTMLElement>(FIT_HEADLINE_SELECTOR))) {
    if (el.closest("[aria-hidden='true']")) continue;
    if (el.dataset.cocodlyFitFrom === undefined) el.dataset.cocodlyFitFrom = el.style.fontSize;
    el.setAttribute(FITTING_ATTR, "");
    try {
      el.style.fontSize = el.dataset.cocodlyFitFrom;
      if (el.clientWidth === 0) continue;
      const designed = parseFloat(getComputedStyle(el).fontSize);
      if (!Number.isFinite(designed) || designed < 24) continue;
      let size = designed;
      // A measure set on the headline itself in ch (`max-w-[7ch]`) shrinks with its font, so a word
      // longer than the measure never fits by shrinking: "Questions" in 7ch broke "Question / s" at
      // every size (Oct 2026). The headline gives up its own measure first; its column still bounds it.
      if (splitsAWord(el) && getComputedStyle(el).maxWidth !== "none") el.style.maxWidth = "none";
      while ((el.scrollWidth > el.clientWidth + 1 || splitsAWord(el)) && size > designed * 0.45) {
        size = Math.floor(size * 0.92);
        el.style.fontSize = size + "px";
      }
    } finally {
      el.removeAttribute(FITTING_ATTR);
    }
  }
}

/**
 * Short text that is wider than a box with a visible edge (a card with a border or a background): an email address or a
 * phone number set in a display font inside a small card ("info@steelcraft.example" ran past its card, paid round Nov
 * 2026). Only that text shrinks, until it fits (never below 60% of its designed size, never below 11px). Left alone:
 * headings (their own fitter owns them), text with no visible box around it (a designed overlap), rotated or moving
 * text, letters of a one-line wordmark, text meant to run on (ticker, scrolling or clipped box, ellipsis), and
 * positioned decoration.
 */
const OVERFLOW_ATTR = "data-cocodly-overflow-from";
const OVERFLOW_CANDIDATES = "a, p, span, div, li, h4, h5, h6, strong, b, dd, dt, td, th, label, button";

/** The nearest ancestor (within four levels) with a visible edge: a border or a background of its own. */
function visibleBoxAround(el: HTMLElement, view: Window): HTMLElement | undefined {
  let node = el.parentElement;
  for (let depth = 0; node && node !== el.ownerDocument.body && depth < 4; node = node.parentElement, depth++) {
    const s = view.getComputedStyle(node);
    const bg = s.backgroundColor;
    const hasBackground = bg !== "" && bg !== "transparent" && bg.replace(/ /g, "") !== "rgba(0,0,0,0)";
    if (hasBackground || parseFloat(s.borderRightWidth) > 0 || parseFloat(s.borderLeftWidth) > 0) return node;
  }
  return undefined;
}

function movesOrTurns(el: HTMLElement, view: Window): boolean {
  let node: HTMLElement | null = el;
  for (let depth = 0; node && depth < 4; node = node.parentElement, depth++) {
    const t = view.getComputedStyle(node).transform;
    if (t && t !== "none") return true;
  }
  return false;
}

function spillsOutOfItsBox(el: HTMLElement, view: Window): boolean {
  const box = visibleBoxAround(el, view);
  if (!box) return false;
  const s = view.getComputedStyle(box);
  const right = box.getBoundingClientRect().right - (parseFloat(s.paddingRight) || 0) - (parseFloat(s.borderRightWidth) || 0);
  return el.getBoundingClientRect().right > right + 1;
}

function fitOverflowingText(doc: Document): void {
  const view = doc.defaultView;
  if (!view) return;
  // Put back what an earlier pass changed, so a wider screen gets its designed size again.
  for (const el of Array.from(doc.querySelectorAll<HTMLElement>("[" + OVERFLOW_ATTR + "]"))) {
    el.style.fontSize = el.getAttribute(OVERFLOW_ATTR) ?? "";
    el.removeAttribute(OVERFLOW_ATTR);
  }
  const candidates: HTMLElement[] = [];
  for (const el of Array.from(doc.querySelectorAll<HTMLElement>(OVERFLOW_CANDIDATES))) {
    // The text itself, with at most empty decoration inside (an underline bar, an icon).
    if (Array.from(el.children).some((c) => (c.textContent ?? "").trim() !== "")) continue;
    if (el.closest("h1, h2, h3, [aria-hidden='true']") || el.hasAttribute("data-cocodly-fitting")) continue;
    const text = (el.textContent ?? "").trim();
    if (text.length > 0 && text.length <= 80) candidates.push(el);
  }
  for (const el of candidates) {
    const cs = view.getComputedStyle(el);
    const parent = el.parentElement;
    const parentStyle = parent ? view.getComputedStyle(parent) : null;
    if (cs.display === "inline" || cs.position === "absolute" || cs.position === "fixed") continue;
    if (cs.overflowX !== "visible" || (parentStyle && parentStyle.overflowX !== "visible") || cs.textOverflow === "ellipsis") continue;
    if (parent && parentStyle && parentStyle.whiteSpace === "nowrap" && parent.children.length > 1) continue;
    const designed = parseFloat(cs.fontSize);
    if (!Number.isFinite(designed) || designed < 14) continue;
    if (!spillsOutOfItsBox(el, view) || movesOrTurns(el, view)) continue;
    el.setAttribute(OVERFLOW_ATTR, el.style.fontSize);
    let size = designed;
    while (spillsOutOfItsBox(el, view) && size > Math.max(11, designed * 0.6)) {
      size = Math.floor(size * 0.92);
      el.style.fontSize = size + "px";
    }
  }
}

type ViewTimelineConstructor = new (options: { subject: Element; axis?: string }) => AnimationTimeline;
type RangedAnimation = Animation & { rangeStart?: string; rangeEnd?: string };

/**
 * A scroll-driven animation on its own view() timeline does not advance while it sits in a pinned
 * (sticky) panel — the panel holds it still on screen — so copy meant to rise into a pinned scene
 * stayed below the fold for the whole scene (Oct 2026). Such an animation is re-driven by the
 * scene: the tall element the panel is pinned in, over the stretch where it covers the screen.
 */
function drivePinnedScrollAnimations(doc: Document): void {
  const ViewTimelineCtor = (window as unknown as { ViewTimeline?: ViewTimelineConstructor }).ViewTimeline;
  if (!ViewTimelineCtor || typeof doc.getAnimations !== "function") return;
  for (const animation of doc.getAnimations() as RangedAnimation[]) {
    const timeline = animation.timeline as (AnimationTimeline & { subject?: Element | null }) | null;
    const subject = timeline?.subject;
    if (!timeline || !(timeline instanceof ViewTimelineCtor) || !(subject instanceof HTMLElement)) continue;
    let panel: HTMLElement | null = null;
    for (let node: HTMLElement | null = subject; node && node !== doc.body; node = node.parentElement) {
      if (getComputedStyle(node).position === "sticky") {
        panel = node;
        break;
      }
    }
    const scene = panel?.parentElement;
    // Only a real scene: a screen-filling panel pinned inside something clearly taller than the
    // screen. A short sticky heading beside a scrolling list reveals as it arrives, as authored.
    if (
      !panel ||
      !scene ||
      scene === subject ||
      panel.getBoundingClientRect().height < window.innerHeight * 0.8 ||
      scene.getBoundingClientRect().height < window.innerHeight * 1.3
    ) {
      continue;
    }
    try {
      animation.timeline = new ViewTimelineCtor({ subject: scene, axis: "block" });
      animation.rangeStart = "contain 0%";
      animation.rangeEnd = "contain 100%";
    } catch {
      /* a browser without range support keeps the original timeline */
    }
  }
}

const SCROLL_REVEAL_SELECTOR = "[data-reveal], .reveal-on-scroll";

/**
 * Reveals [data-reveal] and .reveal-on-scroll once they scroll into view; the hidden state is CSS
 * under html.js only, so without JavaScript everything is visible. Each element plays its entrance
 * once, in full, when it enters (never tied to scroll position). Content added later (another page,
 * a tab, a list that loads) is picked up too, and anything already above the bottom of the screen
 * (an in-page jump, a fast scroll) is shown at once, so nothing is ever left hidden. With the site's
 * motion level set to still, everything is shown and nothing waits.
 */
function bindReveals(doc: Document): () => void {
  const root = doc.documentElement;
  const still = root.getAttribute("data-motion") === "still";
  // "load": already on screen when the runtime started, so it keeps its load entrance (restarting it
  // would blink). "enter": scrolled into view later, so it plays the scroll entrance from hidden.
  // A section's own "wipe" entrance can lose to the platform reveal on the same element (both set the animation),
  // which leaves the element clipped to nothing for good (Steel Craft's gallery, paid round Nov 2026). Once an element
  // is revealed and its entrance has had time to play, a clip that still hides all of one side is lifted. No
  // backslashes in this file: it is a template string.
  const unclip = (n: Element) => {
    const view = n.ownerDocument.defaultView;
    if (!n.isConnected || !view) return;
    const cp = view.getComputedStyle(n).getPropertyValue("clip-path");
    if (cp.indexOf("inset(") === 0 && cp.indexOf("100%") !== -1) (n as HTMLElement).style.setProperty("clip-path", "none", "important");
  };
  const show = (n: Element, how: "load" | "enter") => {
    n.setAttribute("data-in", how);
    if (!still) (doc.defaultView ?? window).setTimeout(() => unclip(n), 1500);
  };
  const pending = new Set<Element>();
  const byTarget = new Map<Element, Element[]>();
  const parents = new Set<Element>();
  const io =
    !still && typeof IntersectionObserver === "function"
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting || (e.intersectionRatio < 0.12 && !parents.has(e.target))) continue;
              (byTarget.get(e.target) ?? []).forEach((n) => {
                show(n, "enter");
                pending.delete(n);
              });
              byTarget.delete(e.target);
              io?.unobserve(e.target);
            }
          },
          { rootMargin: "0px 0px -8% 0px", threshold: [0, 0.12] },
        )
      : null;

  const track = (node: Element) => {
    if (node.hasAttribute("data-in") || pending.has(node)) return;
    if (!io) {
      show(node, "load");
      return;
    }
    pending.add(node);
    const parent = node.getAttribute("data-reveal") === "clip" ? node.parentElement : null;
    const target = parent ?? node;
    if (parent) parents.add(parent);
    const list = byTarget.get(target);
    if (list) list.push(node);
    else {
      byTarget.set(target, [node]);
      io.observe(target);
    }
  };

  let frame = 0;
  const sweep = (how: "load" | "enter" = "enter") => {
    frame = 0;
    const bottom = window.innerHeight;
    pending.forEach((node) => {
      if (!node.isConnected) {
        pending.delete(node);
        return;
      }
      if (node.getBoundingClientRect().top < bottom) {
        show(node, how);
        pending.delete(node);
      }
    });
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(() => sweep("enter"));
  };

  // Track first, mark the page as JS-driven second, and sweep in the same frame: elements already on
  // screen keep playing their load entrance and are never hidden for a frame.
  doc.querySelectorAll(SCROLL_REVEAL_SELECTOR).forEach(track);
  root.classList.add("js");
  sweep("load");

  const added = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(SCROLL_REVEAL_SELECTOR)) track(node);
        node.querySelectorAll(SCROLL_REVEAL_SELECTOR).forEach(track);
      });
    }
    schedule();
  });
  added.observe(doc.body, { childList: true, subtree: true });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    io?.disconnect();
    added.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    if (frame) window.cancelAnimationFrame(frame);
  };
}

export function CocodlyMotionProvider({ children }: { children: ReactNode }) {
  const [motionEpoch, setMotionEpoch] = useState(0);
  const [isStudioIframe, setIsStudioIframe] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      return bindReveals(document);
    } catch {
      // Motion must never hide the page: show everything that was waiting.
      document.querySelectorAll(SCROLL_REVEAL_SELECTOR).forEach((n) => n.setAttribute("data-in", ""));
      return undefined;
    }
  }, []);

  // The header's height and backdrop follow scrolling, resizing and content changes.
  useEffect(() => {
    if (typeof window === "undefined") return;
    let frame = 0;
    const guard = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        try {
          guardSiteHeader(document);
        } catch {
          /* layout safety must never break the page */
        }
      });
    };
    guard();
    const late = setTimeout(guard, 1_000);
    window.addEventListener("scroll", guard, { passive: true });
    window.addEventListener("resize", guard);
    const observer = new MutationObserver(guard);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(late);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", guard);
      window.removeEventListener("resize", guard);
    };
  }, []);

  // Headlines are fitted after hydration, after web fonts load, on resize and when content changes.
  useEffect(() => {
    if (typeof window === "undefined") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fit = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          fitDisplayHeadlines(document);
        } catch {
          /* fitting must never break the page */
        }
        try {
          fitOverflowingText(document);
        } catch {
          /* fitting must never break the page */
        }
        try {
          drivePinnedScrollAnimations(document);
        } catch {
          /* motion must never break the page */
        }
      }, 50);
    };
    fit();
    // fonts.ready can settle before the display font is even requested: the headline was fitted in
    // the fallback face, then the web font arrived wider and split "Everythin / g" — visible to
    // every reduced-motion visitor, whose page never mutates again to trigger a refit (Oct 2026).
    document.fonts?.ready.then(fit).catch(() => {});
    document.fonts?.addEventListener?.("loadingdone", fit);
    const late = [setTimeout(fit, 1_000), setTimeout(fit, 3_000)];
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    const observer = new MutationObserver(fit);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(timer);
      late.forEach(clearTimeout);
      observer.disconnect();
      document.fonts?.removeEventListener?.("loadingdone", fit);
      window.removeEventListener("resize", fit);
      window.removeEventListener("load", fit);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const inIframe = window.parent !== window.self;
    setIsStudioIframe(inIframe);
    setMotionEpoch((epoch) => (epoch < 1 ? 1 : epoch));

    if (!inIframe) return;
    const target = (process.env.NEXT_PUBLIC_COCODLY_BUILDER_PARENT_ORIGIN ?? "").trim();
    const postTarget = target || "*";
    try {
      window.parent.postMessage(
        { type: "cocodly:preview-interactive", v: 1, motionReady: true },
        postTarget,
      );
    } catch {
      /* ignore */
    }

    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      const data = event.data as { type?: unknown } | null;
      if (!data || typeof data !== "object" || data.type !== MOTION_REPLAY_MESSAGE_TYPE) return;
      setMotionEpoch((epoch) => epoch + 1);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Studio iframe only: every epoch bump (the first lands right after hydration, when the boot
  // overlay lifts) replays EVERY reveal in the document — raw reveal-* classes on section markup
  // as well as the wrapper components below — so the entrance is seen instead of playing unseen.
  useEffect(() => {
    if (!isStudioIframe || motionEpoch < 1 || prefersReducedMotion()) return;
    try {
      restartRevealAnimations(document);
    } catch {
      /* motion must never break the page */
    }
  }, [isStudioIframe, motionEpoch]);

  return (
    <MotionEpochContext.Provider value={{ isStudioIframe, motionEpoch }}>
      {children}
    </MotionEpochContext.Provider>
  );
}

const subscribeNothing = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

/** True on the server and while hydrating server HTML; false for client-only renders. */
function useIsServerOrHydrating(): boolean {
  return useSyncExternalStore(subscribeNothing, clientSnapshot, serverSnapshot);
}

/** Runs after the current state has been painted; the timer guarantees it even when rAF is paused. */
function runAfterPaint(callback: () => void): () => void {
  let done = false;
  let outer = 0;
  let inner = 0;
  const run = () => {
    if (done) return;
    done = true;
    callback();
  };
  const hasRaf = typeof window.requestAnimationFrame === "function";
  if (hasRaf) {
    outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(run);
    });
  }
  const timer = window.setTimeout(run, hasRaf ? 250 : 16);
  return () => {
    done = true;
    if (hasRaf) {
      window.cancelAnimationFrame(outer);
      window.cancelAnimationFrame(inner);
    }
    window.clearTimeout(timer);
  };
}

/**
 * Mount flag for Tailwind transition entrances: className={ready ? enterClasses : startClasses}.
 * Server render + hydration → true (server HTML is never hidden, no hydration mismatch).
 * Client-only mounts (client navigation, conditional UI) → false for one painted frame, then true,
 * so the transition plays. In the studio iframe a motion epoch bump replays it.
 * Prefer CocodlyReveal / CocodlyMountFade / CocodlyMountSlide — they animate on first load with no JS.
 */
export function useCocodlyMountInitial(): boolean {
  const { isStudioIframe, motionEpoch } = useContext(MotionEpochContext);
  const serverOrHydrating = useIsServerOrHydrating();
  const [ready, setReady] = useState<boolean>(() => serverOrHydrating || prefersReducedMotion());
  const seenEpochRef = useRef(motionEpoch);

  useEffect(() => {
    if (ready) return;
    return runAfterPaint(() => setReady(true));
  }, [ready]);

  useEffect(() => {
    if (motionEpoch === seenEpochRef.current) return;
    seenEpochRef.current = motionEpoch;
    if (isStudioIframe && !prefersReducedMotion()) setReady(false);
  }, [isStudioIframe, motionEpoch]);

  return ready;
}

export type CocodlyMountRevealProps = HTMLAttributes<HTMLDivElement> & {
  /** Keyframe variant: "up" | "fade" | "scale" | "blur". */
  variant?: CocodlyRevealVariant;
  /** Entrance delay in ms (values under 10 are read as seconds). */
  delay?: number;
  /** @deprecated Ignored: the start state lives in the keyframes, so content can never stick hidden. */
  hiddenClassName?: string;
  /** @deprecated End-state classes, appended as-is. */
  visibleClassName?: string;
};

function MountReveal({
  fallbackVariant,
  variant,
  delay,
  hiddenClassName: _ignoredHiddenClassName,
  visibleClassName,
  className,
  style,
  children,
  ...rest
}: CocodlyMountRevealProps & { fallbackVariant: CocodlyRevealVariant }) {
  return (
    <div
      {...rest}
      className={joinClassNames(cocodlyRevealClass(variant, fallbackVariant), visibleClassName, className)}
      style={delay === undefined ? style : withRevealDelay(style, toRevealMs(delay))}
    >
      {children}
    </div>
  );
}

/** Fades its children in on first paint (CSS keyframes — visible without JS). */
export function CocodlyMountFade(props: CocodlyMountRevealProps) {
  return <MountReveal {...props} fallbackVariant="fade" />;
}

/** Slides its children up into place on first paint (CSS keyframes — visible without JS). */
export function CocodlyMountSlide(props: CocodlyMountRevealProps) {
  return <MountReveal {...props} fallbackVariant="up" />;
}

export type CocodlyRevealProps = HTMLAttributes<HTMLElement> & {
  /** Element or component to render (default "div"). */
  as?: ElementType;
  /** Keyframe variant: "up" (default) | "fade" | "scale" | "blur". */
  variant?: CocodlyRevealVariant;
  /** Entrance delay in ms (values under 10 are read as seconds). */
  delay?: number;
  /** When > 0, each direct child reveals on its own, this many ms after the previous one. */
  stagger?: number;
  children?: ReactNode;
  [prop: string]: unknown;
};

type RevealableChildProps = { className?: string; style?: CSSProperties };

function staggerRevealChildren(
  children: ReactNode,
  revealClass: string,
  baseDelayMs: number,
  stepMs: number,
): ReactNode {
  let index = 0;
  return Children.map(children, (child) => {
    if (!isValidElement<RevealableChildProps>(child) || child.type === Fragment) return child;
    const delayMs = Math.min(baseDelayMs + index * stepMs, MAX_REVEAL_DELAY_MS);
    index += 1;
    return cloneElement(child, {
      className: joinClassNames(revealClass, child.props.className),
      style: withRevealDelay(child.props.style, delayMs),
    });
  });
}

/**
 * Entrance reveal on any element: <CocodlyReveal as="section" variant="blur" delay={120}>.
 * With stagger, the wrapper stays static and each direct child animates in sequence.
 */
export function CocodlyReveal({
  as,
  variant,
  delay,
  stagger,
  className,
  style,
  children,
  ...rest
}: CocodlyRevealProps) {
  // No ref of our own: a caller's ref (a plain prop in React 19) passes through to the element.
  const Tag: ElementType = as ?? "div";
  const revealClass = cocodlyRevealClass(variant, "up");
  const baseDelayMs = toRevealMs(delay);
  const stepMs = toRevealMs(stagger);

  if (stepMs > 0) {
    return (
      <Tag {...rest} className={className || undefined} style={style}>
        {staggerRevealChildren(children, revealClass, baseDelayMs, stepMs)}
      </Tag>
    );
  }

  return (
    <Tag
      {...rest}
      className={joinClassNames(revealClass, className)}
      style={delay === undefined ? style : withRevealDelay(style, baseDelayMs)}
    >
      {children}
    </Tag>
  );
}

export type CocodlyStaggerProps = CocodlyRevealProps & {
  /** Delay step between direct children in ms (default 90). */
  step?: number;
};

/** Staggered entrance for lists and grids: <CocodlyStagger as="ul" step={80}>{items}</CocodlyStagger>. */
export function CocodlyStagger({ step, stagger, ...props }: CocodlyStaggerProps) {
  return <CocodlyReveal {...props} stagger={stagger ?? step ?? DEFAULT_STAGGER_MS} />;
}
