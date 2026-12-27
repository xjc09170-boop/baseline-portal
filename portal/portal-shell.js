/* 巡检智控平台 · 业务前台顶栏导航与可视化模拟抓拍组件 */
window.PORTAL_SHELL = (function () {
  const icons = {
    logo: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2V0m0 24v-2M2 12H0m24 0h-2"/>',
    overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    live: '<rect x="2.5" y="4.5" width="15" height="15" rx="2"/><path d="m17.5 10 4-2.5v9l-4-2.5z"/><circle cx="7" cy="9" r="1.2" fill="currentColor" stroke="none"/>',
    insights: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    scenes: '<path d="M12 2 3 7l9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    front: '<path d="M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0"/><path d="M12 8v4l3 2"/>',
    admin: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'
  };
  const svg = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ''}</svg>`;

  function toast(msg) {
    let el = document.getElementById('portalToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'portalToast';
      el.className = 'portal-toast';
      document.body.appendChild(el);
    }
    el.innerHTML = `<span class="p-dot online"></span><span>${msg}</span>`;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function mountTopbar(activePage, onSiteChange) {
    const state = window.PORTAL_DATA.loadState();
    const pendingCount = window.PORTAL_DATA.getAlerts().filter(a => a.status === 'pending').length;
    const navItems = [
      { id: 'overview', label: '运营总览', href: 'overview.html', icon: 'overview' },
      { id: 'live', label: '实时值守', href: 'live-ops.html', icon: 'live', badge: pendingCount > 0 ? pendingCount : 0 },
      { id: 'insights', label: '业务洞察与报告', href: 'insights.html', icon: 'insights' },
      { id: 'scenes', label: '工业场景中心', href: 'scenes.html', icon: 'scenes' }
    ];

    const siteOptions = window.PORTAL_DATA.sites.map(s =>
      `<option value="${s.id}"${s.id === state.siteId ? ' selected' : ''}>${s.name}</option>`
    ).join('');

    const html = `
      <header class="portal-topbar">
        <a class="portal-brand" href="overview.html">
          <div class="portal-brand-mark">${svg('logo')}</div>
          <div>
            <div class="portal-brand-name">巡检智控平台</div>
            <div class="portal-brand-sub">工业机器人巡逻巡检 · 业务前台</div>
          </div>
        </a>
        <nav class="portal-nav" aria-label="业务前台主导航">
          ${navItems.map(item => `
            <a class="portal-nav-link${item.id === activePage ? ' active' : ''}" href="${item.href}">
              ${svg(item.icon)}
              <span>${item.label}</span>
              ${item.badge ? `<span class="nav-badge" data-pending-badge>${item.badge}</span>` : ''}
            </a>
          `).join('')}
        </nav>
        <div class="portal-topbar-right">
          <select class="portal-site-select" id="portalSiteSelect" aria-label="切换厂区">${siteOptions}</select>
          <a class="portal-screen-btn" href="command-center.html" title="全屏打开全域指挥大屏">
            ${svg('screen')}
            <span>指挥大屏</span>
          </a>
          <div class="portal-mode-switch" role="group" aria-label="前后台模式切换">
            <a class="portal-mode-btn active" href="overview.html">${svg('front')}<span>业务前台</span></a>
            <a class="portal-mode-btn" href="../设备管理-侧边导航统一版.html">${svg('admin')}<span>管理后台</span></a>
          </div>
        </div>
      </header>
    `;

    document.body.insertAdjacentHTML('afterbegin', html);
    const select = document.getElementById('portalSiteSelect');
    if (select) {
      select.addEventListener('change', e => {
        window.PORTAL_DATA.saveState({ siteId: e.target.value });
        const site = window.PORTAL_DATA.sites.find(s => s.id === e.target.value);
        toast(`已切换至「${site ? site.shortName : ''}」`);
        if (typeof onSiteChange === 'function') onSiteChange(e.target.value);
      });
    }
  }

  function updatePendingBadges() {
    const count = window.PORTAL_DATA.getAlerts().filter(a => a.status === 'pending').length;
    document.querySelectorAll('[data-pending-badge]').forEach(el => {
      if (count > 0) {
        el.textContent = count;
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });
  }

  /* 生成高保真工业可见光 / 红外热成像 SVG 模拟画面 */
  function renderCameraSvg(sceneType, mode = 'visible', overlayText = '') {
    const isIR = mode === 'ir';
    if (sceneType === 'offline') {
      return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#0F172A"/>
        <path d="M0 0h480v300H0z" fill="url(#offGrid)" opacity="0.25"/>
        <defs><pattern id="offGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#334155" stroke-width="1"/></pattern></defs>
        <circle cx="240" cy="130" r="28" fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M230 120l20 20m0-20l-20 20" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
        <text x="240" y="182" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="600">无线视频流已中断</text>
        <text x="240" y="204" text-anchor="middle" fill="#94A3B8" font-size="11">最后位置：危化品库房西侧防爆门外 15m · 电量 38%</text>
      </svg>`;
    }

    if (isIR || sceneType === 'thermal' && mode === 'ir') {
      return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="irBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0B0F3B"/>
            <stop offset="50%" stop-color="#2E1065"/>
            <stop offset="100%" stop-color="#1E1B4B"/>
          </linearGradient>
          <radialGradient id="irHot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFBEB"/>
            <stop offset="28%" stop-color="#FACC15"/>
            <stop offset="60%" stop-color="#F97316"/>
            <stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="irScale" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#1E1B4B"/>
            <stop offset="35%" stop-color="#7E22CE"/>
            <stop offset="68%" stop-color="#F97316"/>
            <stop offset="100%" stop-color="#FEF08A"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#irBg)"/>
        <!-- 配电柜轮廓 -->
        <rect x="70" y="34" width="104" height="230" rx="4" fill="#1E1B4B" stroke="#6D28D9" stroke-width="1.5"/>
        <rect x="184" y="34" width="112" height="230" rx="4" fill="#2E1065" stroke="#A855F7" stroke-width="1.5"/>
        <rect x="306" y="34" width="104" height="230" rx="4" fill="#1E1B4B" stroke="#6D28D9" stroke-width="1.5"/>
        <!-- 散热栅格与母排 -->
        <rect x="200" y="56" width="80" height="58" rx="3" fill="#4C1D95"/>
        <rect x="204" y="132" width="72" height="106" rx="3" fill="#3B0764"/>
        <!-- 热源过热点 -->
        <circle cx="242" cy="156" r="56" fill="url(#irHot)"/>
        <circle cx="242" cy="156" r="18" fill="#FEF9C3" opacity="0.9"/>
        <!-- 测温十字靶标 -->
        <circle cx="242" cy="156" r="10" fill="none" stroke="#EF4444" stroke-width="2"/>
        <path d="M242 138v10M242 164v10M224 156h10M250 156h10" stroke="#EF4444" stroke-width="1.8"/>
        <rect x="260" y="136" width="128" height="28" rx="4" fill="rgba(15,23,42,0.88)" stroke="#EF4444"/>
        <text x="270" y="154" fill="#FEF08A" font-size="12" font-weight="700">MAX 84.6°C ▲超限</text>
        <!-- 右侧色阶 -->
        <rect x="444" y="48" width="12" height="194" rx="3" fill="url(#irScale)" stroke="rgba(255,255,255,0.2)"/>
        <text x="438" y="56" text-anchor="end" fill="#FEF08A" font-size="10">90°C</text>
        <text x="438" y="150" text-anchor="end" fill="#FDBA74" font-size="10">55°C</text>
        <text x="438" y="242" text-anchor="end" fill="#A78BFA" font-size="10">22°C</text>
        <!-- 顶部HUD -->
        <rect x="12" y="12" width="166" height="24" rx="4" fill="rgba(15,23,42,0.78)"/>
        <text x="20" y="28" fill="#FDE047" font-size="11" font-weight="600">IR 红外热成像 · ±2°C 精度</text>
        <text x="16" y="286" fill="#CBD5E1" font-size="10">${overlayText || '110kV 配电室 #3 柜母排 · 预警阈值 75.0°C'}</text>
      </svg>`;
    }

    if (sceneType === 'thermal') {
      return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#1E293B"/>
        <rect x="0" y="232" width="480" height="68" fill="#334155"/>
        <!-- 配电柜 -->
        <rect x="66" y="34" width="106" height="204" rx="3" fill="#475569" stroke="#64748B" stroke-width="1.5"/>
        <rect x="184" y="34" width="112" height="204" rx="3" fill="#526072" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="308" y="34" width="106" height="204" rx="3" fill="#475569" stroke="#64748B" stroke-width="1.5"/>
        <!-- 柜体标签与仪表 -->
        <rect x="204" y="52" width="72" height="22" rx="2" fill="#0F172A"/>
        <text x="240" y="67" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="700">3# 高压柜</text>
        <circle cx="218" cy="96" r="8" fill="#EF4444"/><circle cx="240" cy="96" r="8" fill="#22C55E"/><circle cx="262" cy="96" r="8" fill="#334155"/>
        <rect x="202" y="124" width="76" height="86" rx="3" fill="#334155" stroke="#64748B"/>
        <!-- AI 检出框 -->
        <rect x="206" y="132" width="68" height="50" rx="3" fill="rgba(239,68,68,0.16)" stroke="#EF4444" stroke-width="2" stroke-dasharray="5 3"/>
        <rect x="206" y="112" width="154" height="20" rx="3" fill="#EF4444"/>
        <text x="212" y="126" fill="#fff" font-size="10" font-weight="700">母排测温异常 84.6°C (98.4%)</text>
        <rect x="12" y="12" width="156" height="24" rx="4" fill="rgba(15,23,42,0.78)"/>
        <text x="20" y="28" fill="#38BDF8" font-size="11" font-weight="600">可见光 30x · 400万像素</text>
        <text x="16" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-01 · 110kV 配电室 #3 高压柜'}</text>
      </svg>`;
    }

    if (sceneType === 'forklift') {
      return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#1F2937"/>
        <!-- 厂区主干道与黄线 -->
        <polygon points="40,300 140,120 340,120 440,300" fill="#374151"/>
        <line x1="145" y1="120" x2="65" y2="300" stroke="#F59E0B" stroke-width="4"/>
        <line x1="335" y1="120" x2="415" y2="300" stroke="#F59E0B" stroke-width="4"/>
        <line x1="240" y1="120" x2="240" y2="300" stroke="#9CA3AF" stroke-width="2" stroke-dasharray="10 8"/>
        <!-- 厂房背景 -->
        <rect x="0" y="0" width="480" height="120" fill="#111827"/>
        <rect x="24" y="26" width="110" height="94" fill="#1E293B" stroke="#334155"/>
        <rect x="346" y="26" width="110" height="94" fill="#1E293B" stroke="#334155"/>
        <!-- 电动叉车 -->
        <g transform="translate(178,150)">
          <rect x="24" y="26" width="64" height="40" rx="6" fill="#F59E0B"/>
          <rect x="32" y="2" width="42" height="28" rx="3" fill="none" stroke="#CBD5E1" stroke-width="3"/>
          <rect x="88" y="4" width="6" height="68" fill="#94A3B8"/>
          <rect x="94" y="64" width="32" height="5" fill="#CBD5E1"/>
          <circle cx="38" cy="70" r="12" fill="#0F172A" stroke="#64748B" stroke-width="3"/>
          <circle cx="76" cy="70" r="12" fill="#0F172A" stroke="#64748B" stroke-width="3"/>
        </g>
        <!-- AI 识别框 -->
        <rect x="184" y="142" width="132" height="96" rx="4" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" stroke-width="2.2"/>
        <rect x="184" y="120" width="160" height="22" rx="3" fill="#D97706"/>
        <text x="191" y="135" fill="#fff" font-size="11" font-weight="700">电动叉车占道 · 96.2%</text>
        <rect x="12" y="12" width="162" height="24" rx="4" fill="rgba(15,23,42,0.8)"/>
        <text x="20" y="28" fill="#38BDF8" font-size="11" font-weight="600">通道管理 AI · 实时抓拍</text>
        <text x="16" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-02 · 厂区中央主干道 B3 装卸口'}</text>
      </svg>`;
    }

    if (sceneType === 'helmet') {
      return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#1E293B"/>
        <rect x="0" y="220" width="480" height="80" fill="#334155"/>
        <!-- 产线机台 -->
        <rect x="30" y="68" width="130" height="156" rx="4" fill="#3B495E" stroke="#64748B"/>
        <rect x="320" y="68" width="130" height="156" rx="4" fill="#3B495E" stroke="#64748B"/>
        <!-- 作业人员示意 -->
        <circle cx="240" cy="118" r="16" fill="#E2E8F0"/>
        <path d="M214 176c0-20 12-34 26-34s26 14 26 34v44h-52v-44z" fill="#2563EB"/>
        <rect x="220" y="156" width="40" height="8" fill="#A3E635"/>
        <!-- 未戴安全帽框 -->
        <rect x="208" y="92" width="64" height="50" rx="4" fill="rgba(239,68,68,0.16)" stroke="#EF4444" stroke-width="2"/>
        <rect x="208" y="70" width="136" height="20" rx="3" fill="#EF4444"/>
        <text x="214" y="84" fill="#fff" font-size="10" font-weight="700">未戴安全帽 (95.1%)</text>
        <rect x="12" y="12" width="166" height="24" rx="4" fill="rgba(15,23,42,0.8)"/>
        <text x="20" y="28" fill="#4ADE80" font-size="11" font-weight="600">EHS 人员防护 AI · 在线</text>
        <text x="16" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-03 · 2# 冲压与焊装车间 07 号工位'}</text>
      </svg>`;
    }

    // gauge / standby
    return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="300" fill="#0F172A"/>
      <rect x="44" y="44" width="392" height="210" rx="8" fill="#1E293B" stroke="#334155"/>
      <!-- 数字表计与三色灯 -->
      <rect x="78" y="84" width="136" height="72" rx="6" fill="#09111E" stroke="#38BDF8"/>
      <text x="146" y="128" text-anchor="middle" fill="#38BDF8" font-size="26" font-weight="700" font-family="monospace">0.62 MPa</text>
      <text x="146" y="146" text-anchor="middle" fill="#94A3B8" font-size="10">压缩空气管网压力 · 正常</text>
      <!-- 三色灯 -->
      <rect x="260" y="78" width="28" height="84" rx="6" fill="#0F172A" stroke="#475569"/>
      <circle cx="274" cy="96" r="8" fill="#334155"/>
      <circle cx="274" cy="120" r="8" fill="#334155"/>
      <circle cx="274" cy="144" r="8" fill="#22C55E"/>
      <text x="302" y="148" fill="#4ADE80" font-size="12" font-weight="600">三色灯：绿灯运行</text>
      <text x="302" y="122" fill="#CBD5E1" font-size="11">3# 卷帘门：已关闭</text>
      <rect x="12" y="12" width="166" height="24" rx="4" fill="rgba(15,23,42,0.84)"/>
      <text x="20" y="28" fill="#38BDF8" font-size="11" font-weight="600">设备状态巡检 AI · 正常</text>
      <text x="16" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-04 · 成品立体仓 3# 卷帘门与表计位'}</text>
    </svg>`;
  }

  return { mountTopbar, updatePendingBadges, toast, renderCameraSvg };
})();
