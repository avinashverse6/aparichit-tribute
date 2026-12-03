/**
 * app.js
 * Main controller for Garuda Puranam — Aparichit / Anniyan Tribute.
 * Coordinates 3-language UI (Devanagari Hindi default), Seven Narakas exhibition,
 * lazy on-demand vocabulary loading, contextual NLP judgment pipeline,
 * single-focus sealed Decree view, PNG export, and local Case Archives.
 */

import { getInitialLanguage, saveLanguage, UI_TEXT } from './language.js';
import { detectInputLanguage } from './language-normalizer.js';
import { vocabularyLoader } from './vocabulary-loader.js';
import { recognizeExpressions } from './phrase-recognition.js';
import { analyzeContext } from './context-analyzer.js';
import { classifyWrongdoing } from './wrongdoing-classifier.js';
import { SEVEN_NARAKAS, mapToNaraka } from './naraka-mapping.js';
import { generateVerdict, formatVerdictPlainText } from './verdict-generator.js';
import { loadArchives, saveToArchive, deleteArchiveRecord, clearAllArchives } from './archive.js';
import {
  generateCaseId,
  formatDateLocalized,
  truncate,
  CourtAudio,
  exportDecreeAsPng,
  OptionalAIAdapter
} from './utilities.js';

const state = {
  lang: getInitialLanguage(),
  selectedNarakaId: SEVEN_NARAKAS[0].id,
  activeRecord: null,
  clearArmed: false,
  audio: new CourtAudio()
};

// DOM References
const els = {
  langBtns: document.querySelectorAll('.lang-btn'),
  soundToggle: document.getElementById('soundToggle'),
  soundIconOff: document.getElementById('soundIconOff'),
  soundIconOn: document.getElementById('soundIconOn'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  closeDrawerBtn: document.getElementById('closeDrawerBtn'),
  mobileDrawer: document.getElementById('mobileDrawer'),
  drawerLinks: document.querySelectorAll('.drawer-link'),

  narakaList: document.getElementById('narakaList'),
  narakaDetail: document.getElementById('narakaDetail'),

  courtFormView: document.getElementById('courtFormView'),
  courtProcessingView: document.getElementById('courtProcessingView'),
  courtDecreeView: document.getElementById('courtDecreeView'),
  complaintForm: document.getElementById('complaintForm'),
  accusedInput: document.getElementById('accusedInput'),
  complaintInput: document.getElementById('complaintInput'),
  charCount: document.getElementById('charCount'),
  formError: document.getElementById('formError'),
  lexiconStatus: document.getElementById('lexiconStatus'),
  processingTitle: document.getElementById('processingTitle'),
  processingSub: document.getElementById('processingSub'),

  decreeMeta: document.getElementById('decreeMeta'),
  decreeSeal: document.getElementById('decreeSeal'),
  decreeAccusedVal: document.getElementById('decreeAccusedVal'),
  decreeCategoryVal: document.getElementById('decreeCategoryVal'),
  decreeSecondaryVal: document.getElementById('decreeSecondaryVal'),
  decreeConfidenceVal: document.getElementById('decreeConfidenceVal'),
  decreeQuote: document.getElementById('decreeQuote'),
  decreeNarakaTitle: document.getElementById('decreeNarakaTitle'),
  decreeNarakaSub: document.getElementById('decreeNarakaSub'),
  decreeSections: document.getElementById('decreeSections'),
  decreeTags: document.getElementById('decreeTags'),
  downloadPngBtn: document.getElementById('downloadPngBtn'),
  copyVerdictBtn: document.getElementById('copyVerdictBtn'),
  newPetitionBtn: document.getElementById('newPetitionBtn'),
  decreeToast: document.getElementById('decreeToast'),

  archiveList: document.getElementById('archiveList'),
  clearArchivesBtn: document.getElementById('clearArchivesBtn')
};

function t(key) {
  return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || UI_TEXT.hi[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = state.lang === 'hi' ? 'hi' : 'en';
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (UI_TEXT[state.lang][key] !== undefined) {
      node.textContent = UI_TEXT[state.lang][key];
    }
  });

  els.accusedInput.placeholder = t('placeholderAccused');
  els.complaintInput.placeholder = t('placeholderComplaint');

  els.langBtns.forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === state.lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  const loadedCount = vocabularyLoader.getLoadedFormCount();
  if (loadedCount > 0) {
    els.lexiconStatus.textContent = t('lexiconReady').replace('{count}', String(loadedCount));
  } else {
    els.lexiconStatus.textContent = t('lexiconStandby');
  }

  renderNarakaExhibition();
  renderArchives();

  // Re-render active decree natively in the newly selected language!
  if (state.activeRecord && !els.courtDecreeView.classList.contains('hidden')) {
    const rec = state.activeRecord;
    if (rec._analysis) {
      rec.lang = state.lang;
      rec.verdict = generateVerdict(
        rec.caseId,
        rec._analysis.context,
        rec._analysis.classification,
        rec._analysis.mapping,
        state.lang
      );
    }
    renderDecree(rec);
  }
}

function renderNarakaExhibition() {
  const lang = state.lang;
  els.narakaList.innerHTML = '';

  SEVEN_NARAKAS.forEach((n) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `naraka-tab${n.id === state.selectedNarakaId ? ' active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(n.id === state.selectedNarakaId));
    btn.innerHTML = `
      <span class="naraka-num">${n.num}</span>
      <span class="naraka-tab-name">${n.name[lang]}</span>
      <span class="naraka-tab-sa">${n.sanskrit}</span>
    `;
    btn.addEventListener('click', () => {
      state.selectedNarakaId = n.id;
      state.audio.playTick();
      renderNarakaExhibition();
    });
    els.narakaList.appendChild(btn);
  });

  const active = SEVEN_NARAKAS.find((n) => n.id === state.selectedNarakaId) || SEVEN_NARAKAS[0];
  els.narakaDetail.innerHTML = `
    <div class="naraka-detail-top">
      <div>
        <h3 class="naraka-heading">${active.num}. ${active.name[lang]}</h3>
        <div class="naraka-sanskrit">${active.sanskrit}</div>
        <div class="naraka-meaning">${active.meaning[lang]}</div>
      </div>
      <div class="naraka-emblem" aria-hidden="true">${active.emblemSvg}</div>
    </div>
    <p>${active.depiction[lang]}</p>
    <div class="naraka-meta-grid">
      <div class="naraka-meta-box">
        <h4>${t('narakaFieldWrongdoing')}</h4>
        <p>${active.wrongdoing[lang]}</p>
      </div>
      <div class="naraka-meta-box">
        <h4>${t('narakaFieldMyth')}</h4>
        <p>${active.mythContext[lang]}</p>
      </div>
      <div class="naraka-meta-box" style="grid-column: 1 / -1;">
        <h4>${t('narakaFieldFilm')}</h4>
        <p>${active.filmContext[lang]}</p>
      </div>
    </div>
    <span class="source-badge">${active.sourceLayer[lang]}</span>
  `;
}

function setCourtView(mode) {
  els.courtFormView.classList.toggle('hidden', mode !== 'form');
  els.courtProcessingView.classList.toggle('hidden', mode !== 'processing');
  els.courtDecreeView.classList.toggle('hidden', mode !== 'decree');
}

function renderDecree(record) {
  els.decreeMeta.textContent = `${record.caseId}  •  ${formatDateLocalized(record.timestamp, state.lang)}`;
  els.decreeSeal.innerHTML = `<span>${t('decreeSeal1')}</span><span>${t('decreeSeal2')}</span>`;
  els.decreeAccusedVal.textContent = record.verdict.accusedDisplay;
  els.decreeCategoryVal.textContent = record.verdict.primaryCategoryDisplay;
  els.decreeSecondaryVal.textContent = record.verdict.secondaryDisplay;
  els.decreeConfidenceVal.textContent = record.verdict.confidenceDisplay;
  els.decreeQuote.textContent = `“${record.complaint}”`;
  els.decreeNarakaTitle.textContent = record.verdict.narakaTitle;
  els.decreeNarakaSub.textContent = record.verdict.narakaSubtitle;

  els.decreeSections.innerHTML = '';
  for (const sec of record.verdict.sections) {
    const block = document.createElement('div');
    block.className = 'decree-block';
    const h4 = document.createElement('h4');
    h4.textContent = sec.heading;
    const p = document.createElement('p');
    p.textContent = sec.body;
    block.append(h4, p);
    els.decreeSections.appendChild(block);
  }

  els.decreeTags.innerHTML = '';
  for (const tag of record.verdict.tags || []) {
    const span = document.createElement('span');
    span.className = 'decree-tag';
    span.textContent = tag;
    els.decreeTags.appendChild(span);
  }

  els.decreeToast.textContent = '';
}

function renderArchives() {
  const list = loadArchives();
  els.archiveList.innerHTML = '';

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'archive-empty';
    empty.textContent = t('archEmpty');
    els.archiveList.appendChild(empty);
    return;
  }

  for (const rec of list) {
    const row = document.createElement('div');
    row.className = 'archive-row';

    const info = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'archive-meta';
    meta.textContent = `${rec.caseId} • ${formatDateLocalized(rec.timestamp, state.lang)}`;

    const summary = document.createElement('p');
    summary.className = 'archive-summary';
    summary.textContent = `“${truncate(rec.complaint, 115)}”`;

    const naraka = document.createElement('div');
    naraka.className = 'archive-naraka';
    naraka.textContent = `${rec.verdict.accusedDisplay} — ${rec.verdict.narakaTitle}`;

    info.append(meta, summary, naraka);

    const actions = document.createElement('div');
    actions.className = 'archive-actions';

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn btn-secondary';
    openBtn.textContent = t('btnOpenArchive');
    openBtn.addEventListener('click', () => {
      state.activeRecord = rec;
      renderDecree(rec);
      setCourtView('decree');
      document.getElementById('court').scrollIntoView({ behavior: 'smooth' });
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-ghost';
    delBtn.textContent = t('btnDeleteArchive');
    delBtn.addEventListener('click', () => {
      deleteArchiveRecord(rec.caseId);
      renderArchives();
    });

    actions.append(openBtn, delBtn);
    row.append(info, actions);
    els.archiveList.appendChild(row);
  }
}

async function handlePetitionSubmit(e) {
  e.preventDefault();
  const complaint = els.complaintInput.value.trim();
  const accused = els.accusedInput.value.trim();

  if (!complaint) {
    els.formError.textContent = t('errEmpty');
    els.complaintInput.focus();
    return;
  }
  if (complaint.length < 5) {
    els.formError.textContent = t('errTooShort');
    els.complaintInput.focus();
    return;
  }

  els.formError.textContent = '';
  els.processingTitle.textContent = t('procTitle');
  els.processingSub.textContent = t('procSub');
  setCourtView('processing');
  state.audio.playTick();

  const detectedLang = detectInputLanguage(complaint);
  els.lexiconStatus.textContent = t('lexiconLoading');

  // Lazy-load only required vocabulary bundles on demand
  const [{ entries, roles, loadedCount }] = await Promise.all([
    vocabularyLoader.loadForInput(detectedLang),
    new Promise((resolve) => setTimeout(resolve, 650))
  ]);

  els.lexiconStatus.textContent = t('lexiconReady').replace('{count}', String(loadedCount));

  // Core Contextual NLP Pipeline
  const matches = recognizeExpressions(complaint, entries);
  const context = analyzeContext(complaint, accused, matches, roles);
  const classification = classifyWrongdoing(context);
  const mapping = mapToNaraka(classification, context);

  // Optional future AI proxy hook (always null unless user configures own proxy)
  if (OptionalAIAdapter.isConfigured()) {
    await OptionalAIAdapter.enhanceAnalysis({ complaint, accused, lang: state.lang });
  }

  const caseId = generateCaseId();
  const verdict = generateVerdict(caseId, context, classification, mapping, state.lang);

  const record = {
    caseId,
    timestamp: new Date().toISOString(),
    lang: state.lang,
    complaint,
    accused,
    verdict
  };

  // Save clean serializable copy to localStorage
  saveToArchive(record);

  // Keep in-memory analysis so switching language re-renders verdict natively
  record._analysis = { context, classification, mapping };
  state.activeRecord = record;

  renderDecree(record);
  renderArchives();
  setCourtView('decree');
  state.audio.playVerdictSeal();
}

function bindEvents() {
  // Language Switcher
  els.langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next && next !== state.lang) {
        state.lang = next;
        saveLanguage(next);
        state.audio.playTick();
        applyTranslations();
      }
    });
  });

  // Sound Toggle (OFF by default)
  els.soundToggle.addEventListener('click', () => {
    const on = state.audio.toggle();
    els.soundToggle.setAttribute('aria-pressed', String(on));
    els.soundToggle.title = on ? 'Sound ON' : 'Sound OFF';
    els.soundIconOff.classList.toggle('hidden', on);
    els.soundIconOn.classList.toggle('hidden', !on);
  });

  // Mobile Drawer
  const toggleDrawer = (open) => {
    els.mobileDrawer.classList.toggle('open', open);
    els.mobileMenuBtn.setAttribute('aria-expanded', String(open));
  };
  els.mobileMenuBtn.addEventListener('click', () => toggleDrawer(true));
  els.closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
  els.drawerLinks.forEach((lnk) => lnk.addEventListener('click', () => toggleDrawer(false)));

  // Character counter & lazy pre-warm when user focuses textarea
  els.complaintInput.addEventListener('input', () => {
    els.charCount.textContent = `${els.complaintInput.value.length} / 800`;
    if (els.formError.textContent) els.formError.textContent = '';
  });

  let prewarmed = false;
  els.complaintInput.addEventListener('focus', () => {
    if (!prewarmed) {
      prewarmed = true;
      vocabularyLoader.loadForInput(state.lang).then(({ loadedCount }) => {
        if (loadedCount > 0) {
          els.lexiconStatus.textContent = t('lexiconReady').replace('{count}', String(loadedCount));
        }
      });
    }
  });

  // Form submit
  els.complaintForm.addEventListener('submit', handlePetitionSubmit);

  // Decree actions
  els.newPetitionBtn.addEventListener('click', () => {
    els.complaintForm.reset();
    els.charCount.textContent = '0 / 800';
    els.formError.textContent = '';
    setCourtView('form');
    els.complaintInput.focus();
  });

  els.copyVerdictBtn.addEventListener('click', async () => {
    if (!state.activeRecord) return;
    const text = formatVerdictPlainText(
      state.activeRecord,
      t('decreeCourtHeader'),
      t('decreeFooterNote')
    );
    try {
      await navigator.clipboard.writeText(text);
      els.decreeToast.textContent = t('toastCopied');
    } catch {
      els.decreeToast.textContent = t('toastCopyFailed');
    }
  });

  els.downloadPngBtn.addEventListener('click', () => {
    if (!state.activeRecord) return;
    exportDecreeAsPng(state.activeRecord, {
      courtHeader: t('decreeCourtHeader'),
      sealLine1: t('decreeSeal1'),
      sealLine2: t('decreeSeal2'),
      accusedLabel: t('decreeAccusedLabel'),
      categoryLabel: t('decreeCategoryLabel'),
      narakaLabel: t('decreeNarakaLabel'),
      footerNote: t('decreeFooterNote')
    });
    els.decreeToast.textContent = t('toastPngSaved');
  });

  // Two-step Clear Archives confirmation
  els.clearArchivesBtn.addEventListener('click', () => {
    if (!state.clearArmed) {
      state.clearArmed = true;
      els.clearArchivesBtn.textContent = t('btnClearConfirm');
      setTimeout(() => {
        state.clearArmed = false;
        els.clearArchivesBtn.textContent = t('btnClearArchives');
      }, 4000);
      return;
    }
    state.clearArmed = false;
    clearAllArchives();
    els.clearArchivesBtn.textContent = t('btnClearArchives');
    renderArchives();
  });
}

// Initialize
bindEvents();
applyTranslations();
