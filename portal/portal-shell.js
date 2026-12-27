/* 巡检智控平台 · 全深色指挥前台统一顶栏与双光模拟视觉组件 */
window.PORTAL_SHELL = (function () {
  const icons = {
    logo: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2V0m0 24v-2M2 12H0m24 0h-2"/>',
    overview: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    live: '<rect x="2.5" y="4.5" width="15" height="15" rx="2"/><path d="m17.5 10 4-2.5v9l-4-2.5z"/><circle cx="7" cy="9" r="1.3" fill="currentColor" stroke="none"/>',
    alerts: '<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 9v4m0 3.2h.01"/>',
    ops: '<rect x="4" y="6" width="16" height="12" rx="3"/><path d="M9 18v2m6-2v2M8 11h.01M16 11h.01M9 15h6M12 6V3"/>',
    results: '<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h4"/>',
    insights: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    fullscreen: '<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>'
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
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function mountTopbar(activePage, onSiteChange) {
    const state = window.PORTAL_DATA.loadState();
    const pendingCount = window.PORTAL_DATA.getAlerts().filter(a => a.status === 'pending').length;

    const navItems = [
      { id: 'overview', label: '指挥大屏', href: 'overview.html', icon: 'overview' },
      { id: 'live', label: '实时监控', href: 'live-ops.html', icon: 'live' },
      { id: 'alerts', label: '告警中心', href: 'alerts.html', icon: 'alerts', badge: pendingCount },
      { id: 'ops', label: '巡检任务', href: 'tasks.html', icon: 'ops' },
      { id: 'results', label: '巡检结果', href: 'results.html', icon: 'results' },
      { id: 'insights', label: '统计报告', href: 'insights.html', icon: 'insights' }
    ];

    const siteOptions = window.PORTAL_DATA.sites.map(s =>
      `<option value="${s.id}" ${s.id==="plant-2"?"disabled":""}${s.id === state.siteId ? ' selected' : ''}>${s.shortName}${s.id==='plant-2'?'（暂无数据）':''}</option>`
    ).join('');

    const html = `
      <header class="cmd-topbar">
        <a class="cmd-brand" href="overview.html">
          <div class="cmd-brand-mark">${svg('logo')}</div>
          <div>
            <div class="cmd-brand-name">巡检智控平台</div>
            <div class="cmd-brand-sub">INDUSTRIAL PATROL COMMAND</div>
          </div>
        </a>
        <nav class="cmd-nav" aria-label="业务前台主导航">
          ${navItems.map(item => `
            <a class="cmd-nav-link${item.id === activePage ? ' active' : ''}" href="${item.href}">
              ${svg(item.icon)}
              <span>${item.label}</span>
              ${item.badge ? `<span class="cmd-nav-badge" data-pending-badge>${item.badge}</span>` : ''}
            </a>
          `).join('')}
        </nav>
        <div class="cmd-topbar-right">
          <select class="cmd-site-select" id="portalSiteSelect" title="二期厂区暂无演示数据" aria-label="切换厂区">${siteOptions}</select>
          <div class="cmd-clock"><b id="cmdClock">--:--:--</b><small id="cmdDate">----</small></div>
          <button class="cmd-icon-btn" id="cmdFullscreenBtn" title="全屏切换">${svg('fullscreen')}</button>
          <div class="cmd-mode-switch" role="group" aria-label="前后台模式切换">
            <span class="cmd-mode-btn active" aria-current="true">业务前台</span>
            <a class="cmd-mode-btn" href="../设备管理-侧边导航统一版.html">管理后台</a>
          </div>
        </div>
      </header>
    `;

    document.body.insertAdjacentHTML('afterbegin', html);

    const tick = () => {
      const now = new Date();
      const c = document.getElementById('cmdClock');
      const d = document.getElementById('cmdDate');
      if (c) c.textContent = now.toTimeString().slice(0, 8);
      if (d) d.textContent = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    };
    tick();
    setInterval(tick, 1000);

    document.getElementById('cmdFullscreenBtn')?.addEventListener('click', () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });

    document.getElementById('portalSiteSelect')?.addEventListener('change', e => {
      window.PORTAL_DATA.saveState({ siteId: e.target.value });
      const site = window.PORTAL_DATA.sites.find(s => s.id === e.target.value);
      toast(`已切换至「${site ? site.name : ''}」`);
      if (typeof onSiteChange === 'function') onSiteChange(e.target.value);
    });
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

  function renderCameraSvg(sceneType, mode = 'visible', overlayText = '', badgeLabel = '') {
    const isIR = mode === 'ir';
    if (sceneType === 'offline') {
      return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#071322"/>
        <circle cx="240" cy="126" r="28" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M230 116l20 20m0-20l-20 20" stroke="#FB7185" stroke-width="2.5" stroke-linecap="round"/>
        <text x="240" y="180" text-anchor="middle" fill="#ECF7FF" font-size="14" font-weight="600">终端无线视频流已中断</text>
        <text x="240" y="202" text-anchor="middle" fill="#7D9BB2" font-size="11">${overlayText || '最后位置：危化品库房西侧防爆门外 15m · 电量 38%'}</text>
      </svg>`;
    }

    if (sceneType === 'safety' || sceneType === 'smoke') {
      return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="smokeGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.85"/>
            <stop offset="42%" stop-color="#F97316" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="#101D2E"/>
        <rect x="0" y="226" width="480" height="74" fill="#1B3046"/>
        <rect x="52" y="54" width="116" height="174" rx="4" fill="#213850" stroke="#46688A"/>
        <rect x="312" y="54" width="116" height="174" rx="4" fill="#213850" stroke="#46688A"/>
        <ellipse cx="240" cy="144" rx="68" ry="52" fill="rgba(148,163,184,0.22)"/>
        <ellipse cx="256" cy="122" rx="46" ry="34" fill="rgba(203,213,225,0.24)"/>
        <circle cx="240" cy="176" r="42" fill="url(#smokeGlow)"/>
        <rect x="172" y="88" width="136" height="114" rx="4" fill="rgba(239,68,68,0.12)" stroke="#FB7185" stroke-width="2" stroke-dasharray="6 3"/>
        <rect x="172" y="66" width="166" height="21" rx="3" fill="#DC2626"/>
        <text x="180" y="80" fill="#fff" font-size="10.5" font-weight="700">${badgeLabel || '明火与烟雾异常 · 演练'}</text>
        <rect x="12" y="12" width="168" height="23" rx="4" fill="rgba(4,16,30,0.84)"/>
        <text x="20" y="27" fill="#FB7185" font-size="10.5" font-weight="600">消防烟火 AI · 实时抓拍</text>
        <text x="14" y="286" fill="#CBD5E1" font-size="10">${overlayText || '消防烟火监测 · 演练取证'}</text>
      </svg>`;
    }

    if (isIR) {
      const irText = badgeLabel || (sceneType === 'thermal' ? 'MAX 84.6°C ▲超限' : 'MAX 48.2°C 正常');
      const isHot = irText.includes('超限') || irText.includes('84.') || irText.includes('78.');
      return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="irBg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#090D33"/><stop offset="55%" stop-color="#2B0E5E"/><stop offset="100%" stop-color="#191645"/>
          </linearGradient>
          <radialGradient id="irHot2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${isHot ? '#FFFBEB' : '#BAE6FD'}"/><stop offset="28%" stop-color="${isHot ? '#FACC15' : '#38BDF8'}"/><stop offset="62%" stop-color="${isHot ? '#F97316' : '#6366F1'}"/><stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="irScale2" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#1E1B4B"/><stop offset="35%" stop-color="#7E22CE"/><stop offset="70%" stop-color="#F97316"/><stop offset="100%" stop-color="#FEF08A"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#irBg2)"/>
        <rect x="64" y="34" width="106" height="226" rx="4" fill="#1C1948" stroke="#6D28D9" stroke-width="1.4"/>
        <rect x="182" y="34" width="114" height="226" rx="4" fill="#2E1065" stroke="#A855F7" stroke-width="1.6"/>
        <rect x="308" y="34" width="104" height="226" rx="4" fill="#1C1948" stroke="#6D28D9" stroke-width="1.4"/>
        <circle cx="240" cy="154" r="${isHot ? 58 : 44}" fill="url(#irHot2)"/>
        <circle cx="240" cy="154" r="14" fill="${isHot ? '#FEF9C3' : '#E0F2FE'}" opacity="0.9"/>
        <circle cx="240" cy="154" r="10" fill="none" stroke="${isHot ? '#EF4444' : '#38BDF8'}" stroke-width="2"/>
        <path d="M240 136v10M240 162v10M222 154h10M248 154h10" stroke="${isHot ? '#EF4444' : '#38BDF8'}" stroke-width="1.8"/>
        <rect x="256" y="132" width="146" height="28" rx="4" fill="rgba(6,18,32,0.9)" stroke="${isHot ? '#FB7185' : '#38BDF8'}"/>
        <text x="265" y="150" fill="${isHot ? '#FEF08A' : '#7DD3FC'}" font-size="11.5" font-weight="700">${irText}</text>
        <rect x="444" y="46" width="12" height="194" rx="3" fill="url(#irScale2)" stroke="rgba(255,255,255,0.2)"/>
        <text x="438" y="54" text-anchor="end" fill="#FEF08A" font-size="10">90°C</text>
        <text x="438" y="148" text-anchor="end" fill="#FDBA74" font-size="10">55°C</text>
        <text x="438" y="240" text-anchor="end" fill="#A78BFA" font-size="10">22°C</text>
        <rect x="12" y="12" width="172" height="23" rx="4" fill="rgba(4,16,30,0.82)"/>
        <text x="20" y="27" fill="#FDE047" font-size="10.5" font-weight="600">IR 红外热成像 · ±2°C 精度</text>
        <text x="14" y="286" fill="#CBD5E1" font-size="10">${overlayText || '红外双光通道 · 端侧实时测温'}</text>
      </svg>`;
    }

    if (sceneType === 'thermal') {
      const label = badgeLabel || '母排接头异常 84.6°C (98.4%)';
      const isBad = label.includes('超限') || label.includes('异常') || label.includes('84.');
      return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#132236"/>
        <rect x="0" y="232" width="480" height="68" fill="#1E344D"/>
        <rect x="64" y="34" width="106" height="202" rx="3" fill="#2A4059" stroke="#537294"/>
        <rect x="182" y="34" width="114" height="202" rx="3" fill="#324B68" stroke="#7AA2C7"/>
        <rect x="308" y="34" width="104" height="202" rx="3" fill="#2A4059" stroke="#537294"/>
        <rect x="202" y="52" width="74" height="22" rx="2" fill="#071828"/>
        <text x="239" y="67" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="700">高压配电柜</text>
        <circle cx="216" cy="96" r="7" fill="${isBad ? '#EF4444' : '#1E293B'}"/><circle cx="239" cy="96" r="7" fill="#22C55E"/><circle cx="262" cy="96" r="7" fill="#1E293B"/>
        <rect x="204" y="126" width="70" height="54" rx="3" fill="${isBad ? 'rgba(239,68,68,0.18)' : 'rgba(52,211,153,0.15)'}" stroke="${isBad ? '#FB7185' : '#34D399'}" stroke-width="2" stroke-dasharray="5 3"/>
        <rect x="196" y="106" width="174" height="20" rx="3" fill="${isBad ? '#DC2626' : '#059669'}"/>
        <text x="203" y="120" fill="#fff" font-size="10" font-weight="700">${label}</text>
        <rect x="12" y="12" width="164" height="23" rx="4" fill="rgba(4,16,30,0.82)"/>
        <text x="20" y="27" fill="#38BDF8" font-size="10.5" font-weight="600">可见光 30x · 400万像素</text>
        <text x="14" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-01 · 110kV 配电室 #3 柜'}</text>
      </svg>`;
    }

    if (sceneType === 'forklift') {
      const label = badgeLabel || '电动叉车占道 · 96.2%';
      const isOk = label.includes('畅通') || label.includes('无占道') || label.includes('正常');
      return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#101E2E"/>
        <polygon points="36,300 138,118 342,118 444,300" fill="#23374D"/>
        <line x1="144" y1="118" x2="62" y2="300" stroke="#F59E0B" stroke-width="4"/>
        <line x1="336" y1="118" x2="418" y2="300" stroke="#F59E0B" stroke-width="4"/>
        <line x1="240" y1="118" x2="240" y2="300" stroke="#64748B" stroke-width="2" stroke-dasharray="10 8"/>
        ${isOk ? `
          <rect x="150" y="160" width="180" height="34" rx="6" fill="rgba(5,150,105,0.22)" stroke="#34D399" stroke-width="1.8"/>
          <text x="240" y="182" text-anchor="middle" fill="#6EE7B7" font-size="12" font-weight="700">${label}</text>
        ` : `
          <g transform="translate(178,148)">
            <rect x="24" y="26" width="64" height="40" rx="6" fill="#F59E0B"/>
            <rect x="32" y="2" width="42" height="28" rx="3" fill="none" stroke="#CBD5E1" stroke-width="3"/>
            <rect x="88" y="4" width="6" height="68" fill="#94A3B8"/>
            <rect x="94" y="64" width="32" height="5" fill="#CBD5E1"/>
            <circle cx="38" cy="70" r="12" fill="#0F172A" stroke="#64748B" stroke-width="3"/>
            <circle cx="76" cy="70" r="12" fill="#0F172A" stroke="#64748B" stroke-width="3"/>
          </g>
          <rect x="184" y="140" width="132" height="96" rx="4" fill="rgba(245,158,11,0.14)" stroke="#FBBF24" stroke-width="2.2"/>
          <rect x="184" y="118" width="166" height="21" rx="3" fill="#D97706"/>
          <text x="191" y="132" fill="#fff" font-size="10.5" font-weight="700">${label}</text>
        `}
        <rect x="12" y="12" width="164" height="23" rx="4" fill="rgba(4,16,30,0.82)"/>
        <text x="20" y="27" fill="#38BDF8" font-size="10.5" font-weight="600">通道管理 AI · 实时抓拍</text>
        <text x="14" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-02 · 厂区中央主干道 B3 口'}</text>
      </svg>`;
    }

    if (sceneType === 'helmet') {
      const label = badgeLabel || '未戴安全帽 (95.1%)';
      const isOk = label.includes('合规') || label.includes('规范');
      return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <rect width="480" height="300" fill="#112133"/>
        <rect x="0" y="220" width="480" height="80" fill="#1D334A"/>
        <rect x="28" y="66" width="132" height="156" rx="4" fill="#253E59" stroke="#4D6F91"/>
        <rect x="320" y="66" width="132" height="156" rx="4" fill="#253E59" stroke="#4D6F91"/>
        <circle cx="240" cy="118" r="16" fill="#E2E8F0"/>
        ${isOk ? '<path d="M222 114c2-14 34-14 36 0z" fill="#FACC15"/>' : ''}
        <path d="M214 176c0-20 12-34 26-34s26 14 26 34v44h-52v-44z" fill="#2563EB"/>
        <rect x="220" y="156" width="40" height="8" fill="#A3E635"/>
        <rect x="208" y="92" width="64" height="50" rx="4" fill="${isOk ? 'rgba(52,211,153,0.14)' : 'rgba(239,68,68,0.16)'}" stroke="${isOk ? '#34D399' : '#FB7185'}" stroke-width="2"/>
        <rect x="208" y="70" width="144" height="20" rx="3" fill="${isOk ? '#059669' : '#DC2626'}"/>
        <text x="214" y="84" fill="#fff" font-size="10" font-weight="700">${label}</text>
        <rect x="12" y="12" width="166" height="23" rx="4" fill="rgba(4,16,30,0.82)"/>
        <text x="20" y="27" fill="#34D399" font-size="10.5" font-weight="600">EHS 人员防护 AI · 在线</text>
        <text x="14" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-03 · 2# 冲压与焊装车间'}</text>
      </svg>`;
    }

    const gLabel = badgeLabel || '2# 卷帘门：未闭合';
    const gOk = gLabel.includes('已闭合') || gLabel.includes('正常') || gLabel.includes('绿灯');
    return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="300" fill="#09192A"/>
      <rect x="44" y="44" width="392" height="210" rx="8" fill="#132B42" stroke="#2D5578"/>
      <rect x="76" y="84" width="138" height="72" rx="6" fill="#061321" stroke="#38BDF8"/>
      <text x="145" y="126" text-anchor="middle" fill="#38BDF8" font-size="22" font-weight="700" font-family="monospace">${gLabel.match(/\d+(\.\d+)?\s*(MPa|kV|V)/)?.[0] || '0.62 MPa'}</text>
      <text x="145" y="146" text-anchor="middle" fill="#8AA8BE" font-size="10">数字表计读数 · 正常</text>
      <rect x="256" y="78" width="28" height="84" rx="6" fill="#061321" stroke="#3B6180"/>
      <circle cx="270" cy="96" r="8" fill="#1E354D"/>
      <circle cx="270" cy="120" r="8" fill="${gOk ? '#1E354D' : '#F59E0B'}"/>
      <circle cx="270" cy="144" r="8" fill="${gOk ? '#34D399' : '#1E354D'}"/>
      <text x="298" y="148" fill="#34D399" font-size="12" font-weight="600">三色灯：绿灯运行</text>
      <text x="298" y="120" fill="${gOk ? '#6EE7B7' : '#FBBF24'}" font-size="11">${gLabel}</text>
      <rect x="12" y="12" width="166" height="23" rx="4" fill="rgba(4,16,30,0.85)"/>
      <text x="20" y="27" fill="#38BDF8" font-size="10.5" font-weight="600">设备状态巡检 AI · 在线</text>
      <text x="14" y="286" fill="#CBD5E1" font-size="10">${overlayText || 'D2 Max-04 · 成品立体仓与表计位'}</text>
    </svg>`;
  }

  return { mountTopbar, updatePendingBadges, toast, renderCameraSvg };
})();
