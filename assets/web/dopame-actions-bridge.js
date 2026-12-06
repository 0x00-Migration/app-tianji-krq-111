/**
 * Dopame OS port: acde:actions bridge.
 *
 * Registers the app's declared actions (see `actions` in acde.config.jsonc)
 * so the Dopame system agent can call them by name instead of driving the
 * UI. Every handler talks to Tianji's own HTTP surface (same-origin fetch)
 * with the user's session cookie, so "先在应用里登录" is the only
 * precondition. See README "总管" for the list and how to try each one with
 * `acdev action`.
 */
(function () {
  'use strict';

  if (typeof window === 'undefined') {
    // Not a page context; nothing to register.
    return;
  }

  import('acde:actions')
    .then(function (mod) {
      var actions = mod.actions || mod.default;
      if (!actions) {
        console.warn('[tianji] acde:actions resolved without handlers API');
        return;
      }
      registerHandlers(actions);
      console.log('[tianji] acde:actions bridge registered');
    })
    .catch(function (error) {
      console.warn('[tianji] acde:actions is not available:', error);
    });

  // Dopame OS port: the window has no address bar, and both core steps need a
  // URL. A small fixed chip under the page gives the two built-in ones: open
  // the tracker test page for the website being viewed, and read (or copy) the
  // HTTP test endpoint the uptime monitor watches. It is a plain link/button
  // with readable text, so the system agent finds it the way a person does,
  // and it lives outside React so no part of the Tianji build is changed.
  installPageHints();

  function installPageHints() {
    var CHIP_ID = 'dopame-tianji-hint';
    var running = false;
    var renderedKey = null;

    function ensureChip() {
      var chip = document.getElementById(CHIP_ID);
      if (chip) {
        return chip;
      }
      chip = document.createElement('div');
      chip.id = CHIP_ID;
      chip.style.cssText = [
      // Bottom right: the sidebar's account menu lives in the bottom left.
        'position:fixed', 'right:16px', 'bottom:16px', 'z-index:2147483000',
        'display:flex', 'align-items:center', 'gap:8px',
        'padding:6px 12px', 'border-radius:999px',
        'font:12px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif',
        'color:#e9e7f2', 'background:rgba(31,29,38,.92)',
        'border:1px solid rgba(127,127,127,.35)',
        'box-shadow:0 4px 14px rgba(0,0,0,.28)', 'max-width:min(92vw,680px)',
      ].join(';');
      document.body.appendChild(chip);
      return chip;
    }

    function linkLabel(chip, kind, text, href) {
      chip.textContent = '';
      var label = document.createElement('span');
      label.textContent = kind;
      label.style.opacity = '0.65';
      var link = document.createElement('a');
      link.href = href;
      link.textContent = text;
      link.style.color = '#9fb4ff';
      link.style.fontWeight = '600';
      link.style.textDecoration = 'none';
      chip.appendChild(label);
      chip.appendChild(link);
    }

    function endpointLabel(chip, url) {
      chip.textContent = '';
      var label = document.createElement('span');
      label.textContent = 'HTTP 测试接口';
      label.style.opacity = '0.65';
      var code = document.createElement('code');
      code.textContent = url;
      code.style.fontSize = '12px';
      var copy = document.createElement('button');
      copy.type = 'button';
      copy.textContent = '复制';
      copy.style.cssText = [
        'font:inherit', 'color:#c9c5dd', 'background:transparent',
        'border:1px solid rgba(127,127,127,.5)', 'border-radius:999px',
        'padding:1px 8px', 'cursor:pointer',
      ].join(';');
      copy.addEventListener('click', function () {
        var done = function () {
          copy.textContent = '已复制';
          setTimeout(function () { copy.textContent = '复制'; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, function () {});
        }
      });
      // One click creates the HTTP monitor for this endpoint. The normal
      // "添加监控" form works too, but its type selector is an antd select the
      // debug tools click badly, so the core step also has this plain button.
      var create = document.createElement('button');
      create.type = 'button';
      create.textContent = '用测试接口建监控';
      create.style.cssText = [
        'font:inherit', 'font-weight:600', 'color:#0f1115',
        'background:#9fb4ff', 'border:0', 'border-radius:999px',
        'padding:1px 10px', 'cursor:pointer',
      ].join(';');
      create.addEventListener('click', function () {
        create.disabled = true;
        create.textContent = '创建中…';
        createHttpMonitor({ name: 'Test endpoint', interval: 20 })
          .then(function (result) {
            if (result && result.ok) {
              create.textContent = '已创建，刷新中…';
              setTimeout(function () { location.reload(); }, 800);
              return;
            }
            create.disabled = false;
            create.textContent =
              '失败：' + ((result && result.error && result.error.message) || '未知错误');
          })
          .catch(function (error) {
            create.disabled = false;
            create.textContent = '失败：' + (error && error.message ? error.message : error);
          });
      });
      chip.appendChild(label);
      chip.appendChild(code);
      chip.appendChild(copy);
      chip.appendChild(create);
    }

    function render() {
      var chip = document.getElementById(CHIP_ID);
      var path = location.pathname;
      // `/website/<id>` is a single website; `/website/overview` is the
      // workspace-wide view and has no website id to report for.
      var website = /^\/website\/(c[a-z0-9]{20,})$/.exec(path);
      var onMonitors = /^\/monitor(\/|$)/.test(path);
      // a status page's admin view: `/page/<slug>`; the public one is
      // `/status/<slug>`, which the window has no way to type.
      var statusPage = /^\/page\/([a-z0-9][a-z0-9-]*)$/.exec(path);
      if (statusPage && (statusPage[1] === 'new' || statusPage[1] === 'add')) {
        statusPage = null;
      }
      // Re-render only when the page asks for something else: the chip is
      // re-read by the accessibility tree, and rebuilding it every second
      // would invalidate the refs of its own link and button.
      var key = website
        ? 'w:' + website[1]
        : onMonitors
          ? 'm'
          : statusPage
            ? 'p:' + statusPage[1]
            : '';

      if (key === renderedKey) {
        return;
      }
      renderedKey = key;

      if (!key) {
        if (chip) {
          chip.remove();
        }
        return;
      }

      chip = ensureChip();
      if (website) {
        linkLabel(
          chip,
          '内置测试页',
          '打开埋点测试页',
          '/dev/tracker-test?website=' + website[1]
        );
        return;
      }
      if (statusPage) {
        linkLabel(
          chip,
          '状态页',
          '打开公开状态页',
          '/status/' + statusPage[1]
        );
        return;
      }
      if (running) {
        return;
      }
      running = true;
      fetch('/dev/test-endpoint')
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && data.url) {
            endpointLabel(ensureChip(), data.url);
          }
        })
        .catch(function () {})
        .then(function () {
          running = false;
        });
    }

    setInterval(render, 1000);
    render();
  }


  // Set while the handlers are registered; the page chip's "用测试接口建监控"
  // button calls it directly so the monitor step needs one click.
  var createHttpMonitorImpl = null;
  function createHttpMonitor(args) {
    if (!createHttpMonitorImpl) {
      return Promise.resolve({
        error: { code: 'not_ready', message: '页面还没准备好，稍后再试。' },
      });
    }
    return createHttpMonitorImpl(args);
  }

  function registerHandlers(actions) {
  function fmtError(error) {
    if (!error) {
      return 'Unknown error';
    }
    if (typeof error === 'string') {
      return error;
    }
    try {
      var data = typeof error.json === 'function' ? error.json : null;
    } catch (e) {
      return String(error);
    }
    return error.message || String(error);
  }

  async function api(path, options) {
    var res = await fetch(path, options || {});
    var text = await res.text();
    var body;
    try {
      body = text ? JSON.parse(text) : {};
    } catch (e) {
      body = { raw: text };
    }
    if (!res.ok) {
      var message =
        (body && (body.message || (body.error && body.error.message))) ||
        'HTTP ' + res.status;
      throw new Error(message);
    }
    return body;
  }

  async function openApi(path, method, payload) {
    return api(path, {
      method: method || 'GET',
      headers: payload ? { 'Content-Type': 'application/json' } : undefined,
      body: payload ? JSON.stringify(payload) : undefined,
    });
  }

  async function requireUser() {
    var info = await api('/trpc/user.info');
    if (!info || !info.result || !info.result.data || !info.result.data.id) {
      throw new Error('需要先在 Tianji 应用里登录。');
    }
    return info.result.data;
  }

  async function requireWorkspace() {
    var user = await requireUser();
    if (!user.currentWorkspaceId) {
      throw new Error('当前登录用户没有可用的工作区。');
    }
    return user.currentWorkspaceId;
  }

  actions.handle('get_overview', async function () {
    var user = await requireUser();
    var ws = user.currentWorkspaceId;
    var output = {
      user: { id: user.id, username: user.username, nickname: user.nickname },
      workspaceId: ws,
      workspaceName: null,
      websites: [],
      monitors: [],
      statusPages: [],
    };
    var workspaces = (user.workspaces || []).filter(function (w) {
      return w.workspace && w.workspace.id === ws;
    });
    if (workspaces.length) {
      output.workspaceName = workspaces[0].workspace.name;
    }
    var [websites, monitors, pages] = await Promise.all([
      openApi('/open/workspace/' + ws + '/website/all'),
      openApi('/open/workspace/' + ws + '/monitor/all'),
      openApi('/open/workspace/' + ws + '/page/all'),
    ]);
    output.websites = (websites || []).map(function (w) {
      return { id: w.id, name: w.name, domain: w.domain };
    });
    output.monitors = (monitors || []).map(function (m) {
      return {
        id: m.id,
        name: m.name,
        type: m.type,
        active: m.active,
        interval: m.interval,
      };
    });
    output.statusPages = (pages || []).map(function (p) {
      return { id: p.id, slug: p.slug, title: p.title, type: p.type };
    });
    return { ok: true, output: output };
  });

  actions.handle('register_user', async function (args, call) {
    if (!args || typeof args.username !== 'string' || !args.username.trim()) {
      return { error: { code: 'bad_args', message: '缺少用户名（username）。' } };
    }
    if (typeof args.password !== 'string' || args.password.length < 6) {
      return { error: { code: 'bad_args', message: '密码至少 6 位。' } };
    }
    var result;
    try {
      result = await openApi('/open/register', 'POST', {
        username: args.username.trim(),
        password: args.password,
      });
    } catch (error) {
      return { error: { code: 'register_failed', message: fmtError(error) } };
    }
    return {
      ok: true,
      output: {
        id: result.info.id,
        username: result.info.username,
        currentWorkspaceId: result.info.currentWorkspaceId,
        note: '用户已创建。默认第一个用户是管理员。此调用不登录当前窗口。',
      },
    };
  });

  actions.handle('login_user', async function (args, call) {
    if (!args || typeof args.username !== 'string' || typeof args.password !== 'string') {
      return { error: { code: 'bad_args', message: '缺少用户名或密码。' } };
    }
    try {
      var csrf = await api('/api/auth/csrf');
      var body = new URLSearchParams({
        csrfToken: csrf.csrfToken,
        username: args.username,
        password: args.password,
        callbackUrl: '/',
        json: 'true',
      });
      var res = await fetch('/api/auth/callback/account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'X-Auth-Return-Redirect': '1',
        },
        body: body,
        signal: call.signal,
      });
      if (!res.ok) {
        var text = await res.text();
        return { error: { code: 'login_failed', message: 'HTTP ' + res.status + ': ' + text.slice(0, 200) } };
      }
      var data = await res.json();
      if (data && data.url === null && data.error) {
        return { error: { code: 'login_failed', message: data.error } };
      }
      var user = await requireUser();
      return {
        ok: true,
        output: {
          id: user.id,
          username: user.username,
          currentWorkspaceId: user.currentWorkspaceId,
          note: '登录成功，当前窗口已持有会话。',
        },
      };
    } catch (error) {
      return { error: { code: 'login_failed', message: fmtError(error) } };
    }
  });

  actions.handle('create_website', async function (args, call) {
    if (!args || typeof args.name !== 'string' || !args.name.trim()) {
      return { error: { code: 'bad_args', message: '缺少网站名称（name）。' } };
    }
    var ws;
    try {
      ws = await requireWorkspace();
    } catch (error) {
      return { error: { code: 'unauthorized', message: fmtError(error) } };
    }
    try {
      var website = await openApi(
        '/open/workspace/' + ws + '/website/add',
        'POST',
        {
          name: args.name.trim(),
          domain: typeof args.domain === 'string' && args.domain ? args.domain : 'acde.local',
        }
      );
      return {
        ok: true,
        output: {
          id: website.id,
          name: website.name,
          domain: website.domain,
          workspaceId: ws,
          testPageUrl: '/dev/tracker-test?website=' + website.id,
          note: '已创建。打开 testPageUrl 即可让内置测试页上报访问。',
        },
      };
    } catch (error) {
      return { error: { code: 'create_failed', message: fmtError(error) } };
    }
  });

  actions.handle('send_test_report', async function (args, call) {
    if (!args || typeof args.websiteId !== 'string' || !args.websiteId) {
      return { error: { code: 'bad_args', message: '缺少网站 id（websiteId）。' } };
    }
    var count = 1;
    if (typeof args.count === 'number' && args.count >= 1 && args.count <= 50) {
      count = Math.floor(args.count);
    }
    try {
      for (var i = 0; i < count; i++) {
        await openApi('/api/website/send', 'POST', {
          type: 'event',
          payload: {
            website: args.websiteId,
            hostname: 'acde.local',
            language: 'en',
            screen: '1920x1080',
            title: 'Test Page (action)',
            url: '/test/from-action-' + (i + 1),
            referrer: '',
            name: 'test-visit',
            data: { source: 'acde-action' },
          },
        });
        if (call && typeof call.progress === 'function') {
          call.progress((i + 1) / count);
        }
      }
      return {
        ok: true,
        output: {
          sent: count,
          websiteId: args.websiteId,
          note: '上报已入队（约 2 秒后可在仪表盘看到）。',
        },
      };
    } catch (error) {
      return { error: { code: 'report_failed', message: fmtError(error) } };
    }
  });

  createHttpMonitorImpl = async function (args) {
    if (!args || typeof args.name !== 'string' || !args.name.trim()) {
      return { error: { code: 'bad_args', message: '缺少监控名称（name）。' } };
    }
    var ws;
    try {
      ws = await requireWorkspace();
    } catch (error) {
      return { error: { code: 'unauthorized', message: fmtError(error) } };
    }
    var url = typeof args.url === 'string' && args.url ? args.url : null;
    if (!url) {
      // The app's own HTTP test endpoint (see /dev/tracker-test): a small
      // server on 127.0.0.1 the adapter starts, reachable over TCP.
      try {
        var endpoint = await api('/dev/test-endpoint');
        url = endpoint && endpoint.url ? endpoint.url : null;
      } catch (error) {
        url = null;
      }
    }
    if (!url) {
      url = window.location.origin + '/health';
    }
    try {
      var monitor = await openApi(
        '/open/workspace/' + ws + '/monitor/upsert',
        'POST',
        {
          name: args.name.trim(),
          type: 'http',
          active: true,
          interval:
            typeof args.interval === 'number' && args.interval >= 5 ? args.interval : 20,
          payload: { url: url, method: 'get', timeout: 30 },
        }
      );
      return {
        ok: true,
        output: {
          id: monitor.id,
          name: monitor.name,
          type: monitor.type,
          interval: monitor.interval,
          url: url,
          note: '已创建并立即开始检查；目标默认是应用自带的 HTTP 测试接口（/dev/tracker-test 页上显示地址）。',
        },
      };
    } catch (error) {
      return { error: { code: 'create_failed', message: fmtError(error) } };
    }
  };
  actions.handle('create_http_monitor', function (args) {
    return createHttpMonitor(args);
  });

  actions.handle('create_status_page', async function (args, call) {
    if (!args || typeof args.title !== 'string' || !args.title.trim()) {
      return { error: { code: 'bad_args', message: '缺少标题（title）。' } };
    }
    var ws;
    try {
      ws = await requireWorkspace();
    } catch (error) {
      return { error: { code: 'unauthorized', message: fmtError(error) } };
    }
    try {
      var monitorId = typeof args.monitorId === 'string' ? args.monitorId : null;
      if (!monitorId) {
        var monitors = await openApi('/open/workspace/' + ws + '/monitor/all');
        var active = (monitors || []).filter(function (m) {
          return m.active;
        });
        if (!active.length) {
          return {
            error: {
              code: 'no_monitor',
              message: '工作区还没有启用的监控；请先创建一个 HTTP 监控。',
            },
          };
        }
        monitorId = active[0].id;
      }
      var slug =
        typeof args.slug === 'string' && args.slug
          ? args.slug
          : 'status-' + Math.random().toString(36).slice(2, 8);
      var page = await openApi('/open/workspace/' + ws + '/page/create', 'POST', {
        slug: slug,
        title: args.title.trim(),
        type: 'status',
        monitorList: [{ id: monitorId, showCurrent: true, showDetail: true }],
      });
      return {
        ok: true,
        output: {
          id: page.id,
          slug: page.slug,
          title: page.title,
          monitorId: monitorId,
          statusPageUrl: '/status/' + page.slug,
          note: '状态页已创建；打开 statusPageUrl 可查看监控结果。',
        },
      };
    } catch (error) {
      return { error: { code: 'create_failed', message: fmtError(error) } };
    }
  });

  actions.handle('export_analytics_json', async function (args, call) {
    // New feature: export a website's recent analytics as a JSON file into
    // the app's private folder (works offline, no third-party involved).
    if (!args || typeof args.websiteId !== 'string' || !args.websiteId) {
      return { error: { code: 'bad_args', message: '缺少网站 id（websiteId）。' } };
    }
    var user;
    try {
      user = await requireUser();
    } catch (error) {
      return { error: { code: 'unauthorized', message: fmtError(error) } };
    }
    var ws = user.currentWorkspaceId;
    var days = 7;
    if (typeof args.days === 'number' && args.days >= 1 && args.days <= 90) {
      days = Math.floor(args.days);
    }
    var endAt = Date.now();
    var startAt = endAt - days * 24 * 3600 * 1000;
    try {
      var [websites, stats, metrics] = await Promise.all([
        openApi('/open/workspace/' + ws + '/website/all'),
        openApi(
          '/open/workspace/' + ws + '/website/' + args.websiteId +
            '/stats?startAt=' + startAt + '&endAt=' + endAt
        ),
        openApi(
          '/open/workspace/' + ws + '/website/' + args.websiteId +
            '/metrics?type=url&startAt=' + startAt + '&endAt=' + endAt
        ),
      ]);
      var website = (websites || []).filter(function (w) {
        return w.id === args.websiteId;
      })[0];
      var payload = {
        generatedAt: new Date().toISOString(),
        website: website
          ? { id: website.id, name: website.name, domain: website.domain }
          : { id: args.websiteId },
        rangeDays: days,
        stats: stats,
        topUrls: metrics,
      };
      var fsMod = await import('acde:fs');
      var fs = fsMod.fs || fsMod.default;
      var stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      var path = 'exports/website-' + args.websiteId + '-' + stamp + '.json';
      await fs.writeFile(
        'private',
        path,
        JSON.stringify(payload, null, 2) + '\n',
        { mkdirs: true }
      );
      return {
        ok: true,
        output: {
          path: path,
          days: days,
          stats: stats,
          note: '已导出到应用私有文件夹（acde:fs 的 private 根）。',
        },
      };
    } catch (error) {
      return { error: { code: 'export_failed', message: fmtError(error) } };
    }
  });
  }
})();
