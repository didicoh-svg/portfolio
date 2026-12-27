(() => {
  'use strict';

  const CONTENT = window.PORTFOLIO_CONTENT;
  const SHARED = window.PORTFOLIO_SHARED;
  const LANG_KEY = 'portfolio_lang';
  const REDUCED_MOTION = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  /* ============================================================
     1. HERO CANVAS — TIMELAPSE LOUVER COLONNADE
     ============================================================ */
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    const heroEl = document.getElementById('top');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let rawTime = 0;
    let flowTime = 0;
    let lastTs = 0;
    let visible = true;
    let rafId = null;

    const portals = [
      { depth: 0.20, seed: 0.4, driftAmp: 26,  freq1: 0.21, freq2: 0.11 },
      { depth: 0.32, seed: 1.9, driftAmp: 40,  freq1: 0.18, freq2: 0.13 },
      { depth: 0.45, seed: 3.5, driftAmp: 54,  freq1: 0.24, freq2: 0.09 },
      { depth: 0.58, seed: 5.1, driftAmp: 68,  freq1: 0.17, freq2: 0.14 },
      { depth: 0.72, seed: 2.7, driftAmp: 82,  freq1: 0.20, freq2: 0.10 },
      { depth: 0.86, seed: 4.3, driftAmp: 96,  freq1: 0.16, freq2: 0.12 },
      { depth: 0.98, seed: 6.0, driftAmp: 108, freq1: 0.19, freq2: 0.08 }
    ];

    function easeWave(theta) {
      return Math.sin(theta) + 0.28 * Math.sin(2 * theta - 0.55);
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (REDUCED_MOTION) drawFrame(2.5);
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, cw, ch);
      const vxBase = cw * 0.72;
      const sunArc = 0.5 + 0.5 * Math.max(-1, Math.min(1, easeWave(t * 0.24) * 0.85));
      const sunX = cw * (0.12 + 0.82 * sunArc);

      for (let f = 0; f < portals.length; f++) {
        const p = portals[f];
        const scale = Math.pow(p.depth, 1.45);
        const halfW = cw * 0.76 * scale;
        const dropLen = ch * (0.50 + 0.52 * scale);

        const cascadePhase = t * 0.36 - f * 0.44;
        const drift =
          (easeWave(cascadePhase) * 0.48 +
            Math.sin(t * p.freq1 + p.seed) * 0.34 +
            Math.sin(t * p.freq2 * 1.618 + p.seed * 2.1) * 0.18) * p.driftAmp;

        const swellBreath = 0.5 + 0.5 * Math.sin(cascadePhase - 0.65);
        const shimmer = 0.72 + 0.28 * (0.65 * swellBreath + 0.35 * (0.5 + 0.5 * Math.sin(t * 0.28 + p.seed * 1.8)));
        const baseAlpha = Math.sin(p.depth * Math.PI) * 0.58 * shimmer;
        if (baseAlpha < 0.01) continue;

        const pitch = Math.max(6, 12.6 * scale);
        const bandW = halfW * 0.26;

        for (const side of [-1, 1]) {
          const sideDrift = drift + easeWave(t * (p.freq1 * 0.85) + p.seed + side * 1.35) * (p.driftAmp * 0.24);
          const edgeX = vxBase + sideDrift + side * halfW;
          const startX = side === -1 ? edgeX : edgeX - bandW;
          const endX = side === -1 ? edgeX + bandW : edgeX;

          const bandSunPhase = t * 0.46 - f * 0.52 + side * 0.85;
          const sunLocal = 0.5 + 0.5 * Math.max(-1, Math.min(1, easeWave(bandSunPhase) * 0.86));

          for (let x = startX; x <= endX; x += pitch) {
            if (x < -10 || x > cw + 10) continue;
            const local = (x - startX) / bandW;
            const distLocal = local - sunLocal;
            const louverShade = 0.14 + 0.86 * Math.exp(-(distLocal * distLocal) / 0.17);

            const globalDist = (x - sunX) / (cw * 0.44);
            const sunSweep = 0.54 + 0.46 * Math.exp(-(globalDist * globalDist));
            const leftSoft = Math.min(1, Math.max(0.35, x / (cw * 0.44)));
            const peakAlpha = baseAlpha * leftSoft * louverShade * sunSweep;
            const len = dropLen * (0.85 + 0.09 * swellBreath + 0.045 * louverShade + 0.06 * Math.sin(x * 0.014 + t * 0.38 + p.seed));

            const grad = ctx.createLinearGradient(x, 0, x, len);
            grad.addColorStop(0, `rgba(39, 99, 79, ${(peakAlpha * 0.96).toFixed(3)})`);
            grad.addColorStop(0.68, `rgba(39, 99, 79, ${(peakAlpha * 0.72).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(39, 99, 79, 0)');

            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, len);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.85 + scale * 0.88;
            ctx.stroke();
          }
        }
      }
    }

    function tick(ts) {
      if (!visible || REDUCED_MOTION) {
        rafId = null;
        lastTs = 0;
        return;
      }
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      const step = dt / 0.016;
      rawTime += dt;
      const cadence = 0.5 + 0.5 * Math.sin(rawTime * 0.55);
      flowTime += (0.006 + 0.022 * Math.pow(cadence, 2.2)) * step;
      drawFrame(flowTime);
      rafId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);

    if (heroEl && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !REDUCED_MOTION && !rafId) {
          lastTs = 0;
          rafId = requestAnimationFrame(tick);
        }
      }, { threshold: 0.02 }).observe(heroEl);
    }

    if (!REDUCED_MOTION) {
      rafId = requestAnimationFrame(tick);
    }
  }

  /* ============================================================
     2. BILINGUAL STATE, DATA & DRAWER MEDIA HELPERS
     ============================================================ */
  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'zh' || paramLang === 'en') return paramLang;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  }

  let currentLang = resolveInitialLang();

  function getCaseStudies(lang) {
    return CONTENT[lang].caseStudies.map((c) => ({
      ...c,
      concept: SHARED.caseMedia[c.id].concept
    }));
  }

  function getCraftWorks(lang) {
    return CONTENT[lang].craftWorks.map((w) => {
      const media = SHARED.craftMedia[w.id];
      return { ...w, cover: media.cover, full: media.full };
    });
  }

  function setDrawerMediaState(drawer, isOpen) {
    drawer.inert = !isOpen;
    drawer.querySelectorAll('[data-src]').forEach((el) => {
      if (isOpen) {
        if (!el.getAttribute('src')) el.setAttribute('src', el.dataset.src);
      } else if (el.tagName === 'IFRAME' && el.hasAttribute('src')) {
        el.removeAttribute('src');
      }
    });
  }

  function scrollRowToHeader(row) {
    const targetY = Math.max(0, window.scrollY + row.getBoundingClientRect().top - 84);
    window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  }

  function collapseRowInstantly(prevRow, drawerSelector, anchorRow) {
    if (!prevRow || prevRow === anchorRow) return;
    const beforeTop = anchorRow.getBoundingClientRect().top;
    const prevDrawer = prevRow.querySelector(drawerSelector);
    if (prevDrawer) prevDrawer.style.transition = 'none';
    prevRow.classList.remove('is-open', 'settled');
    if (prevDrawer) setDrawerMediaState(prevDrawer, false);
    const afterTop = anchorRow.getBoundingClientRect().top;
    const delta = afterTop - beforeTop;
    if (Math.abs(delta) > 1) {
      window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'instant' });
    }
    if (prevDrawer) {
      void prevDrawer.offsetHeight;
      prevDrawer.style.transition = '';
    }
  }

  /* ============================================================
     3. PRACTICE: CASE STUDIES & EDITORIAL PLATES
     ============================================================ */
  const caseList = document.getElementById('caseList');
  let openCaseIdx = null;

  function getCaseSlug(c) {
    return (c.concept || c.id || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  function activateToolchainTool(btn) {
    const wrap = btn.closest('.ed-toolchain');
    if (!wrap) return;
    const idx = btn.dataset.toolIdx;
    const skillSet = new Set((btn.dataset.skills || '').split(',').filter(Boolean));
    wrap.dataset.activeTool = idx;
    wrap.querySelectorAll('.ed-tc-tool').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    wrap.querySelectorAll('.ed-tc-wire').forEach((w) => w.classList.toggle('is-active', w.dataset.tool === idx));
    wrap.querySelectorAll('.ed-tc-skill').forEach((sk) => sk.classList.toggle('is-active', skillSet.has(sk.dataset.skillIdx)));
  }

  function renderStoryPlate(plate) {
    const barHtml = plate.num
      ? `<div class="ed-act-bar"><span class="ed-act-bar-left"><span class="ed-act-num">${plate.num}</span>${plate.chapter ? `<span class="ed-chapter-pill ${plate.chapterSoft ? 'is-soft' : ''}">${plate.chapter}</span>` : ''}</span><span>${plate.brand || ''}</span></div>`
      : '';

    const headerHtml = `
      <header class="ed-act-head">
        <span class="ed-tag">${plate.tag}</span>
        <div class="ed-act-head-body">
          <h4 class="ed-heading">${plate.titlePrimary}<span class="ed-h-muted">${plate.titleMuted}</span></h4>
          ${plate.note ? `<p class="ed-note">${plate.note}</p>` : ''}
        </div>
      </header>
    `;

    if (plate.type === 'editorial-toolchain') {
      const toolXs = [100, 300, 500];
      const skillXs = [50, 150, 250, 350, 450, 550];
      const defaultIdx = plate.defaultTool || 0;
      const activeSkills = new Set(plate.tools[defaultIdx].skills);
      const wiresHtml = plate.tools.map((t, ti) =>
        t.skills.map((si) => {
          const x1 = toolXs[ti];
          const x2 = skillXs[si];
          const isActive = ti === defaultIdx;
          return `<path class="ed-tc-wire ${isActive ? 'is-active' : ''}" data-tool="${ti}" data-skill="${si}" d="M ${x1} 0 C ${x1} 38, ${x2} 38, ${x2} 76" />`;
        }).join('')
      ).join('');

      return `
        <article class="ed-act">
          ${barHtml}
          ${headerHtml}
          <div class="ed-toolchain" data-active-tool="${defaultIdx}">
            <div class="ed-tc-tools">
              ${plate.tools.map((t, ti) => `
                <button type="button" class="ed-tc-tool ${ti === defaultIdx ? 'is-active' : ''}" aria-pressed="${ti === defaultIdx}" data-tool-idx="${ti}" data-skills="${t.skills.join(',')}">
                  <span class="ed-tc-tool-kicker">${t.kicker}</span>
                  <strong>${t.name}</strong>
                </button>
              `).join('')}
            </div>
            <svg class="ed-tc-wires" viewBox="0 0 600 76" preserveAspectRatio="none" aria-hidden="true">
              ${wiresHtml}
            </svg>
            <div class="ed-tc-skills">
              ${plate.skills.map((sk, si) => `
                <div class="ed-tc-skill ${activeSkills.has(si) ? 'is-active' : ''}" data-skill-idx="${si}">
                  <span class="ed-tc-dot" aria-hidden="true"></span>
                  <strong>${sk.name}</strong>
                  <span>${sk.sub}</span>
                </div>
              `).join('')}
            </div>
            <div class="ed-tc-hint">
              <span>${plate.hint}</span>
              <span>${plate.countLabel}</span>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article class="ed-act">
        ${barHtml}
        ${headerHtml}
        <div class="ed-stage">
          <div class="stage-frame-wrap"${plate.aspectRatio ? ` style="aspect-ratio:${plate.aspectRatio};"` : ''}>
            <iframe class="stage-embed" data-src="${plate.embedUrl}" title="${plate.titlePrimary}" loading="lazy"></iframe>
          </div>
        </div>
        ${plate.footnote ? `<p class="ed-footnote">${plate.footnote}</p>` : ''}
      </article>
    `;
  }

  function foldOpenCase() {
    if (openCaseIdx === null) return;
    const row = caseList.querySelector(`.case-row[data-case-idx="${openCaseIdx}"]`);
    if (row) row.querySelector('.case-trigger').click();
  }

  function buildCaseStudies() {
    const ui = CONTENT.en.work;
    const cases = getCaseStudies(currentLang);

    caseList.innerHTML = cases.map((c, i) => {
      const plates = c.storyPlates.map((p, pi) => {
        const offset = Math.max(0, c.storyPlates.length - c.notes.length);
        const matchedNote = pi >= offset ? c.notes[pi - offset] : '';
        return { ...p, note: p.note || matchedNote };
      });

      return `
        <article class="case-row" data-case-idx="${i}">
          <h3 class="case-heading">
            <button class="case-trigger" type="button" aria-expanded="false">
              <span class="case-title-line">
                <span class="case-name">${c.concept}</span>
                <span class="case-sub">${c.title}</span>
              </span>
              <span class="case-cta">${ui.readCase}</span>
            </button>
          </h3>

          <div class="case-drawer" inert>
            <div class="case-drawer-clip">
              <div class="case-spread">
                <header class="case-colophon">
                  <p class="case-thesis">${c.subtitle}</p>
                  <div class="case-facts">
                    ${c.facts.map((f) => `
                      <div>
                        <div class="case-fact-label">${f.label}</div>
                        <div class="case-fact-val">${f.value}</div>
                      </div>
                    `).join('')}
                  </div>
                </header>

                <div class="case-proof-col">
                  <div class="case-gallery">
                    ${plates.map(renderStoryPlate).join('')}
                  </div>
                </div>

                <div class="case-footer-controls">
                  <button class="mono-pill-btn case-next-btn" type="button">${ui.nextBtn}</button>
                  <button class="mono-pill-btn case-fold-btn" type="button">${ui.foldBtn}</button>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    const rows = Array.from(caseList.querySelectorAll('.case-row'));

    rows.forEach((row, idx) => {
      const trigger = row.querySelector('.case-trigger');
      const cta = row.querySelector('.case-cta');
      const nextBtn = row.querySelector('.case-next-btn');
      const foldBtn = row.querySelector('.case-fold-btn');
      const drawer = row.querySelector('.case-drawer');

      trigger.addEventListener('click', () => {
        const wasOpen = row.classList.contains('is-open');
        const prevOpenRow = rows.find((r) => r !== row && r.classList.contains('is-open'));

        if (prevOpenRow) {
          prevOpenRow.querySelector('.case-trigger').setAttribute('aria-expanded', 'false');
          prevOpenRow.querySelector('.case-cta').textContent = ui.readCase;
          collapseRowInstantly(prevOpenRow, '.case-drawer', row);
        }

        if (wasOpen) {
          row.classList.remove('is-open', 'settled');
          trigger.setAttribute('aria-expanded', 'false');
          cta.textContent = ui.readCase;
          setDrawerMediaState(drawer, false);
          openCaseIdx = null;
          caseList.classList.remove('has-open');
          history.replaceState(null, '', window.location.pathname + window.location.search);
        } else {
          openCaseIdx = idx;
          row.classList.add('is-open');
          caseList.classList.add('has-open');
          trigger.setAttribute('aria-expanded', 'true');
          cta.textContent = ui.closeCase;
          setDrawerMediaState(drawer, true);
          history.replaceState(null, '', `#${getCaseSlug(cases[idx])}`);

          const onEnd = (e) => {
            if (e.propertyName === 'grid-template-rows') {
              if (row.classList.contains('is-open')) row.classList.add('settled');
              drawer.removeEventListener('transitionend', onEnd);
            }
          };
          drawer.addEventListener('transitionend', onEnd);
          requestAnimationFrame(() => scrollRowToHeader(row));
        }
      });

      nextBtn.addEventListener('click', () => {
        const nextIdx = (idx + 1) % rows.length;
        rows[nextIdx].querySelector('.case-trigger').click();
      });

      foldBtn.addEventListener('click', () => {
        trigger.click();
        row.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'center' });
      });
    });

    if (openCaseIdx !== null && rows[openCaseIdx]) {
      const openRow = rows[openCaseIdx];
      openRow.classList.add('is-open', 'settled');
      caseList.classList.add('has-open');
      openRow.querySelector('.case-trigger').setAttribute('aria-expanded', 'true');
      openRow.querySelector('.case-cta').textContent = ui.closeCase;
      setDrawerMediaState(openRow.querySelector('.case-drawer'), true);
    }
  }

  caseList.addEventListener('mouseenter', () => caseList.classList.add('is-hovering'));
  caseList.addEventListener('mouseleave', () => caseList.classList.remove('is-hovering'));
  caseList.addEventListener('click', (e) => {
    const btn = e.target.closest('.ed-tc-tool');
    if (btn) activateToolchainTool(btn);
  });
  caseList.addEventListener('mouseover', (e) => {
    const btn = e.target.closest('.ed-tc-tool');
    if (btn) activateToolchainTool(btn);
  });

  /* ============================================================
     4. VISUAL ARCHIVE MONOGRAPH
     ============================================================ */
  const monoList = document.getElementById('monoList');
  const monoFloat = document.getElementById('monoFloat');
  const monoFloatImg = monoFloat.querySelector('img');
  let openMonoIdx = null;
  const floatState = { x: 0, y: 0, tx: 0, ty: 0, visible: false, rafId: null };

  function stopMonoFloat() {
    floatState.visible = false;
    monoFloat.classList.remove('visible');
    if (floatState.rafId !== null) {
      cancelAnimationFrame(floatState.rafId);
      floatState.rafId = null;
    }
  }

  function stepMonoFloat() {
    if (!floatState.visible) {
      floatState.rafId = null;
      return;
    }
    const dx = floatState.tx - floatState.x;
    const dy = floatState.ty - floatState.y;
    floatState.x += dx * 0.16;
    floatState.y += dy * 0.16;
    const tilt = Math.max(-7, Math.min(7, dx * 0.12));
    monoFloat.style.transform = `translate3d(${floatState.x.toFixed(1)}px, ${floatState.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
    floatState.rafId = requestAnimationFrame(stepMonoFloat);
  }

  function startMonoFloat(e, coverSrc) {
    if (REDUCED_MOTION || window.innerWidth <= 980) return;
    monoFloatImg.src = coverSrc;
    floatState.tx = Math.min(window.innerWidth - 330, Math.max(16, e.clientX + 26));
    floatState.ty = Math.min(window.innerHeight - 250, Math.max(72, e.clientY - 110));
    if (!floatState.visible) {
      floatState.x = floatState.tx;
      floatState.y = floatState.ty;
      monoFloat.style.transform = `translate3d(${floatState.x.toFixed(1)}px, ${floatState.y.toFixed(1)}px, 0)`;
    }
    floatState.visible = true;
    monoFloat.classList.add('visible');
    if (floatState.rafId === null) {
      floatState.rafId = requestAnimationFrame(stepMonoFloat);
    }
  }

  function foldOpenMono() {
    if (openMonoIdx === null) return;
    const row = monoList.querySelector(`.mono-row[data-mono-idx="${openMonoIdx}"]`);
    if (row) row.querySelector('.mono-trigger').click();
  }

  function buildVisualArchive() {
    const ui = CONTENT.en.craft;
    const works = getCraftWorks(currentLang);

    monoList.innerHTML = works.map((w, i) => `
      <article class="mono-row" data-mono-idx="${i}">
        <button class="mono-trigger" type="button" aria-expanded="false">
          <span class="mono-name">${w.title}</span>
          <span class="mono-toggle-label">${ui.unfold}</span>
        </button>

        <div class="mono-drawer" inert>
          <div class="mono-drawer-clip">
            <div class="mono-spread">
              <aside class="mono-colophon">
                <p class="colophon-desc">${w.desc}</p>
                <div class="colophon-progress">
                  <div class="colophon-progress-head num">
                    <span>${ui.progressLabel}</span>
                    <span class="mono-pct">0%</span>
                  </div>
                  <div class="colophon-bar"><div class="colophon-bar-fill"></div></div>
                </div>
                <div class="colophon-controls">
                  <button class="mono-pill-btn mono-next-btn" type="button">${ui.nextBtn}</button>
                  <button class="mono-pill-btn mono-fold-btn" type="button">${ui.foldBtn}</button>
                </div>
              </aside>
              <div class="mono-wall">
                ${w.full.map((src, j) => (
                  src.endsWith('.html')
                    ? `<iframe class="mono-embed" data-src="${src}" title="${w.title} · Plate ${j + 1}" loading="lazy"></iframe>`
                    : `<img data-src="${src}" alt="${w.title} · Plate ${j + 1}" loading="lazy" />`
                )).join('')}
              </div>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    const rows = Array.from(monoList.querySelectorAll('.mono-row'));

    rows.forEach((row, idx) => {
      const trigger = row.querySelector('.mono-trigger');
      const toggleLabel = row.querySelector('.mono-toggle-label');
      const nextBtn = row.querySelector('.mono-next-btn');
      const foldBtn = row.querySelector('.mono-fold-btn');
      const drawer = row.querySelector('.mono-drawer');

      trigger.addEventListener('mouseenter', (e) => {
        if (openMonoIdx !== null) return;
        startMonoFloat(e, works[idx].cover);
      });

      trigger.addEventListener('mouseleave', stopMonoFloat);

      trigger.addEventListener('click', () => {
        const wasOpen = row.classList.contains('is-open');
        const prevOpenRow = rows.find((r) => r !== row && r.classList.contains('is-open'));

        if (prevOpenRow) {
          prevOpenRow.querySelector('.mono-trigger').setAttribute('aria-expanded', 'false');
          prevOpenRow.querySelector('.mono-toggle-label').textContent = ui.unfold;
          collapseRowInstantly(prevOpenRow, '.mono-drawer', row);
        }

        if (wasOpen) {
          row.classList.remove('is-open', 'settled');
          trigger.setAttribute('aria-expanded', 'false');
          toggleLabel.textContent = ui.unfold;
          setDrawerMediaState(drawer, false);
          openMonoIdx = null;
          monoList.classList.remove('has-open');
        } else {
          openMonoIdx = idx;
          row.classList.add('is-open');
          monoList.classList.add('has-open');
          trigger.setAttribute('aria-expanded', 'true');
          toggleLabel.textContent = ui.fold;
          setDrawerMediaState(drawer, true);
          stopMonoFloat();

          const onEnd = (e) => {
            if (e.propertyName === 'grid-template-rows') {
              if (row.classList.contains('is-open')) row.classList.add('settled');
              drawer.removeEventListener('transitionend', onEnd);
            }
          };
          drawer.addEventListener('transitionend', onEnd);
          requestAnimationFrame(() => scrollRowToHeader(row));
        }
      });

      nextBtn.addEventListener('click', () => {
        const nextIdx = (idx + 1) % rows.length;
        rows[nextIdx].querySelector('.mono-trigger').click();
      });

      foldBtn.addEventListener('click', () => {
        trigger.click();
        row.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'center' });
      });
    });

    if (openMonoIdx !== null && rows[openMonoIdx]) {
      const openRow = rows[openMonoIdx];
      openRow.classList.add('is-open', 'settled');
      monoList.classList.add('has-open');
      openRow.querySelector('.mono-trigger').setAttribute('aria-expanded', 'true');
      openRow.querySelector('.mono-toggle-label').textContent = ui.fold;
      setDrawerMediaState(openRow.querySelector('.mono-drawer'), true);
    }
  }

  monoList.addEventListener('mouseenter', () => monoList.classList.add('is-hovering'));
  monoList.addEventListener('mouseleave', () => {
    monoList.classList.remove('is-hovering');
    stopMonoFloat();
  });

  window.addEventListener('mousemove', (e) => {
    if (!floatState.visible) return;
    floatState.tx = Math.min(window.innerWidth - 330, Math.max(16, e.clientX + 26));
    floatState.ty = Math.min(window.innerHeight - 250, Math.max(72, e.clientY - 110));
  }, { passive: true });

  /* ============================================================
     5. LANGUAGE SWITCHING & CONTACT COPY
     ============================================================ */
  function applyLanguage(lang, persist = true) {
    currentLang = CONTENT[lang] ? lang : 'en';
    const t = CONTENT[currentLang];

    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t.meta.description);

    document.getElementById('heroLead').textContent = t.hero.lead;

    const copyTipEl = document.getElementById('copyEmailTip');
    if (copyTipEl && t.about && t.about.copyLabel) {
      copyTipEl.textContent = t.about.copyLabel;
    }

    const cvTxtTipEl = document.getElementById('cvTxtTip');
    if (cvTxtTipEl) {
      cvTxtTipEl.textContent = currentLang === 'zh'
        ? '純文字履歷 · 方便 AI 讀取'
        : 'Plain-text CV · easy for AI to read';
    }

    const langToggleEl = document.getElementById('langToggle');
    const langTipEl = document.getElementById('langTip');
    if (langToggleEl) {
      langToggleEl.dataset.lang = currentLang;
      langToggleEl.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Traditional Chinese' : 'Switch to English');
    }
    if (langTipEl) {
      langTipEl.textContent = currentLang === 'en' ? 'Switch to 繁中' : 'Switch to English';
    }

    buildCaseStudies();
    buildVisualArchive();

    if (persist) {
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
    }
  }

  const langToggleBtn = document.getElementById('langToggle');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'zh' : 'en', true);
    });
  }

  const copyBtn = document.getElementById('copyEmailBtn');
  const copyTip = document.getElementById('copyEmailTip');
  if (copyBtn && copyTip) {
    let copyTimer = null;
    copyBtn.addEventListener('click', () => {
      const about = CONTENT[currentLang] && CONTENT[currentLang].about;
      const copiedTxt = (about && about.copiedLabel) || 'Copied · didicoh@gmail.com';
      const defaultTxt = (about && about.copyLabel) || 'didicoh@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('didicoh@gmail.com').catch(() => {});
      }
      copyTip.textContent = copiedTxt;
      copyBtn.classList.add('is-copied');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyTip.textContent = defaultTxt;
        copyBtn.classList.remove('is-copied');
      }, 1800);
    });
  }

  /* ============================================================
     6. FLOATING DOCK, SCROLL PROGRESS & INIT
     ============================================================ */
  const dock = document.getElementById('springDock');
  const dockItems = Array.from(dock.querySelectorAll('.dock-item'));
  const progressEl = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.dock-item[data-nav]');
  const sections = ['top', 'work', 'craft'].map((id) => document.getElementById(id));
  let dockCenters = [];

  function cacheDockCenters() {
    dockCenters = dockItems.map((item) => {
      const r = item.getBoundingClientRect();
      return r.left + r.width / 2;
    });
  }

  dock.addEventListener('mouseenter', cacheDockCenters);
  window.addEventListener('resize', cacheDockCenters, { passive: true });

  dock.addEventListener('mousemove', (e) => {
    if (REDUCED_MOTION) return;
    if (!dockCenters.length) cacheDockCenters();
    dockItems.forEach((item, i) => {
      const dist = Math.abs(e.clientX - dockCenters[i]);
      const mag = Math.exp(-(dist * dist) / (2 * 64 * 64));
      item.style.transform = `translateY(${-mag * 5}px) scale(${1 + mag * 0.24})`;
    });
  });

  dock.addEventListener('mouseleave', () => {
    dockItems.forEach((item) => {
      item.style.transform = 'translateY(0) scale(1)';
    });
  });

  let scrollRafId = null;

  function updateScrollState() {
    scrollRafId = null;
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    progressEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    let current = 'top';
    const y = window.scrollY + 300;
    for (const sec of sections) {
      if (sec && sec.offsetTop <= y) current = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === current));

    if (openMonoIdx !== null) {
      const row = monoList.querySelector(`.mono-row[data-mono-idx="${openMonoIdx}"]`);
      if (row) {
        const wall = row.querySelector('.mono-wall');
        const r = wall.getBoundingClientRect();
        const total = Math.max(1, r.height - window.innerHeight * 0.6);
        const passed = Math.min(total, Math.max(0, window.innerHeight * 0.35 - r.top));
        const monoPct = Math.round((passed / total) * 100);
        row.querySelector('.mono-pct').textContent = `${monoPct}%`;
        row.querySelector('.colophon-bar-fill').style.width = `${monoPct}%`;
      }
    }
  }

  window.addEventListener('scroll', () => {
    if (scrollRafId === null) {
      scrollRafId = requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (openCaseIdx !== null) foldOpenCase();
      else if (openMonoIdx !== null) foldOpenMono();
    }
  });

  // Initialize page state & hash deep-link support
  const initialHash = window.location.hash.replace(/^#/, '').toLowerCase();
  const initialCases = getCaseStudies(currentLang);
  const matchedCaseIdx = initialCases.findIndex((c) => getCaseSlug(c) === initialHash || c.id.toLowerCase() === initialHash);
  if (matchedCaseIdx !== -1) openCaseIdx = matchedCaseIdx;

  initHeroCanvas();
  applyLanguage(currentLang, false);
  updateScrollState();

  if (matchedCaseIdx !== -1) {
    requestAnimationFrame(() => {
      const targetRow = caseList.querySelector(`.case-row[data-case-idx="${matchedCaseIdx}"]`);
      if (targetRow) targetRow.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  } else if (!initialHash || initialHash === 'top') {
    window.scrollTo(0, 0);
  }
})();
