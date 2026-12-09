const LANG_STORAGE_KEY = 'didaskoo_lang';

const I18N = {
  en: {
    titleHome: 'Didaskoo',
    titleFeed: 'Didaskoo — Shorts',
    navAbout: 'About',
    navDownload: 'Download',
    createAccount: 'Create account',
    signIn: 'Sign in',
    continueGoogle: 'Continue with Google',
    continueApple: 'Continue with Apple',
    or: 'or',
    aboutKicker: 'About Didaskoo',
    aboutTitle: 'Scroll smarter. Grow every minute.',
    aboutText:
      'Didaskoo turns daily scrolling into daily growth—bite-sized, instructive shorts on focus, habits, mindset, and communication designed to teach something useful in under a minute.',
    downloadKicker: 'Download',
    downloadTitle: 'Take Didaskoo everywhere.',
    downloadText: 'Get Didaskoo on your phone and turn spare minutes into daily growth.',
    iosSub: 'Download on the',
    androidSub: 'Get it on',
    copyright: '© 2026 Didaskoo. All rights reserved.',
    signOut: 'Sign out',
    tryToday: 'Try This Today',
    save: 'Save',
    saved: 'Saved',
    scrollHint: 'Scroll ↓',
    topHint: 'Top ↑',
    authTitleSignup: 'Create your account',
    authTitleSignin: 'Welcome back',
    authSwitchToSignin: 'Already have an account? Sign in',
    authSwitchToSignup: 'New to Didaskoo? Create account',
    emailPlaceholder: 'Email',
    passwordPlaceholder: 'Password (min. 6 characters)',
    signupConfirm: 'Account created! Check your email to confirm, then sign in.',
    configMissing: 'Add your Supabase URL & key in supabase-config.js first.',
  },
  fr: {
    titleHome: 'Didaskoo',
    titleFeed: 'Didaskoo — Shorts',
    navAbout: 'À propos',
    navDownload: 'Télécharger',
    createAccount: 'Créer un compte',
    signIn: 'Se connecter',
    continueGoogle: 'Continuer avec Google',
    continueApple: 'Continuer avec Apple',
    or: 'ou',
    aboutKicker: 'À propos de Didaskoo',
    aboutTitle: 'Scrollez plus intelligemment. Progressez chaque minute.',
    aboutText:
      'Didaskoo transforme le scroll quotidien en progression—des shorts courts et instructifs sur la concentration, les habitudes, l’état d’esprit et la communication pour apprendre quelque chose d’utile en moins d’une minute.',
    downloadKicker: 'Télécharger',
    downloadTitle: 'Emmenez Didaskoo partout.',
    downloadText:
      'Installez Didaskoo sur votre téléphone et transformez chaque minute libre en progrès quotidien.',
    iosSub: 'Télécharger dans l’',
    androidSub: 'Disponible sur',
    copyright: '© 2026 Didaskoo. Tous droits réservés.',
    signOut: 'Déconnexion',
    tryToday: 'À essayer aujourd’hui',
    save: 'Enregistrer',
    saved: 'Enregistré',
    scrollHint: 'Glisser ↓',
    topHint: 'Haut ↑',
    authTitleSignup: 'Créez votre compte',
    authTitleSignin: 'Bon retour',
    authSwitchToSignin: 'Déjà un compte ? Se connecter',
    authSwitchToSignup: 'Nouveau sur Didaskoo ? Créer un compte',
    emailPlaceholder: 'E-mail',
    passwordPlaceholder: 'Mot de passe (6 caractères min.)',
    signupConfirm: 'Compte créé ! Vérifiez votre e-mail pour confirmer, puis connectez-vous.',
    configMissing: 'Ajoutez votre URL et clé Supabase dans supabase-config.js.',
  },
};

const FR_SHORTS_TRANSLATIONS = {
  'two-minute': {
    topic: 'Habitudes · 30s',
    kicker: 'VAINCRE LA PROCRASTINATION',
    title: 'Réduisez n’importe quelle tâche à une porte de 2 minutes.',
    lead: 'Vous ne détestez pas la tâche—votre cerveau résiste surtout à la friction du démarrage.',
    points: [
      '« Lire 30 pages » devient « Lire 1 paragraphe ».',
      '« Courir 5 km » devient « Mettre ses chaussures de sport ».',
      'Une fois les 2 minutes passées, l’élan prend le relais naturellement.',
    ],
    action:
      'Choisissez une tâche que vous repoussez maintenant et faites juste 2 minutes—avec le droit de vous arrêter.',
  },
  sigh: {
    topic: 'Énergie · 20s',
    kicker: 'CALME INSTANTANÉ',
    title: 'Faites baisser le stress en 20 secondes avec le soupir physiologique.',
    lead: 'Quand l’anxiété monte, utilisez vos poumons comme un frein direct sur votre système nerveux.',
    points: [
      'Prenez une grande inspiration par le nez.',
      'Ajoutez une deuxième petite inspiration courte tout en haut.',
      'Relâchez par une longue expiration lente par la bouche.',
    ],
    action: 'Faites 2 cycles maintenant et sentez vos épaules se relâcher.',
  },
  feynman: {
    topic: 'Apprentissage · 35s',
    kicker: 'APPRENDRE 2× PLUS VITE',
    title: 'Maîtrisez n’importe quel sujet avec la boucle de Feynman.',
    lead: 'Surligner donne l’illusion d’apprendre ; expliquer révèle ce que vous comprenez vraiment.',
    points: [
      'Expliquez le concept à voix haute comme à un enfant de 12 ans.',
      'Repérez le moment exact où vous bloquez ou utilisez du jargon—c’est votre lacune.',
      'Révisez uniquement ce point, puis inventez une analogie simple.',
    ],
    action: 'Fermez vos notes après votre prochain article et résumez-le en 3 phrases simples.',
  },
  ultradian: {
    topic: 'Focus · 35s',
    kicker: 'TRAVAIL PROFOND',
    title: 'Suivez des vagues de 90 minutes au lieu de forcer toute la journée.',
    lead: 'Votre vigilance atteint naturellement un pic pendant ~90 minutes avant d’avoir besoin d’une vraie pause.',
    points: [
      'Engagez-vous sur un bloc monotâche (75–90 min), téléphone hors de vue.',
      'Enchaînez avec 15 minutes de vraie pause sans écran (marche, eau, lumière du jour).',
      'Deux blocs profonds valent mieux que huit heures de multitâche fragmenté.',
    ],
    action: 'Protégez vos 90 premières minutes demain matin pour votre priorité n°1.',
  },
  'mirror-label': {
    topic: 'Communication · 30s',
    kicker: 'EMPATHIE INSTANTANÉE',
    title: 'Reflétez et nommez l’émotion avant de donner un conseil.',
    lead: 'La plupart des gens attendent leur tour pour résoudre au lieu d’écouter pour comprendre.',
    points: [
      'Effet miroir : répétez doucement les 1 à 3 derniers mots clés, puis faites une pause.',
      'Étiquetage : nommez l’émotion avec « On dirait que... ».',
      'Attendez que l’autre se sente compris avant de proposer une solution.',
    ],
    action:
      'Utilisez « On dirait que... » une fois dans une conversation aujourd’hui avant tout conseil.',
  },
  compound: {
    topic: 'État d’esprit · 30s',
    kicker: 'EFFET CUMULÉ',
    title: '1 % de mieux par jour semble invisible—jusqu’à atteindre 37×.',
    lead: 'Un glaçon à -2 °C ou -1 °C semble immobile jusqu’à 0 °C où tout fond d’un coup.',
    points: [
      'Vos efforts du début ne sont pas perdus—ils s’accumulent.',
      'Chaque répétition est un vote pour la personne que vous devenez.',
      'Règle d’or de la régularité : ne manquez jamais deux fois de suite.',
    ],
    action: 'Gardez une bonne habitude « invisible » active pendant 7 jours sans interruption.',
  },
  'habit-stack': {
    topic: 'Habitudes · 25s',
    kicker: 'ZÉRO VOLONTÉ',
    title: 'Ancrez vos nouvelles habitudes sur des routines déjà automatiques.',
    lead: 'Les plans vagues disparaissent dès mercredi. Greffez-vous sur des gestes que vous faites déjà.',
    points: [
      'Formule : « Après avoir [HABITUDE ACTUELLE], je vais [MICRO-HABITUDE] ».',
      'Après avoir versé mon café → j’écris ma priorité n°1.',
      'Après avoir branché mon téléphone le soir → je lis 2 pages.',
    ],
    action: 'Complétez votre propre phrase d’ancrage maintenant et testez-la aujourd’hui.',
  },
};

const DEFAULT_SHORTS = [
  {
    id: 'two-minute',
    topic: 'Habits · 30s',
    kicker: 'BEAT PROCRASTINATION',
    title: 'Shrink any task to a 2-Minute Gateway.',
    lead: 'You don’t hate the work—your brain resists the friction of starting something huge.',
    points: [
      '“Read 30 pages” becomes “Read 1 paragraph.”',
      '“Run 5km” becomes “Put on your running shoes.”',
      'Once you pass 2 minutes, momentum takes over naturally.',
    ],
    action: 'Pick one task you’re avoiding right now and do just 2 minutes—with permission to stop.',
    likes: 1420,
    bg: 'linear-gradient(160deg, #0E1842 0%, #24267A 52%, #5A1E7E 100%)',
  },
  {
    id: 'sigh',
    topic: 'Energy · 20s',
    kicker: 'INSTANT CALM',
    title: 'Reset stress in 20 seconds with the Physiological Sigh.',
    lead: 'When anxiety spikes, use your lungs as a direct hardware brake for your nervous system.',
    points: [
      'Take one deep inhale through your nose.',
      'Add a second short top-off sniff at the very top.',
      'Release one long, slow exhale through your mouth.',
    ],
    action: 'Do 2 cycles right now and notice your shoulders drop.',
    likes: 2310,
    bg: 'linear-gradient(160deg, #1E0F45 0%, #4A1978 52%, #8A1764 100%)',
  },
  {
    id: 'feynman',
    topic: 'Learning · 35s',
    kicker: 'LEARN 2× FASTER',
    title: 'Master anything with the Feynman Loop.',
    lead: 'Highlighting feels like learning, but teaching reveals what you actually understand.',
    points: [
      'Explain the concept out loud as if to a 12-year-old.',
      'Notice the exact moment you stall or use jargon—that’s the gap.',
      'Review only that gap, then create one simple analogy.',
    ],
    action: 'Close your notes after your next article and summarize it in 3 plain sentences.',
    likes: 1890,
    bg: 'linear-gradient(160deg, #0B1D47 0%, #1C3585 50%, #6426A8 100%)',
  },
  {
    id: 'ultradian',
    topic: 'Focus · 35s',
    kicker: 'DEEP WORK',
    title: 'Ride 90-minute focus waves instead of grinding all day.',
    lead: 'Your brain’s alertness naturally peaks for ~90 minutes, then needs a real reset.',
    points: [
      'Commit to one single-task block (75–90m) with phone out of sight.',
      'Follow it with a 15-minute screen-free break (walk, water, daylight).',
      'Two deep blocks outperform eight hours of fragmented multitasking.',
    ],
    action: 'Protect your first 90 minutes tomorrow morning for your #1 priority.',
    likes: 1640,
    bg: 'linear-gradient(160deg, #10153A 0%, #2F1F78 52%, #681D82 100%)',
  },
  {
    id: 'mirror-label',
    topic: 'Communication · 30s',
    kicker: 'INSTANT EMPATHY',
    title: 'Mirror and label before giving advice.',
    lead: 'Most people wait to fix instead of listening to understand. Flip the order.',
    points: [
      'Mirror: gently repeat the last 1–3 key words they said, then pause.',
      'Label: name the emotion with “It sounds like...”',
      'Wait until they feel heard before proposing any solution.',
    ],
    action: 'Use “It sounds like...” once in a conversation today before offering advice.',
    likes: 2150,
    bg: 'linear-gradient(160deg, #2C0E42 0%, #6B1761 52%, #A6175D 100%)',
  },
  {
    id: 'compound',
    topic: 'Mindset · 30s',
    kicker: 'COMPOUND GROWTH',
    title: '1% better daily feels invisible—until it compounds to 37×.',
    lead: 'An ice cube at 28°, 30°, and 31° looks unchanged until 32° melts everything at once.',
    points: [
      'Early effort isn’t wasted—it’s being stored.',
      'Every repetition is a vote for the person you’re becoming.',
      'Golden rule of consistency: never miss twice in a row.',
    ],
    action: 'Keep one “invisible” good habit alive for 7 unbroken days.',
    likes: 2840,
    bg: 'linear-gradient(160deg, #111845 0%, #3E2187 52%, #8F1E7E 100%)',
  },
  {
    id: 'habit-stack',
    topic: 'Habits · 25s',
    kicker: 'ZERO WILLPOWER',
    title: 'Anchor new habits onto routines you never skip.',
    lead: 'Vague plans fade by Wednesday. Piggyback on autopilot habits you already do.',
    points: [
      'Formula: “After I [CURRENT HABIT], I will [TINY NEW HABIT].”',
      'After I pour coffee → write my 1 top priority.',
      'After I plug in my phone at night → read 2 pages.',
    ],
    action: 'Fill in your own anchor sentence right now and test it today.',
    likes: 1730,
    bg: 'linear-gradient(160deg, #191248 0%, #4E1E88 52%, #AE1E80 100%)',
  },
];

function detectInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  const browserLangs =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];
  const first = String(browserLangs[0] || 'en').toLowerCase();
  return first.startsWith('fr') ? 'fr' : 'en';
}

let currentLang = detectInitialLang();

// Supabase initialization (safe fallback if config placeholders are still in place)
const sbCfg = window.DIDASKOO_SUPABASE || {};
const isSupabaseConfigured =
  Boolean(window.supabase && sbCfg.url && sbCfg.anonKey) &&
  !sbCfg.url.includes('YOUR_PROJECT_REF') &&
  !sbCfg.anonKey.includes('YOUR_SUPABASE_');

const sb = isSupabaseConfigured
  ? window.supabase.createClient(sbCfg.url, sbCfg.anonKey)
  : null;

const landingView = document.getElementById('landing-view');
const feedView = document.getElementById('feed-view');
const feedEl = document.getElementById('feed');
const signoutBtn = document.getElementById('signout-btn');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

const authModal = document.getElementById('auth-modal');
const authTitle = document.getElementById('auth-title');
const authForm = document.getElementById('auth-form');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authMessage = document.getElementById('auth-message');
const authSubmit = document.getElementById('auth-submit');
const authSwitch = document.getElementById('auth-switch');

let shorts = DEFAULT_SHORTS.slice();
let currentUser = null;
let authMode = 'signup';
let likedIds = new Set();
let initialLikedIds = new Set();
let savedIds = new Set();

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

const LANG_META = {
  en: {
    flag: `<svg class="flag-icon" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" stroke-width="8" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4" />
      <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" stroke-width="13" />
      <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="7.5" />
    </svg>`,
    code: 'EN',
  },
  fr: {
    flag: `<svg class="flag-icon" viewBox="0 0 3 2" aria-hidden="true">
      <rect width="1" height="2" x="0" fill="#002654" />
      <rect width="1" height="2" x="1" fill="#FFFFFF" />
      <rect width="1" height="2" x="2" fill="#CE1126" />
    </svg>`,
    code: 'FR',
  },
};

function closeLangMenus() {
  document.querySelectorAll('[data-lang-dropdown]').forEach((dd) => {
    dd.classList.remove('open');
    const trigger = dd.querySelector('[data-lang-trigger]');
    const menu = dd.querySelector('.lang-menu');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (menu) menu.hidden = true;
  });
}

function applyLanguage(lang, persist = false) {
  currentLang = lang === 'fr' ? 'fr' : 'en';
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
      // ignore storage issues
    }
  }

  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });

  const meta = LANG_META[currentLang];
  document.querySelectorAll('[data-lang-flag]').forEach((el) => {
    el.innerHTML = meta.flag;
  });
  document.querySelectorAll('[data-lang-code]').forEach((el) => {
    el.textContent = meta.code;
  });

  document.querySelectorAll('[data-lang-select]').forEach((btn) => {
    const active = btn.dataset.langSelect === currentLang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  authEmail.placeholder = t('emailPlaceholder');
  authPassword.placeholder = t('passwordPlaceholder');
  setAuthModalMode(authMode);
  document.title = feedView.hidden ? t('titleHome') : t('titleFeed');
  renderFeed();
}

function closeMobileMenu() {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.hidden = true;
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenu.hidden;
    mobileMenu.hidden = !isOpen;
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!mobileMenu.hidden && !e.target.closest('.banner')) {
      closeMobileMenu();
    }
  });
}

document.querySelectorAll('[data-lang-trigger]').forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const dd = trigger.closest('[data-lang-dropdown]');
    const menu = dd.querySelector('.lang-menu');
    const willOpen = menu.hidden;
    closeLangMenus();
    closeMobileMenu();
    if (willOpen) {
      dd.classList.add('open');
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

document.querySelectorAll('[data-lang-select]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    applyLanguage(btn.dataset.langSelect, true);
    closeLangMenus();
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-lang-dropdown]')) {
    closeLangMenus();
  }
});

function getCleanPath(view) {
  return view === 'feed' ? '/feed' : '/';
}

function getViewFromPath() {
  const path = window.location.pathname.replace(/index\.html$/i, '').replace(/\/+$/, '');
  return path.endsWith('/feed') ? 'feed' : 'landing';
}

function updateUrl(view, push) {
  if (window.location.protocol === 'file:') return;
  const target = getCleanPath(view);
  if (push) {
    if (window.location.pathname !== target || window.location.hash || window.location.search) {
      history.pushState({ view }, '', target);
    }
  } else {
    if (window.location.pathname !== target || window.location.hash || window.location.search) {
      history.replaceState({ view }, '', target);
    }
  }
}

function showView(view, push = true) {
  const isFeed = view === 'feed';
  landingView.hidden = isFeed;
  feedView.hidden = !isFeed;
  document.body.className = isFeed ? 'feed-page' : 'landing-page';
  document.title = isFeed ? t('titleFeed') : t('titleHome');

  if (isFeed) {
    feedEl.scrollTo({ top: 0, behavior: 'auto' });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  updateUrl(view, push);
}

function formatLikes(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n);
}

function getLocalizedShort(item) {
  if (currentLang === 'fr' && FR_SHORTS_TRANSLATIONS[item.id]) {
    return { ...item, ...FR_SHORTS_TRANSLATIONS[item.id] };
  }
  return item;
}

function renderFeed() {
  feedEl.innerHTML = shorts
    .map((rawItem, idx) => {
      const item = getLocalizedShort(rawItem);
      const isLiked = likedIds.has(item.id);
      const wasInit = initialLikedIds.has(item.id);
      const count = Math.max(0, item.likes + (isLiked ? 1 : 0) - (wasInit ? 1 : 0));
      const isSaved = savedIds.has(item.id);

      return `
        <section class="reel-slide" data-index="${idx}">
          <article class="reel-card" style="background: ${item.bg};" data-id="${item.id}">
            <div class="reel-top">
              <span class="topic-badge">${item.topic}</span>
              <span class="slide-index">${idx + 1} / ${shorts.length}</span>
            </div>

            <div class="reel-body">
              <span class="reel-kicker">${item.kicker}</span>
              <h2 class="reel-title">${item.title}</h2>
              <p class="reel-lead">${item.lead}</p>

              <ul class="reel-points">
                ${item.points
                  .map((p) => `<li><span class="point-dot"></span><span>${p}</span></li>`)
                  .join('')}
              </ul>

              <div class="reel-action-box">
                <span class="reel-action-label">${t('tryToday')}</span>
                <p class="reel-action-text">${item.action}</p>
              </div>
            </div>

            <div class="reel-footer">
              <div class="reel-actions">
                <button type="button" class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-id="${item.id}">
                  <span class="icon">${isLiked ? '♥' : '♡'}</span>
                  <span class="count">${formatLikes(count)}</span>
                </button>
                <button type="button" class="action-btn save-btn ${isSaved ? 'saved' : ''}" data-id="${item.id}">
                  <span class="icon">${isSaved ? '★' : '☆'}</span>
                  <span class="label">${isSaved ? t('saved') : t('save')}</span>
                </button>
              </div>
              <span class="scroll-hint">${idx < shorts.length - 1 ? t('scrollHint') : t('topHint')}</span>
            </div>
          </article>
        </section>
      `;
    })
    .join('');
}

async function loadShortsFromSupabase() {
  if (!sb) return;
  const { data, error } = await sb
    .from('reels')
    .select('id, topic, kicker, title, lead, points, action, likes_count, gradient')
    .order('sort_order', { ascending: true });

  if (!error && Array.isArray(data) && data.length > 0) {
    shorts = data.map((row) => {
      const grad =
        Array.isArray(row.gradient) && row.gradient.length >= 3
          ? `linear-gradient(160deg, ${row.gradient[0]} 0%, ${row.gradient[1]} 52%, ${row.gradient[2]} 100%)`
          : 'linear-gradient(160deg, #0E1842 0%, #24267A 52%, #5A1E7E 100%)';
      return {
        id: row.id,
        topic: row.topic,
        kicker: row.kicker,
        title: row.title,
        lead: row.lead,
        points: Array.isArray(row.points) ? row.points : [],
        action: row.action,
        likes: typeof row.likes_count === 'number' ? row.likes_count : 0,
        bg: grad,
      };
    });
    renderFeed();
  }
}

async function loadUserInteractions(userId) {
  if (!sb || !userId) {
    likedIds = new Set();
    initialLikedIds = new Set();
    savedIds = new Set();
    renderFeed();
    return;
  }

  const [likesRes, savesRes] = await Promise.all([
    sb.from('reel_likes').select('reel_id').eq('user_id', userId),
    sb.from('reel_saves').select('reel_id').eq('user_id', userId),
  ]);

  likedIds = new Set((likesRes.data || []).map((r) => r.reel_id));
  initialLikedIds = new Set(likedIds);
  savedIds = new Set((savesRes.data || []).map((r) => r.reel_id));
  renderFeed();
}

function setAuthModalMode(mode) {
  authMode = mode;
  authTitle.textContent = mode === 'signup' ? t('authTitleSignup') : t('authTitleSignin');
  authSubmit.textContent = mode === 'signup' ? t('createAccount') : t('signIn');
  authSwitch.textContent =
    mode === 'signup' ? t('authSwitchToSignin') : t('authSwitchToSignup');
  authPassword.autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
  authMessage.hidden = true;
}

function openAuthModal(mode) {
  if (currentUser) {
    showView('feed', true);
    return;
  }
  setAuthModalMode(mode);
  authModal.hidden = false;
  authEmail.focus();
}

function closeAuthModal() {
  authModal.hidden = true;
}

function showAuthMsg(text, isInfo = false) {
  authMessage.textContent = text;
  authMessage.className = isInfo ? 'auth-message info' : 'auth-message';
  authMessage.hidden = false;
}

function updateUserUI(user) {
  currentUser = user;
  if (signoutBtn) signoutBtn.hidden = !user;
}

function hasOAuthCallbackParams() {
  const search = new URLSearchParams(window.location.search);
  const hash = window.location.hash || '';
  return (
    search.has('code') ||
    search.has('error') ||
    search.has('error_description') ||
    hash.includes('access_token=') ||
    hash.includes('error=') ||
    hash.includes('error_description=')
  );
}

function getOAuthCallbackError() {
  const search = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
  return (
    search.get('error_description') ||
    search.get('error') ||
    hash.get('error_description') ||
    hash.get('error') ||
    null
  );
}

// Initial language + route setup (preserve URL params until Supabase parses any OAuth callback)
const initialRequestedView = getViewFromPath();
const initialOAuthCallback = hasOAuthCallbackParams();
const initialOAuthError = getOAuthCallbackError();

if (!initialOAuthCallback) {
  showView('landing', false);
} else {
  landingView.hidden = false;
  feedView.hidden = true;
  document.body.className = 'landing-page';
}
applyLanguage(currentLang, false);

// Load Supabase data & session
if (sb) {
  loadShortsFromSupabase();

  sb.auth.getSession().then(({ data }) => {
    const user = data && data.session ? data.session.user : null;
    updateUserUI(user);
    if (user) {
      loadUserInteractions(user.id);
      if (initialRequestedView === 'feed' || initialOAuthCallback) {
        closeAuthModal();
        showView('feed', false);
      }
    } else if (initialOAuthError) {
      showView('landing', false);
      openAuthModal('signin');
      showAuthMsg(initialOAuthError);
    } else if (initialRequestedView === 'feed' || initialOAuthCallback) {
      showView('landing', false);
    }
  });

  sb.auth.onAuthStateChange((event, session) => {
    const user = session ? session.user : null;
    updateUserUI(user);
    loadUserInteractions(user ? user.id : null);
    if (user && (event === 'SIGNED_IN' || !authModal.hidden)) {
      closeAuthModal();
      showView('feed', false);
    } else if (!user && !feedView.hidden) {
      showView('landing', false);
    }
  });
}

// Smooth section scrolling without putting #about / #download / #top in the URL
document.querySelectorAll('[data-scroll-target]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileMenu();
    const id = link.dataset.scrollTarget;
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
    updateUrl('landing', false);
  });
});

// Auth modal triggers
document.querySelectorAll('[data-auth-open]').forEach((btn) => {
  btn.addEventListener('click', () => openAuthModal(btn.dataset.authOpen));
});

document.querySelectorAll('[data-auth-close]').forEach((btn) => {
  btn.addEventListener('click', closeAuthModal);
});

authModal.addEventListener('click', (e) => {
  if (e.target === authModal) closeAuthModal();
});

authSwitch.addEventListener('click', () => {
  setAuthModalMode(authMode === 'signup' ? 'signin' : 'signup');
});

const oauthButtons = document.querySelectorAll('[data-oauth-provider]');
oauthButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    if (!sb) {
      showAuthMsg(t('configMissing'));
      return;
    }

    const provider = btn.dataset.oauthProvider;
    authMessage.hidden = true;
    oauthButtons.forEach((b) => {
      b.disabled = true;
    });
    authSubmit.disabled = true;

    try {
      const redirectTo =
        window.location.protocol === 'file:'
          ? undefined
          : `${window.location.origin}/feed`;
      const { error } = await sb.auth.signInWithOAuth({
        provider,
        options: redirectTo ? { redirectTo } : undefined,
      });
      if (error) {
        showAuthMsg(error.message);
        oauthButtons.forEach((b) => {
          b.disabled = false;
        });
        authSubmit.disabled = false;
      }
    } catch (err) {
      showAuthMsg((err && err.message) || 'Authentication failed.');
      oauthButtons.forEach((b) => {
        b.disabled = false;
      });
      authSubmit.disabled = false;
    }
  });
});

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!sb) {
    showAuthMsg(t('configMissing'));
    return;
  }

  const email = authEmail.value.trim();
  const password = authPassword.value;
  authSubmit.disabled = true;
  authMessage.hidden = true;

  try {
    if (authMode === 'signup') {
      const { data, error } = await sb.auth.signUp({ email, password });
      if (error) {
        showAuthMsg(error.message);
      } else if (data.session) {
        closeAuthModal();
        showView('feed', true);
      } else {
        showAuthMsg(t('signupConfirm'), true);
      }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        showAuthMsg(error.message);
      } else {
        closeAuthModal();
        showView('feed', true);
      }
    }
  } finally {
    authSubmit.disabled = false;
  }
});

if (signoutBtn) {
  signoutBtn.addEventListener('click', async () => {
    if (sb) await sb.auth.signOut();
    updateUserUI(null);
    showView('landing', true);
  });
}

// Back to landing
document.querySelectorAll('[data-open-landing]').forEach((btn) => {
  btn.addEventListener('click', () => showView('landing', true));
});

// Browser Back / Forward support
window.addEventListener('popstate', (e) => {
  const view = e.state && e.state.view ? e.state.view : getViewFromPath();
  if (view === 'feed' && !currentUser) {
    showView('landing', false);
    return;
  }
  showView(view, false);
});

// Like & Save toggles (synced to Supabase when signed in)
feedEl.addEventListener('click', (e) => {
  const likeBtn = e.target.closest('.like-btn');
  if (likeBtn) {
    const id = likeBtn.dataset.id;
    const shouldLike = !likedIds.has(id);
    if (shouldLike) likedIds.add(id);
    else likedIds.delete(id);

    const item = shorts.find((r) => r.id === id);
    const wasInit = initialLikedIds.has(id);
    const count = Math.max(0, (item ? item.likes : 0) + (shouldLike ? 1 : 0) - (wasInit ? 1 : 0));

    likeBtn.classList.toggle('liked', shouldLike);
    likeBtn.querySelector('.icon').textContent = shouldLike ? '♥' : '♡';
    likeBtn.querySelector('.count').textContent = formatLikes(count);

    if (sb && currentUser) {
      if (shouldLike) {
        sb.from('reel_likes').upsert({ user_id: currentUser.id, reel_id: id });
      } else {
        sb.from('reel_likes').delete().eq('user_id', currentUser.id).eq('reel_id', id);
      }
    }
    return;
  }

  const saveBtn = e.target.closest('.save-btn');
  if (saveBtn) {
    const id = saveBtn.dataset.id;
    const shouldSave = !savedIds.has(id);
    if (shouldSave) savedIds.add(id);
    else savedIds.delete(id);

    saveBtn.classList.toggle('saved', shouldSave);
    saveBtn.querySelector('.icon').textContent = shouldSave ? '★' : '☆';
    saveBtn.querySelector('.label').textContent = shouldSave ? t('saved') : t('save');

    if (sb && currentUser) {
      if (shouldSave) {
        sb.from('reel_saves').upsert({ user_id: currentUser.id, reel_id: id });
      } else {
        sb.from('reel_saves').delete().eq('user_id', currentUser.id).eq('reel_id', id);
      }
    }
  }
});

feedEl.addEventListener('dblclick', (e) => {
  const card = e.target.closest('.reel-card');
  if (!card || e.target.closest('button')) return;

  const likeBtn = card.querySelector('.like-btn');
  if (likeBtn && !likeBtn.classList.contains('liked')) {
    likeBtn.click();
  }

  const heart = document.createElement('div');
  heart.className = 'heart-pop';
  heart.textContent = '♥';
  heart.style.color = '#FE258E';
  card.appendChild(heart);
  setTimeout(() => heart.remove(), 700);
});

// Keyboard ArrowUp / ArrowDown navigation (only active in Feed view)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeLangMenus();
    if (!authModal.hidden) {
      closeAuthModal();
      return;
    }
  }
  if (feedView.hidden) return;
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const h = feedEl.clientHeight;
  const current = Math.round(feedEl.scrollTop / h);
  const next = e.key === 'ArrowDown' ? current + 1 : current - 1;
  feedEl.scrollTo({ top: Math.max(0, next) * h, behavior: 'smooth' });
});
