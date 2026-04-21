/* ── BDI SVG SCENES ── */
const svgScenes = [

  /* BDI colormap — urban grid */
  `<svg width="100%" viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="210" fill="#0b1710"/>
    <defs>
      <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="none" stroke="#162b1c" stroke-width="0.5"/>
      </pattern>
    </defs>
    <rect width="360" height="210" fill="url(#grid)"/>
    <!-- Low BDI zones (red) -->
    <rect x="18" y="18" width="54" height="54" fill="rgba(239,68,68,0.75)" rx="2"/>
    <rect x="90" y="54" width="36" height="36" fill="rgba(239,68,68,0.65)" rx="2"/>
    <rect x="198" y="18" width="54" height="36" fill="rgba(239,68,68,0.7)" rx="2"/>
    <rect x="270" y="90" width="72" height="54" fill="rgba(239,68,68,0.75)" rx="2"/>
    <rect x="126" y="126" width="54" height="54" fill="rgba(239,68,68,0.65)" rx="2"/>
    <!-- Mid BDI zones (amber) -->
    <rect x="72" y="108" width="54" height="54" fill="rgba(245,158,11,0.6)" rx="2"/>
    <rect x="144" y="54" width="54" height="54" fill="rgba(245,158,11,0.55)" rx="2"/>
    <rect x="234" y="54" width="36" height="54" fill="rgba(245,158,11,0.6)" rx="2"/>
    <rect x="198" y="144" width="72" height="36" fill="rgba(245,158,11,0.55)" rx="2"/>
    <!-- High BDI zones (green) -->
    <rect x="18" y="144" width="54" height="54" fill="rgba(74,222,128,0.75)" rx="2"/>
    <rect x="306" y="18" width="36" height="72" fill="rgba(74,222,128,0.65)" rx="2"/>
    <!-- Legend -->
    <rect x="0" y="190" width="360" height="20" fill="rgba(0,0,0,0.65)"/>
    <rect x="10"  y="196" width="10" height="8" fill="rgba(239,68,68,0.9)"   rx="1"/>
    <text x="23"  y="204" fill="#94a3b8" font-size="9" font-family="monospace">Low BDI &lt;0.45 · 35.1%</text>
    <rect x="140" y="196" width="10" height="8" fill="rgba(245,158,11,0.9)"  rx="1"/>
    <text x="153" y="204" fill="#94a3b8" font-size="9" font-family="monospace">Mid 0.45–0.65 · 56.1%</text>
    <rect x="275" y="196" width="10" height="8" fill="rgba(74,222,128,0.9)"  rx="1"/>
    <text x="288" y="204" fill="#94a3b8" font-size="9" font-family="monospace">High &gt;0.65 · 8.8%</text>
  </svg>`,

  /* LST / Heat stress thermal map */
  `<svg width="100%" viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="210" fill="#0b1710"/>
    <!-- Thermal gradient zones -->
    <rect x="0"   y="0"   width="360" height="210" fill="rgba(30,10,5,0.9)"/>
    <ellipse cx="145" cy="95"  rx="95"  ry="80"  fill="rgba(220,38,38,0.45)"/>
    <ellipse cx="145" cy="95"  rx="58"  ry="48"  fill="rgba(239,68,68,0.55)"/>
    <ellipse cx="145" cy="95"  rx="28"  ry="22"  fill="rgba(251,146,60,0.8)"/>
    <ellipse cx="270" cy="60"  rx="55"  ry="42"  fill="rgba(220,38,38,0.35)"/>
    <ellipse cx="270" cy="60"  rx="28"  ry="22"  fill="rgba(239,68,68,0.5)"/>
    <ellipse cx="45"  cy="160" rx="40"  ry="32"  fill="rgba(234,179,8,0.4)"/>
    <ellipse cx="300" cy="160" rx="48"  ry="38"  fill="rgba(220,38,38,0.35)"/>
    <!-- Cool / vegetation zones -->
    <ellipse cx="60"  cy="50"  rx="42"  ry="34"  fill="rgba(74,222,128,0.3)"/>
    <ellipse cx="320" cy="140" rx="30"  ry="25"  fill="rgba(74,222,128,0.25)"/>
    <!-- Labels -->
    <rect x="0" y="190" width="360" height="20" fill="rgba(0,0,0,0.65)"/>
    <rect x="10"  y="196" width="10" height="8" fill="rgba(251,146,60,0.9)"   rx="1"/>
    <text x="23"  y="204" fill="#94a3b8" font-size="9" font-family="monospace">Hotspot +3.59°C UHI</text>
    <rect x="168" y="196" width="10" height="8" fill="rgba(239,68,68,0.7)"  rx="1"/>
    <text x="181" y="204" fill="#94a3b8" font-size="9" font-family="monospace">High risk &gt;40°C LST</text>
    <rect x="295" y="196" width="10" height="8" fill="rgba(74,222,128,0.8)"  rx="1"/>
    <text x="308" y="204" fill="#94a3b8" font-size="9" font-family="monospace">Cool zone</text>
  </svg>`,

  /* Change detection: 2020 vs 2024 */
  `<svg width="100%" viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="210" fill="#0b1710"/>
    <!-- Divider -->
    <line x1="180" y1="0" x2="180" y2="185" stroke="#1D9E75" stroke-width="1.5" stroke-dasharray="4 3"/>
    <!-- 2020 — more green -->
    <rect x="0" y="0" width="180" height="185" fill="rgba(74,222,128,0.07)"/>
    <rect x="10"  y="20" width="45" height="45" fill="rgba(74,222,128,0.55)" rx="2"/>
    <rect x="60"  y="15" width="55" height="65" fill="rgba(74,222,128,0.5)"  rx="2"/>
    <rect x="120" y="30" width="48" height="40" fill="rgba(74,222,128,0.48)" rx="2"/>
    <rect x="10"  y="80" width="70" height="50" fill="rgba(74,222,128,0.42)" rx="2"/>
    <rect x="95"  y="90" width="70" height="65" fill="rgba(74,222,128,0.35)" rx="2"/>
    <!-- 2024 — more sealed / red -->
    <rect x="185" y="0"  width="175" height="185" fill="rgba(239,68,68,0.04)"/>
    <rect x="192" y="20" width="45" height="45"  fill="rgba(74,222,128,0.35)" rx="2"/>
    <rect x="242" y="15" width="55" height="65"  fill="rgba(74,222,128,0.3)"  rx="2"/>
    <rect x="304" y="30" width="48" height="40"  fill="rgba(239,68,68,0.5)"   rx="2"/>
    <rect x="192" y="80" width="70" height="50"  fill="rgba(239,68,68,0.45)"  rx="2"/>
    <rect x="278" y="90" width="70" height="65"  fill="rgba(239,68,68,0.4)"   rx="2"/>
    <!-- Year labels -->
    <text x="90"  y="10" fill="#4ade80" font-size="11" font-family="monospace" text-anchor="middle">2020</text>
    <text x="270" y="10" fill="#f87171" font-size="11" font-family="monospace" text-anchor="middle">2024</text>
    <!-- Legend bar -->
    <rect x="0" y="190" width="360" height="20" fill="rgba(0,0,0,0.65)"/>
    <rect x="10"  y="196" width="10" height="8" fill="rgba(74,222,128,0.8)"  rx="1"/>
    <text x="23"  y="204" fill="#94a3b8" font-size="9" font-family="monospace">Vegetation / high BDI</text>
    <rect x="182" y="196" width="10" height="8" fill="rgba(239,68,68,0.8)"  rx="1"/>
    <text x="195" y="204" fill="#94a3b8" font-size="9" font-family="monospace">Sealed / degraded — net -2.1ha</text>
  </svg>`,
];

/* ── CASE STUDY MAP — Fig. 19 (BDI map, Kraków 3×3 km, 2024) ── */
const caseMapSVG = `<svg width="100%" viewBox="0 0 460 390" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="cgrid" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="none" stroke="#27235a" stroke-width="0.4"/>
    </pattern>
    <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#15803d" stop-opacity="0.9"/>
      <stop offset="40%"  stop-color="#16a34a" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#15803d" stop-opacity="0.8"/>
    </linearGradient>
  </defs>

  <!-- Base: sealed urban fabric (BDI 0.0–0.30) -->
  <rect width="460" height="310" fill="#1e1b4b"/>
  <rect width="460" height="310" fill="url(#cgrid)" opacity="0.7"/>

  <!-- ── URBAN SEALED surfaces (indigo #4338ca) ~20% ── -->
  <rect x="20"  y="20"  width="110" height="75"  fill="#4338ca" opacity="0.82" rx="3"/>
  <rect x="170" y="20"  width="90"  height="58"  fill="#4338ca" opacity="0.80" rx="3"/>
  <rect x="370" y="55"  width="70"  height="68"  fill="#4338ca" opacity="0.82" rx="3"/>
  <rect x="20"  y="115" width="58"  height="72"  fill="#4338ca" opacity="0.78" rx="3"/>
  <rect x="250" y="95"  width="80"  height="58"  fill="#4338ca" opacity="0.80" rx="3"/>
  <rect x="370" y="175" width="70"  height="55"  fill="#4338ca" opacity="0.78" rx="3"/>
  <rect x="110" y="240" width="95"  height="55"  fill="#4338ca" opacity="0.75" rx="3"/>
  <rect x="310" y="240" width="70"  height="55"  fill="#4338ca" opacity="0.75" rx="3"/>

  <!-- ── URBAN PARK matrix (cyan #22d3ee) ~15% ── -->
  <rect x="140" y="22"  width="25"  height="52"  fill="#0ea5e9" opacity="0.72" rx="3"/>
  <rect x="280" y="22"  width="80"  height="52"  fill="#0ea5e9" opacity="0.70" rx="3"/>
  <rect x="88"  y="105" width="80"  height="55"  fill="#0ea5e9" opacity="0.68" rx="3"/>
  <rect x="340" y="105" width="25"  height="62"  fill="#0ea5e9" opacity="0.68" rx="3"/>
  <rect x="180" y="105" width="60"  height="50"  fill="#0ea5e9" opacity="0.65" rx="3"/>
  <rect x="270" y="162" width="90"  height="55"  fill="#0ea5e9" opacity="0.65" rx="3"/>
  <rect x="215" y="235" width="85"  height="55"  fill="#0ea5e9" opacity="0.65" rx="3"/>

  <!-- ── ECOTONE / TRANSITIONAL (light green #86efac) ~56% ── -->
  <rect x="88"  y="18"  width="45"  height="50"  fill="#86efac" opacity="0.68" rx="3"/>
  <rect x="170" y="85"  width="70"  height="55"  fill="#86efac" opacity="0.70" rx="3"/>
  <rect x="20"  y="195" width="88"  height="68"  fill="#86efac" opacity="0.70" rx="3"/>
  <rect x="118" y="165" width="145" height="70"  fill="#86efac" opacity="0.68" rx="3"/>
  <rect x="390" y="135" width="50"  height="78"  fill="#86efac" opacity="0.65" rx="3"/>
  <rect x="20"  y="268" width="82"  height="38"  fill="#86efac" opacity="0.65" rx="3"/>
  <rect x="220" y="158" width="45"  height="70"  fill="#86efac" opacity="0.65" rx="3"/>
  <rect x="388" y="240" width="52"  height="55"  fill="#86efac" opacity="0.65" rx="3"/>

  <!-- ── FOREST CORE — Vistula corridor + Błonia (dark green #16a34a) ~9% ── -->
  <!-- Błonia meadow (W side) -->
  <rect x="20"  y="158" width="62"  height="85"  fill="#16a34a" opacity="0.88" rx="3"/>
  <!-- NE forest reserve -->
  <rect x="360" y="22"  width="88"  height="55"  fill="#16a34a" opacity="0.85" rx="3"/>
  <!-- Central forest fragment -->
  <rect x="178" y="228" width="32"  height="68"  fill="#16a34a" opacity="0.82" rx="3"/>
  <!-- SE riparian -->
  <rect x="378" y="285" width="62"  height="22"  fill="#16a34a" opacity="0.75" rx="3"/>

  <!-- ── RIVER CORRIDOR (bottom strip — Vistula) ── -->
  <rect x="0" y="290" width="460" height="20" fill="url(#riverGrad)" opacity="0.85"/>
  <text x="20" y="304" font-family="'Courier New',monospace" font-size="7.5" fill="#bbf7d0" opacity="0.7">— Vistula River corridor</text>

  <!-- Road network (thin lines disrupting connectivity) -->
  <line x1="0"   y1="100" x2="460" y2="100" stroke="#312e81" stroke-width="3" opacity="0.7"/>
  <line x1="0"   y1="195" x2="460" y2="195" stroke="#312e81" stroke-width="2.5" opacity="0.6"/>
  <line x1="165" y1="0"   x2="165" y2="290" stroke="#312e81" stroke-width="3" opacity="0.7"/>
  <line x1="350" y1="0"   x2="350" y2="290" stroke="#312e81" stroke-width="2.5" opacity="0.6"/>

  <!-- North arrow -->
  <polygon points="440,28 434,44 440,40 446,44" fill="#8a96b8" opacity="0.8"/>
  <text x="440" y="52" text-anchor="middle" font-size="8" fill="#8a96b8" font-family="'Courier New',monospace">N</text>

  <!-- ── LEGEND ── -->
  <rect x="0" y="310" width="460" height="80" fill="#13162a"/>
  <text x="20" y="326" font-family="'Courier New',monospace" font-size="8" fill="#34d399" letter-spacing="1.2">BIODIVERSITY INDEX (BDI) · Fig. 19 · Kraków 3×3 km · 10 m · 2024</text>

  <rect x="20"  y="334" width="13" height="11" fill="#4338ca" rx="2"/>
  <text x="37"  y="344" font-size="9" fill="#8a96b8" font-family="'Courier New',monospace">0.00–0.30  Sealed urban</text>

  <rect x="145" y="334" width="13" height="11" fill="#0ea5e9" rx="2"/>
  <text x="162" y="344" font-size="9" fill="#8a96b8" font-family="'Courier New',monospace">0.30–0.45  Urban park</text>

  <rect x="265" y="334" width="13" height="11" fill="#86efac" rx="2"/>
  <text x="282" y="344" font-size="9" fill="#8a96b8" font-family="'Courier New',monospace">0.45–0.60  Ecotone</text>

  <rect x="370" y="334" width="13" height="11" fill="#16a34a" rx="2"/>
  <text x="387" y="344" font-size="9" fill="#8a96b8" font-family="'Courier New',monospace">0.60–0.75  Forest</text>

  <text x="20"  y="365" font-size="8" fill="#424e6e" font-family="'Courier New',monospace">BDI max recorded: 0.76 · No pixels &gt;0.80 detected (urban stress cap)</text>

  <!-- scale bar 1 km -->
  <line x1="292" y1="375" x2="440" y2="375" stroke="#5a607a" stroke-width="1.5"/>
  <line x1="292" y1="371" x2="292" y2="379" stroke="#5a607a" stroke-width="1.5"/>
  <line x1="440" y1="371" x2="440" y2="379" stroke="#5a607a" stroke-width="1.5"/>
  <text x="366" y="387" font-size="8" fill="#5a607a" font-family="'Courier New',monospace" text-anchor="middle">1 km</text>

  <text x="20"  y="387" font-size="8" fill="#424e6e" font-family="'Courier New',monospace">Source: Sentinel-2 + MODIS + ERA5-Land · Google Earth Engine · UR Kraków / AGH 2024</text>
</svg>`;

/* ── MESSENGER / LIVE API ── */
const API_BASE = 'PASTE_YOUR_API_GATEWAY_INVOKE_URL_HERE';
const DEMO_AOIS = {
  'krakow-campus': {
    type: 'Polygon',
    coordinates: [[[19.90, 50.03], [19.99, 50.03], [19.99, 50.08], [19.90, 50.08], [19.90, 50.03]]]
  },
  'krakow-center': {
    type: 'Polygon',
    coordinates: [[[19.92, 50.04], [19.98, 50.04], [19.98, 50.08], [19.92, 50.08], [19.92, 50.04]]]
  }
};

const log       = document.getElementById('messageLog');
const input     = document.getElementById('composeInput');
const sendBtn   = document.getElementById('sendBtn');
const typing    = document.getElementById('typingIndicator');
const aoiPreset = document.getElementById('aoiPreset');
const aoiInput  = document.getElementById('aoiInput');

let currentSessionId = null;

function t(key, fallback = '') {
  try {
    return translations?.[currentLang]?.[key] ?? fallback;
  } catch (_e) {
    return fallback;
  }
}

function timestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function appendUserMessage(text) {
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `
    <div class="msg-avatar">You</div>
    <div>
      <div class="msg-bubble">${escapeHtml(text)}</div>
      <span class="msg-time">${timestamp()}</span>
    </div>`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function flattenMetrics(obj, prefix = '') {
  const lines = [];
  if (!obj || typeof obj !== 'object') return lines;

  Object.entries(obj).forEach(([key, value]) => {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      lines.push(...flattenMetrics(value, nextKey));
    } else {
      lines.push(`${nextKey}: ${Array.isArray(value) ? JSON.stringify(value) : value}`);
    }
  });

  return lines;
}

function normalizeAnswer(raw) {
  let text = typeof raw === 'string' ? raw.trim() : JSON.stringify(raw, null, 2);

  if (text.startsWith('```')) {
    text = text.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  }

  const answerMatch = text.match(/<answer>([\s\S]*?)<\/answer>/i);
  if (answerMatch) {
    text = answerMatch[1].trim();
  }

  try {
    const parsed = JSON.parse(text);
    return { parsed, text };
  } catch (_e) {
    return { parsed: null, text };
  }
}

function renderParsedAnswer(parsed) {
  const sections = [];

  if (typeof parsed === 'string') {
    return parsed;
  }

  if (parsed.narrative) {
    sections.push(parsed.narrative);
  } else if (parsed.answer) {
    sections.push(parsed.answer);
  }

  if (parsed.metrics) {
    const metricLines = flattenMetrics(parsed.metrics);
    if (metricLines.length) {
      sections.push(`${t('result.metrics', 'Metrics')}\n${metricLines.join('\n')}`);
    }
  }

  if (Array.isArray(parsed.layers) && parsed.layers.length) {
    const layerLines = parsed.layers.map((layer, index) => {
      const title = layer.title || layer.name || `Layer ${index + 1}`;
      const tile = layer.tile_url ? ` — ${layer.tile_url}` : '';
      return `${title}${tile}`;
    });
    sections.push(`${t('result.layers', 'Layers')}\n${layerLines.join('\n')}`);
  }

  if (sections.length) {
    return sections.join('\n\n');
  }

  return JSON.stringify(parsed, null, 2);
}

function appendBotResult(resultText) {
  const { parsed, text } = normalizeAnswer(resultText);
  const finalText = parsed ? renderParsedAnswer(parsed) : text;

  const div = document.createElement('div');
  div.className = 'msg bot';
  div.innerHTML = `
    <div class="msg-avatar">BDI</div>
    <div>
      <div class="msg-bubble result-bubble">
        <pre class="result-code">${escapeHtml(finalText)}</pre>
      </div>
      <span class="msg-time">${timestamp()}</span>
    </div>`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function appendBotError(message) {
  appendBotResult(`ERROR\n${message}`);
}

function getSelectedAoi() {
  if (!aoiPreset) {
    return DEMO_AOIS['krakow-campus'];
  }

  if (aoiPreset.value === 'custom') {
    if (!aoiInput || !aoiInput.value.trim()) {
      throw new Error(t('aoi.error.empty', 'Please paste GeoJSON Polygon first.'));
    }
    try {
      return JSON.parse(aoiInput.value);
    } catch (_e) {
      throw new Error(t('aoi.error.invalid', 'GeoJSON is not valid JSON.'));
    }
  }

  return DEMO_AOIS[aoiPreset.value] || DEMO_AOIS['krakow-campus'];
}

async function sendMessage(overrideText) {
  const text = (overrideText || input.value || '').trim();
  if (!text) return;

  appendUserMessage(text);
  input.value = '';
  input.style.height = 'auto';
  sendBtn.disabled = true;
  typing.style.display = 'flex';
  log.scrollTop = log.scrollHeight;

  try {
    const aoi = getSelectedAoi();

    const response = await fetch(`${API_BASE}/api/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        aoi,
        text,
        sessionId: currentSessionId
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || t('request.error.generic', 'Request failed.'));
    }

    currentSessionId = data.sessionId || currentSessionId;
    appendBotResult(data.answer || t('request.error.emptyAnswer', 'No answer returned by the agent.'));
  } catch (error) {
    appendBotError(error.message || t('request.error.generic', 'Request failed.'));
  } finally {
    typing.style.display = 'none';
    sendBtn.disabled = false;
  }
}

if (sendBtn && input) {
  sendBtn.addEventListener('click', () => sendMessage());
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });
}

/* ── PAGE INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => sendMessage(btn.textContent.trim()));
  });

  if (aoiPreset && aoiInput) {
    aoiPreset.addEventListener('change', () => {
      aoiInput.style.display = aoiPreset.value === 'custom' ? 'block' : 'none';
    });
  }

  /* ── CASE STUDY MAP INJECT ── replaced by real image in HTML ── */

  /* ── STATS COUNTER (count-up on scroll) ── */
  const counters = [
    { id: 'stat1', from: 0, to: 9,      suffix: '.0 km²',  decimals: 0 },
    { id: 'stat2', from: 0, to: 139795, suffix: '',        decimals: 0, separator: true },
    { id: 'stat3', from: 0, to: 6,      suffix: '',        decimals: 0 },
    { id: 'stat4', from: 0, to: 48,     suffix: 'h',       decimals: 0 },
  ];

  function formatNum(n, separator, suffix, decimals) {
    const rounded = decimals > 0 ? n.toFixed(decimals) : Math.round(n);
    const str = separator
      ? Number(rounded).toLocaleString('en-US')
      : rounded.toString();
    return str + suffix;
  }

  function animateCounter(el, from, to, suffix, separator, decimals, duration) {
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * ease;
      el.textContent = formatNum(current, separator, suffix, decimals);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsSection = document.getElementById('stats');
  let fired = false;
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      counters.forEach(c => {
        const el = document.getElementById(c.id);
        if (el) animateCounter(el, c.from, c.to, c.suffix, c.separator || false, c.decimals || 0, 1600);
      });
    }
  }, { threshold: 0.3 });
  if (statsSection) io.observe(statsSection);
});
