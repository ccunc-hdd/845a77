const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createTextVNode, createCommentVNode, Fragment, renderList, createVNode, withCtx, withKeys, withModifiers, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bp-page",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "bp-head" };
const _hoisted_3 = { class: "bp-head-id" };
const _hoisted_4 = { class: "bp-sub" };
const _hoisted_5 = {
  key: 0,
  class: "bp-head-meta"
};
const _hoisted_6 = { class: "bp-mono" };
const _hoisted_7 = {
  class: "bp-gates",
  role: "group",
  "aria-label": "结构校验"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "bp-gate-name" };
const _hoisted_10 = { class: "bp-gate-val" };
const _hoisted_11 = {
  key: 0,
  class: "bp-gate bp-gate--idle"
};
const _hoisted_12 = { class: "bp-head-ops" };
const _hoisted_13 = {
  key: 0,
  class: "bp-hint"
};
const _hoisted_14 = { class: "bp-body" };
const _hoisted_15 = {
  class: "bp-col bp-col--paper",
  "aria-label": "试卷列表"
};
const _hoisted_16 = { class: "bp-col-head" };
const _hoisted_17 = { class: "bp-col-count" };
const _hoisted_18 = { class: "bp-filters" };
const _hoisted_19 = {
  key: 0,
  class: "bp-skeleton"
};
const _hoisted_20 = {
  key: 1,
  class: "bp-state bp-state--error"
};
const _hoisted_21 = {
  key: 2,
  class: "bp-empty"
};
const _hoisted_22 = {
  key: 3,
  class: "bp-cards"
};
const _hoisted_23 = ["aria-selected", "onClick"];
const _hoisted_24 = { class: "bp-card-top" };
const _hoisted_25 = ["title"];
const _hoisted_26 = { class: "bp-card-meta" };
const _hoisted_27 = { class: "bp-mono" };
const _hoisted_28 = { class: "bp-card-foot" };
const _hoisted_29 = { class: "bp-col-foot" };
const _hoisted_30 = {
  key: 1,
  class: "bp-foot-hint"
};
const _hoisted_31 = {
  class: "bp-col bp-col--part",
  "aria-label": "试卷大题目录"
};
const _hoisted_32 = { class: "bp-col-head" };
const _hoisted_33 = { class: "bp-col-count" };
const _hoisted_34 = { class: "bp-sum-diff" };
const _hoisted_35 = ["disabled"];
const _hoisted_36 = {
  key: 0,
  class: "bp-empty"
};
const _hoisted_37 = {
  key: 1,
  class: "bp-skeleton"
};
const _hoisted_38 = {
  key: 2,
  class: "bp-state bp-state--error"
};
const _hoisted_39 = {
  key: 3,
  class: "bp-empty"
};
const _hoisted_40 = {
  key: 4,
  class: "bp-cards bp-cards--part"
};
const _hoisted_41 = ["aria-selected", "onClick", "onDragstart", "onDragover", "onDrop"];
const _hoisted_42 = { class: "bp-card-main" };
const _hoisted_43 = { class: "bp-card-top" };
const _hoisted_44 = { class: "bp-partno" };
const _hoisted_45 = ["title"];
const _hoisted_46 = { class: "bp-tag bp-tag--type" };
const _hoisted_47 = { class: "bp-time" };
const _hoisted_48 = ["onClick"];
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "bp-guide-ops" };
const _hoisted_51 = ["disabled", "onClick"];
const _hoisted_52 = { class: "bp-col-foot" };
const _hoisted_53 = {
  key: 1,
  class: "bp-foot-hint"
};
const _hoisted_54 = {
  class: "bp-col bp-col--item",
  "aria-label": "本大题试题"
};
const _hoisted_55 = { class: "bp-col-head bp-col-head--item" };
const _hoisted_56 = { class: "bp-item-id" };
const _hoisted_57 = ["title"];
const _hoisted_58 = { class: "bp-toolbar" };
const _hoisted_59 = ["disabled"];
const _hoisted_60 = ["disabled"];
const _hoisted_61 = ["disabled"];
const _hoisted_62 = { class: "bp-col-body" };
const _hoisted_63 = {
  key: 0,
  class: "bp-empty"
};
const _hoisted_64 = {
  key: 1,
  class: "bp-skeleton"
};
const _hoisted_65 = {
  key: 2,
  class: "bp-state bp-state--error"
};
const _hoisted_66 = {
  key: 3,
  class: "bp-empty"
};
const _hoisted_67 = {
  key: 4,
  class: "bp-table"
};
const _hoisted_68 = ["onClick", "onDragstart", "onDragover", "onDrop"];
const _hoisted_69 = { class: "bp-td-no" };
const _hoisted_70 = { class: "bp-td-title" };
const _hoisted_71 = ["title"];
const _hoisted_72 = { class: "bp-item-sub" };
const _hoisted_73 = {
  key: 0,
  class: "bp-dup"
};
const _hoisted_74 = { class: "bp-td-src" };
const _hoisted_75 = {
  key: 0,
  class: "bp-mono bp-rule-no"
};
const _hoisted_76 = ["onClick"];
const _hoisted_77 = { class: "bp-col-foot" };
const _hoisted_78 = {
  key: 1,
  class: "bp-foot-hint"
};
const _hoisted_79 = { class: "bp-picker-bar" };
const _hoisted_80 = { class: "bp-picker-body" };
const _hoisted_81 = {
  key: 0,
  class: "bp-skeleton"
};
const _hoisted_82 = {
  key: 1,
  class: "bp-state bp-state--error"
};
const _hoisted_83 = {
  key: 2,
  class: "bp-empty"
};
const _hoisted_84 = {
  key: 3,
  class: "bp-table bp-table--picker"
};
const _hoisted_85 = ["onClick"];
const _hoisted_86 = { class: "bp-td-pick" };
const _hoisted_87 = ["checked", "disabled", "onClick"];
const _hoisted_88 = { class: "bp-td-no" };
const _hoisted_89 = { class: "bp-td-title" };
const _hoisted_90 = ["title"];
const _hoisted_91 = {
  key: 0,
  class: "bp-dup"
};
const _hoisted_92 = { class: "bp-picker-foot" };
const _hoisted_93 = { class: "bp-pick-count" };
const _hoisted_94 = {
  key: 1,
  class: "bp-result"
};
const _hoisted_95 = {
  key: 0,
  class: "bp-skeleton"
};
const _hoisted_96 = {
  key: 1,
  class: "bp-state bp-state--error"
};
const _hoisted_97 = {
  key: 2,
  class: "bp-empty"
};
const _hoisted_98 = { class: "bp-rule-form" };
const _hoisted_99 = { class: "bp-field" };
const _hoisted_100 = { class: "bp-field" };
const _hoisted_101 = {
  key: 0,
  class: "bp-rule-meta"
};
const _hoisted_102 = { class: "bp-rule-metrics" };
const _hoisted_103 = { class: "bp-metric-num" };
const _hoisted_104 = { class: "bp-metric-sub" };
const _hoisted_105 = { class: "bp-metric" };
const _hoisted_106 = { class: "bp-metric-num" };
const _hoisted_107 = { class: "bp-metric-sub" };
const _hoisted_108 = { class: "bp-metric-num" };
const _hoisted_109 = { class: "bp-metric-sub" };
const _hoisted_110 = {
  key: 1,
  class: "bp-warn"
};
const _hoisted_111 = {
  key: 2,
  class: "bp-table bp-table--preview"
};
const _hoisted_112 = { class: "bp-td-no" };
const _hoisted_113 = { class: "bp-td-title" };
const _hoisted_114 = ["title"];
const _hoisted_115 = {
  key: 3,
  class: "bp-result"
};
const _hoisted_116 = {
  key: 0,
  class: "bp-skeleton"
};
const _hoisted_117 = {
  key: 1,
  class: "bp-state bp-state--error"
};
const _hoisted_118 = {
  key: 2,
  class: "bp-checks"
};
const _hoisted_119 = { class: "bp-check-main" };
const _hoisted_120 = { class: "bp-check-name" };
const _hoisted_121 = { class: "bp-check-flag" };
const _hoisted_122 = { class: "bp-check-nums" };
const _hoisted_123 = ["onClick"];
const _hoisted_124 = {
  key: 3,
  class: "bp-result"
};
const _hoisted_125 = {
  key: 4,
  class: "bp-hint bp-hint--modal"
};
const SOURCE_HAND = '383932110811041792';
const SOURCE_RULE = '383932110815236096';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const appId = (() => {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const PAGE = { paper: 8, part: 10, item: 20, picker: 8 };
const TYPE_OPTIONS = ['单选', '多选', '判断', '简答'];
const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const inflight = new Map();
const callOnce = (code, body) => {
  const key = code + '|' + JSON.stringify(body || {});
  if (inflight.has(key)) return inflight.get(key)
  const pending = callService(code, body).finally(() => inflight.delete(key));
  inflight.set(key, pending);
  return pending
};
const unwrap = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = unwrap(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const totalOf = (res) => {
  const d = unwrap(res);
  if (d && typeof d.total === 'number') return d.total
  if (d && d.data && typeof d.data.total === 'number') return d.data.total
  return rowsOf(res).length
};
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const num = (v) => {
  const n = Number(v || 0);
  if (!Number.isFinite(n)) return '0'
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
};
const signed = (v) => {
  const n = Number(v || 0);
  if (Math.abs(n) < 0.05) return '0'
  return (n > 0 ? '+' : '') + num(n)
};
const nowText = () => {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
};

const papers = ref([]);
const paperPage = ref(1);
const paperTotal = ref(0);
const paperKeyword = ref('');
const paperState = ref('');
const paperListState = ref('loading');
const paperError = ref('');
const paperSeq = ref(0);
const paperId = ref('');
const paperHead = ref({});
const headState = ref('idle');
const hint = ref('');
const refreshing = ref(false);

const parts = ref([]);
const partPage = ref(1);
const partTotal = ref(0);
const partListState = ref('idle');
const partError = ref('');
const partSeq = ref(0);
const partId = ref('');
const guideEditing = ref('');
const guideDraft = ref('');
const savingGuide = ref(false);

const items = ref([]);
const itemPage = ref(1);
const itemTotal = ref(0);
const itemListState = ref('idle');
const itemError = ref('');
const itemSeq = ref(0);
const itemId = ref('');

const checks = ref([]);
const checkState = ref('idle');

const dragPartFrom = ref(-1);
const dragPartOver = ref(-1);
const dragItemFrom = ref(-1);
const dragItemOver = ref(-1);

const pickerOpen = ref(false);
const pickerRows = ref([]);
const pickerPage = ref(1);
const pickerTotal = ref(0);
const pickerKeyword = ref('');
const pickerType = ref('');
const pickerState = ref('loading');
const pickerError = ref('');
const pickerBusy = ref(false);
const pickerResult = ref('');
const pickedIds = ref([]);
const pickMap = reactive({});
const pickerSeq = ref(0);

const ruleOpen = ref(false);
const ruleRows = ref([]);
const ruleState = ref('loading');
const ruleError = ref('');
const ruleId = ref('');
const ruleDraw = ref(1);
const ruleLoading = ref(false);
const ruleBusy = ref(false);
const ruleResult = ref('');
const previewRows = ref([]);
const previewHit = ref(0);
const previewInc = ref(0);
const previewSum = ref(0);
const previewDiff = ref(0);

const saveOpen = ref(false);
const saveState = ref('ready');
const saveError = ref('');
const saveBusy = ref(false);
const saveResult = ref('');

const formOpen = ref(false);
const formTable = ref('lc_shijuan_dati_safe_exam');
const formId = ref('');
const formMode = ref('view');
const formPreset = ref({});
const formTitle = ref('');

const selectedPaper = computed(() => papers.value.find((r) => r.id === paperId.value) || null);
const selectedPart = computed(() => parts.value.find((r) => r.part_id === partId.value) || null);
const activeRule = computed(() => ruleRows.value.find((r) => r.rule_id === ruleId.value) || null);
const partSum = computed(() => parts.value.reduce((s, r) => s + Number(r.part_score || 0), 0));
const partSumDiff = computed(() => partSum.value - Number((paperHead.value || {}).total_score || 0));
const partSumBad = computed(() => Math.abs(partSumDiff.value) >= 0.05);
const allPass = computed(() => checks.value.length === 3 && checks.value.every((c) => c.pass_flag === '1'));
const headSub = computed(() => {
  const who = selectedPaper.value ? selectedPaper.value.title : '选一张试卷开始编排';
  return '卷 → 大题 → 试题 同屏逐级维护 · ' + who + ' · 回读于 ' + (paperHead.value.updated_at || '--:--')
});
const ruleDisabled = computed(() => {
  if (ruleBusy.value || !activeRule.value) return true
  return previewHit.value < Number(ruleDraw.value || 0)
});
const formPath = computed(() => '/app/' + appId + '/dynamic/' + formTable.value + '/form');

const stateClass = (name) => {
  if (name === '已发布') return 'bp-tag--published'
  if (name === '已停用') return 'bp-tag--stopped'
  return 'bp-tag--draft'
};
const gateText = (ck) => {
  if (ck.pass_flag === '1') return '通过'
  if (ck.check_key === 'score' || ck.check_key === 'quantity') return signed(ck.diff_value)
  return '差 ' + num(ck.diff_value)
};
const dupParts = (row) => {
  const own = selectedPart.value ? String(selectedPart.value.part_no) : '';
  return String(row.dup_part_nos || '')
    .split(',')
    .filter((n) => n && n !== own)
    .join('、')
};
const isOverRow = (row) => {
  const limit = Number(row.part_score || 0);
  const cum = Number(row.cum_score || 0);
  if (limit <= 0) return false
  return cum > limit + 0.049
};

const loadHead = async () => {
  if (!paperId.value) {
    paperHead.value = {};
    return
  }
  headState.value = 'loading';
  try {
    const res = await callOnce('shijuan_chain_paper_head', { paperId: paperId.value });
    paperHead.value = rowsOf(res)[0] || {};
    headState.value = paperHead.value.paper_id ? 'ready' : 'empty';
  } catch (e) {
    headState.value = 'error';
    hint.value = '页头加载失败：' + msgOf(e);
  }
};

const loadChecks = async () => {
  if (!paperId.value) {
    checks.value = [];
    checkState.value = 'idle';
    return
  }
  checkState.value = 'loading';
  try {
    checks.value = rowsOf(await callOnce('shijuan_chain_validate', { paperId: paperId.value }));
    checkState.value = 'ready';
  } catch (e) {
    checkState.value = 'error';
    hint.value = '结构校验取不到：' + msgOf(e);
  }
};

const loadPapers = async (reset) => {
  const seq = ++paperSeq.value;
  if (reset) paperPage.value = 1;
  paperListState.value = 'loading';
  paperError.value = '';
  try {
    const res = await callOnce('shijuan_chain_paper_list', {
      keyword: paperKeyword.value,
      state: paperState.value,
      page: paperPage.value,
      perPage: PAGE.paper
    });
    if (seq !== paperSeq.value) return
    papers.value = rowsOf(res).map((r) => ({ ...r, id: String(r.id) }));
    paperTotal.value = totalOf(res);
    paperListState.value = papers.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== paperSeq.value) return
    paperListState.value = 'error';
    paperError.value = msgOf(e);
  }
};

const loadParts = async () => {
  const seq = ++partSeq.value;
  if (!paperId.value) {
    parts.value = [];
    partTotal.value = 0;
    partListState.value = 'idle';
    return
  }
  partListState.value = 'loading';
  partError.value = '';
  try {
    const res = await callOnce('shijuan_chain_part_list', {
      paperId: paperId.value,
      page: partPage.value,
      perPage: PAGE.part
    });
    if (seq !== partSeq.value) return
    parts.value = rowsOf(res).map((r) => ({
      ...r,
      part_id: String(r.part_id),
      part_score: Number(r.part_score || 0)
    }));
    partTotal.value = totalOf(res);
    partListState.value = parts.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== partSeq.value) return
    partListState.value = 'error';
    partError.value = msgOf(e);
  }
};

const loadItems = async () => {
  const seq = ++itemSeq.value;
  if (!partId.value) {
    items.value = [];
    itemTotal.value = 0;
    itemListState.value = 'idle';
    return
  }
  itemListState.value = 'loading';
  itemError.value = '';
  try {
    const res = await callOnce('shijuan_chain_items', {
      paperId: paperId.value,
      partId: partId.value,
      page: itemPage.value,
      perPage: PAGE.item
    });
    if (seq !== itemSeq.value) return
    items.value = rowsOf(res).map((r) => ({
      ...r,
      item_id: String(r.item_id),
      item_score: Number(r.item_score || 0)
    }));
    itemTotal.value = totalOf(res);
    itemListState.value = items.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== itemSeq.value) return
    itemListState.value = 'error';
    itemError.value = msgOf(e);
  }
};

const selectPaper = async (row, keepPart) => {
  if (!row) return
  paperId.value = String(row.id);
  {
    partId.value = '';
    itemId.value = '';
    parts.value = [];
    items.value = [];
    partListState.value = 'loading';
    itemListState.value = 'idle';
  }
  hint.value = '';
  await Promise.all([loadHead(), loadChecks(), loadParts()]);
  const first = parts.value[0];
  if (first) await selectPart(first);
};

const selectPart = async (row) => {
  if (!row) return
  partId.value = String(row.part_id);
  itemId.value = '';
  items.value = [];
  itemPage.value = 1;
  itemListState.value = 'loading';
  guideEditing.value = '';
  await loadItems();
  if (items.value[0]) itemId.value = items.value[0].item_id;
};

const selectItem = (row) => {
  itemId.value = String(row.item_id);
};

const onPaperPage = (p) => {
  paperPage.value = p;
  loadPapers();
};
const onPartPage = async (p) => {
  partPage.value = p;
  await loadParts();
  if (parts.value[0]) await selectPart(parts.value[0]);
};
const onItemPage = (p) => {
  itemPage.value = p;
  loadItems();
};
const reloadPapers = () => {
  loadPapers(true);
};
const clearPaperFilter = () => {
  paperKeyword.value = '';
  paperState.value = '';
  loadPapers(true);
};

const moveCursor = (which, step) => {
  const list = which === 'paper' ? papers.value : parts.value;
  const key = which === 'paper' ? 'id' : 'part_id';
  const current = which === 'paper' ? paperId.value : partId.value;
  if (!list.length) return
  let idx = list.findIndex((r) => String(r[key]) === String(current));
  if (idx < 0) idx = 0;
  const next = Math.max(0, Math.min(list.length - 1, idx + step));
  if (next === idx) return
  if (which === 'paper') selectPaper(list[next]);
  else selectPart(list[next]);
};

const refreshAll = async () => {
  if (!paperId.value) {
    await loadPapers(true);
    return
  }
  refreshing.value = true;
  hint.value = '';
  try {
    const keepPart = partId.value;
    const keepItem = itemId.value;
    await Promise.all([loadHead(), loadChecks(), loadParts()]);
    if (keepPart && parts.value.some((r) => r.part_id === keepPart)) {
      partId.value = keepPart;
      await loadItems();
      if (keepItem && items.value.some((r) => r.item_id === keepItem)) itemId.value = keepItem;
    } else if (parts.value[0]) {
      await selectPart(parts.value[0]);
    }
    hint.value = '已回读 · ' + nowText();
  } finally {
    refreshing.value = false;
  }
};

const savePartScore = async (row) => {
  try {
    await callService('shijuan_chain_part_field', {
      partId: row.part_id,
      partScore: Number(row.part_score || 0)
    });
    await Promise.all([loadParts(), loadChecks(), loadHead()]);
    if (partId.value) await loadItems();
    hint.value = '大题「' + row.title + '」分值已写库并回读';
  } catch (e) {
    hint.value = '分值写入失败：' + msgOf(e);
    await loadParts();
  }
};

const toggleGuide = (row) => {
  if (guideEditing.value === row.part_id) {
    guideEditing.value = '';
    return
  }
  guideEditing.value = row.part_id;
  guideDraft.value = row.guide_text || '';
};

const saveGuide = async (row) => {
  savingGuide.value = true;
  try {
    await callService('shijuan_chain_part_field', { partId: row.part_id, guideText: guideDraft.value });
    guideEditing.value = '';
    await Promise.all([loadParts(), loadChecks()]);
    hint.value = '大题说明已写库并回读';
  } catch (e) {
    hint.value = '说明写入失败：' + msgOf(e);
  } finally {
    savingGuide.value = false;
  }
};

const saveItemScore = async (row) => {
  try {
    await callService('shijuan_chain_item_update', {
      itemId: row.item_id,
      itemScore: Number(row.item_score || 0)
    });
    await Promise.all([loadItems(), loadParts(), loadChecks()]);
    hint.value = '试题分值已写库 · 分值和 ' + num(selectedPart.value ? selectedPart.value.score_sum : 0);
  } catch (e) {
    hint.value = '分值写入失败：' + msgOf(e);
    await loadItems();
  }
};

const saveItemRequired = async (row) => {
  try {
    await callService('shijuan_chain_item_update', {
      itemId: row.item_id,
      requiredFlag: String(row.required_flag)
    });
    await Promise.all([loadItems(), loadChecks()]);
    hint.value = '必答标记已写库';
  } catch (e) {
    hint.value = '必答写入失败：' + msgOf(e);
    await loadItems();
  }
};

const onPartDragStart = (idx, ev) => {
  dragPartFrom.value = idx;
  if (ev && ev.dataTransfer) ev.dataTransfer.effectAllowed = 'move';
};
const onPartDragEnd = () => {
  dragPartFrom.value = -1;
  dragPartOver.value = -1;
};
const onPartDrop = async (idx) => {
  const from = dragPartFrom.value;
  onPartDragEnd();
  if (from < 0 || from === idx) return
  const list = parts.value.slice();
  const moved = list.splice(from, 1)[0];
  list.splice(idx, 0, moved);
  const snapshot = parts.value.slice();
  parts.value = list;
  try {
    for (let i = 0; i < list.length; i += 1) {
      const want = (partPage.value - 1) * PAGE.part + i + 1;
      if (Number(list[i].part_no) !== want) {
        await callService('shijuan_chain_part_reorder', { partId: list[i].part_id, partNo: want });
      }
    }
    await loadParts();
    hint.value = '大题顺序已写库（第 ' + (idx + 1) + ' 位）';
  } catch (e) {
    parts.value = snapshot;
    hint.value = '大题序号写入失败，已回滚：' + msgOf(e);
    await loadParts();
  }
};

const onItemDragStart = (idx, ev) => {
  dragItemFrom.value = idx;
  if (ev && ev.dataTransfer) ev.dataTransfer.effectAllowed = 'move';
};
const onItemDragEnd = () => {
  dragItemFrom.value = -1;
  dragItemOver.value = -1;
};
const onItemDrop = async (idx) => {
  const from = dragItemFrom.value;
  onItemDragEnd();
  if (from < 0 || from === idx) return
  const list = items.value.slice();
  const moved = list.splice(from, 1)[0];
  list.splice(idx, 0, moved);
  const snapshot = items.value.slice();
  items.value = list;
  try {
    for (let i = 0; i < list.length; i += 1) {
      const want = (itemPage.value - 1) * PAGE.item + i + 1;
      if (Number(list[i].order_no) !== want) {
        await callService('shijuan_chain_item_update', { itemId: list[i].item_id, orderNo: want });
      }
    }
    await Promise.all([loadItems(), loadParts()]);
    hint.value = '试题序号已写库（第 ' + (idx + 1) + ' 位）';
  } catch (e) {
    items.value = snapshot;
    hint.value = '试题序号写入失败，已回滚：' + msgOf(e);
    await loadItems();
  }
};

const openPicker = async () => {
  pickerOpen.value = true;
  pickerResult.value = '';
  pickedIds.value = [];
  Object.keys(pickMap).forEach((k) => { delete pickMap[k]; });
  pickerKeyword.value = '';
  pickerType.value = selectedPart.value && selectedPart.value.type_name && selectedPart.value.type_name !== '未设题型'
    ? selectedPart.value.type_name
    : '';
  await loadPicker(1);
};

const loadPicker = async (page) => {
  const seq = ++pickerSeq.value;
  pickerPage.value = page || pickerPage.value;
  pickerState.value = 'loading';
  pickerError.value = '';
  try {
    const res = await callOnce('shijuan_chain_shiti_picker', {
      paperId: paperId.value,
      questionType: pickerType.value,
      keyword: pickerKeyword.value,
      page: pickerPage.value,
      perPage: PAGE.picker
    });
    if (seq !== pickerSeq.value) return
    pickerRows.value = rowsOf(res).map((r) => ({ ...r, shiti_id: String(r.shiti_id) }));
    pickerTotal.value = totalOf(res);
    pickerState.value = pickerRows.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== pickerSeq.value) return
    pickerState.value = 'error';
    pickerError.value = msgOf(e);
  }
};

const togglePick = (row) => {
  if (row.used_part_no) {
    ElMessage.warning('该题已在第 ' + row.used_part_no + ' 大题');
    return
  }
  const id = String(row.shiti_id);
  if (pickMap[id]) {
    delete pickMap[id];
    pickedIds.value = pickedIds.value.filter((x) => x !== id);
  } else {
    pickMap[id] = true;
    pickedIds.value = pickedIds.value.concat([id]);
  }
};

const createItem = async (payload) => {
  const res = await request({ url: '/lowCode/data/lc_dati_shiti_safe_exam', method: 'post', data: payload });
  if (res && res.code && res.code !== 200) throw new Error(res.msg || '建行失败')
  const data = unwrap(res);
  return data && data.id ? String(data.id) : String(data || '')
};

const bindRelation = async (mainTable, mainId, fieldName, relateTable, relateId) => {
  const res = await request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: {
      mainTable: mainTable,
      mainId: String(mainId),
      fieldName: fieldName,
      relateTable: relateTable,
      relateIds: [String(relateId)]
    }
  });
  if (res && res.code && res.code !== 200) throw new Error(res.msg || '绑定失败')
  return res
};

const nextOrderNo = () => items.value.reduce((m, r) => Math.max(m, Number(r.order_no || 0)), 0) + 1;

const confirmPick = async () => {
  if (!pickedIds.value.length || !partId.value) return
  pickerBusy.value = true;
  pickerResult.value = '';
  let ok = 0;
  const skipped = [];
  try {
    for (const shitiId of pickedIds.value) {
      const row = pickerRows.value.find((r) => r.shiti_id === shitiId);
      let dup = [];
      try {
        dup = rowsOf(await callService('shijuan_chain_item_dupcheck', {
          paperId: paperId.value,
          shitiId: shitiId,
          partId: partId.value
        }));
      } catch (e) {
        dup = [];
      }
      if (dup.length) {
        skipped.push({ title: row ? row.title : shitiId, part: dup[0].part_no });
        continue
      }
      const payload = {
        title: row ? row.title : '试题 ' + shitiId,
        item_score: 1,
        order_no: nextOrderNo() + ok,
        required_flag: '1',
        source_type: SOURCE_HAND,
        del_flag: '0'
      };
      const newId = await createItem(payload);
      if (!newId) throw new Error('建行未返回 id')
      await bindRelation('lc_shijuan_dati_safe_exam', partId.value, 'items', 'lc_dati_shiti_safe_exam', newId);
      await bindRelation('lc_dati_shiti_safe_exam', newId, 'shiti_id', 'lc_shiti_safe_exam', shitiId);
      ok += 1;
    }
    await Promise.all([loadItems(), loadParts(), loadChecks()]);
    const dupText = skipped.length
      ? '；跳过 ' + skipped.length + ' 题（已在第 ' + skipped.map((s) => s.part).join('、') + ' 大题）'
      : '';
    pickerResult.value = '成功加题 ' + ok + ' 道' + dupText;
    if (skipped.length) ElMessage.warning('已在第 ' + skipped[0].part + ' 大题，已跳过 ' + skipped.length + ' 题');
    pickedIds.value = [];
    Object.keys(pickMap).forEach((k) => { delete pickMap[k]; });
    await loadPicker(pickerPage.value);
  } catch (e) {
    pickerResult.value = '加题中断：' + msgOf(e);
  } finally {
    pickerBusy.value = false;
  }
};

const openRules = async () => {
  ruleOpen.value = true;
  ruleResult.value = '';
  ruleState.value = 'loading';
  previewRows.value = [];
  previewHit.value = 0;
  previewInc.value = 0;
  previewSum.value = 0;
  previewDiff.value = 0;
  try {
    ruleRows.value = rowsOf(await callService('shijuan_chain_rule_options', {
      paperId: paperId.value,
      partId: partId.value
    }));
    ruleState.value = ruleRows.value.length ? 'ready' : 'empty';
    if (ruleRows.value.length) {
      ruleId.value = ruleRows.value[0].rule_id;
      ruleDraw.value = Number(ruleRows.value[0].draw_count || 1);
      await loadRulePreview();
    }
  } catch (e) {
    ruleState.value = 'error';
    ruleError.value = msgOf(e);
  }
};

const loadRulePreview = async () => {
  if (!ruleId.value) return
  ruleLoading.value = true;
  try {
    const res = await callOnce('shijuan_chain_rule_candidates', {
      ruleId: ruleId.value,
      partId: partId.value,
      paperId: paperId.value,
      page: 1,
      perPage: 200
    });
    const all = rowsOf(res);
    const want = Number(ruleDraw.value || 0);
    previewRows.value = all.slice(0, Math.max(0, want));
    previewHit.value = previewRows.value.length;
    const each = Number(activeRule.value ? activeRule.value.item_score : 0);
    previewInc.value = previewHit.value * each;
    previewSum.value = Number(selectedPart.value ? selectedPart.value.score_sum : 0) + previewInc.value;
    previewDiff.value = previewSum.value - Number(selectedPart.value ? selectedPart.value.part_score : 0);
  } catch (e) {
    ruleResult.value = '预览失败：' + msgOf(e);
  } finally {
    ruleLoading.value = false;
  }
};

const confirmRule = async () => {
  if (ruleDisabled.value) return
  ruleBusy.value = true;
  ruleResult.value = '';
  let ok = 0;
  try {
    const each = Number(activeRule.value ? activeRule.value.item_score : 0);
    for (const row of previewRows.value) {
      const payload = {
        title: row.title,
        item_score: each,
        order_no: nextOrderNo() + ok,
        required_flag: '1',
        source_type: SOURCE_RULE,
        del_flag: '0'
      };
      const newId = await createItem(payload);
      if (!newId) throw new Error('建行未返回 id')
      await bindRelation('lc_shijuan_dati_safe_exam', partId.value, 'items', 'lc_dati_shiti_safe_exam', newId);
      await bindRelation('lc_dati_shiti_safe_exam', newId, 'shiti_id', 'lc_shiti_safe_exam', row.shiti_id);
      await bindRelation('lc_dati_shiti_safe_exam', newId, 'rule_ref', 'lc_chouti_guize_safe_exam', ruleId.value);
      ok += 1;
    }
    await Promise.all([loadItems(), loadParts(), loadChecks()]);
    ruleResult.value = '已按规则生成 ' + ok + ' 行，分值和 ' + num(selectedPart.value ? selectedPart.value.score_sum : 0);
    ElMessage.success('规则生成完成：' + ok + ' 行');
  } catch (e) {
    ruleResult.value = '生成中断：' + msgOf(e);
  } finally {
    ruleBusy.value = false;
  }
};

const openSave = async (checkKey) => {
  saveOpen.value = true;
  saveResult.value = '';
  saveState.value = 'loading';
  await loadChecks();
  saveState.value = checkState.value === 'error' ? 'error' : 'ready';
  saveError.value = checkState.value === 'error' ? '结构校验取不到，请稍后重试' : '';
  if (checkKey) {
    const ck = checks.value.find((c) => c.check_key === checkKey);
    if (ck && ck.pass_flag !== '1') locateCheck(ck, true);
  }
};

const locateCheck = async (ck, keepModal) => {
  if (ck.part_id) {
    let row = parts.value.find((r) => r.part_id === String(ck.part_id));
    if (!row) {
      partPage.value = 1;
      await loadParts();
      row = parts.value.find((r) => r.part_id === String(ck.part_id));
    }
    if (row) await selectPart(row);
    if (ck.item_id) itemId.value = String(ck.item_id);
    hint.value = '已定位到第 2 栏大题「' + (row ? row.title : ck.part_id) + '」';
  } else if (ck.check_key === 'score') {
    hint.value = '分值和与总分的差额：' + signed(ck.diff_value) + '，先调大题分值或题量';
  } else {
    hint.value = '本卷存在重复试题，已在第 3 栏标「重复」';
  }
  if (!keepModal) saveOpen.value = false;
};

const confirmSave = async () => {
  if (!allPass.value) return
  saveBusy.value = true;
  try {
    await callService('shijuan_chain_sync_part', { paperId: paperId.value });
    await callService('shijuan_chain_sync_paper', { paperId: paperId.value });
    await Promise.all([loadHead(), loadChecks(), loadParts()]);
    if (partId.value) await loadItems();
    saveResult.value = '已回写：总分 ' + num(paperHead.value.total_score) + '，题量已按实际行数对齐';
    ElMessage.success('结构已保存并回读');
  } catch (e) {
    saveResult.value = '回写失败：' + msgOf(e);
  } finally {
    saveBusy.value = false;
  }
};

const openForm = (table, id, mode, preset) => {
  formTable.value = table;
  formId.value = id || '';
  formMode.value = mode || 'view';
  formPreset.value = preset || {};
  formTitle.value = table === 'lc_shijuan_safe_exam'
    ? '试卷表单'
    : table === 'lc_shijuan_dati_safe_exam'
      ? (mode === 'add' ? '新建大题' : '大题表单')
      : '试题表单';
  formOpen.value = true;
};

const onFormSaved = async () => {
  formOpen.value = false;
  await Promise.all([loadHead(), loadChecks(), loadParts()]);
  if (partId.value) await loadItems();
  hint.value = '表单已保存，列表已回读';
};

onMounted(async () => {
  const q = new URLSearchParams(location.search || '');
  const wantPaper = String(q.get('paperId') || '');
  const wantPart = String(q.get('partId') || '');
  await loadPapers(true);
  let target = papers.value.find((r) => r.id === wantPaper);
  if (wantPaper && !target) {
    try {
      const head = rowsOf(await callService('shijuan_chain_paper_head', { paperId: wantPaper }))[0];
      if (head && head.paper_id) {
        paperKeyword.value = head.paper_no || head.title;
        await loadPapers(true);
        target = papers.value.find((r) => r.id === wantPaper);
        if (!target) {
          papers.value = [{
            id: String(head.paper_id),
            title: head.title,
            paper_no: head.paper_no,
            state_name: head.state_name,
            work_name: head.work_name,
            total_score: head.total_score,
            part_count: head.part_count,
            item_count: head.item_count
          }].concat(papers.value);
          paperTotal.value = Math.max(paperTotal.value, papers.value.length);
          target = papers.value[0];
        }
      }
    } catch (e) {
      target = null;
    }
  }
  if (!target) target = papers.value[0];
  if (!target) return
  await selectPaper(target);
  if (wantPaper && String(target.id) !== wantPaper) {
    hint.value = '未找到指定试卷，已定位首条';
  }
  if (wantPart && wantPart === partId.value && items.value.length) {
    itemId.value = items.value[0].item_id;
  } else if (wantPart) {
    partPage.value = 1;
    let row = parts.value.find((r) => r.part_id === wantPart);
    if (!row) {
      try {
        const res = await callService('shijuan_chain_part_list', { paperId: paperId.value, page: 1, perPage: 100 });
        const all = rowsOf(res).map((r) => ({ ...r, part_id: String(r.part_id), part_score: Number(r.part_score || 0) }));
        if (all.length) {
          parts.value = all;
          partTotal.value = totalOf(res);
          partListState.value = 'ready';
        }
        row = all.find((r) => r.part_id === wantPart);
      } catch (e) {
        row = null;
      }
    }
    if (row) await selectPart(row);
    else hint.value = '未找到指定大题，已定位本卷首条';
  }
});


return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[43] || (_cache[43] = createElementVNode("h2", { class: "bp-title" }, "试卷结构可视化编排台", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(headSub.value), 1)
      ]),
      (paperHead.value)
        ? (openBlock(), createElementBlock("div", _hoisted_5, [
            createElementVNode("span", _hoisted_6, toDisplayString(paperHead.value.paper_no), 1),
            createElementVNode("span", {
              class: normalizeClass(["bp-tag", stateClass(paperHead.value.state_name)])
            }, toDisplayString(paperHead.value.state_name || '未设状态'), 3),
            createElementVNode("span", null, toDisplayString(paperHead.value.work_name || '未设工种'), 1),
            createElementVNode("span", null, [
              _cache[44] || (_cache[44] = createTextVNode("总分 ", -1)),
              createElementVNode("b", null, toDisplayString(num(paperHead.value.total_score)), 1)
            ]),
            createElementVNode("span", null, [
              _cache[45] || (_cache[45] = createTextVNode("及格 ", -1)),
              createElementVNode("b", null, toDisplayString(num(paperHead.value.pass_score)), 1)
            ]),
            createElementVNode("span", null, toDisplayString(paperHead.value.duration_min) + " 分钟", 1)
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_7, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (ck) => {
          return (openBlock(), createElementBlock("button", {
            key: ck.check_key,
            class: normalizeClass(["bp-gate", ck.pass_flag === '1' ? 'is-ok' : 'is-bad']),
            onClick: $event => (openSave(ck.check_key))
          }, [
            createElementVNode("span", _hoisted_9, toDisplayString(ck.check_name), 1),
            createElementVNode("b", _hoisted_10, toDisplayString(gateText(ck)), 1)
          ], 10, _hoisted_8))
        }), 128)),
        (!checks.value.length)
          ? (openBlock(), createElementBlock("span", _hoisted_11, "校验待取"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_12, [
        createVNode(_component_el_button, {
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[46] || (_cache[46] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          disabled: !paperId.value,
          onClick: _cache[0] || (_cache[0] = $event => (openSave('')))
        }, {
          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
            createTextVNode("保存结构", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          disabled: !paperId.value,
          onClick: _cache[1] || (_cache[1] = $event => (openForm('lc_shijuan_safe_exam', paperId.value, 'view')))
        }, {
          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
            createTextVNode("看卷表单", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]),
    (hint.value)
      ? (openBlock(), createElementBlock("p", _hoisted_13, toDisplayString(hint.value), 1))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_14, [
      createElementVNode("section", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          _cache[49] || (_cache[49] = createElementVNode("span", { class: "bp-col-title" }, "试卷", -1)),
          createElementVNode("span", _hoisted_17, "共 " + toDisplayString(paperTotal.value) + " 张", 1)
        ]),
        createElementVNode("div", _hoisted_18, [
          createVNode(_component_el_input, {
            modelValue: paperKeyword.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((paperKeyword).value = $event)),
            size: "small",
            placeholder: "搜卷名 / 编号",
            clearable: "",
            onChange: reloadPapers,
            onClear: reloadPapers
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: paperState.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((paperState).value = $event)),
            size: "small",
            class: "bp-state-sel",
            onChange: reloadPapers
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: ""
              }),
              createVNode(_component_el_option, {
                label: "草稿",
                value: "草稿"
              }),
              createVNode(_component_el_option, {
                label: "已发布",
                value: "已发布"
              }),
              createVNode(_component_el_option, {
                label: "已停用",
                value: "已停用"
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", {
          class: "bp-col-body",
          tabindex: "0",
          onKeydown: [
            _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveCursor('paper', -1)), ["prevent"]), ["up"])),
            _cache[5] || (_cache[5] = withKeys(withModifiers($event => (moveCursor('paper', 1)), ["prevent"]), ["down"]))
          ]
        }, [
          (paperListState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("span", {
                    key: 'ps' + i,
                    class: "bp-skeleton-row"
                  })
                }), 64))
              ]))
            : (paperListState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_20, [
                  _cache[50] || (_cache[50] = createElementVNode("p", null, "试卷列表加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(paperError.value), 1),
                  createElementVNode("button", {
                    class: "bp-link",
                    onClick: reloadPapers
                  }, "重试")
                ]))
              : (paperListState.value === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_21, [
                    createElementVNode("p", null, toDisplayString(paperKeyword.value || paperState.value ? '没有命中的试卷' : '还没有试卷'), 1),
                    createElementVNode("span", null, toDisplayString(paperKeyword.value || paperState.value ? '换关键词或清除状态筛选' : '先到试卷编制页建一张卷'), 1),
                    (paperKeyword.value || paperState.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "bp-link",
                          onClick: clearPaperFilter
                        }, "清除筛选"))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_22, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(papers.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.id,
                        class: normalizeClass(["bp-card", { 'is-active': row.id === paperId.value }]),
                        "aria-selected": row.id === paperId.value ? 'true' : 'false',
                        tabindex: "0",
                        onClick: $event => (selectPaper(row))
                      }, [
                        createElementVNode("div", _hoisted_24, [
                          createElementVNode("span", {
                            class: "bp-card-title",
                            title: row.title
                          }, toDisplayString(row.title), 9, _hoisted_25),
                          createElementVNode("span", {
                            class: normalizeClass(["bp-tag", stateClass(row.state_name)])
                          }, toDisplayString(row.state_name), 3)
                        ]),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("span", _hoisted_27, toDisplayString(row.paper_no), 1),
                          createElementVNode("span", null, toDisplayString(row.work_name || '未设工种'), 1)
                        ]),
                        createElementVNode("div", _hoisted_28, [
                          createElementVNode("span", null, toDisplayString(row.part_count) + " 大题 / " + toDisplayString(row.item_count) + " 题", 1),
                          createElementVNode("span", null, "总分 " + toDisplayString(num(row.total_score)), 1)
                        ])
                      ], 10, _hoisted_23))
                    }), 128))
                  ]))
        ], 32),
        createElementVNode("div", _hoisted_29, [
          (paperTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": paperPage.value,
                "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((paperPage).value = $event)),
                small: "",
                background: "",
                layout: "prev, pager, next",
                total: paperTotal.value,
                "page-size": PAGE.paper,
                onCurrentChange: onPaperPage
              }, null, 8, ["current-page", "total", "page-size"]))
            : (openBlock(), createElementBlock("span", _hoisted_30, "共 " + toDisplayString(paperTotal.value) + " 张", 1))
        ])
      ]),
      createElementVNode("section", _hoisted_31, [
        createElementVNode("div", _hoisted_32, [
          _cache[51] || (_cache[51] = createElementVNode("span", { class: "bp-col-title" }, "试卷大题", -1)),
          createElementVNode("span", _hoisted_33, "共 " + toDisplayString(partTotal.value) + " 道", 1)
        ]),
        createElementVNode("div", {
          class: normalizeClass(["bp-sum", { 'is-bad': partSumBad.value }])
        }, [
          createElementVNode("span", null, [
            _cache[52] || (_cache[52] = createTextVNode("分值和 ", -1)),
            createElementVNode("b", null, toDisplayString(num(partSum.value)), 1)
          ]),
          createElementVNode("span", null, "总分 " + toDisplayString(num(paperHead.value.total_score)), 1),
          createElementVNode("span", _hoisted_34, "差 " + toDisplayString(signed(partSumDiff.value)), 1),
          createElementVNode("button", {
            class: "bp-link",
            disabled: !paperId.value,
            onClick: _cache[7] || (_cache[7] = $event => (openForm('lc_shijuan_dati_safe_exam', '', 'add', { paperId: paperId.value })))
          }, "新建大题", 8, _hoisted_35)
        ], 2),
        createElementVNode("div", {
          class: "bp-col-body",
          tabindex: "0",
          onKeydown: [
            _cache[16] || (_cache[16] = withKeys(withModifiers($event => (moveCursor('part', -1)), ["prevent"]), ["up"])),
            _cache[17] || (_cache[17] = withKeys(withModifiers($event => (moveCursor('part', 1)), ["prevent"]), ["down"]))
          ]
        }, [
          (!paperId.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[53] || (_cache[53] = [
                createElementVNode("p", null, "先在第 1 栏选试卷", -1),
                createElementVNode("span", null, "选中试卷后这里列出它的全部大题", -1)
              ]))]))
            : (partListState.value === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                    return createElementVNode("span", {
                      key: 'ds' + i,
                      class: "bp-skeleton-row"
                    })
                  }), 64))
                ]))
              : (partListState.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    _cache[54] || (_cache[54] = createElementVNode("p", null, "大题列表加载失败", -1)),
                    createElementVNode("span", null, toDisplayString(partError.value), 1),
                    createElementVNode("button", {
                      class: "bp-link",
                      onClick: _cache[8] || (_cache[8] = $event => (loadParts()))
                    }, "重试")
                  ]))
                : (partListState.value === 'empty')
                  ? (openBlock(), createElementBlock("div", _hoisted_39, [
                      _cache[55] || (_cache[55] = createElementVNode("p", null, "该试卷下还没有大题", -1)),
                      _cache[56] || (_cache[56] = createElementVNode("span", null, "建一道大题后才能往卷里放试题", -1)),
                      createElementVNode("button", {
                        class: "bp-link",
                        onClick: _cache[9] || (_cache[9] = $event => (openForm('lc_shijuan_dati_safe_exam', '', 'add', { paperId: paperId.value })))
                      }, "新建大题")
                    ]))
                  : (openBlock(), createElementBlock("ul", _hoisted_40, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(parts.value, (row, idx) => {
                        return (openBlock(), createElementBlock("li", {
                          key: row.part_id,
                          class: normalizeClass(["bp-card bp-card--part", { 'is-active': row.part_id === partId.value, 'is-drag': dragPartFrom.value === idx, 'is-over': dragPartOver.value === idx }]),
                          "aria-selected": row.part_id === partId.value ? 'true' : 'false',
                          draggable: "true",
                          tabindex: "0",
                          onClick: $event => (selectPart(row)),
                          onDragstart: $event => (onPartDragStart(idx, $event)),
                          onDragover: withModifiers($event => (dragPartOver.value = idx), ["prevent"]),
                          onDrop: withModifiers($event => (onPartDrop(idx)), ["prevent"]),
                          onDragend: onPartDragEnd
                        }, [
                          _cache[57] || (_cache[57] = createElementVNode("span", {
                            class: "bp-grip",
                            title: "拖拽调整大题顺序"
                          }, "⋮⋮", -1)),
                          createElementVNode("div", _hoisted_42, [
                            createElementVNode("div", _hoisted_43, [
                              createElementVNode("span", _hoisted_44, toDisplayString(row.part_no), 1),
                              createElementVNode("span", {
                                class: "bp-card-title",
                                title: row.title
                              }, toDisplayString(row.title), 9, _hoisted_45),
                              createElementVNode("span", _hoisted_46, toDisplayString(row.type_name), 1)
                            ]),
                            createElementVNode("div", {
                              class: "bp-card-meta",
                              onMousedown: _cache[10] || (_cache[10] = withModifiers(() => {}, ["stop"])),
                              onClick: _cache[11] || (_cache[11] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createVNode(_component_el_input_number, {
                                modelValue: row.part_score,
                                "onUpdate:modelValue": $event => ((row.part_score) = $event),
                                size: "small",
                                step: 0.5,
                                min: 0,
                                controls: false,
                                class: "bp-num",
                                onChange: $event => (savePartScore(row))
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                              createElementVNode("span", null, "题量 " + toDisplayString(row.real_count) + "/" + toDisplayString(row.declared_count), 1),
                              createElementVNode("span", {
                                class: normalizeClass({ 'is-bad': num(row.row_diff) !== 0 })
                              }, "差 " + toDisplayString(signed(row.row_diff)), 3)
                            ], 32),
                            createElementVNode("div", {
                              class: "bp-card-foot",
                              onClick: _cache[12] || (_cache[12] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createElementVNode("span", _hoisted_47, toDisplayString(row.guide_text ? '已有说明' : '未写说明'), 1),
                              createElementVNode("button", {
                                class: "bp-link",
                                onClick: $event => (toggleGuide(row))
                              }, toDisplayString(guideEditing.value === row.part_id ? '收起' : '说明'), 9, _hoisted_48),
                              createElementVNode("button", {
                                class: "bp-link",
                                onClick: $event => (openForm('lc_shijuan_dati_safe_exam', row.part_id, 'view'))
                              }, "改大题", 8, _hoisted_49)
                            ]),
                            (guideEditing.value === row.part_id)
                              ? (openBlock(), createElementBlock("div", {
                                  key: 0,
                                  class: "bp-guide",
                                  onClick: _cache[15] || (_cache[15] = withModifiers(() => {}, ["stop"]))
                                }, [
                                  createVNode(_component_el_input, {
                                    modelValue: guideDraft.value,
                                    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((guideDraft).value = $event)),
                                    type: "textarea",
                                    rows: 2,
                                    size: "small",
                                    placeholder: "本大题说明（可留空）"
                                  }, null, 8, ["modelValue"]),
                                  createElementVNode("div", _hoisted_50, [
                                    createElementVNode("button", {
                                      class: "bp-btn bp-btn--primary",
                                      disabled: savingGuide.value,
                                      onClick: $event => (saveGuide(row))
                                    }, toDisplayString(savingGuide.value ? '保存中…' : '保存说明'), 9, _hoisted_51),
                                    createElementVNode("button", {
                                      class: "bp-btn",
                                      onClick: _cache[14] || (_cache[14] = $event => (guideEditing.value = ''))
                                    }, "取消")
                                  ])
                                ]))
                              : createCommentVNode("", true)
                          ])
                        ], 42, _hoisted_41))
                      }), 128))
                    ]))
        ], 32),
        createElementVNode("div", _hoisted_52, [
          (partTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": partPage.value,
                "onUpdate:currentPage": _cache[18] || (_cache[18] = $event => ((partPage).value = $event)),
                small: "",
                background: "",
                layout: "prev, pager, next",
                total: partTotal.value,
                "page-size": PAGE.part,
                onCurrentChange: onPartPage
              }, null, 8, ["current-page", "total", "page-size"]))
            : (openBlock(), createElementBlock("span", _hoisted_53, "共 " + toDisplayString(partTotal.value) + " 道", 1))
        ])
      ]),
      createElementVNode("section", _hoisted_54, [
        createElementVNode("div", _hoisted_55, [
          createElementVNode("div", _hoisted_56, [
            _cache[58] || (_cache[58] = createElementVNode("span", { class: "bp-col-title" }, "本大题试题", -1)),
            createElementVNode("span", {
              class: "bp-item-part",
              title: selectedPart.value ? selectedPart.value.title : ''
            }, toDisplayString(selectedPart.value ? selectedPart.value.title : '未选大题'), 9, _hoisted_57)
          ]),
          (selectedPart.value)
            ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: normalizeClass(["bp-item-sum", { 'is-bad': num(selectedPart.value.row_diff) !== 0 }])
              }, [
                createElementVNode("span", null, [
                  _cache[59] || (_cache[59] = createTextVNode("分值和 ", -1)),
                  createElementVNode("b", null, toDisplayString(num(selectedPart.value.score_sum)), 1),
                  createTextVNode(" / 大题分值 " + toDisplayString(num(selectedPart.value.part_score)), 1)
                ]),
                createElementVNode("span", null, "差 " + toDisplayString(signed(selectedPart.value.row_diff)), 1),
                createElementVNode("span", null, toDisplayString(selectedPart.value.real_count) + " 题", 1)
              ], 2))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_58, [
          createElementVNode("button", {
            class: "bp-btn bp-btn--primary",
            disabled: !partId.value || pickerBusy.value,
            onClick: openPicker
          }, "+ 选题", 8, _hoisted_59),
          createElementVNode("button", {
            class: "bp-btn",
            disabled: !partId.value || ruleBusy.value,
            onClick: openRules
          }, "按规则生成", 8, _hoisted_60),
          createElementVNode("button", {
            class: "bp-btn",
            disabled: !partId.value,
            onClick: _cache[19] || (_cache[19] = $event => (loadItems()))
          }, "刷新本大题", 8, _hoisted_61),
          _cache[60] || (_cache[60] = createElementVNode("span", { class: "bp-toolbar-tip" }, "拖行改序号 · 改分值/必答松手即写库", -1))
        ]),
        createElementVNode("div", _hoisted_62, [
          (!partId.value)
            ? (openBlock(), createElementBlock("div", _hoisted_63, [...(_cache[61] || (_cache[61] = [
                createElementVNode("p", null, "先在第 2 栏选大题", -1),
                createElementVNode("span", null, "选中大题后这里列出它的试题并可就地赋分", -1)
              ]))]))
            : (itemListState.value === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                    return createElementVNode("span", {
                      key: 'is' + i,
                      class: "bp-skeleton-row"
                    })
                  }), 64))
                ]))
              : (itemListState.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_65, [
                    _cache[62] || (_cache[62] = createElementVNode("p", null, "试题列表加载失败", -1)),
                    createElementVNode("span", null, toDisplayString(itemError.value), 1),
                    createElementVNode("button", {
                      class: "bp-link",
                      onClick: _cache[20] || (_cache[20] = $event => (loadItems()))
                    }, "重试")
                  ]))
                : (itemListState.value === 'empty')
                  ? (openBlock(), createElementBlock("div", _hoisted_66, [
                      _cache[63] || (_cache[63] = createElementVNode("p", null, "本大题还没有试题", -1)),
                      _cache[64] || (_cache[64] = createElementVNode("span", null, "点「+ 选题」从启用试题里挑，或「按规则生成」", -1)),
                      createElementVNode("button", {
                        class: "bp-link",
                        onClick: openPicker
                      }, "+ 选题")
                    ]))
                  : (openBlock(), createElementBlock("table", _hoisted_67, [
                      _cache[66] || (_cache[66] = createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", { class: "bp-th-grip" }),
                          createElementVNode("th", { class: "bp-th-no" }, "序号"),
                          createElementVNode("th", null, "试题"),
                          createElementVNode("th", { class: "bp-th-score" }, "分值"),
                          createElementVNode("th", { class: "bp-th-req" }, "必答"),
                          createElementVNode("th", { class: "bp-th-src" }, "来源"),
                          createElementVNode("th", { class: "bp-th-op" })
                        ])
                      ], -1)),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (row, idx) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: row.item_id,
                            class: normalizeClass(["bp-row", {
                  'is-active': row.item_id === itemId.value,
                  'is-over': isOverRow(row),
                  'is-drag': dragItemFrom.value === idx,
                  'is-drop': dragItemOver.value === idx
                }]),
                            draggable: "true",
                            onClick: $event => (selectItem(row)),
                            onDragstart: $event => (onItemDragStart(idx, $event)),
                            onDragover: withModifiers($event => (dragItemOver.value = idx), ["prevent"]),
                            onDrop: withModifiers($event => (onItemDrop(idx)), ["prevent"]),
                            onDragend: onItemDragEnd
                          }, [
                            _cache[65] || (_cache[65] = createElementVNode("td", { class: "bp-td-grip" }, [
                              createElementVNode("span", {
                                class: "bp-grip",
                                title: "拖拽调整试题序号"
                              }, "⋮⋮")
                            ], -1)),
                            createElementVNode("td", _hoisted_69, toDisplayString(row.order_no), 1),
                            createElementVNode("td", _hoisted_70, [
                              createElementVNode("span", {
                                class: "bp-item-title",
                                title: row.item_title
                              }, toDisplayString(row.item_title), 9, _hoisted_71),
                              createElementVNode("span", _hoisted_72, [
                                createTextVNode(toDisplayString(row.shiti_no || '未关联试题库') + " ", 1),
                                (dupParts(row))
                                  ? (openBlock(), createElementBlock("em", _hoisted_73, "重复：第 " + toDisplayString(dupParts(row)) + " 大题", 1))
                                  : createCommentVNode("", true)
                              ])
                            ]),
                            createElementVNode("td", {
                              class: "bp-td-score",
                              onMousedown: _cache[21] || (_cache[21] = withModifiers(() => {}, ["stop"])),
                              onClick: _cache[22] || (_cache[22] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createVNode(_component_el_input_number, {
                                modelValue: row.item_score,
                                "onUpdate:modelValue": $event => ((row.item_score) = $event),
                                size: "small",
                                step: 0.5,
                                min: 0,
                                controls: false,
                                class: "bp-num bp-num--sm",
                                onChange: $event => (saveItemScore(row))
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                            ], 32),
                            createElementVNode("td", {
                              class: "bp-td-req",
                              onMousedown: _cache[23] || (_cache[23] = withModifiers(() => {}, ["stop"])),
                              onClick: _cache[24] || (_cache[24] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createVNode(_component_el_switch, {
                                modelValue: row.required_flag,
                                "onUpdate:modelValue": $event => ((row.required_flag) = $event),
                                size: "small",
                                "active-value": "1",
                                "inactive-value": "0",
                                onChange: $event => (saveItemRequired(row))
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                            ], 32),
                            createElementVNode("td", _hoisted_74, [
                              createElementVNode("span", {
                                class: normalizeClass(["bp-tag", row.rule_no ? 'bp-tag--rule' : 'bp-tag--hand'])
                              }, toDisplayString(row.source_name || (row.rule_no ? '规则生成' : '未标来源')), 3),
                              (row.rule_no)
                                ? (openBlock(), createElementBlock("span", _hoisted_75, toDisplayString(row.rule_no), 1))
                                : createCommentVNode("", true)
                            ]),
                            createElementVNode("td", {
                              class: "bp-td-op",
                              onClick: _cache[25] || (_cache[25] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createElementVNode("button", {
                                class: "bp-link",
                                onClick: $event => (openForm('lc_dati_shiti_safe_exam', row.item_id, 'view'))
                              }, "看题表单", 8, _hoisted_76)
                            ])
                          ], 42, _hoisted_68))
                        }), 128))
                      ])
                    ]))
        ]),
        createElementVNode("div", _hoisted_77, [
          (itemTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": itemPage.value,
                "onUpdate:currentPage": _cache[26] || (_cache[26] = $event => ((itemPage).value = $event)),
                small: "",
                background: "",
                layout: "total, prev, pager, next",
                total: itemTotal.value,
                "page-size": PAGE.item,
                onCurrentChange: onItemPage
              }, null, 8, ["current-page", "total", "page-size"]))
            : (openBlock(), createElementBlock("span", _hoisted_78, "共 " + toDisplayString(itemTotal.value) + " 题", 1))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: pickerOpen.value,
      "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((pickerOpen).value = $event)),
      title: "从试题库选题",
      width: "90%",
      class: "bp-dialog",
      "append-to-body": "",
      "close-on-click-modal": false,
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_79, [
          createVNode(_component_el_input, {
            modelValue: pickerKeyword.value,
            "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((pickerKeyword).value = $event)),
            size: "small",
            placeholder: "搜题名 / 题号",
            clearable: "",
            class: "bp-picker-kw",
            onChange: _cache[28] || (_cache[28] = $event => (loadPicker(1)))
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: pickerType.value,
            "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((pickerType).value = $event)),
            size: "small",
            class: "bp-picker-type",
            onChange: _cache[30] || (_cache[30] = $event => (loadPicker(1)))
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "不限题型",
                value: ""
              }),
              (openBlock(), createElementBlock(Fragment, null, renderList(TYPE_OPTIONS, (t) => {
                return createVNode(_component_el_option, {
                  key: 'pt' + t,
                  label: t,
                  value: t
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[67] || (_cache[67] = createElementVNode("span", { class: "bp-picker-tip" }, "只列启用试题；已在别的大题的行不可勾选", -1))
        ]),
        createElementVNode("div", _hoisted_80, [
          (pickerState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_81, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
                  return createElementVNode("span", {
                    key: 'pk' + i,
                    class: "bp-skeleton-row"
                  })
                }), 64))
              ]))
            : (pickerState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_82, [
                  _cache[68] || (_cache[68] = createElementVNode("p", null, "候选试题加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(pickerError.value), 1),
                  createElementVNode("button", {
                    class: "bp-link",
                    onClick: _cache[31] || (_cache[31] = $event => (loadPicker(pickerPage.value)))
                  }, "重试")
                ]))
              : (pickerState.value === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_83, [...(_cache[69] || (_cache[69] = [
                    createElementVNode("p", null, "没有可加的试题", -1),
                    createElementVNode("span", null, "换题型或关键词，或先到题库把试题置为启用", -1)
                  ]))]))
                : (openBlock(), createElementBlock("table", _hoisted_84, [
                    _cache[70] || (_cache[70] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "bp-th-pick" }),
                        createElementVNode("th", { class: "bp-th-no" }, "题号"),
                        createElementVNode("th", null, "试题"),
                        createElementVNode("th", null, "题型"),
                        createElementVNode("th", null, "难度"),
                        createElementVNode("th", null, "状态")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(pickerRows.value, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: row.shiti_id,
                          class: normalizeClass(["bp-row", { 'is-picked': pickMap[row.shiti_id], 'is-locked': !!row.used_part_no }]),
                          onClick: $event => (togglePick(row))
                        }, [
                          createElementVNode("td", _hoisted_86, [
                            createElementVNode("input", {
                              type: "checkbox",
                              checked: !!pickMap[row.shiti_id],
                              disabled: !!row.used_part_no,
                              onClick: withModifiers($event => (togglePick(row)), ["stop"])
                            }, null, 8, _hoisted_87)
                          ]),
                          createElementVNode("td", _hoisted_88, toDisplayString(row.question_no), 1),
                          createElementVNode("td", _hoisted_89, [
                            createElementVNode("span", {
                              class: "bp-item-title",
                              title: row.title
                            }, toDisplayString(row.title), 9, _hoisted_90),
                            (row.used_part_no)
                              ? (openBlock(), createElementBlock("span", _hoisted_91, "已在第 " + toDisplayString(row.used_part_no) + " 大题", 1))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("td", null, toDisplayString(row.type_name), 1),
                          createElementVNode("td", null, toDisplayString(row.difficulty_name || '—'), 1),
                          createElementVNode("td", null, toDisplayString(row.state_name), 1)
                        ], 10, _hoisted_85))
                      }), 128))
                    ])
                  ]))
        ]),
        createElementVNode("div", _hoisted_92, [
          (pickerTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": pickerPage.value,
                "onUpdate:currentPage": _cache[32] || (_cache[32] = $event => ((pickerPage).value = $event)),
                small: "",
                background: "",
                layout: "total, prev, pager, next",
                total: pickerTotal.value,
                "page-size": PAGE.picker,
                onCurrentChange: loadPicker
              }, null, 8, ["current-page", "total", "page-size"]))
            : createCommentVNode("", true),
          createElementVNode("span", _hoisted_93, "已选 " + toDisplayString(pickedIds.value.length) + " 题", 1),
          (pickerResult.value)
            ? (openBlock(), createElementBlock("p", _hoisted_94, toDisplayString(pickerResult.value), 1))
            : createCommentVNode("", true),
          createVNode(_component_el_button, {
            size: "small",
            onClick: _cache[33] || (_cache[33] = $event => (pickerOpen.value = false))
          }, {
            default: withCtx(() => [...(_cache[71] || (_cache[71] = [
              createTextVNode("关闭", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, {
            size: "small",
            type: "primary",
            loading: pickerBusy.value,
            disabled: pickerBusy.value || !pickedIds.value.length,
            onClick: confirmPick
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(pickerBusy.value ? '写入中…' : '确认加题'), 1)
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: ruleOpen.value,
      "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((ruleOpen).value = $event)),
      title: "按抽题规则生成试题",
      width: "640px",
      class: "bp-dialog",
      "append-to-body": "",
      "close-on-click-modal": false,
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[37] || (_cache[37] = $event => (ruleOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[81] || (_cache[81] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: ruleBusy.value,
          disabled: ruleDisabled.value,
          onClick: confirmRule
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(ruleBusy.value ? '生成中…' : '确认生成'), 1)
          ]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        (ruleState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_95, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'rs' + i,
                  class: "bp-skeleton-row"
                })
              }), 64))
            ]))
          : (ruleState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_96, [
                _cache[72] || (_cache[72] = createElementVNode("p", null, "规则列表加载失败", -1)),
                createElementVNode("span", null, toDisplayString(ruleError.value), 1),
                createElementVNode("button", {
                  class: "bp-link",
                  onClick: openRules
                }, "重试")
              ]))
            : (ruleState.value === 'empty')
              ? (openBlock(), createElementBlock("div", _hoisted_97, [...(_cache[73] || (_cache[73] = [
                  createElementVNode("p", null, "本卷还没有启用的抽题规则", -1),
                  createElementVNode("span", null, "先到试卷编制页为本卷配规则，或改用「+ 选题」手工挑选", -1)
                ]))]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createElementVNode("div", _hoisted_98, [
                    createElementVNode("label", _hoisted_99, [
                      _cache[74] || (_cache[74] = createElementVNode("span", null, "抽题规则", -1)),
                      createVNode(_component_el_select, {
                        modelValue: ruleId.value,
                        "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((ruleId).value = $event)),
                        size: "small",
                        class: "bp-rule-sel",
                        onChange: loadRulePreview
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(ruleRows.value, (r) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: r.rule_id,
                              label: r.rule_no + ' · ' + r.title,
                              value: r.rule_id
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("label", _hoisted_100, [
                      _cache[75] || (_cache[75] = createElementVNode("span", null, "抽题数量", -1)),
                      createVNode(_component_el_input_number, {
                        modelValue: ruleDraw.value,
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((ruleDraw).value = $event)),
                        size: "small",
                        min: 1,
                        max: 60,
                        step: 1,
                        onChange: loadRulePreview
                      }, null, 8, ["modelValue"])
                    ]),
                    createVNode(_component_el_button, {
                      size: "small",
                      loading: ruleLoading.value,
                      disabled: ruleLoading.value || !ruleId.value,
                      onClick: loadRulePreview
                    }, {
                      default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                        createTextVNode("预览", -1)
                      ]))]),
                      _: 1
                    }, 8, ["loading", "disabled"])
                  ]),
                  (activeRule.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_101, [
                        createElementVNode("span", null, "题型 " + toDisplayString(activeRule.value.type_name), 1),
                        createElementVNode("span", null, "每题 " + toDisplayString(num(activeRule.value.item_score)) + " 分", 1),
                        createElementVNode("span", null, "状态 " + toDisplayString(activeRule.value.state_name), 1),
                        createElementVNode("span", null, "已执行：" + toDisplayString(activeRule.value.exec_result), 1)
                      ]))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_102, [
                    createElementVNode("div", {
                      class: normalizeClass(["bp-metric", { 'is-bad': previewHit.value < ruleDraw.value }])
                    }, [
                      _cache[77] || (_cache[77] = createElementVNode("span", { class: "bp-metric-label" }, "可命中题数", -1)),
                      createElementVNode("b", _hoisted_103, toDisplayString(previewHit.value), 1),
                      createElementVNode("span", _hoisted_104, "需要 " + toDisplayString(ruleDraw.value) + " 题", 1)
                    ], 2),
                    createElementVNode("div", _hoisted_105, [
                      _cache[78] || (_cache[78] = createElementVNode("span", { class: "bp-metric-label" }, "分值增量", -1)),
                      createElementVNode("b", _hoisted_106, "+" + toDisplayString(num(previewInc.value)), 1),
                      createElementVNode("span", _hoisted_107, "每题 " + toDisplayString(num(activeRule.value ? activeRule.value.item_score : 0)), 1)
                    ]),
                    createElementVNode("div", {
                      class: normalizeClass(["bp-metric", { 'is-bad': previewDiff.value !== 0 }])
                    }, [
                      _cache[79] || (_cache[79] = createElementVNode("span", { class: "bp-metric-label" }, "预览后分值和", -1)),
                      createElementVNode("b", _hoisted_108, toDisplayString(num(previewSum.value)), 1),
                      createElementVNode("span", _hoisted_109, "与大题分值差 " + toDisplayString(signed(previewDiff.value)), 1)
                    ], 2)
                  ]),
                  (previewHit.value < ruleDraw.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_110, "可命中 " + toDisplayString(previewHit.value) + " 题，少于所需 " + toDisplayString(ruleDraw.value) + " 题：把数量改小或放宽题型范围后重试，未命中不写库。", 1))
                    : createCommentVNode("", true),
                  (previewRows.value.length)
                    ? (openBlock(), createElementBlock("table", _hoisted_111, [
                        _cache[80] || (_cache[80] = createElementVNode("thead", null, [
                          createElementVNode("tr", null, [
                            createElementVNode("th", { class: "bp-th-no" }, "题号"),
                            createElementVNode("th", null, "试题"),
                            createElementVNode("th", null, "题型"),
                            createElementVNode("th", null, "难度")
                          ])
                        ], -1)),
                        createElementVNode("tbody", null, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(previewRows.value, (row) => {
                            return (openBlock(), createElementBlock("tr", {
                              key: row.shiti_id,
                              class: "bp-row"
                            }, [
                              createElementVNode("td", _hoisted_112, toDisplayString(row.question_no), 1),
                              createElementVNode("td", _hoisted_113, [
                                createElementVNode("span", {
                                  class: "bp-item-title",
                                  title: row.title
                                }, toDisplayString(row.title), 9, _hoisted_114)
                              ]),
                              createElementVNode("td", null, toDisplayString(row.type_name), 1),
                              createElementVNode("td", null, toDisplayString(row.difficulty_name || '—'), 1)
                            ]))
                          }), 128))
                        ])
                      ]))
                    : createCommentVNode("", true),
                  (ruleResult.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_115, toDisplayString(ruleResult.value), 1))
                    : createCommentVNode("", true)
                ], 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: saveOpen.value,
      "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((saveOpen).value = $event)),
      title: "保存结构 · 三项校验",
      width: "560px",
      class: "bp-dialog",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[40] || (_cache[40] = $event => (saveOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[83] || (_cache[83] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: saveBusy.value,
          disabled: saveBusy.value || !allPass.value,
          onClick: confirmSave
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(saveBusy.value ? '回写中…' : '全部通过并回写'), 1)
          ]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        (saveState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_116, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'ss' + i,
                  class: "bp-skeleton-row"
                })
              }), 64))
            ]))
          : (saveState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_117, [
                _cache[82] || (_cache[82] = createElementVNode("p", null, "校验失败", -1)),
                createElementVNode("span", null, toDisplayString(saveError.value), 1),
                createElementVNode("button", {
                  class: "bp-link",
                  onClick: _cache[39] || (_cache[39] = $event => (loadChecks()))
                }, "重试")
              ]))
            : (openBlock(), createElementBlock("ul", _hoisted_118, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (ck) => {
                  return (openBlock(), createElementBlock("li", {
                    key: 'sc' + ck.check_key,
                    class: normalizeClass(["bp-check", { 'is-bad': ck.pass_flag !== '1' }])
                  }, [
                    createElementVNode("div", _hoisted_119, [
                      createElementVNode("span", _hoisted_120, toDisplayString(ck.check_name), 1),
                      createElementVNode("b", _hoisted_121, toDisplayString(ck.pass_flag === '1' ? '通过' : '未过'), 1)
                    ]),
                    createElementVNode("div", _hoisted_122, [
                      createElementVNode("span", null, "实际 " + toDisplayString(num(ck.actual_value)), 1),
                      createElementVNode("span", null, "期望 " + toDisplayString(num(ck.expect_value)), 1),
                      createElementVNode("span", {
                        class: normalizeClass({ 'is-bad': num(ck.diff_value) !== 0 })
                      }, "差额 " + toDisplayString(signed(ck.diff_value)), 3)
                    ]),
                    (ck.pass_flag !== '1')
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "bp-link",
                          onClick: $event => (locateCheck(ck))
                        }, "定位到" + toDisplayString(ck.target_col === 'col3' ? '第 3 栏' : '第 2 栏'), 9, _hoisted_123))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128))
              ])),
        (saveResult.value)
          ? (openBlock(), createElementBlock("p", _hoisted_124, toDisplayString(saveResult.value), 1))
          : (openBlock(), createElementBlock("p", _hoisted_125, "全过才回写：总分改为分值和、各大大题题量改为实际行数。"))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "bp-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              preset: formPreset.value,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ac44c1cc"]]);

export { Page, Page as default };
