(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-ready');

  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const heroSection = document.getElementById('inicio');
  const heroVideo = document.getElementById('hero-video');
  const themeToggles = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');

  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.loop = true;
    if (prefersReducedMotion) {
      heroVideo.pause();
    } else {
      heroVideo.play().catch(() => {});
    }
  }

  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = normalized;
    try {
      localStorage.setItem('neumann-theme', normalized);
    } catch (e) {
      // Ignora restricciones de almacenamiento local
    }

    const isLight = normalized === 'light';
    const nextLabel = isLight ? 'Modo oscuro' : 'Modo claro';
    const nextAria = isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';

    themeToggles.forEach((btn) => {
      btn.setAttribute('aria-checked', isLight ? 'true' : 'false');
      btn.setAttribute('aria-label', nextAria);
      const labelSpan = btn.querySelector('.theme-label');
      if (labelSpan) labelSpan.textContent = nextLabel;
    });
  }

  applyTheme(document.documentElement.dataset.theme || 'dark');

  themeToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  });

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  }

  function updateHeroParallax() {
    if (prefersReducedMotion || !heroSection) return;
    const maxOffset = 48;
    const scrolled = Math.min(window.scrollY, window.innerHeight);
    const offset = Math.round((scrolled / Math.max(window.innerHeight, 1)) * maxOffset);
    heroSection.style.setProperty('--hero-parallax', `${offset}px`);
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateHeaderScroll();
        updateHeroParallax();
        ticking = false;
      });
    },
    { passive: true }
  );

  updateHeaderScroll();
  updateHeroParallax();

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeDrawer();
      } else {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
        mobileDrawer.hidden = false;
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Interactive Boiler Studio Anatomy
  const anatomyData = {
    cabina: {
      title: 'Cabina técnica protegida',
      desc: 'Recinto en aluminio acanalado que resguarda el quemador diésel, tren de combustible y automatización frente a intemperie y polvo industrial.',
      attr: 'Protección integral para operación continua a la intemperie.'
    },
    control: {
      title: 'Instrumentación y válvulas de operación',
      desc: 'Columna de nivel visual, manómetros y válvulas industriales superiores de fácil acceso para supervisión directa y operación segura.',
      attr: 'Lectura inmediata y maniobra directa en terreno.'
    },
    cuerpo: {
      title: 'Cuerpo pirotubular en acero inoxidable',
      desc: 'Vaso de presión horizontal aislado térmicamente y revestido en acero inoxidable satinado con flejes tensores para alta retención calórica.',
      attr: 'Transferencia eficiente con mínima pérdida térmica exterior.'
    },
    gases: {
      title: 'Cámara frontal y evacuación de gases',
      desc: 'Caja de humos en acero negro mate con ductos inclinados de tiro térmico diseñados para combustión limpia y mantenimiento expedito.',
      attr: 'Acceso frontal despejado para inspección de haces tubulares.'
    },
    skid: {
      title: 'Skid estructural transportable',
      desc: 'Bastidor soldado de perfil pesado que absorbe las cargas de izaje con grúa y traslado carretero sin perder alineación.',
      attr: 'Emplazamiento inmediato sin fundaciones complejas.'
    }
  };

  const hotspots = document.querySelectorAll('.hotspot[data-part]');
  const anatomyTabs = document.querySelectorAll('.segmented-tab[data-part]');
  const anatomyReadout = document.getElementById('anatomy-readout');
  const anatomyTitle = document.getElementById('anatomy-title');
  const anatomyDesc = document.getElementById('anatomy-desc');
  const anatomyAttr = document.getElementById('anatomy-attr');

  function selectAnatomyPart(partKey) {
    const data = anatomyData[partKey];
    if (!data) return;

    hotspots.forEach((btn) => {
      const active = btn.dataset.part === partKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    anatomyTabs.forEach((tab) => {
      const active = tab.dataset.part === partKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (anatomyReadout) {
      anatomyReadout.setAttribute('aria-labelledby', `tab-${partKey}`);
    }
    if (anatomyTitle) anatomyTitle.textContent = data.title;
    if (anatomyDesc) anatomyDesc.textContent = data.desc;
    if (anatomyAttr) anatomyAttr.textContent = data.attr;
  }

  hotspots.forEach((btn) => {
    btn.addEventListener('click', () => selectAnatomyPart(btn.dataset.part));
  });

  anatomyTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectAnatomyPart(tab.dataset.part));
  });

  // Operating Profiles Segmented Control
  const modeData = {
    emergencia: {
      title: 'Continuidad inmediata ante detenciones imprevistas',
      desc: 'Restituye el suministro de vapor en línea de proceso cuando una caldera fija queda fuera de servicio, evitando pérdidas de producción y turnos detenidos.',
      items: [
        'Despacho rápido en configuración móvil sobre skid',
        'Operación autónoma a diésel con presión estable de hasta 10 bar',
        'Puesta en marcha coordinada con el equipo técnico de planta'
      ]
    },
    mantencion: {
      title: 'Respaldo programado sin detener tu línea térmica',
      desc: 'Mantiene la temperatura de secado, prensado o proceso mientras ejecutas inspecciones reglamentarias o mantención mayor en tu sala de calderas principal.',
      items: [
        'Acoplamiento temporal ordenado con tuberías e instrumentación externa',
        'Entrega continua de hasta 2,2 MW durante toda la ventana de parada',
        'Retiro expedito al reanudar la operación de tu equipo titular'
      ]
    },
    llave: {
      title: 'Solución modular lista para ampliar capacidad',
      desc: 'Integra una planta térmica completa fabricada en Talcahuano con tablero eléctrico, sistemas de alimentación y respaldo técnico directo.',
      items: [
        'Ingeniería probada en taller antes del despacho a faena',
        'Construcción industrial para exigencia forestal y agroindustrial',
        'Opción transportable para reubicar según expansión de planta'
      ]
    }
  };

  const modeTabs = document.querySelectorAll('.segmented-tab[data-mode]');
  const modePanel = document.getElementById('mode-panel');
  const modeTitle = document.getElementById('mode-title');
  const modeDesc = document.getElementById('mode-desc');
  const modeList = document.getElementById('mode-list');

  function selectMode(modeKey) {
    const data = modeData[modeKey];
    if (!data) return;

    modeTabs.forEach((tab) => {
      const active = tab.dataset.mode === modeKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (modePanel) {
      modePanel.setAttribute('aria-labelledby', `mode-tab-${modeKey}`);
    }
    if (modeTitle) modeTitle.textContent = data.title;
    if (modeDesc) modeDesc.textContent = data.desc;
    if (modeList) {
      modeList.innerHTML = '';
      data.items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        modeList.appendChild(li);
      });
    }
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectMode(tab.dataset.mode));
  });

  // Scroll Reveal with Immediate Viewport Visibility
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  // Quote Form Handling
  const quoteForm = document.getElementById('quote-form');
  const quoteConfirmation = document.getElementById('quote-confirmation');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const resetQuote = document.getElementById('reset-quote');

  if (quoteForm && quoteConfirmation && confirmationSummary) {
    const nameInput = document.getElementById('nombre-empresa');
    const emailInput = document.getElementById('correo');
    const modeSelect = document.getElementById('modalidad');
    const detailsInput = document.getElementById('detalles');
    const errorNombre = document.getElementById('error-nombre');
    const errorCorreo = document.getElementById('error-correo');

    const clearErrors = () => {
      if (errorNombre) errorNombre.textContent = '';
      if (errorCorreo) errorCorreo.textContent = '';
      nameInput?.setAttribute('aria-invalid', 'false');
      emailInput?.setAttribute('aria-invalid', 'false');
    };

    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const nombreVal = nameInput ? nameInput.value.trim() : '';
      const correoVal = emailInput ? emailInput.value.trim() : '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let valid = true;

      if (!nombreVal) {
        valid = false;
        if (errorNombre) errorNombre.textContent = 'Ingresa tu nombre y el de tu empresa.';
        nameInput?.setAttribute('aria-invalid', 'true');
      }

      if (!correoVal || !emailPattern.test(correoVal)) {
        valid = false;
        if (errorCorreo) errorCorreo.textContent = 'Ingresa un correo electrónico válido.';
        emailInput?.setAttribute('aria-invalid', 'true');
      }

      if (!valid) {
        if (!nombreVal) {
          nameInput?.focus();
        } else {
          emailInput?.focus();
        }
        return;
      }

      const entries = [
        ['Contacto y empresa', nombreVal],
        ['Correo electrónico', correoVal],
        ['Modalidad', modeSelect ? modeSelect.value : 'Arriendo de emergencia'],
        ['Requerimiento térmico', detailsInput && detailsInput.value.trim() ? detailsInput.value.trim() : 'Sin observaciones adicionales']
      ];

      confirmationSummary.innerHTML = '';
      entries.forEach(([label, value]) => {
        const wrapper = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        wrapper.appendChild(dt);
        wrapper.appendChild(dd);
        confirmationSummary.appendChild(wrapper);
      });

      quoteForm.hidden = true;
      quoteConfirmation.hidden = false;
    });

    if (resetQuote) {
      resetQuote.addEventListener('click', () => {
        quoteForm.reset();
        clearErrors();
        quoteConfirmation.hidden = true;
        quoteForm.hidden = false;
        nameInput?.focus();
      });
    }
  }
})();
