const DEFAULT_REELS = [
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

const authModal = document.getElementById('auth-modal');
const authTitle = document.getElementById('auth-title');
const authForm = document.getElementById('auth-form');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authMessage = document.getElementById('auth-message');
const authSubmit = document.getElementById('auth-submit');
const authSwitch = document.getElementById('auth-switch');

let reels = DEFAULT_REELS.slice();
let currentUser = null;
let authMode = 'signup';
let likedIds = new Set();
let initialLikedIds = new Set();
let savedIds = new Set();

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
  document.title = isFeed ? 'Didaskoo — Feed' : 'Didaskoo';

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

function renderFeed() {
  feedEl.innerHTML = reels
    .map((reel, idx) => {
      const isLiked = likedIds.has(reel.id);
      const wasInit = initialLikedIds.has(reel.id);
      const count = Math.max(0, reel.likes + (isLiked ? 1 : 0) - (wasInit ? 1 : 0));
      const isSaved = savedIds.has(reel.id);

      return `
        <section class="reel-slide" data-index="${idx}">
          <article class="reel-card" style="background: ${reel.bg};" data-id="${reel.id}">
            <div class="reel-top">
              <span class="topic-badge">${reel.topic}</span>
              <span class="slide-index">${idx + 1} / ${reels.length}</span>
            </div>

            <div class="reel-body">
              <span class="reel-kicker">${reel.kicker}</span>
              <h2 class="reel-title">${reel.title}</h2>
              <p class="reel-lead">${reel.lead}</p>

              <ul class="reel-points">
                ${reel.points
                  .map((p) => `<li><span class="point-dot"></span><span>${p}</span></li>`)
                  .join('')}
              </ul>

              <div class="reel-action-box">
                <span class="reel-action-label">Try This Today</span>
                <p class="reel-action-text">${reel.action}</p>
              </div>
            </div>

            <div class="reel-footer">
              <div class="reel-actions">
                <button type="button" class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-id="${reel.id}">
                  <span class="icon">${isLiked ? '♥' : '♡'}</span>
                  <span class="count">${formatLikes(count)}</span>
                </button>
                <button type="button" class="action-btn save-btn ${isSaved ? 'saved' : ''}" data-id="${reel.id}">
                  <span class="icon">${isSaved ? '★' : '☆'}</span>
                  <span class="label">${isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
              <span class="scroll-hint">${idx < reels.length - 1 ? 'Scroll ↓' : 'Top ↑'}</span>
            </div>
          </article>
        </section>
      `;
    })
    .join('');
}

async function loadReelsFromSupabase() {
  if (!sb) return;
  const { data, error } = await sb
    .from('reels')
    .select('id, topic, kicker, title, lead, points, action, likes_count, gradient')
    .order('sort_order', { ascending: true });

  if (!error && Array.isArray(data) && data.length > 0) {
    reels = data.map((row) => {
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
  authTitle.textContent = mode === 'signup' ? 'Create your account' : 'Welcome back';
  authSubmit.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
  authSwitch.textContent =
    mode === 'signup'
      ? 'Already have an account? Sign in'
      : 'New to Didaskoo? Create account';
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

// Initial render + route setup
renderFeed();
showView(getViewFromPath(), false);

// Load Supabase data & session
if (sb) {
  loadReelsFromSupabase();

  sb.auth.getSession().then(({ data }) => {
    const user = data && data.session ? data.session.user : null;
    updateUserUI(user);
    if (user) loadUserInteractions(user.id);
  });

  sb.auth.onAuthStateChange((_event, session) => {
    const user = session ? session.user : null;
    updateUserUI(user);
    loadUserInteractions(user ? user.id : null);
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

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!sb) {
    showAuthMsg('Add your Supabase URL & key in supabase-config.js, or continue without account.');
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
        showAuthMsg('Account created! Check your email to confirm, then sign in.', true);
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

// Guest feed & Back to landing
document.querySelectorAll('[data-open-feed]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeAuthModal();
    showView('feed', true);
  });
});

document.querySelectorAll('[data-open-landing]').forEach((btn) => {
  btn.addEventListener('click', () => showView('landing', true));
});

// Browser Back / Forward support
window.addEventListener('popstate', (e) => {
  const view = e.state && e.state.view ? e.state.view : getViewFromPath();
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

    const reel = reels.find((r) => r.id === id);
    const wasInit = initialLikedIds.has(id);
    const count = Math.max(0, (reel ? reel.likes : 0) + (shouldLike ? 1 : 0) - (wasInit ? 1 : 0));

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
    saveBtn.querySelector('.label').textContent = shouldSave ? 'Saved' : 'Save';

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
