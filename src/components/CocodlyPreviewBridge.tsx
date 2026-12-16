// @ts-nocheck — Cocodly-managed preview bridge (generated plain JS; excluded from project tsc).
"use client";
// cocodly-preview-bridge/v31

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

const TYPE = "cocodly:preview";
const INTERACTIVE_TYPE = "cocodly:preview-interactive";
const ALIVE_TYPE = "cocodly:alive";
const FIX_TYPE = "cocodly:preview-fix-request";
const RELOAD_TYPE = "cocodly:preview-reload";
const NAVIGATE_TYPE = "cocodly:preview-navigate";
const NOT_CONFIGURED_TYPE = "cocodly:feature-not-configured";
const NOT_CONFIGURED_EVENT = "cocodly:not-configured";
const VERSION = 1;
const SCROLL_KEY = "cocodly:previewScroll";
const BADGE_DISMISS_KEY = "cocodly:preview-badge-dismissed";
// Storage access THROWS when the page is embedded as a cross-site iframe (community / dashboard
// preview cards) or in privacy-strict browsers (Safari, Chrome with 3rd-party cookies blocked).
// An unguarded read in an effect would crash the whole site into its error boundary, so wrap it.
const safeSession = {
  get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} },
  del: function (k) { try { window.sessionStorage.removeItem(k); } catch (e) {} },
};
const BADGE_LOGO_SRC = "data:image/vnd.microsoft.icon;base64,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";
const PUBLIC_APP_ORIGIN = "https://www.cocodly.com";

function isLoopbackHost(hostname) {
  const h = String(hostname || "").toLowerCase();
  return h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h === "::1";
}

function pickPublicUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;
  try {
    const u = new URL(s);
    if (isLoopbackHost(u.hostname)) return null;
    return s;
  } catch {
    return null;
  }
}

function normalizeWhitespace(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function scrapePreviewErrors() {
  if (typeof document === "undefined") return null;

  const vite = document.querySelector("vite-error-overlay");
  if (vite) {
    const root = vite.shadowRoot || vite;
    const text = normalizeWhitespace(root.textContent || "");
    if (text.length > 16) {
      return { kind: "vite", message: text.slice(0, 2000), detail: text.slice(0, 6000) };
    }
  }

  const nextOverlay =
    document.querySelector("[data-nextjs-dialog-overlay]") ||
    document.querySelector("[data-nextjs-dialog]") ||
    document.querySelector("nextjs-portal");
  if (nextOverlay) {
    const text = normalizeWhitespace(nextOverlay.textContent || "");
    if (text.length > 16) {
      return { kind: "next", message: text.slice(0, 2000), detail: text.slice(0, 6000) };
    }
  }

  return null;
}

function BridgeInner() {
  const pathnameFromRouter = usePathname();
  const router = useRouter();
  const target = (process.env.NEXT_PUBLIC_COCODLY_BUILDER_PARENT_ORIGIN ?? "").trim();
  const postTarget = target || "*";
  const last = useRef("");

  // Studio Select mode. Loaded only under `next dev` and only when framed by the builder, so a published site never
  // downloads it (the import sits behind a NODE_ENV check the production build removes).
  useEffect(() => {
    if (!target || typeof window === "undefined" || window.parent === window.self) return;
    if (process.env.NODE_ENV !== "development") return;
    let stop = null;
    let cancelled = false;
    let attempt = 0;
    let timer = 0;
    // cocodly-inspector-retry: a cold dev server can drop the first request for the inspector's chunk (a proxy
    // timeout while it compiles), which used to leave Select unavailable until the page was reloaded.
    const load = () => {
      import("./CocodlyPreviewInspector")
        .then((m) => {
          if (!cancelled) stop = m.startCocodlyInspector({ target });
        })
        .catch((error) => {
          console.warn("[cocodly] preview inspector did not load", error);
          if (cancelled || attempt >= 4) return;
          attempt += 1;
          timer = window.setTimeout(load, 1500 * attempt);
        });
    };
    load();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (stop) stop();
    };
  }, [target]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const pathname = window.location.pathname || "/";
    const scrollKey = SCROLL_KEY + ":" + pathname;
    const saved = safeSession.get(scrollKey);
    if (saved) {
      safeSession.del(scrollKey);
      const y = Number(saved);
      if (Number.isFinite(y) && y > 0) {
        requestAnimationFrame(() => window.scrollTo(0, y));
      }
    }
    const onBeforeUnload = () => {
      safeSession.set(scrollKey, String(window.scrollY));
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  useEffect(() => {
    if (!target || typeof window === "undefined") return;
    if (window.parent === window.self) return;

    const onParentMessage = (event) => {
      if (event.origin !== target) return;
      const data = event.data;
      if (!data || typeof data !== "object" || data.v !== VERSION) return;
      if (data.type === RELOAD_TYPE) {
        window.location.reload();
        return;
      }
      if (data.type !== NAVIGATE_TYPE) return;
      const path = typeof data.pathname === "string" ? data.pathname.trim() : "";
      if (!path.startsWith("/") || path.startsWith("//") || path.includes("://")) return;
      const rawSearch = typeof data.search === "string" ? data.search.trim() : "";
      const search = !rawSearch ? "" : rawSearch.startsWith("?") ? rawSearch : "?" + rawSearch;
      router.push(path + search);
    };
    window.addEventListener("message", onParentMessage);
    return () => window.removeEventListener("message", onParentMessage);
  }, [target, router]);

  // A feature answered "isn't set up" (capabilities/core/report.ts): tell the builder, which points the owner at
  // the key. Only to the builder's own origin, never "*": published sites ship this bridge too, and anyone may frame them.
  useEffect(() => {
    if (typeof window === "undefined" || window.parent === window.self || !target) return;
    const sent = new Set();
    const onNotConfigured = (event) => {
      const raw = event && event.detail ? event.detail.feature : null;
      const feature = typeof raw === "string" && raw.trim() ? raw.trim().slice(0, 60) : null;
      const key = feature || "";
      if (sent.has(key)) return;
      sent.add(key);
      try {
        window.parent.postMessage({ type: NOT_CONFIGURED_TYPE, v: VERSION, feature }, target);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener(NOT_CONFIGURED_EVENT, onNotConfigured);
    return () => window.removeEventListener(NOT_CONFIGURED_EVENT, onNotConfigured);
  }, [target]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    /** Standalone preview tabs must not postMessage to localhost — that triggers local-network permission prompts. */
    if (window.parent === window.self) return;

    const postNav = (reason) => {
      const pathname = window.location.pathname || "/";
      const params = new URLSearchParams(window.location.search || "");
      params.delete("_cocodly_t");
      const q = params.toString();
      const search = q ? "?" + q : "";
      const full = pathname + search;
      if (reason !== "pop" && full === last.current) return;
      last.current = full;
      try {
        window.parent.postMessage(
          {
            type: TYPE,
            v: VERSION,
            pathname,
            search,
            href: window.location.href,
            reason: reason || "replace",
            canNavigate: Boolean(target),
          },
          postTarget,
        );
      } catch {
        /* ignore */
      }
    };

    const onPopState = () => postNav("pop");

    const origPush = history.pushState.bind(history);
    const origReplace = history.replaceState.bind(history);
    const wrappedReplace = function (...args) {
      const ret = origReplace.apply(this, args);
      postNav("replace");
      return ret;
    };
    history.replaceState = wrappedReplace;
  /** Iframes share session history with the builder — use replace so one browser-back leaves the studio. */
    history.pushState = function (...args) {
      try {
        return wrappedReplace.apply(this, args);
      } catch {
        const ret = origPush.apply(this, args);
        postNav("push");
        return ret;
      }
    };
    const onHashChange = () => postNav("replace");
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onHashChange);
    postNav("replace");

    /** Next.js App Router and some SPAs navigate without hitting patched pushState immediately. */
    const poll = window.setInterval(() => postNav("replace"), 450);

    /** The builder covers the frame with a restoring state when this stops (the workspace was stopped). */
    const postAlive = () => {
      try {
        window.parent.postMessage({ type: ALIVE_TYPE, v: VERSION }, postTarget);
      } catch {
        /* ignore */
      }
    };
    postAlive();
    const alive = window.setInterval(postAlive, 3000);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onHashChange);
      window.clearInterval(poll);
      window.clearInterval(alive);
      history.pushState = origPush;
      history.replaceState = origReplace;
    };
  }, [postTarget]);

  useEffect(() => {
    if (!pathnameFromRouter || typeof window === "undefined") return;
    if (window.parent === window.self) return;
    const params = new URLSearchParams(window.location.search || "");
    params.delete("_cocodly_t");
    const q = params.toString();
    const search = q ? "?" + q : "";
    const full = pathnameFromRouter + search;
    if (full === last.current) return;
    last.current = full;
    try {
      window.parent.postMessage(
        {
          type: TYPE,
          v: VERSION,
          pathname: pathnameFromRouter,
          search,
          href: window.location.href,
          reason: "pathname",
          canNavigate: Boolean(target),
        },
        postTarget,
      );
    } catch {
      /* ignore */
    }
  }, [pathnameFromRouter, postTarget]);

  return null;
}

function errorFixSignature(e) {
  if (!e) return "";
  return normalizeWhitespace(e.detail || e.message || "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/:\d+(?::\d+)?/g, "")
    .replace(/0x[0-9a-f]+/gi, "")
    .slice(0, 160);
}

function CocodlyPreviewErrorFix() {
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);
  const target = (process.env.NEXT_PUBLIC_COCODLY_BUILDER_PARENT_ORIGIN ?? "").trim();
  const runtimeErrorRef = useRef(null);
  const errorRef = useRef(null);
  const autoSigRef = useRef("");
  const autoCountRef = useRef(0);
  // Per page load: after this many DISTINCT auto-fixes, stop firing without a
  // click so the error stays visible and the user can prompt / click Fix.
  // Keep in sync with PREVIEW_AUTO_FIX_MAX_PER_GENERATION (studio + billing).
  const AUTO_FIX_MAX = 2;

  const postFix = (auto) => {
    const current = errorRef.current;
    if (!current || !target) return;
    try {
      window.parent.postMessage(
        {
          type: FIX_TYPE,
          v: VERSION,
          message: current.message,
          detail: current.detail,
          pathname: window.location.pathname || "/",
          href: window.location.href,
          auto: auto === true,
        },
        target,
      );
      setSent(true);
    } catch {
      setSent(false);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.parent === window.self) return;

    const mergeError = () => {
      const overlay = scrapePreviewErrors();
      const runtime = runtimeErrorRef.current;
      const next = overlay || runtime || null;
      errorRef.current = next;
      if (next) {
        setError(next);
        // Auto-detect → auto-fix: the FIRST time we see a given error (deduped by
        // normalized signature) hand it straight to the parent so it self-heals
        // without a click. Capped per page load; the manual button below is the
        // uncapped fallback once the cap is hit.
        const sig = errorFixSignature(next);
        if (sig && autoSigRef.current !== sig) {
          autoSigRef.current = sig;
          setSent(false);
          if (target && autoCountRef.current < AUTO_FIX_MAX) {
            autoCountRef.current += 1;
            window.setTimeout(() => postFix(true), 600);
          }
        }
        return;
      }
      autoSigRef.current = "";
      setError(null);
      setSent(false);
    };

    const onWindowError = (event) => {
      const message = normalizeWhitespace(event?.message || event?.error?.message || "");
      if (!message) return;
      const stack = typeof event?.error?.stack === "string" ? event.error.stack : "";
      runtimeErrorRef.current = {
        kind: "runtime",
        message: message.slice(0, 2000),
        detail: stack ? stack.slice(0, 6000) : message.slice(0, 6000),
      };
      mergeError();
    };

    const onRejection = (event) => {
      const reason = event?.reason;
      const message = normalizeWhitespace(
        typeof reason === "string" ? reason : reason?.message || String(reason || ""),
      );
      if (!message) return;
      const stack = typeof reason?.stack === "string" ? reason.stack : "";
      runtimeErrorRef.current = {
        kind: "runtime",
        message: message.slice(0, 2000),
        detail: stack ? stack.slice(0, 6000) : message.slice(0, 6000),
      };
      mergeError();
    };

    mergeError();
    const observer = new MutationObserver(() => mergeError());
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    window.addEventListener("error", onWindowError);
    window.addEventListener("unhandledrejection", onRejection);
    const poll = window.setInterval(mergeError, 1200);

    return () => {
      observer.disconnect();
      window.removeEventListener("error", onWindowError);
      window.removeEventListener("unhandledrejection", onRejection);
      window.clearInterval(poll);
    };
  }, []);

  if (!error || !target) return null;

  // Manual click is the uncapped fallback (always honored, only debounced by
  // the disabled state while a request is in flight).
  const onFix = () => {
    if (sent) return;
    postFix(false);
  };

  return (
    <button
      type="button"
      onClick={onFix}
      disabled={sent}
      aria-label={sent ? "Sent to Cocodly to fix" : "Send this error to Cocodly to fix"}
      style={{
        position: "fixed",
        bottom: 16,
        left: 16,
        zIndex: 2147483646,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
        width: 44,
        height: 44,
        padding: 0,
        borderRadius: "9999px",
        border: "1px solid rgba(255,255,255,0.25)",
        background: sent ? "rgba(0,0,0,0.6)" : "#000000",
        boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
        color: "#ffffff",
        cursor: sent ? "default" : "pointer",
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        fontSize: sent ? 13 : 9,
        fontWeight: 600,
        letterSpacing: sent ? 0 : "0.04em",
        textTransform: "uppercase",
        lineHeight: 1,
        backdropFilter: "blur(8px)",
      }}
    >
      {sent ? "✓" : "Fix"}
    </button>
  );
}

function CocodlyPreviewBadge() {
  const [dismissed, setDismissed] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (safeSession.get(BADGE_DISMISS_KEY) === "1") {
      setDismissed(true);
      return;
    }
    setDismissed(false);
  }, []);

  if (!mounted || dismissed) return null;
  if (typeof window !== "undefined" && window.self !== window.top) return null;

  const badgeEnabled = (process.env.NEXT_PUBLIC_COCODLY_PREVIEW_BADGE ?? "1") !== "0";
  if (!badgeEnabled) return null;

  const workspace = (process.env.NEXT_PUBLIC_COCODLY_WORKSPACE_URL ?? "").trim();
  const builderOrigin = (process.env.NEXT_PUBLIC_COCODLY_BUILDER_PARENT_ORIGIN ?? "").trim();
  const siteId = (process.env.NEXT_PUBLIC_COCODLY_SITE_ID ?? "").trim();
  const publicWorkspace = pickPublicUrl(workspace);
  const publicBuilder = pickPublicUrl(builderOrigin);
  // "Edit with Cocodly" remixes this published site into the visitor's own Cocodly workspace
  // (an editable copy). Prefer the siteId-specific remix landing route; fall back to the generic
  // workspace/app origin only when we don't have the builder origin + siteId injected.
  const href =
    publicBuilder && siteId
      ? publicBuilder + "/community/remix/" + encodeURIComponent(siteId) + "?from=watermark"
      : publicWorkspace || PUBLIC_APP_ORIGIN;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 12,
        right: 12,
        // Over page content (sticky bars are z-40) but under dialogs and sheets (z-50): above
        // them it covered a bottom sheet's submit button on phones.
        zIndex: 45,
        display: "flex",
        alignItems: "stretch",
        height: 26,
        borderRadius: 7,
        border: "1px solid rgba(255,255,255,0.14)",
        background: "rgba(24,24,27,0.96)",
        boxShadow: "0 6px 20px rgba(0,0,0,0.28)",
        backdropFilter: "blur(8px)",
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        fontSize: 12,
        lineHeight: 1,
      }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "0 10px 0 8px",
          color: "#ffffff",
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.78)", fontWeight: 400 }}>Edit with</span>
        <img
          src={BADGE_LOGO_SRC}
          alt=""
          width={16}
          height={16}
          style={{ borderRadius: 3, display: "block", objectFit: "contain", flexShrink: 0 }}
        />
        <span style={{ color: "#ffffff", fontWeight: 700 }}>Cocodly</span>
      </a>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => {
          safeSession.set(BADGE_DISMISS_KEY, "1");
          setDismissed(true);
        }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 26,
          border: "none",
          borderLeft: "1px solid rgba(255,255,255,0.12)",
          background: "transparent",
          color: "rgba(161,161,170,0.9)",
          cursor: "pointer",
          borderRadius: "0 7px 7px 0",
          fontSize: 14,
          lineHeight: 1,
          padding: 0,
        }}
      >
        ×
      </button>
    </div>
  );
}

function CocodlyTrafficBeacon() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    // Don't count preview embeds (community / dashboard cards iframe the live deployed site) as real
    // visits — only top-level loads are real traffic.
    if (typeof window !== "undefined" && window.self !== window.top) return;
    const siteId = (process.env.NEXT_PUBLIC_COCODLY_SITE_ID ?? "").trim();
    // Only a published site has this set (build-provision-env). The preview sandbox does not,
    // and a visit to the preview is not traffic — guessing the builder's URL there posted to
    // a dev machine's localhost from the visitor's browser.
    const endpoint = (process.env.NEXT_PUBLIC_COCODLY_ANALYTICS_URL ?? "").trim();
    if (!siteId || !endpoint) return;

    const payload = JSON.stringify({ siteId });
    const postTraffic = () => {
      void fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
        credentials: "omit",
        mode: "cors",
      }).catch(() => undefined);
    };
    try {
      const sameOrigin =
        typeof window !== "undefined" &&
        new URL(endpoint, window.location.href).origin === window.location.origin;
      if (sameOrigin && typeof navigator !== "undefined" && navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
        return;
      }
    } catch {
      /* fall through */
    }
    postTraffic();
  }, []);

  return null;
}

export function CocodlyPreviewBridge() {
  return (
    <>
      <BridgeInner />
      <CocodlyPreviewErrorFix />
      <CocodlyTrafficBeacon />
      <CocodlyPreviewBadge />
    </>
  );
}

/** Notifies the builder iframe parent once page content has painted (after children mount). */
export function CocodlyPreviewPaintNotifier({ children }: { children: ReactNode }) {
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.parent === window.self) return;
    const target = (process.env.NEXT_PUBLIC_COCODLY_BUILDER_PARENT_ORIGIN ?? "").trim();
    const postTarget = target || "*";

    const nudgeViewportObservers = () => {
      try {
        window.dispatchEvent(new Event("scroll"));
        window.dispatchEvent(new Event("resize"));
        let el = document.documentElement;
        while (el) {
          const parent = el.parentElement;
          if (!parent) break;
          const style = window.getComputedStyle(parent);
          const scrollable =
            /(auto|scroll)/.test(style.overflowY) || /(auto|scroll)/.test(style.overflow);
          if (scrollable) {
            try {
              parent.dispatchEvent(new Event("scroll"));
            } catch {
              /* ignore */
            }
          }
          el = parent;
        }
      } catch {
        /* ignore */
      }
    };

    const notify = () => {
      if (notifiedRef.current) return;
      notifiedRef.current = true;
      nudgeViewportObservers();
      window.setTimeout(nudgeViewportObservers, 120);
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nudgeViewportObservers();
        window.setTimeout(notify, 300);
      });
    });
  }, []);

  return <>{children}</>;
}
