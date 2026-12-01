(function () {
  'use strict';

  var meta = document.querySelector('meta[name="color-scheme"]');
  var themeBtn = document.getElementById('themeToggle');

  function osPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function renderedTheme() {
    var stored = null;
    try { stored = localStorage.getItem('color-scheme'); } catch (_) {}
    if (stored === 'light' || stored === 'dark') return stored;
    return osPrefersDark() ? 'dark' : 'light';
  }

  function applyStoredScheme(val) {
    if (!meta) return;
    meta.content = val === 'light' || val === 'dark' ? val : 'light dark';
  }

  if (themeBtn && meta) {
    themeBtn.addEventListener('click', function () {
      var target = renderedTheme() === 'dark' ? 'light' : 'dark';
      var osTheme = osPrefersDark() ? 'dark' : 'light';
      try {
        if (target === osTheme) {
          localStorage.removeItem('color-scheme');
          applyStoredScheme(null);
        } else {
          localStorage.setItem('color-scheme', target);
          applyStoredScheme(target);
        }
      } catch (_) {
        applyStoredScheme(target);
      }
    });

    window.addEventListener('storage', function (e) {
      if (e.key === 'color-scheme') {
        applyStoredScheme(e.newValue);
      }
    });
  }

  // Copy npx command
  var copyBtn = document.getElementById('copyNpx');
  var copyState = document.getElementById('copyState');
  var currentLang = 'en';

  var COPY = {
    en: {
      bio: 'Builder · AI Agent Tooling (<strong>muxbay</strong>) &amp; Smart Home Apps (Homey Pro / MQTT)',
      featuredTitle: '🚀 Featured Project',
      muxbaySub: 'Multi-Agent Cockpit · Claude · Codex · Gemini (agy) · Pi',
      featuredBadge: 'Live',
      muxbayDesc: 'Manage parallel AI coding sessions in isolated Git worktrees &amp; persistent tmux from your browser or mobile PWA — with live timelines, PR creation, custom CLI profiles, and Web Push.',
      copyIdle: 'Copy',
      copyDone: '✓ Copied',
      btnShowcase: '🌐 Showcase &amp; Docs',
      btnGithub: '⭐ GitHub Repo',
      aiTitle: '🤖 AI &amp; Developer Tools',
      flutterDesc: 'Build AI-Powered Flutter Apps — complete developer handbook source code',
      homeyTitle: '🏠 Homey Pro &amp; Smart Home',
      netdevDesc: 'Monitor UPS, NAS &amp; switch ports on Homey App Store',
      vthermDesc: 'Proportional Versatile Thermostat algorithms for Homey Pro',
      powerestDesc: 'Virtual power &amp; energy estimation from PowerCalc profiles',
      printerDesc: 'Ink, toner &amp; printer status driver for every brand',
      scryptedDesc: 'Bring Scrypted live video, snapshots &amp; object detection to Homey',
      mqttDesc: 'Presearch &amp; Flux node telemetry bridges with Home Assistant discovery',
      supportTitle: '☕ Support My Open-Source Work',
      supportBody: 'Every tool above is open-source, free, and maintained in my spare time with zero trackers. If muxbay or a Homey app saves you time, thank you for your support!',
      coffeeBtn: '☕ Buy Me a Coffee',
      qrBtn: '📱 Crypto QR',
      qrTitle: 'EVM Crypto Wallet',
      qrHint: 'Scan with MetaMask, Rabby, Rainbow or any EVM wallet (ETH · Base · Polygon · Arbitrum · BNB)',
      closeBtn: 'Close',
      sourceLink: 'Source',
      nextLangLabel: 'FR'
    },
    fr: {
      bio: 'Créateur · Outils pour agents IA (<strong>muxbay</strong>) &amp; Domotique (Homey Pro / MQTT)',
      featuredTitle: '🚀 Projet phare',
      muxbaySub: 'Cockpit multi-agents · Claude · Codex · Gemini (agy) · Pi',
      featuredBadge: 'En ligne',
      muxbayDesc: 'Pilotez vos sessions d’agents IA en parallèle dans des Git worktrees isolés et tmux depuis navigateur ou PWA mobile — timeline en direct, création de PR, profils CLI et Web Push.',
      copyIdle: 'Copier',
      copyDone: '✓ Copié',
      btnShowcase: '🌐 Site &amp; Docs',
      btnGithub: '⭐ Dépôt GitHub',
      aiTitle: '🤖 IA &amp; Outils Dev',
      flutterDesc: 'Build AI-Powered Flutter Apps — code source complet du livre',
      homeyTitle: '🏠 Domotique &amp; Homey Pro',
      netdevDesc: 'Suivi onduleurs, NAS &amp; ports réseau SNMP sur Homey App Store',
      vthermDesc: 'Thermostat adaptatif proportionnel (algorithmes Versatile Thermostat) pour Homey Pro',
      powerestDesc: 'Estimation de puissance et d’énergie virtuelle via les profils PowerCalc',
      printerDesc: 'Niveaux d’encre, toner et statut pour toute imprimante réseau SNMP',
      scryptedDesc: 'Caméras Scrypted dans Homey : flux vidéo, captures et détection d’objets',
      mqttDesc: 'Passerelles API Presearch &amp; Flux vers MQTT (découverte Home Assistant)',
      supportTitle: '☕ Soutenir mes projets open source',
      supportBody: 'Tous ces outils sont gratuits, open source et maintenus sur mon temps libre sans aucun traceur. Si muxbay ou une app Homey vous aide au quotidien, merci pour votre soutien !',
      coffeeBtn: '☕ M’offrir un café',
      qrBtn: '📱 QR Crypto',
      qrTitle: 'Wallet Crypto EVM',
      qrHint: 'Scanner avec MetaMask, Rabby, Rainbow ou tout wallet EVM (ETH · Base · Polygon · Arbitrum · BNB)',
      closeBtn: 'Fermer',
      sourceLink: 'Code source',
      nextLangLabel: 'EN'
    }
  };

  function setLanguage(lang) {
    currentLang = COPY[lang] ? lang : 'en';
    document.documentElement.lang = currentLang;
    var dict = COPY[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    var langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = dict.nextLangLabel;
    try { localStorage.setItem('hub-lang', currentLang); } catch (_) {}
  }

  var initialLang = 'en';
  try {
    var savedLang = localStorage.getItem('hub-lang');
    if (savedLang === 'fr' || savedLang === 'en') {
      initialLang = savedLang;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('fr')) {
      initialLang = 'fr';
    }
  } catch (_) {}
  setLanguage(initialLang);

  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLanguage(currentLang === 'fr' ? 'en' : 'fr');
    });
  }

  function wireCopy(btn, stateEl) {
    if (!btn || !stateEl) return;
    var timer = null;
    btn.addEventListener('click', function () {
      var cmd = btn.getAttribute('data-cmd') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).catch(function () {});
      }
      stateEl.textContent = COPY[currentLang].copyDone;
      clearTimeout(timer);
      timer = setTimeout(function () {
        stateEl.textContent = COPY[currentLang].copyIdle;
      }, 1800);
    });
  }

  wireCopy(copyBtn, copyState);
  wireCopy(document.getElementById('copyWallet'), document.getElementById('walletCopyState'));
  wireCopy(document.getElementById('copyWalletModal'), document.getElementById('walletModalCopyState'));

  // Modal dialog fallbacks (Safari closedby="any" + top-layer exit transition)
  var qrDialog = document.getElementById('walletQrDialog');
  if (qrDialog) {
    var supportsDisplayTransition;
    var canTransitionDisplay = function () {
      if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
      if (!window.CSS || !CSS.supports || !CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
        return false;
      }
      var probe = document.createElement('div');
      probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
      document.body.appendChild(probe);
      getComputedStyle(probe).display;
      probe.style.display = 'none';
      supportsDisplayTransition = getComputedStyle(probe).display === 'block';
      probe.remove();
      return supportsDisplayTransition;
    };
    var supportsTopLayerExit = function () {
      return Boolean(window.CSS && CSS.supports && CSS.supports('overlay', 'auto') && canTransitionDisplay());
    };
    var closeTopLayer = async function (el) {
      if (!el.open) return;
      if (!supportsTopLayerExit()) {
        el.setAttribute('data-closing', '');
        var anims = el.getAnimations ? el.getAnimations({ subtree: true }) : [];
        if (anims.length > 0) {
          await Promise.race([
            Promise.allSettled(anims.map(function (a) { return a.finished; })),
            new Promise(function (r) { setTimeout(r, 400); })
          ]);
        }
        if (!el.hasAttribute('data-closing')) return;
        el.removeAttribute('data-closing');
      }
      el.close();
    };

    qrDialog.addEventListener('cancel', function (e) {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        closeTopLayer(qrDialog);
      }
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      var outside = function (e) {
        var r = qrDialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      var pressedOutside = false;
      qrDialog.addEventListener('pointerdown', function (e) { pressedOutside = outside(e); });
      qrDialog.addEventListener('pointerup', function (e) {
        if (pressedOutside && outside(e)) closeTopLayer(qrDialog);
      });
    }
  }

  // Live GitHub stars & muxbay npm monthly downloads (1h localStorage cache, fail-silent)
  function renderLiveStats(data) {
    if (!data) return;
    if (data.stars) {
      document.querySelectorAll('[data-repo-stat]').forEach(function (el) {
        var repo = el.getAttribute('data-repo-stat');
        var count = data.stars[repo];
        if (typeof count === 'number' && count > 0) {
          el.textContent = '★ ' + count;
          el.hidden = false;
        }
      });
    }
    var npmEl = document.getElementById('muxbayNpmStat');
    if (npmEl && typeof data.npmDownloads === 'number' && data.npmDownloads > 0) {
      npmEl.textContent = '↓ ' + data.npmDownloads.toLocaleString() + '/mo';
      npmEl.hidden = false;
    }
  }

  function loadLiveStats() {
    var CACHE_KEY = 'hub-stats-v1';
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        var cached = JSON.parse(raw);
        if (cached && Date.now() - cached.ts < 3600000) {
          renderLiveStats(cached);
          return;
        }
      }
    } catch (_) {}

    Promise.allSettled([
      fetch('https://api.github.com/users/byackee/repos?per_page=100').then(function (r) {
        return r.ok ? r.json() : null;
      }),
      fetch('https://api.npmjs.org/downloads/point/last-month/muxbay').then(function (r) {
        return r.ok ? r.json() : null;
      }),
      fetch('https://api.github.com/repos/DataWeave-Labs/muxbay').then(function (r) {
        return r.ok ? r.json() : null;
      })
    ]).then(function (results) {
      var stars = {};
      if (results[0].status === 'fulfilled' && Array.isArray(results[0].value)) {
        results[0].value.forEach(function (repo) {
          if (repo && repo.name && typeof repo.stargazers_count === 'number') {
            stars[repo.name] = repo.stargazers_count;
          }
        });
      }
      if (results[2].status === 'fulfilled' && results[2].value && typeof results[2].value.stargazers_count === 'number') {
        stars.muxbay = results[2].value.stargazers_count;
      }
      var npmDownloads = results[1].status === 'fulfilled' && results[1].value && typeof results[1].value.downloads === 'number'
        ? results[1].value.downloads
        : 0;
      var payload = { ts: Date.now(), stars: stars, npmDownloads: npmDownloads };
      renderLiveStats(payload);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(payload)); } catch (_) {}
    }).catch(function () {});
  }

  loadLiveStats();
})();
