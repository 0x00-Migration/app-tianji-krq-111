/**
 * Dopame OS port — new feature: built-in tracker test page.
 *
 * Tianji's "add a website" flow asks you to embed the tracker snippet into
 * your own site before the dashboard shows visits. On a desktop OS there is
 * no public web server to embed it in, so this built-in page does the
 * reporting for you: it loads the real `/tracker.js` with the website id
 * from the `?website=<id>` query parameter, reports a page view, and fires a
 * custom event. It is the page the README's verification steps open after
 * creating a website.
 */
import { Router } from 'express';

export const devtestRouter = Router();

const PAGE_TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="color-scheme" content="light dark" />
    <title>Tianji tracker test page</title>
    <style>
      :root { color-scheme: light dark }
      body {
        margin: 0; padding: 48px 24px; text-align: center;
        font: 15px/1.6 system-ui, sans-serif;
        color: #1f1d26; background: #f6f5fa;
      }
      main { max-width: 560px; margin: 0 auto }
      h1 { font-size: 22px; margin: 0 0 8px }
      p.hint { opacity: .7; margin: 4px 0 24px }
      code { background: rgba(127,127,127,.15); padding: 2px 6px; border-radius: 4px }
      #log { text-align: left; margin-top: 24px; border: 1px solid rgba(127,127,127,.35);
             border-radius: 8px; padding: 12px 16px; min-height: 48px; font-size: 13px }
      @media (prefers-color-scheme: dark) {
        body { color: #e8e6f0; background: #1f1d26 }
        #log { border-color: rgba(127,127,127,.35) }
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Tianji tracker test page</h1>
      <p class="hint">This page reports a page view and a custom event through the real tracker.</p>
      <p class="hint">Open the website dashboard in Tianji and watch the numbers move.</p>
      <p class="hint">HTTP test endpoint for an uptime monitor: <code id="endpoint">checking…</code></p>
      <p class="hint"><a href="/">返回 Tianji</a></p>
      <div id="log" aria-live="polite"></div>
    </main>
    <script>
      (function () {
        // The adapter starts a small HTTP server on 127.0.0.1 for the uptime
        // monitor to poll; show its address so the monitor step is one copy
        // away.
        fetch('/dev/test-endpoint')
          .then(function (res) { return res.json(); })
          .then(function (data) {
            var el = document.getElementById('endpoint');
            if (el) el.textContent = data && data.url ? data.url : 'not running';
          })
          .catch(function () {
            var el = document.getElementById('endpoint');
            if (el) el.textContent = 'not running';
          });
      })();
      (function () {
        var params = new URLSearchParams(window.location.search);
        var websiteId = params.get('website');
        var logEl = document.getElementById('log');
        function log(text) {
          var line = document.createElement('div');
          line.textContent = text;
          logEl.appendChild(line);
        }
        if (!websiteId) {
          log('Missing ?website=<id> query parameter.');
          log('Open this page from the website dashboard, or pass the website id yourself.');
          return;
        }
        log('Website id: ' + websiteId);
        var script = document.createElement('script');
        script.src = '/tracker.js';
        script.async = true;
        script.setAttribute('data-website-id', websiteId);
        script.onload = function () {
          log('tracker.js loaded.');
          setTimeout(function () {
            if (window.tianji && typeof window.tianji.track === 'function') {
              window.tianji.track('test-visit', { source: 'builtin-test-page' });
              log('Custom event "test-visit" sent.');
            }
            log('Page view reported. Done.');
          }, 300);
        };
        script.onerror = function () { log('Failed to load tracker.js.'); };
        document.head.appendChild(script);
      })();
    </script>
  </body>
</html>`;

devtestRouter.get('/tracker-test', (req, res) => {
  res
    .status(200)
    .header('Cache-Control', 'no-store')
    .send(PAGE_TEMPLATE);
});

/**
 * The address of the app's built-in HTTP test endpoint (a small server the
 * adapter starts on 127.0.0.1), for the monitor step and for the actions
 * bridge, which defaults `create_http_monitor` to it.
 */
devtestRouter.get('/test-endpoint', (req, res) => {
  res
    .status(200)
    .header('Cache-Control', 'no-store')
    .json({ url: process.env.TIANJI_TEST_ENDPOINT ?? null });
});
