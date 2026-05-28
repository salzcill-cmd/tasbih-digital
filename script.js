(function () {
  'use strict';

  var STORAGE_KEY = 'tasbih_data';
  var THEME_KEY = 'tasbih_theme';
  var REMINDER_KEY = 'tasbih_reminder';

  var SESSION_NAMES = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya', 'Bebas'];

  var state = {
    sessions: {},
    activeSession: 'Bebas',
    dailyCount: 0,
    totalCount: 0,
    completedTargets: 0,
    streak: 0,
    lastActiveDate: null,
    dailyLog: {},
    soundEnabled: true,
    vibrateEnabled: true,
    completedSessions: [],
  };

  var completedFlag = false;
  var audioCtx = null;
  var lastTapTime = 0;
  var reminderTimer = null;

  var $ = function (id) { return document.getElementById(id); };

  var dom = {
    loading: $('loading-screen'),
    app: $('app'),
    counter: $('counter'),
    progressFill: $('progress-fill'),
    progressPercent: $('progress-percent'),
    progressRemaining: $('progress-remaining'),
    completionBadge: $('completion-badge'),
    tapBtn: $('tap-btn'),
    undoBtn: $('undo-btn'),
    resetBtn: $('reset-btn'),
    themeToggle: $('theme-toggle'),
    statsBtn: $('stats-btn'),
    statsModal: $('stats-modal'),
    statsClose: $('stats-close'),
    statsHistory: $('stats-history'),
    statsHistoryList: $('stats-history-list'),
    resetModal: $('reset-modal'),
    resetCancel: $('reset-cancel'),
    resetConfirm: $('reset-confirm'),
    customModal: $('custom-modal'),
    customInput: $('custom-input'),
    customCancel: $('custom-cancel'),
    customConfirm: $('custom-confirm'),
    customTargetBtn: $('custom-target-btn'),
    celebrationOverlay: $('celebration-overlay'),
    statToday: $('stat-today'),
    statTotal: $('stat-total'),
    statCompleted: $('stat-completed'),
    statStreak: $('stat-streak'),
    targetPills: document.querySelectorAll('.target-pill'),
    settingsBtn: $('settings-btn'),
    settingsModal: $('settings-modal'),
    settingsClose: $('settings-close'),
    soundToggle: $('sound-toggle'),
    vibrateToggle: $('vibrate-toggle'),
    reminderSelect: $('reminder-select'),
    sessionPills: document.querySelectorAll('.session-pill'),
  };

  /* ============================
     Session
     ============================ */

  function getSession() {
    return state.sessions[state.activeSession] || state.sessions['Bebas'];
  }

  function initSessions(saved) {
    var sessionData = saved && saved.sessions;
    var isOldFormat = !sessionData;

    SESSION_NAMES.forEach(function (name) {
      state.sessions[name] = { count: 0, history: [], target: 33 };
    });

    if (isOldFormat && saved) {
      state.sessions['Bebas'] = {
        count: saved.count ?? 0,
        history: saved.history ?? [],
        target: saved.target ?? 33,
      };
    } else if (sessionData) {
      SESSION_NAMES.forEach(function (name) {
        if (sessionData[name]) {
          state.sessions[name] = {
            count: sessionData[name].count ?? 0,
            history: sessionData[name].history ?? [],
            target: sessionData[name].target ?? 33,
          };
        }
      });
    }

    state.activeSession = (saved && saved.activeSession) || 'Bebas';
    if (SESSION_NAMES.indexOf(state.activeSession) === -1) {
      state.activeSession = 'Bebas';
    }
  }

  /* ============================
     Storage
     ============================ */

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);

        initSessions(saved);

        state.dailyCount = saved.dailyCount ?? 0;
        state.totalCount = saved.totalCount ?? 0;
        state.completedTargets = saved.completedTargets ?? 0;
        state.streak = saved.streak ?? 0;
        state.lastActiveDate = saved.lastActiveDate ?? null;
        state.dailyLog = saved.dailyLog ?? {};
        state.soundEnabled = saved.soundEnabled ?? true;
        state.vibrateEnabled = saved.vibrateEnabled ?? true;
        state.completedSessions = saved.completedSessions ?? [];
      } else {
        initSessions(null);
      }
    } catch (e) {
      initSessions(null);
    }
  }

  function saveState() {
    try {
      var toStore = {
        sessions: state.sessions,
        activeSession: state.activeSession,
        dailyCount: state.dailyCount,
        totalCount: state.totalCount,
        completedTargets: state.completedTargets,
        streak: state.streak,
        lastActiveDate: state.lastActiveDate,
        dailyLog: state.dailyLog,
        soundEnabled: state.soundEnabled,
        vibrateEnabled: state.vibrateEnabled,
        completedSessions: state.completedSessions,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch (e) {
      /* storage full or unavailable */
    }
  }

  /* ============================
     Daily Log Cleanup
     ============================ */

  function cleanupDailyLog() {
    var cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 90);
    var y = cutoff.getFullYear();
    var m = String(cutoff.getMonth() + 1).padStart(2, '0');
    var d = String(cutoff.getDate()).padStart(2, '0');
    var cutoffKey = y + '-' + m + '-' + d;

    Object.keys(state.dailyLog).forEach(function (key) {
      if (key < cutoffKey) {
        delete state.dailyLog[key];
      }
    });
  }

  /* ============================
     Theme
     ============================ */

  function getPreferredTheme() {
    var stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return 'auto';
  }

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    var html = document.documentElement;
    var resolved = theme === 'auto' ? getSystemTheme() : theme;
    html.setAttribute('data-theme', theme);
    html.setAttribute('data-system-theme', resolved);
    var meta = document.querySelector('meta[name="theme-color"]');
    meta.setAttribute('content', resolved === 'dark' ? '#080d08' : '#059669');
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    var themes = ['light', 'dark', 'auto'];
    var idx = themes.indexOf(current);
    var next = themes[(idx + 1) % themes.length];
    applyTheme(next);
  }

  /* ============================
     Sound
     ============================ */

  function playTapSound() {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      var t = audioCtx.currentTime;
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.exponentialRampToValueAtTime(1200, t + 0.04);
      osc.frequency.exponentialRampToValueAtTime(800, t + 0.08);
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      osc.start(t);
      osc.stop(t + 0.1);
    } catch (e) {
      /* audio unavailable */
    }
  }

  /* ============================
     Vibration
     ============================ */

  function vibrate() {
    if (!state.vibrateEnabled) return;
    try {
      if (navigator.vibrate) {
        navigator.vibrate(12);
      }
    } catch (e) {
      /* vibrate not supported */
    }
  }

  /* ============================
     Ripple
     ============================ */

  function createRipple(e, el) {
    var rect = el.getBoundingClientRect();
    var ripple = document.createElement('span');
    ripple.className = 'tap-ripple';
    var size = Math.max(rect.width, rect.height);
    var clientX = e.clientX || (e.touches ? e.touches[0].clientX : rect.left + rect.width / 2);
    var clientY = e.clientY || (e.touches ? e.touches[0].clientY : rect.top + rect.height / 2);
    var x = clientX - rect.left - size / 2;
    var y = clientY - rect.top - size / 2;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    el.appendChild(ripple);
    ripple.addEventListener('animationend', function () { ripple.remove(); });
  }

  /* ============================
     Counter
     ============================ */

  function updateCounterDisplay() {
    var session = getSession();
    dom.counter.textContent = session.count;
    dom.counter.classList.remove('pop');
    void dom.counter.offsetWidth;
    dom.counter.classList.add('pop');

    var isCompleted = isTargetCompleted();
    dom.counter.classList.toggle('completed', isCompleted);
  }

  function isTargetCompleted() {
    var session = getSession();
    return session.target > 0 && session.count >= session.target;
  }

  function incrementCounter() {
    var now = Date.now();
    if (now - lastTapTime < 80) return;
    lastTapTime = now;

    var session = getSession();
    session.history.push(session.count);
    session.count += 1;
    state.dailyCount += 1;
    state.totalCount += 1;

    updateDailyLog(1);
    updateStreak();

    updateCounterDisplay();
    updateProgress();
    checkCompletion();
    saveState();
  }

  function undoCounter() {
    var session = getSession();
    if (session.history.length === 0) return;
    var prev = session.history.pop();
    var diff = session.count - prev;
    session.count = prev;
    state.dailyCount = Math.max(0, state.dailyCount - diff);
    state.totalCount = Math.max(0, state.totalCount - diff);
    completedFlag = false;

    updateDailyLog(-diff);
    updateCounterDisplay();
    updateProgress();
    hideCompletion();
    saveState();
  }

  function resetCounter() {
    var session = getSession();
    session.count = 0;
    session.history = [];
    completedFlag = false;
    updateCounterDisplay();
    updateProgress();
    hideCompletion();
    saveState();
  }

  /* ============================
     Daily Log & Streak
     ============================ */

  function getTodayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function updateDailyLog(delta) {
    var key = getTodayKey();
    if (!state.dailyLog[key]) {
      state.dailyLog[key] = 0;
    }
    state.dailyLog[key] = Math.max(0, (state.dailyLog[key] || 0) + delta);
    state.dailyCount = state.dailyLog[key];
  }

  function updateStreak() {
    var today = getTodayKey();
    var last = state.lastActiveDate;

    if (!last) {
      state.streak = 1;
    } else if (last === today) {
      /* same day */
    } else {
      var lastDate = new Date(last + 'T00:00:00');
      var todayDate = new Date(today + 'T00:00:00');
      var diff = Math.round((todayDate - lastDate) / (1000 * 60 * 60 * 24));
      if (diff === 1) {
        state.streak += 1;
      } else if (diff > 1) {
        state.streak = 1;
      }
    }
    state.lastActiveDate = today;
  }

  /* ============================
     Session Switching
     ============================ */

  function switchSession(name) {
    if (name === state.activeSession) return;
    if (!state.sessions[name]) return;

    state.activeSession = name;
    completedFlag = false;
    hideCompletion();

    updateCounterDisplay();
    updateProgress();
    updateTargetPills();
    updateSessionPills();

    if (isTargetCompleted()) {
      completedFlag = true;
      showCompletion();
    }

    saveState();
  }

  function updateSessionPills() {
    dom.sessionPills.forEach(function (btn) {
      var name = btn.getAttribute('data-session');
      btn.classList.toggle('active', name === state.activeSession);
    });
  }

  /* ============================
     Target & Progress
     ============================ */

  function setTarget(target) {
    var session = getSession();
    if (target === session.target) return;
    session.target = target;
    completedFlag = false;
    hideCompletion();
    updateProgress();
    dom.counter.classList.toggle('completed', isTargetCompleted());
    updateTargetPills();
    checkCompletion();
    saveState();
  }

  function updateTargetPills() {
    var session = getSession();
    var matched = false;
    dom.targetPills.forEach(function (btn) {
      var val = parseInt(btn.getAttribute('data-target'), 10);
      var isActive = val === session.target;
      btn.classList.toggle('active', isActive);
      if (isActive) matched = true;
    });
    dom.customTargetBtn.classList.toggle('active', !matched);
  }

  function updateProgress() {
    var session = getSession();
    var target = session.target || 1;
    var percent = Math.min(100, (session.count / target) * 100);
    var remaining = Math.max(0, target - session.count);

    dom.progressFill.style.width = percent + '%';
    dom.progressPercent.textContent = Math.round(percent) + '%';
    dom.progressRemaining.textContent = 'Sisa ' + remaining;

    var isCompleted = isTargetCompleted();
    dom.progressFill.classList.toggle('completed', isCompleted);
  }

  function checkCompletion() {
    if (isTargetCompleted() && !completedFlag) {
      completedFlag = true;
      showCompletion();
      state.completedTargets += 1;
      state.completedSessions.push({
        date: new Date().toISOString(),
        target: getSession().target,
        count: getSession().count,
        session: state.activeSession,
      });
      if (state.completedSessions.length > 100) {
        state.completedSessions = state.completedSessions.slice(-100);
      }
      saveState();
    }
  }

  function showCompletion() {
    dom.completionBadge.classList.remove('hidden');
    dom.counter.classList.add('completed');
    dom.progressFill.classList.add('completed');
    triggerCelebration();
  }

  function hideCompletion() {
    dom.completionBadge.classList.add('hidden');
    if (!isTargetCompleted()) {
      dom.counter.classList.remove('completed');
      dom.progressFill.classList.remove('completed');
    }
  }

  /* ============================
     Celebration
     ============================ */

  function triggerCelebration() {
    dom.celebrationOverlay.classList.remove('hidden');

    var colors = ['#10b981', '#059669', '#d4a853', '#fbbf24', '#34d399', '#fff'];
    var count = 28;

    for (var i = 0; i < count; i++) {
      (function () {
        var p = document.createElement('div');
        p.className = 'celebration-particle';
        var size = Math.random() * 8 + 4;
        var color = colors[Math.floor(Math.random() * colors.length)];
        var angle = Math.random() * 360;
        var dist = Math.random() * 180 + 80;
        var dur = Math.random() * 0.4 + 0.7;
        var x = Math.cos((angle * Math.PI) / 180) * dist;
        var y = Math.sin((angle * Math.PI) / 180) * dist;

        Object.assign(p.style, {
          width: size + 'px',
          height: size + 'px',
          background: color,
          left: '50%',
          top: '50%',
          borderRadius: '50%',
          position: 'fixed',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: '599',
        });

        document.body.appendChild(p);

        var anim = p.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0)', opacity: '1' },
            {
              transform: 'translate(calc(-50% + ' + x + 'px), calc(-50% + ' + y + 'px)) scale(1)',
              opacity: '0',
            },
          ],
          {
            duration: dur * 1000,
            easing: 'ease-out',
            fill: 'forwards',
          }
        );

        anim.onfinish = function () { p.remove(); };
      })();
    }

    setTimeout(function () {
      dom.celebrationOverlay.classList.add('hidden');
    }, 2400);
  }

  /* ============================
     Statistics
     ============================ */

  function refreshStats() {
    dom.statToday.textContent = state.dailyCount;
    dom.statTotal.textContent = state.totalCount;
    dom.statCompleted.textContent = state.completedTargets;
    dom.statStreak.textContent = state.streak;

    /* Show completed sessions history */
    var history = state.completedSessions;
    if (history.length > 0) {
      dom.statsHistory.classList.remove('hidden');
      dom.statsHistoryList.innerHTML = '';
      var recent = history.slice(-10).reverse();
      recent.forEach(function (item) {
        var el = document.createElement('div');
        el.className = 'stats-history-item';
        var d = new Date(item.date);
        var dateStr =
          String(d.getDate()).padStart(2, '0') + '/' +
          String(d.getMonth() + 1).padStart(2, '0') + '/' +
          d.getFullYear();
        var timeStr =
          String(d.getHours()).padStart(2, '0') + ':' +
          String(d.getMinutes()).padStart(2, '0');
        var label = (item.session || 'Bebas') + ' ' + item.target;
        el.innerHTML =
          '<span>' + label + '</span>' +
          '<span class="h-date">' + dateStr + ' ' + timeStr + '</span>';
        dom.statsHistoryList.appendChild(el);
      });
    } else {
      dom.statsHistory.classList.add('hidden');
    }
  }

  /* ============================
     Reminder
     ============================ */

  function setupReminder(minutes) {
    if (reminderTimer) {
      clearInterval(reminderTimer);
      reminderTimer = null;
    }

    localStorage.setItem(REMINDER_KEY, String(minutes));

    if (minutes <= 0) return;
    if (!('Notification' in window)) return;

    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    reminderTimer = setInterval(function () {
      if (Notification.permission === 'granted') {
        try {
          new Notification('Tasbih Digital', {
            body: 'Waktunya dzikir! Buka Tasbih Digital.',
            icon: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 192 192\'%3E%3Crect width=\'192\' height=\'192\' rx=\'24\' fill=\'%23059669\'/%3E%3Ccircle cx=\'96\' cy=\'60\' r=\'15\' fill=\'%23ffffff\' opacity=\'.85\'/%3E%3Ccircle cx=\'96\' cy=\'96\' r=\'15\' fill=\'%23ffffff\' opacity=\'.85\'/%3E%3Ccircle cx=\'96\' cy=\'132\' r=\'15\' fill=\'%23ffffff\' opacity=\'.85\'/%3E%3C/svg%3E',
            tag: 'tasbih-reminder',
          });
        } catch (e) {
          /* notification failed */
        }
      }
    }, minutes * 60 * 1000);
  }

  function loadReminder() {
    var stored = localStorage.getItem(REMINDER_KEY);
    var val = stored ? parseInt(stored, 10) : 0;
    if (isNaN(val)) val = 0;
    if (dom.reminderSelect) {
      dom.reminderSelect.value = String(val);
    }
    setupReminder(val);
  }

  /* ============================
     Modals
     ============================ */

  var activeModal = null;
  var prevFocus = null;
  var trapCleanup = null;

  function trapFocus(modal) {
    var focusable = modal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return function () {};
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (first) first.focus();

    function handler(e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    modal.addEventListener('keydown', handler);
    return function () { modal.removeEventListener('keydown', handler); };
  }

  function openModal(modal) {
    if (activeModal) closeModal(activeModal);
    prevFocus = document.activeElement;
    modal.classList.remove('hidden', 'closing');
    activeModal = modal;
    trapCleanup = trapFocus(modal);
  }

  function closeModal(modal) {
    if (!modal) return;
    if (trapCleanup) { trapCleanup(); trapCleanup = null; }
    modal.classList.add('closing');
    setTimeout(function () {
      modal.classList.add('hidden');
      modal.classList.remove('closing');
      if (activeModal === modal) activeModal = null;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    }, 200);
  }

  function closeActiveModal() {
    if (activeModal) closeModal(activeModal);
  }

  /* ============================
     Event Handlers
     ============================ */

  function handleTap(e) {
    createRipple(e, dom.tapBtn);
    dom.tapBtn.classList.add('pressing');
    setTimeout(function () {
      dom.tapBtn.classList.remove('pressing');
    }, 120);
    playTapSound();
    vibrate();
    incrementCounter();
  }

  function onTapPointerDown(e) {
    e.preventDefault();
    if (e.button !== undefined && e.button !== 0) return;
    handleTap(e);
  }

  /* ============================
     Loading
     ============================ */

  function initLoading() {
    var delay = 1000;
    setTimeout(function () {
      dom.loading.classList.add('hidden');
      dom.app.style.opacity = '1';
    }, delay);
  }

  /* ============================
     Daily Reset Check
     ============================ */

  function checkDailyReset() {
    var today = getTodayKey();
    if (state.lastActiveDate && state.lastActiveDate !== today) {
      state.dailyCount = state.dailyLog[today] || 0;
    }
    if (!state.lastActiveDate) {
      state.dailyCount = state.dailyLog[today] || 0;
    }
  }

  /* ============================
     Init
     ============================ */

  function init() {
    loadState();

    cleanupDailyLog();

    var theme = getPreferredTheme();
    applyTheme(theme);

    checkDailyReset();

    /* Sync session pills */
    updateSessionPills();
    dom.sessionPills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-session');
        switchSession(name);
      });
    });

    /* Sync target pills */
    var session = getSession();
    var targetFound = false;
    dom.targetPills.forEach(function (btn) {
      var val = parseInt(btn.getAttribute('data-target'), 10);
      if (val === session.target) {
        btn.classList.add('active');
        targetFound = true;
      } else {
        btn.classList.remove('active');
      }
    });
    dom.customTargetBtn.classList.toggle('active', !targetFound);

    updateCounterDisplay();
    updateProgress();

    if (isTargetCompleted()) {
      completedFlag = true;
      showCompletion();
    }

    /* === Tap Button === */

    dom.tapBtn.addEventListener('pointerdown', onTapPointerDown);
    document.addEventListener('pointerup', function () {
      dom.tapBtn.classList.remove('pressing');
    });

    /* === Undo / Reset === */

    dom.undoBtn.addEventListener('click', undoCounter);

    dom.resetBtn.addEventListener('click', function () {
      if (getSession().count === 0) return;
      openModal(dom.resetModal);
    });

    dom.resetCancel.addEventListener('click', function () {
      closeModal(dom.resetModal);
    });

    dom.resetConfirm.addEventListener('click', function () {
      resetCounter();
      closeModal(dom.resetModal);
    });

    /* === Theme === */

    dom.themeToggle.addEventListener('click', toggleTheme);

    /* === Target Pills === */

    dom.targetPills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = parseInt(btn.getAttribute('data-target'), 10);
        if (!isNaN(val)) {
          setTarget(val);
          closeActiveModal();
        }
      });
    });

    dom.customTargetBtn.addEventListener('click', function () {
      dom.customInput.value = '';
      openModal(dom.customModal);
      setTimeout(function () {
        dom.customInput.focus();
      }, 300);
    });

    dom.customCancel.addEventListener('click', function () {
      closeModal(dom.customModal);
    });

    dom.customConfirm.addEventListener('click', function () {
      var val = parseInt(dom.customInput.value, 10);
      if (isNaN(val) || val < 1) {
        dom.customInput.focus();
        dom.customInput.select();
        return;
      }
      var capped = Math.min(val, 99999);
      setTarget(capped);
      closeModal(dom.customModal);
    });

    dom.customInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        dom.customConfirm.click();
      }
    });

    /* === Stats === */

    dom.statsBtn.addEventListener('click', function () {
      refreshStats();
      openModal(dom.statsModal);
    });

    dom.statsClose.addEventListener('click', function () {
      closeModal(dom.statsModal);
    });

    dom.statsModal.addEventListener('click', function (e) {
      if (e.target === dom.statsModal) closeModal(dom.statsModal);
    });

    /* === Settings === */

    dom.settingsBtn.addEventListener('click', function () {
      dom.soundToggle.checked = state.soundEnabled;
      dom.vibrateToggle.checked = state.vibrateEnabled;
      openModal(dom.settingsModal);
    });

    dom.settingsClose.addEventListener('click', function () {
      closeModal(dom.settingsModal);
    });

    dom.settingsModal.addEventListener('click', function (e) {
      if (e.target === dom.settingsModal) closeModal(dom.settingsModal);
    });

    dom.soundToggle.addEventListener('change', function () {
      state.soundEnabled = dom.soundToggle.checked;
      saveState();
    });

    dom.vibrateToggle.addEventListener('change', function () {
      state.vibrateEnabled = dom.vibrateToggle.checked;
      saveState();
    });

    /* === Reminder === */

    loadReminder();

    dom.reminderSelect.addEventListener('change', function () {
      var val = parseInt(dom.reminderSelect.value, 10);
      if (isNaN(val)) val = 0;
      setupReminder(val);
    });

    /* === Modal Backdrop === */

    dom.resetModal.addEventListener('click', function (e) {
      if (e.target === dom.resetModal) closeModal(dom.resetModal);
    });

    dom.customModal.addEventListener('click', function (e) {
      if (e.target === dom.customModal) closeModal(dom.customModal);
    });

    /* === Keyboard === */

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeActiveModal();
      if (e.key === ' ' || e.key === 'Spacebar') {
        if (!activeModal) {
          e.preventDefault();
          handleTap({ clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 });
        }
      }
    });

    /* === System Theme Change === */

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
      var theme = getPreferredTheme();
      if (theme === 'auto') {
        applyTheme('auto');
      }
    });

    /* === Service Worker === */

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js');
    }

    initLoading();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
