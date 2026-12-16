// @ts-nocheck — Cocodly-managed Select mode for the studio preview (generated plain JS; excluded from project tsc).
"use client";
// cocodly-preview-inspector/v31.10

const VERSION = 1;
const MODE_TYPE = "cocodly:inspect";
const PICK_TYPE = "cocodly:inspect-pick";
const EXIT_TYPE = "cocodly:inspect-exit";
const READY_TYPE = "cocodly:inspect-ready";
const UPDATE_TYPE = "cocodly:inspect-update";
const FOCUS_TYPE = "cocodly:inspect-focus";
const TOKENS_TYPE = "cocodly:inspect-tokens";
const TEXT_TYPE = "cocodly:inspect-text";
const ASK_TYPE = "cocodly:inspect-ask";
const KEY_TYPE = "cocodly:inspect-key";
const EDITING_TYPE = "cocodly:inspect-editing";
const TEXT_RESULT_TYPE = "cocodly:inspect-text-result";
const CLASS_TYPE = "cocodly:inspect-class";
const LOC_ATTR = "data-cdly-loc";
const EDIT_ATTR = "data-cdly-edit";
const LIMITS = {"text":160,"classes":300,"html":1200,"maxSelections":8};
const EDIT_LIMITS = {"text":2000,"classes":2000,"tokens":40};
const COLOR_ROLES = ["background","foreground","surface","surface-2","muted","border","primary","on-primary","accent","on-accent","secondary"];
/** The inline CSS a pick's instant preview may set (see classesToPreviewCss), and what its values may look like. */
const PREVIEW_PROPS = ["font-size","line-height","font-weight","color","background-color","padding","padding-top","padding-right","padding-bottom","padding-left","border-radius"];
const PREVIEW_VALUE = /^[\w\s.()%,#/-]{1,80}$/;
/** An unsaved preview is dropped after this long even if the classes never change. */
const PREVIEW_SETTLE_MS = 8000;
const BLUE = "#2563eb";
const SWALLOW = ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "dblclick", "auxclick", "contextmenu", "submit"];
/** A hovered element covering more than this share of the viewport gets an outline only, no tint. */
const LARGE_SHARE = 0.35;
const TAB_GAP = 3;
/** "Double-click to edit the text" shows on this many picks per page load at most, and this long. */
const TEXT_HINT_MAX = 3;
const PILL_MS = 5000;
/** Two clicks on one element this close together are a double-click, not a second pick. */
const DOUBLE_MS = 450;
/** How often kept picks are read again for changes a hot reload made. */
const UPDATE_EVERY_MS = 400;

const KIND_NAMES = {
  a: "Link", button: "Button", img: "Image", picture: "Image", svg: "Icon", video: "Video",
  h1: "Heading", h2: "Heading", h3: "Heading", h4: "Heading", h5: "Heading", h6: "Heading",
  p: "Text", span: "Text", strong: "Text", em: "Text", small: "Text", blockquote: "Text", label: "Label",
  li: "List item", ul: "List", ol: "List", input: "Input", textarea: "Text box", select: "Dropdown", form: "Form",
  nav: "Navigation", header: "Header", footer: "Footer", section: "Section", table: "Table", div: "Block",
};

function elementKindName(tag) {
  return KIND_NAMES[String(tag || "").toLowerCase()] || "Element";
}

// "home-hero-modular-cards-2-proof-1" on "/" → "Hero"; "home-root" → "Home"; "pricing-table" → "Pricing".
function shortSectionName(sectionId, pathname) {
  const words = String(sectionId || "").toLowerCase().split(/[-_\s]+/).filter(Boolean);
  if (words.length === 0) return "";
  const page = String(pathname || "/").split("/").filter(Boolean)[0] || "home";
  let i = 0;
  while (i < words.length && words[i] === page) i++;
  const rest = words.slice(i).filter((w) => w !== "root" && !/^\d+$/.test(w));
  const word = rest[0] || page;
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function cssEscape(value) {
  return window.CSS && CSS.escape ? CSS.escape(value) : String(value).replace(/["\\]/g, "\\$&");
}

function locOf(el) {
  return el && el.getAttribute ? el.getAttribute(LOC_ATTR) : null;
}

function flagsOf(el) {
  return (el && el.getAttribute && el.getAttribute(EDIT_ATTR)) || "";
}

function sameLoc(loc) {
  return loc ? Array.prototype.slice.call(document.querySelectorAll("[" + LOC_ATTR + '="' + cssEscape(loc) + '"]')) : [];
}

function pickable(el) {
  if (!el || el.nodeType !== 1) return false;
  const tag = el.tagName.toLowerCase();
  return tag !== "html" && tag !== "body" && tag !== "head" && tag !== "script" && tag !== "style";
}

function cleanHtml(el) {
  const html = String(el.outerHTML || "")
    .replace(new RegExp("\\s(" + LOC_ATTR + "|" + EDIT_ATTR + ')="[^"]*"', "g"), "")
    .replace(/<!--[\s\S]*?-->/g, "");
  return html.length > LIMITS.html ? html.slice(0, LIMITS.html) + "…" : html;
}

function squash(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function classOf(el) {
  return String((el.getAttribute && el.getAttribute("class")) || "");
}

/** The element shows one text node and nothing else: what an in-place edit swaps for the typed text. */
function hasOnlyText(el) {
  return el.childNodes.length === 1 && el.firstChild.nodeType === 3;
}

/** Text the page can edit in place: the loader says it is plain text, and React rendered it as one text node. */
function editableText(el) {
  return flagsOf(el).indexOf("t") !== -1 && hasOnlyText(el);
}

/**
 * Text read from a variable ({service.title}). The loader only marks the candidate; the studio asks the server whether
 * it can follow it to a string in the code, and the answer comes back in the mode message (dataText).
 */
function dataCandidate(el) {
  return flagsOf(el).indexOf("d") !== -1 && hasOnlyText(el);
}

/** What the pill says when text can't be typed over, by the reason the server gave. */
const DATA_MESSAGES = {
  no: "This text is put together by the site, so it can't be typed over. Ask in chat to change it.",
  shared: "This text is also used in other places. Ask in chat to change it everywhere, or just here.",
  props: "This text comes from another part of your site, so it can't be edited here. Ask in chat to change it.",
  elsewhere: "This text is kept in a separate part of your site, so it can't be edited here. Ask in chat to change it.",
};
/** How long a double-click waits for the studio's answer about a candidate before giving up. */
const DATA_WAIT_MS = 2500;

/**
 * The site's design tokens, from the custom properties its stylesheets set on :root: colour roles (resolved to a
 * colour), the type ramp (--text-<name>, at this width) and the radius scale (--radius-<name>).
 */
function readTokens() {
  const names = new Set();
  const walk = (rules) => {
    for (let i = 0; i < rules.length; i++) {
      const r = rules[i];
      if (r.cssRules) {
        try {
          walk(r.cssRules);
        } catch (e) {}
      }
      if (r.style && r.selectorText && r.selectorText.indexOf(":root") !== -1) {
        for (let j = 0; j < r.style.length; j++) if (r.style[j].indexOf("--") === 0) names.add(r.style[j]);
      }
    }
  };
  for (const sheet of Array.prototype.slice.call(document.styleSheets)) {
    let rules = null;
    try {
      rules = sheet.cssRules;
    } catch (e) {}
    if (rules) walk(rules);
  }
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;transition:none !important";
  // A role's colour. A value that is not a colour (channels such as "30 58 138") makes the probe fall back to the
  // colour it inherits, so it is read under two different parents: the answers only agree for a real colour.
  const holder = document.createElement("div");
  holder.style.cssText = probe.style.cssText;
  document.documentElement.appendChild(holder);
  holder.appendChild(probe);
  const colorOf = (value) => {
    const answers = ["rgb(1, 2, 3)", "rgb(4, 5, 6)"].map((parent) => {
      holder.style.color = parent;
      probe.style.color = "";
      probe.style.color = value;
      return getComputedStyle(probe).color;
    });
    return answers[0] === answers[1] ? answers[0] : null;
  };
  const colors = [];
  for (const role of COLOR_ROLES) {
    if (!names.has("--" + role)) continue;
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--" + role).trim();
    const value = colorOf("var(--" + role + ")") || (raw ? colorOf("rgb(" + raw + ")") || colorOf("hsl(" + raw + ")") : null);
    colors.push({ name: role, value: value || "" });
  }
  const ramp = [];
  const radius = [];
  names.forEach((name) => {
    let m = /^--text-([a-z0-9-]+)$/.exec(name);
    if (m && ramp.length < EDIT_LIMITS.tokens) {
      probe.style.fontSize = "var(" + name + ")";
      const px = parseFloat(getComputedStyle(probe).fontSize);
      if (px > 0) ramp.push({ name: m[1], px: Math.round(px * 10) / 10 });
      return;
    }
    m = /^--radius-([a-z0-9]+)$/.exec(name);
    if (m && radius.length < EDIT_LIMITS.tokens) {
      probe.style.borderTopLeftRadius = "var(" + name + ")";
      const px = parseFloat(getComputedStyle(probe).borderTopLeftRadius);
      if (px >= 0) radius.push({ name: m[1], px: px });
    }
  });
  holder.remove();
  return { colors: colors, ramp: ramp, radius: radius };
}

const ICON_POINTER =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4l7 17 2.5-7.5L21 11z"/></svg>';

export function startCocodlyInspector(options) {
  const target = options.target;
  let on = false;
  let hovered = null;
  let keep = [];
  let seq = 0;
  let frame = 0;
  const picked = new Map(); // id → { el, loc, index, sent }
  // Direct edits.
  let editMode = "off";
  let focusId = null;
  let textHint = false;
  let textHintsShown = 0;
  let editing = null; // { el, id, loc, tag, before, node, value, outline }
  const pendingText = new Map(); // editId → { node, value }
  const previews = new Map(); // pick id → { el, saved: Map(prop → old inline value), classes, settledAt }
  let pill = null; // { el, text, ask, until }
  let lastClick = { el: null, at: 0 };
  let dataText = {}; // pick id → "ok" | "no" | "shared" | "props" | "elsewhere" (absent: the studio is still checking)
  let pendingDbl = null; // a double-click on a candidate whose answer hasn't come yet: { el, id, x, y, timer }
  let lastFocusSig = "";
  let lastTokensSig = "";
  let lastUpdateCheck = 0;
  let moving = false;
  let pointer = null; // { x, y } while the pointer is over the page
  let toolbarRect = null; // where the studio drew its toolbar, in this page's coordinates
  let bottomInset = 0; // the studio's saved bar covers this much of the bottom
  let movingTimer = 0;

  const host = document.createElement("cocodly-inspector");
  host.style.cssText = "all: initial; position: fixed; inset: 0; pointer-events: none; z-index: 2147483647;";
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML =
    "<style>" +
    ":host{all:initial}" +
    "*{box-sizing:border-box}" +
    // The card and the pill set their own display, which would otherwise win over the hidden attribute.
    "[hidden]{display:none !important}" +
    ".hov{position:fixed;pointer-events:none;border:1px solid " + BLUE + ";border-radius:2px;background:rgba(37,99,235,.06)}" +
    ".hov.large{background:none}" +
    ".sel{position:fixed;pointer-events:none;border:2px solid " + BLUE + ";border-radius:2px}" +
    ".sel.editing{border-style:dashed}" +
    ".sel.editing i{display:none}" +
    ".sel i{position:absolute;width:8px;height:8px;background:#fff;border:1.5px solid " + BLUE + ";border-radius:1px}" +
    ".sel i.tl{left:-5px;top:-5px}.sel i.tr{right:-5px;top:-5px}.sel i.bl{left:-5px;bottom:-5px}.sel i.br{right:-5px;bottom:-5px}" +
    ".sel.el i.tl,.sel.el i.bl{left:1px}.sel.er i.tr,.sel.er i.br{right:1px}.sel.et i.tl,.sel.et i.tr{top:1px}.sel.eb i.bl,.sel.eb i.br{bottom:1px}" +
    ".tab{position:fixed;pointer-events:none;background:" + BLUE + ";color:#fff;font:600 11px/1 ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;" +
    "padding:4px 7px;border-radius:4px 4px 4px 0;white-space:nowrap;max-width:calc(100vw - 8px);overflow:hidden;text-overflow:ellipsis}" +
    ".tab.below{border-radius:0 4px 4px 4px}" +
    ".tab .n{opacity:.75;font-weight:500}" +
    ".card{position:fixed;left:50%;transform:translateX(-50%);pointer-events:none;width:min(360px,calc(100vw - 16px));" +
    "background:rgba(17,24,39,.94);color:#fff;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:10px 12px;" +
    "box-shadow:0 8px 24px rgba(0,0,0,.18);font:500 12px/1.3 ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;display:grid;gap:7px}" +
    ".row{display:flex;align-items:center;gap:8px}" +
    ".title{font-size:13px;font-weight:600}" +
    ".count{margin-left:auto;font-size:11px;font-weight:600;padding:2px 8px;border-radius:4px;background:rgba(37,99,235,.9)}" +
    ".keys{color:rgba(255,255,255,.62);gap:10px;flex-wrap:wrap}" +
    ".keys span{display:inline-flex;align-items:center;gap:5px}" +
    "kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;padding:1px 6px;border-radius:4px;" +
    "background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);font-family:inherit;font-size:11px;font-weight:600;line-height:16px;color:#fff}" +
    ".pill{position:fixed;pointer-events:none;display:inline-flex;align-items:center;gap:8px;max-width:calc(100vw - 8px);" +
    "background:rgba(17,24,39,.94);color:#fff;border-radius:8px;padding:7px 10px;box-shadow:0 8px 24px rgba(0,0,0,.18);" +
    "font:500 12px/1.3 ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;white-space:nowrap}" +
    ".pill kbd{font-size:10.5px;line-height:15px}" +
    ".pill button{pointer-events:auto;cursor:pointer;font:600 12px/1 inherit;font-family:inherit;color:#18181b;background:#fff;" +
    "border:0;border-radius:6px;padding:5px 9px}" +
    ".pill button:focus-visible{outline:2px solid #93c5fd;outline-offset:2px}" +
    "</style>" +
    '<div class="sels"></div><div class="hov" hidden></div><div class="tabs"></div><div class="tab" data-hover hidden></div>' +
    '<div class="card" hidden>' +
    '<div class="row title">' + ICON_POINTER + '<span>Click an element to select it</span><span class="count" hidden></span></div>' +
    '<div class="row keys"><span><kbd>Shift</kbd>add more</span><span><kbd>Alt</kbd>parent</span><span><kbd>Esc</kbd>deselect, then exit</span></div>' +
    "</div>" +
    '<div class="pill" role="status" hidden></div>';
  const card = root.querySelector(".card");
  const count = root.querySelector(".count");
  const hoverBox = root.querySelector(".hov");
  const hoverTab = root.querySelector("[data-hover]");
  const sels = root.querySelector(".sels");
  const tabs = root.querySelector(".tabs");
  const pillBox = root.querySelector(".pill");
  const cursor = document.createElement("style");
  cursor.textContent = "*{cursor:crosshair !important}[data-cdly-editing],[data-cdly-editing] *{cursor:text !important}";

  function post(message) {
    try {
      window.parent.postMessage(Object.assign({ v: VERSION }, message), target);
    } catch (e) {}
  }

  /** Puts a box `pad` px outside the element's rectangle. */
  // The frame sits "pad" outside the element but never outside the window: a full-width header or a tall section
  // would otherwise lose its border and corner handles off the edge, and look like a plain outline.
  function placeBox(box, r, pad) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = Math.max(1, r.left - pad);
    const top = Math.max(1, r.top - pad);
    const right = Math.max(left, Math.min(vw - 1, r.right + pad));
    const bottom = Math.max(top, Math.min(vh - 1, r.bottom + pad));
    box.style.left = left + "px";
    box.style.top = top + "px";
    box.style.width = right - left + "px";
    box.style.height = bottom - top + "px";
    // Handles are centred on the corners; where a corner is within their reach of the edge they move inside.
    box.classList.toggle("el", left < 5);
    box.classList.toggle("er", right > vw - 5);
    box.classList.toggle("et", top < 5);
    box.classList.toggle("eb", bottom > vh - 5);
  }

  function describe(el) {
    const loc = locOf(el);
    const section = el.closest("[data-editable-id]");
    const sectionId = section ? section.getAttribute("data-editable-id") : null;
    const all = loc ? sameLoc(loc) : [];
    return { loc: loc, sectionId: sectionId, repeat: all.length || 1, index: Math.max(0, all.indexOf(el)) };
  }

  function nameOf(el, d) {
    const section = shortSectionName(d.sectionId, window.location.pathname);
    return {
      text: elementKindName(el.tagName) + (section ? " · " + section : ""),
      count: d.repeat > 1 ? d.index + 1 + " of " + d.repeat : "",
    };
  }

  function pickPayload(id, el, d, additive) {
    return {
      id: id,
      loc: d.loc,
      tag: el.tagName.toLowerCase(),
      sectionId: d.sectionId,
      pathname: window.location.pathname,
      text: String(el.innerText || el.getAttribute("alt") || el.getAttribute("aria-label") || "").slice(0, LIMITS.text),
      classes: classOf(el).slice(0, LIMITS.classes),
      html: cleanHtml(el),
      repeat: d.repeat,
      index: d.index,
      additive: additive,
    };
  }

  /**
   * The name tab sits on the frame's top-left corner, outside the element, so it never covers what's being pointed
   * at however short the element is. It goes below when there's no room above (or the hint card is there), and stays
   * inside the preview's left and right edges.
   */
  function placeTab(tab, r, pad, avoid) {
    const w = tab.offsetWidth;
    const h = tab.offsetHeight;
    const left = Math.max(4, Math.min(r.left - pad, window.innerWidth - w - 4));
    let top = r.top - pad - h - TAB_GAP + 1;
    let below = top < 4;
    if (!below && avoid && left < avoid.right && left + w > avoid.left && top < avoid.bottom && top + h > avoid.top) below = true;
    if (below) top = Math.min(window.innerHeight - h - 4, r.bottom + pad + TAB_GAP - 1);
    tab.classList.toggle("below", below);
    tab.style.left = left + "px";
    tab.style.top = top + "px";
  }

  function setTabText(tab, name) {
    tab.textContent = name.text;
    if (name.count) {
      const n = document.createElement("span");
      n.className = "n";
      n.textContent = " · " + name.count;
      tab.appendChild(n);
    }
  }

  /**
   * The pill sits under the element's frame (above it at the bottom of the page), inside the side edges, and never
   * under the studio's toolbar: it goes past the toolbar's far side when the two would meet.
   */
  function placePill(r) {
    const w = pillBox.offsetWidth;
    const h = pillBox.offsetHeight;
    const left = Math.max(4, Math.min(r.left - 4, window.innerWidth - w - 4));
    let top = r.bottom + 12;
    if (top + h > window.innerHeight - 4) top = Math.max(4, r.top - h - 30);
    const t = toolbarRect;
    if (t && left < t.x + t.width && left + w > t.x && top < t.y + t.height && top + h > t.y) {
      const below = t.y + t.height + 8;
      top = t.y >= r.top && below + h <= window.innerHeight - 4 ? below : Math.max(4, t.y - h - 8);
    }
    pillBox.style.left = left + "px";
    pillBox.style.top = top + "px";
  }

  /** Shows a short note under an element; `keys` are shown as key caps, `ask` adds "Ask in chat" for that pick. */
  function showPill(el, parts, ask, sticky) {
    pillBox.textContent = "";
    for (const part of parts) {
      if (part.key) {
        const k = document.createElement("kbd");
        k.textContent = part.key;
        pillBox.appendChild(k);
      } else {
        pillBox.appendChild(document.createTextNode(part.text));
      }
    }
    if (ask) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Ask in chat";
      b.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        post({ type: ASK_TYPE, id: ask });
        hidePill();
      });
      pillBox.appendChild(b);
    }
    pill = { el: el, until: sticky ? Infinity : Date.now() + PILL_MS };
    sync();
  }

  function hidePill() {
    pill = null;
    pillBox.hidden = true;
  }

  // A picked element can be replaced by a hot reload; find it again by its line and position among its siblings.
  function resolve(entry) {
    if (entry.el && entry.el.isConnected) return entry.el;
    const again = entry.loc ? sameLoc(entry.loc)[entry.index] : null;
    if (again) entry.el = again;
    return again || null;
  }

  // Picks stay framed after Select is turned off, until their chips are removed.
  function attached() {
    return on || editing !== null || keep.some((id) => picked.has(id));
  }

  function sync() {
    if (attached()) {
      if (!host.isConnected) document.documentElement.appendChild(host);
      if (!frame) frame = requestAnimationFrame(draw);
    } else {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      host.remove();
    }
  }

  /** Kept picks whose line, text or classes a hot reload changed are sent again, so the chips and the AI see them. */
  function reportUpdates() {
    const now = Date.now();
    if (now - lastUpdateCheck < UPDATE_EVERY_MS) return;
    lastUpdateCheck = now;
    for (const id of keep) {
      const entry = picked.get(id);
      const el = entry ? resolve(entry) : null;
      if (!el || (editing && editing.el === el)) continue;
      const d = describe(el);
      const payload = pickPayload(id, el, d, false);
      const sig = payload.loc + "|" + payload.text + "|" + payload.classes;
      if (entry.sent === undefined) entry.sent = sig;
      if (sig === entry.sent) continue;
      entry.sent = sig;
      entry.loc = d.loc;
      entry.index = d.index;
      post({ type: UPDATE_TYPE, pick: payload });
    }
  }

  /** Where the toolbar's element is (sent when it changes; once with "moving" while the page scrolls). */
  function reportFocus() {
    const entry = focusId && on ? picked.get(focusId) : null;
    const el = entry ? resolve(entry) : null;
    if (!el) {
      if (lastFocusSig !== "none") {
        lastFocusSig = "none";
        post({ type: FOCUS_TYPE, id: null });
      }
      return;
    }
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const flags = flagsOf(el);
    // The toolbar steps aside while the page scrolls and while text is being typed.
    const away = moving || editing !== null;
    // It also dims and lets clicks through while the pointer works elsewhere in the page, and comes back when the
    // pointer returns to its element (or the gap between the two).
    let ghost = false;
    if (pointer && toolbarRect) {
      const left = Math.min(r.left, toolbarRect.x) - 6;
      const right = Math.max(r.right, toolbarRect.x + toolbarRect.width) + 6;
      const top = Math.min(r.top, toolbarRect.y) - 6;
      const bottom = Math.max(r.bottom, toolbarRect.y + toolbarRect.height) + 6;
      ghost = pointer.x < left || pointer.x > right || pointer.y < top || pointer.y > bottom;
    }
    const which = describe(el);
    const info = {
      type: FOCUS_TYPE,
      id: focusId,
      loc: locOf(el),
      tag: el.tagName.toLowerCase(),
      classes: classOf(el).slice(0, EDIT_LIMITS.classes),
      edit: { text: editableText(el), data: dataCandidate(el), classes: flags.indexOf("c") !== -1 },
      // What the studio checks a text edit against: the text shown, and which of the same-line elements this is.
      text: hasOnlyText(el) ? String(el.firstChild.nodeValue || "").slice(0, EDIT_LIMITS.text) : "",
      index: which.index,
      repeat: which.repeat,
      rect: { x: Math.round(r.left), y: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) },
      viewport: { width: window.innerWidth, height: window.innerHeight },
      moving: away,
      ghost: ghost,
      computed: {
        fontSize: parseFloat(cs.fontSize) || 0,
        fontWeight: parseFloat(cs.fontWeight) || 0,
        color: cs.color,
        background: cs.backgroundColor,
        radius: parseFloat(cs.borderTopLeftRadius) || 0,
      },
    };
    // While the page scrolls only the "moving" state is news; the rectangle follows once it settles.
    const sig = away
      ? "moving|" + focusId
      : [focusId, ghost, info.loc, info.classes, info.edit.text, info.edit.data, info.text, info.index, info.repeat, info.rect.x, info.rect.y, info.rect.width, info.rect.height, info.viewport.width, info.viewport.height, info.computed.fontSize, info.computed.color, info.computed.background].join("|");
    if (sig === lastFocusSig) return;
    lastFocusSig = sig;
    post(info);
  }

  function reportTokens() {
    let tokens;
    try {
      tokens = readTokens();
    } catch (e) {
      return;
    }
    const sig = JSON.stringify(tokens);
    if (sig === lastTokensSig) return;
    lastTokensSig = sig;
    post({ type: TOKENS_TYPE, tokens: tokens });
  }

  function draw() {
    frame = 0;
    if (!attached()) return;

    // Picks: a frame 4px outside, corner handles, and a name tab. The one being edited gets a dashed frame.
    const pickedEls = [];
    let i = 0;
    for (const id of keep) {
      const entry = picked.get(id);
      const el = entry ? resolve(entry) : null;
      if (!el) continue;
      pickedEls.push(el);
      let box = sels.children[i];
      let tab = tabs.children[i];
      if (!box) {
        box = document.createElement("div");
        box.className = "sel";
        box.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i>';
        sels.appendChild(box);
        tab = document.createElement("div");
        tab.className = "tab";
        tabs.appendChild(tab);
      }
      const r = el.getBoundingClientRect();
      const isEditing = Boolean(editing && editing.el === el);
      placeBox(box, r, 4);
      box.classList.toggle("editing", isEditing);
      const name = nameOf(el, describe(el));
      const where = name.text.indexOf(" · ");
      setTabText(tab, isEditing ? { text: "Editing" + (where === -1 ? "" : name.text.slice(where)), count: "" } : name);
      placeTab(tab, r, 4, null);
      i++;
    }
    while (sels.children.length > i) sels.lastChild.remove();
    while (tabs.children.length > i) tabs.lastChild.remove();

    // The hint card, two rows; it moves to the bottom when what's under the pointer is near the top. Hidden while
    // editing text, where the pill says what the keys do.
    card.hidden = !on || editing !== null;
    const picks = pickedEls.length;
    count.hidden = picks === 0;
    count.textContent = picks + " selected";

    // Hover: a light outline 3px outside (no tint on big blocks) and its name tab, unless it's already picked.
    const showHover = on && !editing && hovered && hovered.isConnected && pickedEls.indexOf(hovered) === -1;
    if (showHover) {
      const r = hovered.getBoundingClientRect();
      placeBox(hoverBox, r, 3);
      hoverBox.classList.toggle("large", r.width * r.height > window.innerWidth * window.innerHeight * LARGE_SHARE);
      hoverBox.hidden = false;
      setTabText(hoverTab, nameOf(hovered, describe(hovered)));
      hoverTab.hidden = false;
      const atTop = r.top < 72;
      card.style.top = atTop ? "auto" : "8px";
      card.style.bottom = atTop ? 8 + bottomInset + "px" : "auto";
      placeTab(hoverTab, r, 3, on ? card.getBoundingClientRect() : null);
    } else {
      hoverBox.hidden = true;
      hoverTab.hidden = true;
    }

    // The pill under an element: the editing keys, a hint, or why something can't be edited here.
    if (pill && pill.until > Date.now() && pill.el && pill.el.isConnected && !moving) {
      pillBox.hidden = false;
      placePill(pill.el.getBoundingClientRect());
    } else {
      if (pill && pill.until <= Date.now()) pill = null;
      pillBox.hidden = true;
    }

    reportFocus();
    reportUpdates();
    sweepPreviews();
    frame = requestAnimationFrame(draw);
  }

  /* ---- Text editing ---------------------------------------------------------------------------------------- */

  function placeCaret(el, x, y) {
    const sel = window.getSelection();
    if (!sel) return;
    let range = null;
    if (document.caretRangeFromPoint) range = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) {
      const p = document.caretPositionFromPoint(x, y);
      if (p) {
        range = document.createRange();
        range.setStart(p.offsetNode, p.offset);
      }
    }
    sel.removeAllRanges();
    if (range && el.contains(range.startContainer)) {
      range.collapse(true);
      sel.addRange(range);
      // A double-click selects the word under it, as it does in any text field.
      if (sel.modify) {
        sel.modify("move", "backward", "word");
        sel.modify("extend", "forward", "word");
      }
    } else {
      range = document.createRange();
      range.selectNodeContents(el);
      sel.addRange(range);
    }
  }

  function startEditing(el, id, x, y) {
    const node = el.firstChild;
    const which = describe(el);
    editing = {
      el: el,
      id: id,
      loc: locOf(el),
      tag: el.tagName.toLowerCase(),
      index: which.index,
      repeat: which.repeat,
      before: node.nodeValue,
      node: node,
      value: node.nodeValue,
      outline: el.style.outline,
    };
    try {
      el.contentEditable = "plaintext-only";
    } catch (e) {
      el.contentEditable = "true";
    }
    if (el.contentEditable !== "plaintext-only") el.contentEditable = "true";
    el.setAttribute("data-cdly-editing", "");
    el.style.outline = "none";
    el.addEventListener("blur", onEditBlur);
    el.addEventListener("paste", onEditPaste);
    el.addEventListener("drop", onEditDrop);
    el.addEventListener("beforeinput", onEditBeforeInput);
    post({ type: EDITING_TYPE, on: true });
    el.focus({ preventScroll: true });
    placeCaret(el, x, y);
    showPill(el, [{ key: "Enter" }, { text: "saves" }, { key: "Esc" }, { text: "cancels" }], null, true);
    sync();
  }

  /** Puts the page's own text node back, holding `value`, so React keeps owning it. */
  function finishEditing(value) {
    const ed = editing;
    if (!ed) return;
    editing = null;
    const el = ed.el;
    el.removeEventListener("blur", onEditBlur);
    el.removeEventListener("paste", onEditPaste);
    el.removeEventListener("drop", onEditDrop);
    el.removeEventListener("beforeinput", onEditBeforeInput);
    el.removeAttribute("contenteditable");
    el.removeAttribute("data-cdly-editing");
    el.style.outline = ed.outline;
    el.replaceChildren(ed.node);
    ed.node.nodeValue = value;
    const sel = window.getSelection();
    if (sel) sel.removeAllRanges();
    hidePill();
    sync();
    post({ type: EDITING_TYPE, on: false });
    return ed;
  }

  function commitEditing() {
    if (!editing) return;
    const typed = squash(editing.el.textContent);
    const ed = editing;
    if (!typed) {
      finishEditing(ed.value);
      showPill(ed.el, [{ text: "Text can't be empty here. To remove it, ask in chat." }], ed.id, false);
      return;
    }
    if (typed === squash(ed.before)) {
      finishEditing(ed.value);
      return;
    }
    const text = typed.slice(0, EDIT_LIMITS.text);
    finishEditing(text);
    const editId = "e" + ++seq;
    pendingText.set(editId, { node: ed.node, value: ed.value });
    post({
      type: TEXT_TYPE,
      editId: editId,
      id: ed.id,
      loc: ed.loc,
      tag: ed.tag,
      index: ed.index,
      repeat: ed.repeat,
      before: ed.before.slice(0, EDIT_LIMITS.text),
      text: text,
    });
  }

  function cancelEditing() {
    if (editing) finishEditing(editing.value);
  }

  function onEditBlur() {
    commitEditing();
  }

  function onEditPaste(event) {
    event.preventDefault();
    const data = event.clipboardData ? event.clipboardData.getData("text/plain") : "";
    const text = String(data || "").replace(/\s+/g, " ");
    if (text) document.execCommand("insertText", false, text);
  }

  function onEditDrop(event) {
    event.preventDefault();
  }

  // One edit is one line of code: no new paragraphs or line breaks.
  function onEditBeforeInput(event) {
    if (event.inputType === "insertParagraph" || event.inputType === "insertLineBreak") event.preventDefault();
  }

  /** A double-click: edit the text in place, or say why it can't be edited here. */
  function onDoubleClick(el, event) {
    const entryId = lastClick.id;
    if (editMode === "busy") {
      showPill(el, [{ text: "The AI is editing your site. Direct edits resume when it's done." }], null, false);
      return;
    }
    if (editMode !== "on") return;
    if (editableText(el)) {
      startEditing(el, entryId, event.clientX, event.clientY);
      return;
    }
    if (dataCandidate(el) && entryId) {
      const status = dataText[entryId];
      if (status === "ok") {
        startEditing(el, entryId, event.clientX, event.clientY);
        return;
      }
      if (status) {
        showPill(el, [{ text: DATA_MESSAGES[status] || DATA_MESSAGES.no }], entryId, false);
        return;
      }
      // The studio is still asking the server about this one: wait for the answer rather than guess.
      if (pendingDbl && pendingDbl.timer) clearTimeout(pendingDbl.timer);
      pendingDbl = {
        el: el,
        id: entryId,
        x: event.clientX,
        y: event.clientY,
        timer: setTimeout(() => {
          const p = pendingDbl;
          pendingDbl = null;
          if (p) showPill(p.el, [{ text: "Couldn't check this text just now. Try again, or ask in chat." }], p.id, false);
        }, DATA_WAIT_MS),
      };
      showPill(el, [{ text: "Checking this text…" }], null, false);
      return;
    }
    if (squash(el.innerText)) showPill(el, [{ text: DATA_MESSAGES.no }], entryId, false);
  }

  /** The studio answered about a pick's text: finish a double-click that was waiting for it, or offer the edit. */
  function onDataText() {
    const p = pendingDbl;
    if (p && dataText[p.id]) {
      clearTimeout(p.timer);
      pendingDbl = null;
      hidePill();
      if (!p.el.isConnected || editMode !== "on" || editing) return;
      const status = dataText[p.id];
      if (status === "ok" && dataCandidate(p.el)) startEditing(p.el, p.id, p.x, p.y);
      else showPill(p.el, [{ text: DATA_MESSAGES[status] || DATA_MESSAGES.no }], p.id, false);
      return;
    }
    // A pick that turned out editable gets the same hint a plain-text pick gets.
    const entry = focusId ? picked.get(focusId) : null;
    const el = entry ? resolve(entry) : null;
    if (el && dataText[focusId] === "ok" && textHint && editMode === "on" && !editing && !pill && textHintsShown < TEXT_HINT_MAX && dataCandidate(el)) {
      textHintsShown++;
      showPill(el, [{ text: "Double-click to edit the text" }], null, false);
    }
  }

  /* ---- Pointer and keys ------------------------------------------------------------------------------------ */

  function onMove(event) {
    pointer = { x: event.clientX, y: event.clientY };
    const el = event.target;
    if (el === host || !pickable(el)) return;
    hovered = event.altKey && el.parentElement && pickable(el.parentElement) ? el.parentElement : el;
  }

  // The pointer left the preview (or the studio took focus): nothing is under it any more.
  function onLeave(event) {
    if (!event.relatedTarget) {
      hovered = null;
      pointer = null;
    }
  }
  function onBlur() {
    hovered = null;
    if (editing) commitEditing();
  }

  function onScroll() {
    moving = true;
    if (movingTimer) clearTimeout(movingTimer);
    movingTimer = setTimeout(() => {
      moving = false;
      movingTimer = 0;
    }, 160);
  }

  function swallow(event) {
    if (event.target === host) return;
    // Inside the text being edited: the caret and selection work, but the site never sees the events, and a link or
    // button being edited doesn't follow or fire.
    if (editing && editing.el.contains(event.target)) {
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (event.type === "click" || event.type === "dblclick" || event.type === "auxclick" || event.type === "submit") event.preventDefault();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    // A click elsewhere saves the text being edited (and picks what was clicked).
    if (editing && event.type === "pointerdown") commitEditing();
    // Cancelling pointerdown also cancels the focus move, so take focus here: Esc and the arrow keys then reach us.
    if (event.type === "pointerdown") window.focus();
    const base = pickable(event.target) ? event.target : null;
    const el = base && event.altKey && base.parentElement && pickable(base.parentElement) ? base.parentElement : base;
    if (!el) return;
    if (event.type === "dblclick") {
      onDoubleClick(el, event);
      return;
    }
    if (event.type !== "click") return;
    if (pill && pill.until !== Infinity) hidePill();
    // The second click of a double-click on the same element is not a new pick.
    const now = Date.now();
    if (lastClick.el === el && now - lastClick.at < DOUBLE_MS) {
      lastClick.at = now;
      return;
    }
    const d = describe(el);
    const id = "p" + ++seq + ":" + (d.loc || el.tagName.toLowerCase()).slice(-100).replace(/[^\w:.-]/g, "_");
    picked.set(id, { el: el, loc: d.loc, index: d.index });
    lastClick = { el: el, at: now, id: id };
    // Touch has no Shift: each tap adds, and chips are removed one by one.
    post({ type: PICK_TYPE, pick: pickPayload(id, el, d, Boolean(event.shiftKey) || event.pointerType === "touch") });
    if (textHint && editMode === "on" && editableText(el) && textHintsShown < TEXT_HINT_MAX) {
      textHintsShown++;
      showPill(el, [{ text: "Double-click to edit the text" }], null, false);
    }
  }

  function onKey(event) {
    if (editing) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        cancelEditing();
        return;
      }
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        event.stopPropagation();
        commitEditing();
        return;
      }
      // Typing goes to the text, not to the site's own shortcuts; Ctrl+Z undoes typing as in any text field.
      event.stopPropagation();
      return;
    }
    if (event.key === "Escape") {
      // The studio decides: it clears the selection first, and leaves Select on the next Esc.
      event.preventDefault();
      post({ type: EXIT_TYPE });
      return;
    }
    const mod = event.ctrlKey || event.metaKey;
    if (mod && !event.altKey && (event.key === "z" || event.key === "Z" || event.key === "y")) {
      event.preventDefault();
      post({ type: KEY_TYPE, action: event.key === "y" || event.shiftKey ? "redo" : "undo" });
      return;
    }
    if (event.key === "ArrowUp" && hovered && hovered.parentElement && pickable(hovered.parentElement)) {
      event.preventDefault();
      hovered = hovered.parentElement;
    }
  }

  function setOn(next) {
    if (next === on) return;
    on = next;
    if (on) {
      document.head.appendChild(cursor);
      window.addEventListener("pointermove", onMove, true);
      document.addEventListener("pointerout", onLeave, true);
      window.addEventListener("blur", onBlur);
      window.addEventListener("keydown", onKey, true);
      window.addEventListener("scroll", onScroll, true);
      window.addEventListener("resize", onScroll);
      for (const type of SWALLOW) window.addEventListener(type, swallow, true);
      reportTokens();
    } else {
      if (editing) commitEditing();
      window.removeEventListener("pointermove", onMove, true);
      document.removeEventListener("pointerout", onLeave, true);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
      for (const type of SWALLOW) window.removeEventListener(type, swallow, true);
      hovered = null;
      hidePill();
      cursor.remove();
    }
    sync();
  }

  /* ---- Messages from the studio ---------------------------------------------------------------------------- */

  function onTextResult(data) {
    const entry = typeof data.editId === "string" ? pendingText.get(data.editId) : null;
    if (!entry) return;
    pendingText.delete(data.editId);
    // Not saved: the text goes back to what the code says.
    if (data.ok !== true) entry.node.nodeValue = entry.value;
  }

  /** Takes an instant preview back: the element's own inline values return. */
  function revertPreview(id) {
    const p = previews.get(id);
    previews.delete(id);
    if (!p || !p.el) return;
    p.saved.forEach((old, prop) => {
      if (old) p.el.style.setProperty(prop, old);
      else p.el.style.removeProperty(prop);
    });
  }

  // A saved preview goes once the hot reload brings the saved classes (the element's class changes), or after a while.
  function sweepPreviews() {
    previews.forEach((p, id) => {
      if (!p.el.isConnected) previews.delete(id);
      else if (p.settledAt && (classOf(p.el) !== p.classes || Date.now() - p.settledAt > PREVIEW_SETTLE_MS)) revertPreview(id);
    });
  }

  function onClassMessage(data) {
    if (typeof data.id !== "string") return;
    if (data.settle === true) {
      const p = previews.get(data.id);
      if (p) p.settledAt = Date.now();
      return;
    }
    if (data.css === null) {
      revertPreview(data.id);
      return;
    }
    const entry = picked.get(data.id);
    const el = entry ? resolve(entry) : null;
    if (!el || !data.css || typeof data.css !== "object") return;
    let p = previews.get(data.id);
    if (!p || p.el !== el) {
      p = { el: el, saved: new Map(), classes: classOf(el), settledAt: 0 };
      previews.set(data.id, p);
    }
    p.settledAt = 0;
    for (const prop of Object.keys(data.css)) {
      const value = data.css[prop];
      if (PREVIEW_PROPS.indexOf(prop) === -1 || typeof value !== "string" || !PREVIEW_VALUE.test(value)) continue;
      if (!p.saved.has(prop)) p.saved.set(prop, el.style.getPropertyValue(prop));
      el.style.setProperty(prop, value);
    }
  }

  function onParentMessage(event) {
    if (event.origin !== target) return;
    const data = event.data;
    if (!data || typeof data !== "object" || data.v !== VERSION) return;
    if (data.type === TEXT_RESULT_TYPE) return onTextResult(data);
    if (data.type === CLASS_TYPE) return onClassMessage(data);
    if (data.type !== MODE_TYPE) return;
    keep = Array.isArray(data.keep) ? data.keep.filter((id) => typeof id === "string").slice(0, LIMITS.maxSelections) : [];
    // A pick made while this message was on its way isn't in it yet, so nothing is forgotten here: only the oldest
    // picks the studio no longer keeps are dropped, once there are many.
    if (picked.size > 40) {
      for (const id of Array.from(picked.keys())) {
        if (picked.size <= 20) break;
        if (keep.indexOf(id) === -1) picked.delete(id);
      }
    }
    if (data.clearHover === true) {
      hovered = null;
      pointer = null;
    }
    if (typeof data.bottomInset === "number" && data.bottomInset >= 0) bottomInset = Math.min(400, data.bottomInset);
    if (data.toolbar !== undefined) {
      const t = data.toolbar;
      toolbarRect = t && typeof t.x === "number" && typeof t.y === "number" && typeof t.width === "number" && typeof t.height === "number" ? t : null;
    }
    if (data.focus !== undefined) focusId = typeof data.focus === "string" ? data.focus : null;
    if (data.edit === "on" || data.edit === "busy" || data.edit === "off") editMode = data.edit;
    if (typeof data.textHint === "boolean") textHint = data.textHint;
    if (data.dataText && typeof data.dataText === "object") {
      const next = {};
      for (const key of Object.keys(data.dataText).slice(0, 12)) {
        const status = data.dataText[key];
        if (status === "ok" || status === "no" || status === "shared" || status === "props" || status === "elsewhere") next[key] = status;
      }
      const changed = JSON.stringify(next) !== JSON.stringify(dataText);
      dataText = next;
      if (changed) onDataText();
    }
    // An AI edit started: the text being typed is put back (the AI may be rewriting that file).
    if (editMode !== "on" && editing) cancelEditing();
    setOn(data.on === true);
    sync();
    post({ type: READY_TYPE, fresh: false });
  }

  window.addEventListener("message", onParentMessage);
  // "fresh": this page's inspector just started and holds nothing, so the studio sends it the current state.
  post({ type: READY_TYPE, fresh: true });
  // The tokens once the page's styles have loaded.
  if (document.readyState === "complete") reportTokens();
  else window.addEventListener("load", reportTokens, { once: true });
  return function stop() {
    setOn(false);
    keep = [];
    sync();
    window.removeEventListener("message", onParentMessage);
  };
}
