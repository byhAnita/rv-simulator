// src/utils/bugReport.js
//
// A bug report the player can export from her phone and hand to a developer:
// the save slot that misbehaves, the data it depends on, and the debug log.
//
// WHY IT EXISTS (hotfix/save-export, 2026-12-18). A save that fails to load
// on a phone, while every save a developer can build by hand loads fine, cannot
// be fixed by reading code. This was added for exactly that case: "This save's
// cast could not be loaded" from a custom-door chaebol run, where twenty
// hand-built variants and a full UI playthrough all loaded. The save itself is
// the reproduction.
//
// WHAT GOES IN, AND WHAT DOES NOT. The report is built from a localStorage
// snapshot by an explicit rule rather than a list of keys to include, so a key
// added next release is reported (by size at least) without anyone remembering
// to add it here:
//   - every `rv_sim_` key is listed with its size in bytes, so a quota problem
//     is visible;
//   - its VALUE is included, parsed, unless the key is in VALUE_EXCLUDED: the API
//     key (a secret) and the two photo stores (hundreds of KB of base64 that
//     cannot cause a load failure and would bury everything else);
//   - save slots are not taken from the snapshot but passed in, so the Export
//     button on one slot sends that slot only;
//   - the finished JSON goes through debugConsole's `redact` as a backstop, so a
//     key that ever reaches a story or a log line does not travel with it.
//
// It is pure apart from `downloadReport` at the bottom, which is the only part
// that needs a browser.

import { redact } from "../tools/debugConsole.js";
import { STORAGE_KEYS } from "../utils.js";

export const REPORT_KIND = "rv-bug-report";
export const REPORT_SCHEMA = 1;
export const STORAGE_PREFIX = "rv_sim_";

// Sized, never copied. Saves are excluded too, because they arrive separately.
export const VALUE_EXCLUDED = new Set([
  STORAGE_KEYS.API_KEY,
  STORAGE_KEYS.CAST_PHOTOS,
  STORAGE_KEYS.CAST_WALLS,
  STORAGE_KEYS.SAVES,
]);

const parseOrRaw = (raw) => {
  try { return JSON.parse(raw); } catch { return raw; }
};

/**
 * The shape of a roster, without its prose: what the loader needs to be right
 * about. Logged when a load fails, so the debug log alone already says whether a
 * custom entry arrived without a profile or a library entry names a member its
 * group does not have.
 */
export function rosterShape(roster) {
  if (!roster || typeof roster !== "object") return { roster: roster === undefined ? "missing" : typeof roster };
  const entries = Array.isArray(roster.entries) ? roster.entries : null;
  return {
    groupId: roster.groupId ?? null,
    name: roster.name ?? null,
    entries: entries
      ? entries.map((e) => ({
        src: e?.src ?? null,
        memberId: e?.memberId ?? null,
        slot: e?.slot ?? null,
        groupId: e?.groupId ?? null,
        profile: e?.profile && typeof e.profile === "object" ? Object.keys(e.profile) : (e?.profile === undefined ? "missing" : typeof e.profile),
        override: e?.override ? Object.keys(e.override) : null,
      }))
      : `not an array (${typeof roster.entries})`,
  };
}

/**
 * Build the report object.
 *
 * @param {object} p
 * @param {Array}  p.saves    the slot(s) to include, as stored
 * @param {object} p.storage  {key: rawString} snapshot of localStorage
 * @param {Array}  p.log      debugConsole entries [{t, level, text}]
 * @param {object} p.env      {when, ua, viewport, url, build, ...} - whatever the caller knows
 * @param {object} [p.state]  live app state worth having (phase, language, ...)
 */
export function buildBugReport({ saves = [], storage = {}, log = [], env = {}, state = null } = {}) {
  const sizes = {};
  const values = {};
  for (const key of Object.keys(storage).sort()) {
    if (!key.startsWith(STORAGE_PREFIX)) continue;
    const raw = storage[key] ?? "";
    sizes[key] = raw.length;
    if (!VALUE_EXCLUDED.has(key)) values[key] = parseOrRaw(raw);
  }
  const report = {
    kind: REPORT_KIND,
    schema: REPORT_SCHEMA,
    env,
    state,
    storageSizes: sizes,
    storage: values,
    saves: (Array.isArray(saves) ? saves : [saves]).filter(Boolean),
    log,
  };
  // The backstop. Parsing the redacted text back proves it is still valid JSON:
  // a redaction pattern that ever matched across a quote would otherwise hand
  // over a file nothing can read.
  return JSON.parse(redact(JSON.stringify(report)));
}

/** `rv-bug-report-20261218-1432.json`, from a Date. */
export function reportFileName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `rv-bug-report-${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}`
    + `-${p(date.getHours())}${p(date.getMinutes())}.json`;
}

// ── browser only ───────────────────────────────────────────────────────────

/** Every `rv_sim_` key in localStorage, as raw strings. */
export function snapshotStorage() {
  const out = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) out[k] = localStorage.getItem(k);
    }
  } catch { /* private mode can refuse; an empty snapshot is still a report */ }
  return out;
}

/** What the page can say about where it is running. */
export function currentEnv() {
  // The loaded bundle's file name pins the exact build, and unlike a version
  // string it is not a sixteenth copy somebody has to bump.
  const bundle = [...document.querySelectorAll("script[src]")]
    .map((s) => s.getAttribute("src")).find((s) => /assets\/index-[^/]+\.js$|\/src\/main\.jsx$/.test(s)) || null;
  return {
    when: new Date().toISOString(),
    build: bundle,
    ua: navigator.userAgent,
    viewport: `${window.innerWidth}x${window.innerHeight} dpr=${window.devicePixelRatio}`,
    url: location.origin + location.pathname,
  };
}

/**
 * Save the report as a file; if the browser refuses, copy it instead.
 * Returns "downloaded" | "copied" | "failed", so the caller can say which.
 *
 * A file rather than the clipboard first, because a report with one save in it
 * is easily 100 KB and a phone's clipboard and chat apps truncate or choke on
 * that. iOS Safari saves a blob download to Files.
 */
export async function downloadReport(report, name = reportFileName()) {
  const text = JSON.stringify(report, null, 1);
  try {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return "downloaded";
  } catch (e) {
    console.warn("[bugReport] download refused, copying instead:", e?.message || e);
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "failed";
  }
}
