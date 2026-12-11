import type { WebPlaygroundProgramDef } from '../types/lab';
import type { ResolvedVendorBundles } from './webVendorBundles';

export type ConsoleLevel = 'log' | 'info' | 'warn' | 'error';

export interface PlaygroundConsoleEntry {
  id: string;
  level: ConsoleLevel;
  messages: string[];
  timestamp: string;
}

export interface ValidatedBridgeEvent {
  type: 'console' | 'runtime-error' | 'ready';
  level: ConsoleLevel;
  messages: string[];
  timestamp: string;
}

export const PLAYGROUND_BRIDGE_CHANNEL = 'dojo-web-playground';
export const MAX_CONSOLE_ENTRIES = 150;
const MAX_ARG_LENGTH = 2000;
const MAX_ARGS_PER_ENTRY = 12;

export const PLAYGROUND_CSP = [
  "default-src 'none'",
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  'img-src data: blob:',
  'font-src data:',
  "connect-src 'none'",
  "media-src 'none'",
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

/**
 * Prevents user-authored HTML/CSS/JS from prematurely closing its enclosing tag.
 */
export function escapeClosingTag(source: string, tagName: 'script' | 'style'): string {
  const pattern = new RegExp(`</(${tagName})`, 'gi');
  return source.replace(pattern, '<\\/$1');
}

function buildConsoleBridgeScript(runId: string): string {
  const safeRunId = JSON.stringify(runId);
  const safeChannel = JSON.stringify(PLAYGROUND_BRIDGE_CHANNEL);
  return `(function () {
  var RUN_ID = ${safeRunId};
  var CHANNEL = ${safeChannel};
  var sentCount = 0;
  var MAX_EVENTS = ${MAX_CONSOLE_ENTRIES};

  function formatValue(val, depth) {
    if (depth > 2) return '[Object]';
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    if (typeof val === 'string') return val.slice(0, ${MAX_ARG_LENGTH});
    if (typeof val === 'number' || typeof val === 'boolean' || typeof val === 'bigint') return String(val);
    if (val instanceof Error) return (val.name || 'Error') + ': ' + (val.message || '');
    if (typeof Element !== 'undefined' && val instanceof Element) {
      return '<' + val.tagName.toLowerCase() + (val.id ? '#' + val.id : '') + '>';
    }
    if (Array.isArray(val)) {
      return '[' + val.slice(0, 20).map(function (item) { return formatValue(item, depth + 1); }).join(', ') + (val.length > 20 ? ', ...' : '') + ']';
    }
    if (typeof val === 'object') {
      try {
        var keys = Object.keys(val).slice(0, 15);
        var parts = keys.map(function (k) { return k + ': ' + formatValue(val[k], depth + 1); });
        return '{ ' + parts.join(', ') + (Object.keys(val).length > 15 ? ', ...' : '') + ' }';
      } catch (e) {
        return '[Unserializable Object]';
      }
    }
    return String(val);
  }

  function post(type, level, rawArgs) {
    if (sentCount >= MAX_EVENTS && type !== 'ready') return;
    sentCount += 1;
    var args = [];
    for (var i = 0; i < Math.min(rawArgs.length, ${MAX_ARGS_PER_ENTRY}); i += 1) {
      args.push(formatValue(rawArgs[i], 0));
    }
    try {
      window.parent.postMessage({
        channel: CHANNEL,
        runId: RUN_ID,
        type: type,
        level: level,
        args: args,
        timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
      }, '*');
    } catch (_err) {
      // Ignore postMessage failures in detached frames
    }
  }

  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var orig = console[level];
    console[level] = function () {
      post('console', level, arguments);
      if (typeof orig === 'function') {
        try { orig.apply(console, arguments); } catch (_e) {}
      }
    };
  });

  window.addEventListener('error', function (event) {
    var detail = event.message || 'Runtime error';
    if (event.lineno) detail += ' (line ' + event.lineno + ')';
    post('runtime-error', 'error', [detail]);
  });

  window.addEventListener('unhandledrejection', function (event) {
    var reason = event.reason instanceof Error ? event.reason.message : String(event.reason);
    post('runtime-error', 'error', ['Unhandled Promise Rejection: ' + reason]);
  });

  document.addEventListener('securitypolicyviolation', function (event) {
    post('runtime-error', 'warn', [
      'Blocked by sandbox CSP (' + event.effectiveDirective + '): external resource requests are disabled offline.'
    ]);
  });

  window.addEventListener('DOMContentLoaded', function () {
    post('ready', 'info', ['Preview rendered']);
  });
})();`;
}

export interface BuildSrcDocOptions {
  html: string;
  css: string;
  js: string;
  runId: string;
  vendors?: ResolvedVendorBundles;
  title?: string;
}

/**
 * Builds an isolated HTML5 srcDoc string with strict CSP, local jQuery/Bootstrap injection,
 * console/error bridging, and safe tag escaping.
 */
export function buildPlaygroundSrcDoc({
  html,
  css,
  js,
  runId,
  vendors = {},
  title = 'DOJO Web Playground Preview',
}: BuildSrcDocOptions): string {
  const safeBootstrapCss = vendors.bootstrapCss
    ? `<style data-dojo-vendor="bootstrap">\n${escapeClosingTag(vendors.bootstrapCss, 'style')}\n</style>`
    : '';
  const safeUserCss = escapeClosingTag(css, 'style');
  const safeJqueryJs = vendors.jqueryJs
    ? `<script data-dojo-vendor="jquery">\n${escapeClosingTag(vendors.jqueryJs, 'script')}\n</script>`
    : '';
  const safeBootstrapJs = vendors.bootstrapJs
    ? `<script data-dojo-vendor="bootstrap">\n${escapeClosingTag(vendors.bootstrapJs, 'script')}\n</script>`
    : '';
  const safeUserJs = escapeClosingTag(js, 'script');
  const bridgeScript = buildConsoleBridgeScript(runId);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="${PLAYGROUND_CSP}" />
  <title>${title.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</title>
  ${safeBootstrapCss}
  <style data-dojo-user="css">
${safeUserCss}
  </style>
  <script data-dojo-bridge="console">
${bridgeScript}
  </script>
</head>
<body>
${html}
  ${safeJqueryJs}
  ${safeBootstrapJs}
  <script data-dojo-user="js">
try {
${safeUserJs}
} catch (err) {
  console.error(err instanceof Error ? (err.name + ': ' + err.message) : String(err));
}
  </script>
</body>
</html>`;
}

/**
 * Validates incoming window message payloads from the sandboxed iframe.
 */
export function validateConsoleBridgeMessage(
  data: unknown,
  expectedRunId: string
): ValidatedBridgeEvent | null {
  if (!data || typeof data !== 'object') return null;
  const record = data as Record<string, unknown>;
  if (record.channel !== PLAYGROUND_BRIDGE_CHANNEL) return null;
  if (typeof record.runId !== 'string' || record.runId !== expectedRunId) return null;

  const type = record.type;
  if (type !== 'console' && type !== 'runtime-error' && type !== 'ready') return null;

  const level = record.level;
  if (level !== 'log' && level !== 'info' && level !== 'warn' && level !== 'error') return null;

  if (!Array.isArray(record.args)) return null;
  const messages = record.args
    .slice(0, MAX_ARGS_PER_ENTRY)
    .map((item) => String(item).slice(0, MAX_ARG_LENGTH));

  const timestamp =
    typeof record.timestamp === 'string' && record.timestamp.length <= 24
      ? record.timestamp
      : '';

  return { type, level, messages, timestamp };
}

/**
 * Generates a clean, human-readable standalone HTML file for Copy & Download actions.
 */
export function buildDownloadableHtml(
  program: Pick<WebPlaygroundProgramDef, 'title' | 'category' | 'libraries' | 'sourceNote'>,
  html: string,
  css: string,
  js: string
): string {
  const libNote =
    program.libraries.length > 0
      ? `<!-- Required Libraries (bundled locally inside DOJO): ${program.libraries.join(', ')} -->\n`
      : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${program.title} — DOJO Web Development Lab</title>
  <!-- Category: ${program.category} -->
  <!-- Note: ${program.sourceNote} -->
  ${libNote}<style>
${css.trim()}
  </style>
</head>
<body>
${html.trim()}

  <script>
${js.trim()}
  </script>
</body>
</html>
`;
}
