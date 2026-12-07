const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, createStaticVNode, toDisplayString, createTextVNode, Fragment, renderList, createCommentVNode, normalizeStyle, withKeys, withModifiers, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "sz-head" };
const _hoisted_2 = { class: "sz-head-side" };
const _hoisted_3 = {
  class: "sz-stamp",
  title: "指标刷新时刻"
};
const _hoisted_4 = ["disabled"];
const _hoisted_5 = ["aria-pressed"];
const _hoisted_6 = ["disabled", "title"];
const _hoisted_7 = {
  class: "sz-caliber",
  "aria-label": "判定口径滑块"
};
const _hoisted_8 = { class: "sz-caliber-lead" };
const _hoisted_9 = { class: "sz-caliber-text" };
const _hoisted_10 = { class: "sz-sliders" };
const _hoisted_11 = { class: "sz-slider" };
const _hoisted_12 = { class: "sz-slider-name" };
const _hoisted_13 = ["value"];
const _hoisted_14 = { class: "sz-slider" };
const _hoisted_15 = { class: "sz-slider-name" };
const _hoisted_16 = ["value"];
const _hoisted_17 = { class: "sz-slider" };
const _hoisted_18 = { class: "sz-slider-name" };
const _hoisted_19 = ["value"];
const _hoisted_20 = {
  class: "sz-caliber-hit",
  "aria-live": "polite"
};
const _hoisted_21 = { class: "sz-hit-num" };
const _hoisted_22 = { class: "sz-hit-label" };
const _hoisted_23 = { class: "sz-caliber-acts" };
const _hoisted_24 = { class: "sz-body" };
const _hoisted_25 = {
  class: "sz-kpis",
  role: "group",
  "aria-label": "本口径下的试题质量基本面"
};
const _hoisted_26 = ["title", "onClick"];
const _hoisted_27 = {
  class: "sz-kpi-glyph",
  "aria-hidden": "true"
};
const _hoisted_28 = { class: "sz-kpi-num" };
const _hoisted_29 = {
  key: 0,
  class: "sz-kpi-unit"
};
const _hoisted_30 = { class: "sz-kpi-name" };
const _hoisted_31 = { class: "sz-kpi-hint" };
const _hoisted_32 = { class: "sz-pair" };
const _hoisted_33 = { class: "sz-ring" };
const _hoisted_34 = { class: "sz-ring-body" };
const _hoisted_35 = { class: "sz-ring-chart" };
const _hoisted_36 = {
  viewBox: "0 0 120 120",
  role: "img",
  "aria-label": "四类不合格结论分布环"
};
const _hoisted_37 = ["stroke-dasharray", "stroke-dashoffset"];
const _hoisted_38 = { class: "sz-ring-center" };
const _hoisted_39 = { class: "sz-legend" };
const _hoisted_40 = { class: "sz-legend-name" };
const _hoisted_41 = { class: "sz-bands" };
const _hoisted_42 = { class: "sz-zone-head" };
const _hoisted_43 = { class: "sz-zone-note" };
const _hoisted_44 = { class: "sz-band-body" };
const _hoisted_45 = {
  key: 0,
  class: "sz-skeleton is-band",
  "aria-label": "加载中"
};
const _hoisted_46 = {
  key: 1,
  class: "sz-state is-error",
  role: "alert"
};
const _hoisted_47 = {
  key: 2,
  class: "sz-bars"
};
const _hoisted_48 = ["title"];
const _hoisted_49 = { class: "sz-bar-count" };
const _hoisted_50 = { class: "sz-bar-track" };
const _hoisted_51 = { class: "sz-bar-label" };
const _hoisted_52 = { class: "sz-compare" };
const _hoisted_53 = { class: "sz-zone-head" };
const _hoisted_54 = { class: "sz-zone-note" };
const _hoisted_55 = { class: "sz-compare-body" };
const _hoisted_56 = {
  key: 0,
  class: "sz-skeleton",
  "aria-label": "加载中"
};
const _hoisted_57 = {
  key: 1,
  class: "sz-state is-error",
  role: "alert"
};
const _hoisted_58 = {
  key: 2,
  class: "sz-state"
};
const _hoisted_59 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_60 = { class: "sz-crow-left" };
const _hoisted_61 = { class: "sz-crow-line" };
const _hoisted_62 = ["title", "onClick"];
const _hoisted_63 = {
  class: "sz-tag is-ghost",
  title: "库内结论（category_id，本页不改写）"
};
const _hoisted_64 = { class: "sz-metrics" };
const _hoisted_65 = { class: "sz-crow-mid" };
const _hoisted_66 = { class: "sz-delta-num" };
const _hoisted_67 = { class: "sz-crow-right" };
const _hoisted_68 = { class: "sz-zone-foot" };
const _hoisted_69 = { class: "sz-diff" };
const _hoisted_70 = { class: "sz-zone-head" };
const _hoisted_71 = { class: "sz-chip" };
const _hoisted_72 = { class: "sz-diff-body" };
const _hoisted_73 = {
  key: 0,
  class: "sz-skeleton",
  "aria-label": "加载中"
};
const _hoisted_74 = {
  key: 1,
  class: "sz-state is-error",
  role: "alert"
};
const _hoisted_75 = {
  key: 2,
  class: "sz-state"
};
const _hoisted_76 = {
  key: 3,
  class: "sz-table"
};
const _hoisted_77 = ["onClick"];
const _hoisted_78 = { class: "is-no" };
const _hoisted_79 = ["title", "onClick"];
const _hoisted_80 = ["title"];
const _hoisted_81 = ["title"];
const _hoisted_82 = { class: "is-act" };
const _hoisted_83 = ["disabled", "title", "onClick"];
const _hoisted_84 = { class: "sz-zone-foot" };
const _hoisted_85 = { class: "sz-foot" };
const _hoisted_86 = { class: "sz-foot-line" };
const _hoisted_87 = {
  key: 0,
  class: "sz-foot-more"
};
const _hoisted_88 = { class: "sz-dlg-body" };
const _hoisted_89 = { class: "sz-dlg-dl" };
const _hoisted_90 = {
  key: 0,
  class: "sz-dlg-body"
};
const _hoisted_91 = { class: "sz-dlg-head" };
const _hoisted_92 = { class: "sz-tag is-ghost" };
const _hoisted_93 = { class: "sz-tag is-ghost" };
const _hoisted_94 = { class: "sz-dlg-dl" };
const _hoisted_95 = { class: "sz-raw" };
const _hoisted_96 = { class: "sz-raw" };
const _hoisted_97 = ["disabled", "title"];
const _hoisted_98 = { class: "sz-form-body" };
const _hoisted_99 = { class: "sz-dlg-body" };
const _hoisted_100 = { class: "sz-dlg-dl" };
const _hoisted_101 = ["disabled"];
const _hoisted_102 = ["disabled"];
const SHITI_TABLE = 'lc_shiti_safe_exam';
/**
 * 本页 5 个专属数据服务（端点清单，供门禁与排障核对；调用统一走 callService）：
 * /api/lc/data-service/shiti_zhiliang_kb_metrics
 * /api/lc/data-service/shiti_zhiliang_kb_bands
 * /api/lc/data-service/shiti_zhiliang_kb_compare
 * /api/lc/data-service/shiti_zhiliang_kb_diff
 * /api/lc/data-service/shiti_zhiliang_kb_export
 */
const COMPARE_PER = 12;
const DIFF_PER = 20;
const EXPORT_CAP = 5000;
const ringC = 289.03;
const MAX_OFF = 0.3;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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

const SVC = {
  metrics: 'shiti_zhiliang_kb_metrics',
  bands: 'shiti_zhiliang_kb_bands',
  compare: 'shiti_zhiliang_kb_compare',
  diff: 'shiti_zhiliang_kb_diff',
  exportRows: 'shiti_zhiliang_kb_export'
};
const DEF = { diffMin: 0.3, diffMax: 0.8, discMin: 0.2 };
const VERDICT_COLOR = {
  失效: '#C24B4B',
  过难: '#D98A1F',
  过易: '#1B5FA8',
  低区分: '#8A5BD6',
  合格: '#2E9E5B'
};

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const totalOf = (res) => {
  const d = payloadOf(res);
  if (d && d.total !== undefined) return Number(d.total) || 0
  if (d && d.data && d.data.total !== undefined) return Number(d.data.total) || 0
  return rowsOf(res).length
};
const errText = (err) => {
  if (!err) return ''
  const msg = err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '';
  return String(msg || '请求失败').slice(0, 120)
};

const emptyMetrics = () => ({
  base_cnt: '', all_cnt: '', generated_cnt: '', archived_cnt: '',
  invalid_cnt: '', hard_cnt: '', easy_cnt: '', lowdisc_cnt: '', unqual_cnt: '',
  unqual_rate: '', avg_correct_rate: '', avg_difficulty: '', avg_disc: '', avg_answer: '',
  server_now: ''
});

const metrics = reactive(emptyMetrics());
const metricsState = ref('loading');
const metricsErr = ref('');
const bands = ref([]);
const bandsState = ref('loading');
const bandsErr = ref('');
const compare = reactive({ rows: [], total: 0, page: 1, state: 'loading', err: '' });
const diffTable = reactive({ rows: [], total: 0, page: 1, state: 'loading', err: '' });

const diffMin = ref(DEF.diffMin);
const diffMax = ref(DEF.diffMax);
const discMin = ref(DEF.discMin);
const applied = reactive({ diffMin: DEF.diffMin, diffMax: DEF.diffMax, discMin: DEF.discMin });

const booting = ref(false);
const focusMode = ref(false);
const exporting = ref(false);
const bandOpen = ref(false);
const caliberDlg = ref(false);
const detailDlg = ref(false);
const detailRow = ref(null);
const exportDlg = ref(false);
const activeId = ref('');
const activeScope = ref('compare');
const shitiDlg = reactive({ open: false, title: '', path: '', id: '' });

let mSeq = 0;
let bSeq = 0;
let cSeq = 0;
let dSeq = 0;
let slideTimer = null;

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : null
};
const round2 = (v) => Math.round(Number(v) * 100) / 100;
const fmtInt = (v) => {
  if (v === '' || v === null || v === undefined) return '—'
  const n = Number(v);
  if (!Number.isFinite(n)) return '—'
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
};
const pctText = (v) => {
  if (v === '' || v === null || v === undefined) return '—'
  const n = num(v);
  return n === null ? '—' : (n * 100).toFixed(2) + '%'
};
const rateText = (v) => {
  if (v === '' || v === null || v === undefined) return '—'
  const n = num(v);
  return n === null ? '—' : n.toFixed(2) + '%'
};
const ppText = (v) => {
  const n = num(v);
  return n === null ? '—' : (n * 100).toFixed(2) + 'pp'
};
const clock = (v) => (v ? String(v).slice(11, 19) || String(v) : '—');
const verdictKey = (v) => (VERDICT_COLOR[v] ? v : '合格');

const generatingCnt = computed(() => {
  const all = Number(metrics.all_cnt) || 0;
  const base = Number(metrics.base_cnt) || 0;
  return all > base ? all - base : 0
});
const qualifiedCnt = computed(() => {
  const base = Number(metrics.base_cnt) || 0;
  const fail = Number(metrics.unqual_cnt) || 0;
  return base > fail ? base - fail : 0
});
const hitRateHigh = computed(() => (Number(metrics.unqual_rate) || 0) >= 50);
const caliberSummary = computed(() => '难度目标 ' + pctText(diffMin.value) + ' ~ ' + pctText(diffMax.value) + ' · 区分度下限 ' + pctText(discMin.value));

const kpiCards = computed(() => {
  const empty = !(Number(metrics.base_cnt) || 0);
  return [
    {
      key: 'base',
      name: '口径题量',
      value: empty ? '—' : fmtInt(metrics.base_cnt),
      unit: empty ? '' : '条',
      tone: 'plain',
      glyph: '▤',
      hint: '已生成 ' + fmtInt(metrics.generated_cnt) + ' + 已归档 ' + fmtInt(metrics.archived_cnt) + '；生成中 ' + fmtInt(generatingCnt.value) + ' 不计'
    },
    {
      key: 'unqual',
      name: '不合格题',
      value: empty ? '—' : fmtInt(metrics.unqual_cnt),
      unit: empty ? '' : '题',
      tone: 'alert',
      glyph: '⊘',
      hint: '失效 ' + fmtInt(metrics.invalid_cnt) + ' + 过难 ' + fmtInt(metrics.hard_cnt) + ' + 过易 ' + fmtInt(metrics.easy_cnt) + ' + 低区分 ' + fmtInt(metrics.lowdisc_cnt)
    },
    {
      key: 'rate',
      name: '不合格占比',
      value: empty ? '—' : rateText(metrics.unqual_rate),
      unit: '',
      tone: 'watch',
      glyph: '％',
      hint: 'Σ 不合格 ÷ Σ 口径题量，两位小数'
    },
    {
      key: 'disc',
      name: '平均区分度',
      value: empty ? '—' : pctText(metrics.avg_disc),
      unit: '',
      tone: 'ok',
      glyph: '⇅',
      hint: '平均难度 ' + pctText(metrics.avg_difficulty) + ' · 平均正确率 ' + pctText(metrics.avg_correct_rate)
    }
  ]
});

const ringSegs = computed(() => {
  const items = [
    { key: 'easy', name: '过易', cnt: Number(metrics.easy_cnt) || 0, color: '#1B5FA8' },
    { key: 'hard', name: '过难', cnt: Number(metrics.hard_cnt) || 0, color: '#D98A1F' },
    { key: 'lowdisc', name: '低区分', cnt: Number(metrics.lowdisc_cnt) || 0, color: '#8A5BD6' },
    { key: 'invalid', name: '失效', cnt: Number(metrics.invalid_cnt) || 0, color: '#C24B4B' }
  ];
  const total = items.reduce((acc, it) => acc + it.cnt, 0);
  let acc = 0;
  return items.map((it) => {
    const frac = total ? it.cnt / total : 0;
    const seg = {
      key: it.key,
      name: it.name,
      cnt: it.cnt,
      color: it.color,
      share: total ? (frac * 100).toFixed(0) + '%' : '0%',
      dash: (frac * ringC).toFixed(2),
      offset: (-acc * ringC).toFixed(2)
    };
    acc += frac;
    return seg
  })
});

const bandsMap = computed(() => {
  const map = {};
  bands.value.forEach((r) => { map[String(r.band)] = r; });
  return map
});
const inBandCnt = computed(() => bands.value.reduce((acc, r) => acc + (Number(r.in_band) || 0), 0));
const outBandCnt = computed(() => {
  const base = Number(metrics.base_cnt) || 0;
  return base > inBandCnt.value ? base - inBandCnt.value : 0
});
const bandBars = computed(() => {
  let max = 1;
  bands.value.forEach((r) => { if ((Number(r.cnt) || 0) > max) max = Number(r.cnt); });
  const out = [];
  for (let i = 0; i < 10; i += 1) {
    const row = bandsMap.value[String(i)] || { cnt: 0, in_band: 0};
    const cnt = Number(row.cnt) || 0;
    const lo = i / 10;
    const hi = (i + 1) / 10;
    const mid = (lo + hi) / 2;
    let tone = 'plain';
    if (mid > Number(diffMax.value)) tone = 'hard';
    else if (mid < Number(diffMin.value)) tone = 'easy';
    else tone = 'in';
    out.push({
      key: 'b' + i,
      label: lo.toFixed(1),
      count: cnt,
      tone,
      height: Math.max(2, Math.round((cnt / max) * 100)) + '%',
      tip: '难度 ' + lo.toFixed(1) + '~' + hi.toFixed(1) + '｜' + cnt + ' 条（区间内 ' + (Number(row.in_band) || 0) + '）'
    });
  }
  return out
});

const judgeOff = (row) => {
  const df = num(row.difficulty_index);
  const dc = num(row.discrimination);
  const lo = Number(diffMin.value);
  const hi = Number(diffMax.value);
  const floor = Number(discMin.value);
  let off = 0;
  let dir = 'flat';
  if (df !== null && df > hi) { off = df - hi; dir = 'hard'; }
  else if (df !== null && df < lo) { off = lo - df; dir = 'easy'; }
  if (dc !== null && dc < floor && floor - dc > off) { off = floor - dc; dir = 'disc'; }
  return { off, dir }
};
const enrich = (row) => {
  const { off, dir } = judgeOff(row);
  return {
    id: row.id,
    stat_no: row.stat_no,
    title: row.title,
    correct_rate: row.correct_rate,
    difficulty_index: row.difficulty_index,
    discrimination: row.discrimination,
    answer_count: row.answer_count,
    biz_name: row.biz_name,
    concl_name: row.concl_name,
    question_no: row.question_no,
    paper_no: row.paper_no,
    paper_title: row.paper_title,
    shiti_id: row.shiti_id,
    summary: row.summary,
    option_dist: row.option_dist,
    verdict: row.verdict,
    off,
    dir,
    deltaWidth: Math.min(100, Math.round((off / MAX_OFF) * 100)) + '%'
  }
};
const compareRows = computed(() => compare.rows.map(enrich));
const diffRows = computed(() => diffTable.rows.map(enrich));
const canExport = computed(() => (Number(diffTable.total) || 0) > 0);

const paramsOf = () => ({
  pDiffMin: applied.diffMin,
  pDiffMax: applied.diffMax,
  pDiscMin: applied.discMin
});

async function loadMetrics() {
  const seq = ++mSeq;
  metricsState.value = 'loading';
  metricsErr.value = '';
  try {
    const res = await callService(SVC.metrics, paramsOf());
    if (seq !== mSeq) return
    const row = rowsOf(res)[0] || {};
    const next = emptyMetrics();
    Object.keys(next).forEach((k) => {
      next[k] = row[k] === undefined || row[k] === null ? '' : row[k];
    });
    Object.assign(metrics, next);
    metricsState.value = 'ready';
  } catch (err) {
    if (seq !== mSeq) return
    Object.assign(metrics, emptyMetrics());
    metricsState.value = 'error';
    metricsErr.value = errText(err);
  }
}

async function loadBands() {
  const seq = ++bSeq;
  bandsState.value = 'loading';
  bandsErr.value = '';
  try {
    const res = await callService(SVC.bands, paramsOf());
    if (seq !== bSeq) return
    bands.value = rowsOf(res);
    bandsState.value = 'ready';
  } catch (err) {
    if (seq !== bSeq) return
    bands.value = [];
    bandsState.value = 'error';
    bandsErr.value = errText(err);
  }
}

async function loadCompare(page) {
  const seq = ++cSeq;
  compare.page = Math.max(1, Number(page) || 1);
  compare.state = 'loading';
  compare.err = '';
  try {
    const res = await callService(SVC.compare, Object.assign(paramsOf(), {
      page: compare.page,
      perPage: COMPARE_PER
    }));
    if (seq !== cSeq) return
    compare.rows = rowsOf(res);
    compare.total = totalOf(res);
    compare.state = 'ready';
  } catch (err) {
    if (seq !== cSeq) return
    compare.rows = [];
    compare.total = 0;
    compare.state = 'error';
    compare.err = errText(err);
  }
}

async function loadDiff(page) {
  const seq = ++dSeq;
  diffTable.page = Math.max(1, Number(page) || 1);
  diffTable.state = 'loading';
  diffTable.err = '';
  try {
    const res = await callService(SVC.diff, Object.assign(paramsOf(), {
      page: diffTable.page,
      perPage: DIFF_PER
    }));
    if (seq !== dSeq) return
    diffTable.rows = rowsOf(res);
    diffTable.total = totalOf(res);
    diffTable.state = 'ready';
  } catch (err) {
    if (seq !== dSeq) return
    diffTable.rows = [];
    diffTable.total = 0;
    diffTable.state = 'error';
    diffTable.err = errText(err);
  }
}

async function reloadAll() {
  booting.value = true;
  try {
    await Promise.all([loadMetrics(), loadBands(), loadCompare(compare.page), loadDiff(diffTable.page)]);
  } finally {
    booting.value = false;
  }
}

function writeQuery() {
  try {
    const q = 'dmin=' + applied.diffMin + '&dmax=' + applied.diffMax + '&dfloor=' + applied.discMin;
    history.replaceState(history.state, '', location.pathname + '?' + q);
  } catch (err) {
    /* 宿主路由可能接管地址栏，失败时静默保留页内状态 */
  }
}

function readQuery() {
  try {
    const sp = new URLSearchParams(location.search || '');
    const lo = sp.has('dmin') ? Number(sp.get('dmin')) : NaN;
    const hi = sp.has('dmax') ? Number(sp.get('dmax')) : NaN;
    const df = sp.has('dfloor') ? Number(sp.get('dfloor')) : NaN;
    if (Number.isFinite(lo) && lo >= 0.3 && lo <= 0.7) diffMin.value = round2(lo);
    if (Number.isFinite(hi) && hi >= 0.4 && hi <= 0.8) diffMax.value = round2(hi);
    if (Number.isFinite(df) && df >= 0.2 && df <= 0.45) discMin.value = round2(df);
    if (diffMax.value - diffMin.value < 0.1) diffMax.value = round2(Math.min(0.8, diffMin.value + 0.1));
  } catch (err) {
    /* 地址栏不可解析时用默认口径 */
  }
  applied.diffMin = diffMin.value;
  applied.diffMax = diffMax.value;
  applied.discMin = discMin.value;
}

function applyCaliber() {
  applied.diffMin = round2(diffMin.value);
  applied.diffMax = round2(diffMax.value);
  applied.discMin = round2(discMin.value);
  writeQuery();
  compare.page = 1;
  diffTable.page = 1;
  loadMetrics();
  loadBands();
  loadCompare(1);
  loadDiff(1);
}

function scheduleApply() {
  if (slideTimer) clearTimeout(slideTimer);
  slideTimer = setTimeout(applyCaliber, 300);
}

function slideValue(ev, fallback) {
  const raw = ev && ev.target ? Number(ev.target.value) : Number(fallback);
  return Number.isFinite(raw) ? raw : Number(fallback)
}

function onLo(ev) {
  let lo = round2(Math.min(0.7, Math.max(0.3, slideValue(ev, diffMin.value))));
  if (lo > diffMax.value - 0.1) {
    diffMax.value = round2(Math.min(0.8, lo + 0.1));
    if (diffMax.value - lo < 0.1) lo = round2(diffMax.value - 0.1);
  }
  diffMin.value = lo;
  scheduleApply();
}

function onHi(ev) {
  let hi = round2(Math.min(0.8, Math.max(0.4, slideValue(ev, diffMax.value))));
  if (hi < diffMin.value + 0.1) {
    diffMin.value = round2(Math.max(0.3, hi - 0.1));
    if (hi - diffMin.value < 0.1) hi = round2(diffMin.value + 0.1);
  }
  diffMax.value = hi;
  scheduleApply();
}

function onDf(ev) {
  discMin.value = round2(Math.min(0.45, Math.max(0.2, slideValue(ev, discMin.value))));
  scheduleApply();
}

function resetCaliber() {
  diffMin.value = DEF.diffMin;
  diffMax.value = DEF.diffMax;
  discMin.value = DEF.discMin;
  if (slideTimer) clearTimeout(slideTimer);
  applyCaliber();
  ElMessage.success('已回到默认口径：难度 30.00% ~ 80.00%、区分度下限 20.00%');
}

function onComparePage(page) {
  loadCompare(page);
}
function onDiffPage(page) {
  loadDiff(page);
}

function hitKpi() {
  caliberDlg.value = true;
}

function pickRow(row, scope) {
  activeId.value = row.id;
  activeScope.value = scope || 'compare';
}

function moveRow(step) {
  const list = activeScope.value === 'diff' ? diffRows.value : compareRows.value;
  if (!list.length) return
  const idx = list.findIndex((r) => r.id === activeId.value);
  const next = idx < 0 ? 0 : Math.min(list.length - 1, Math.max(0, idx + step));
  activeId.value = list[next].id;
}

function openDetail(row) {
  detailRow.value = row;
  detailDlg.value = true;
}

function openShiti() {
  const row = detailRow.value;
  if (!row || !row.shiti_id) {
    ElMessage.warning('该快照未关联试题，无法打开原题');
    return
  }
  shitiDlg.title = '试题原题（只读）· ' + (row.question_no || row.stat_no);
  shitiDlg.path = '/app/' + appId + '/dynamic/' + SHITI_TABLE + '/form';
  shitiDlg.id = row.shiti_id;
  shitiDlg.open = true;
}

function locate(row) {
  if (!row.shiti_id) {
    ElMessage.warning('该快照未关联试题，无法定位回题库');
    return
  }
  const q = '?shitiId=' + encodeURIComponent(row.shiti_id) +
    '&statNo=' + encodeURIComponent(row.stat_no || '') +
    '&from=shiti-zhiliang-kb';
  try {
    location.assign('/app/' + appId + '/dynamic/' + SHITI_TABLE + '/shiti-caozuo-cz' + q);
  } catch (err) {
    ElMessage.error('定位失败：' + errText(err));
  }
}

function openExport() {
  if (!canExport.value) {
    ElMessage.warning('当前口径没有不合格题，无可导出');
    return
  }
  exportDlg.value = true;
}

function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
}

function downloadCsv(rows) {
  const head = ['题号', '试卷', '正确率(%)', '难度(%)', '区分度(%)', '库内结论', '口径判定', '差距(pp)', '建议', '选项分布'];
  const lines = [head.map(csvCell).join(',')];
  rows.forEach((r) => {
    lines.push([
      r.stat_no, r.paper_no, pctText(r.correct_rate), pctText(r.difficulty_index),
      pctText(r.discrimination), r.concl_name, r.verdict,
      (Number(r.off) * 100).toFixed(2), r.summary, r.option_dist
    ].map(csvCell).join(','));
  });
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '试题质量优化清单_' + applied.diffMin + '-' + applied.diffMax + '_' + applied.discMin + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function confirmExport() {
  if (exporting.value) return
  exporting.value = true;
  try {
    const res = await callService(SVC.exportRows, paramsOf());
    const rows = rowsOf(res);
    const cut = rows.slice(0, EXPORT_CAP);
    if (!cut.length) {
      ElMessage.warning('当前口径没有可导出的行');
      return
    }
    downloadCsv(cut.map(enrich));
    exportDlg.value = false;
    ElMessage.success('已导出 ' + cut.length + ' 行' + (rows.length > EXPORT_CAP ? '（已截断至 ' + EXPORT_CAP + ' 行）' : ''));
  } catch (err) {
    ElMessage.error('导出失败：' + errText(err));
  } finally {
    exporting.value = false;
  }
}

function onKeyDown(ev) {
  const tag = ev.target && ev.target.tagName;
  if (ev.key === 'Escape') {
    if (caliberDlg.value) { caliberDlg.value = false; return }
    if (exportDlg.value) { exportDlg.value = false; return }
    if (detailDlg.value) { detailDlg.value = false; return }
    if (shitiDlg.open) { shitiDlg.open = false; return }
    if (tag === 'INPUT') return
    activeId.value = '';
    return
  }
  if (tag === 'INPUT' || tag === 'TEXTAREA') return
  if (ev.key === 'ArrowDown') { ev.preventDefault(); moveRow(1); }
  if (ev.key === 'ArrowUp') { ev.preventDefault(); moveRow(-1); }
  if (ev.key === 'Enter' && activeId.value) {
    const list = activeScope.value === 'diff' ? diffRows.value : compareRows.value;
    const row = list.find((r) => r.id === activeId.value);
    if (row) { ev.preventDefault(); openDetail(row); }
  }
}

onMounted(() => {
  readQuery();
  reloadAll();
  document.addEventListener('keydown', onKeyDown);
});

onBeforeUnmount(() => {
  if (slideTimer) clearTimeout(slideTimer);
  document.removeEventListener('keydown', onKeyDown);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["sz-page", { 'is-focus': focusMode.value }]),
    "data-page-archetype": "A6"
  }, [
    createElementVNode("header", _hoisted_1, [
      _cache[17] || (_cache[17] = createStaticVNode("<div class=\"sz-brand\" data-v-8fe68cb7><span class=\"sz-seal\" aria-hidden=\"true\" data-v-8fe68cb7>题</span><div class=\"sz-brand-text\" data-v-8fe68cb7><h1 class=\"sz-title\" data-v-8fe68cb7>试题质量分析看板</h1><p class=\"sz-sub\" data-v-8fe68cb7>阈值口径 → KPI → 结论分布与难度十档 → 实测/目标双栏对照 → 不合格差异表与优化清单 · 只读</p></div></div>", 1)),
      createElementVNode("div", _hoisted_2, [
        createElementVNode("span", _hoisted_3, "更新 " + toDisplayString(clock(metrics.server_now)), 1),
        createElementVNode("button", {
          class: "sz-btn is-line",
          type: "button",
          disabled: booting.value,
          onClick: reloadAll
        }, [
          _cache[14] || (_cache[14] = createElementVNode("span", { "aria-hidden": "true" }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(booting.value ? '刷新中…' : '刷新'), 1)
        ], 8, _hoisted_4),
        createElementVNode("button", {
          class: "sz-btn is-line",
          type: "button",
          "aria-pressed": focusMode.value,
          onClick: _cache[0] || (_cache[0] = $event => (focusMode.value = !focusMode.value))
        }, [
          _cache[15] || (_cache[15] = createElementVNode("span", { "aria-hidden": "true" }, "⛶", -1)),
          createElementVNode("span", null, toDisplayString(focusMode.value ? '退出专注' : '专注视图'), 1)
        ], 8, _hoisted_5),
        createElementVNode("button", {
          class: "sz-btn is-primary",
          type: "button",
          disabled: !canExport.value || exporting.value,
          title: canExport.value ? '导出当前口径的优化清单 CSV' : '当前口径没有不合格题，无可导出',
          onClick: openExport
        }, [
          _cache[16] || (_cache[16] = createElementVNode("span", { "aria-hidden": "true" }, "⭳", -1)),
          createElementVNode("span", null, toDisplayString(exporting.value ? '导出中…' : '导出优化清单'), 1)
        ], 8, _hoisted_6)
      ])
    ]),
    createElementVNode("section", _hoisted_7, [
      createElementVNode("div", _hoisted_8, [
        _cache[23] || (_cache[23] = createElementVNode("span", { class: "sz-caliber-tag" }, "判定口径", -1)),
        createElementVNode("p", _hoisted_9, [
          _cache[18] || (_cache[18] = createTextVNode(" 难度目标 ", -1)),
          createElementVNode("b", null, toDisplayString(pctText(diffMin.value)), 1),
          _cache[19] || (_cache[19] = createTextVNode(" ~ ", -1)),
          createElementVNode("b", null, toDisplayString(pctText(diffMax.value)), 1),
          _cache[20] || (_cache[20] = createTextVNode(" · 区分度下限 ", -1)),
          createElementVNode("b", null, toDisplayString(pctText(discMin.value)), 1),
          _cache[21] || (_cache[21] = createTextVNode(" · 正确率期望 ", -1)),
          createElementVNode("b", null, toDisplayString(pctText(1 - diffMax.value)), 1),
          _cache[22] || (_cache[22] = createTextVNode(" ~ ", -1)),
          createElementVNode("b", null, toDisplayString(pctText(1 - diffMin.value)), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("label", _hoisted_11, [
          createElementVNode("span", _hoisted_12, [
            _cache[24] || (_cache[24] = createTextVNode("难度下限", -1)),
            createElementVNode("i", null, toDisplayString(pctText(diffMin.value)), 1)
          ]),
          createElementVNode("input", {
            class: "sz-range",
            type: "range",
            min: "0.3",
            max: "0.7",
            step: "0.01",
            value: diffMin.value,
            "aria-label": "难度目标下限",
            onInput: onLo
          }, null, 40, _hoisted_13)
        ]),
        createElementVNode("label", _hoisted_14, [
          createElementVNode("span", _hoisted_15, [
            _cache[25] || (_cache[25] = createTextVNode("难度上限", -1)),
            createElementVNode("i", null, toDisplayString(pctText(diffMax.value)), 1)
          ]),
          createElementVNode("input", {
            class: "sz-range",
            type: "range",
            min: "0.4",
            max: "0.8",
            step: "0.01",
            value: diffMax.value,
            "aria-label": "难度目标上限",
            onInput: onHi
          }, null, 40, _hoisted_16)
        ]),
        createElementVNode("label", _hoisted_17, [
          createElementVNode("span", _hoisted_18, [
            _cache[26] || (_cache[26] = createTextVNode("区分度下限", -1)),
            createElementVNode("i", null, toDisplayString(pctText(discMin.value)), 1)
          ]),
          createElementVNode("input", {
            class: "sz-range",
            type: "range",
            min: "0.2",
            max: "0.45",
            step: "0.01",
            value: discMin.value,
            "aria-label": "区分度下限",
            onInput: onDf
          }, null, 40, _hoisted_19)
        ])
      ]),
      createElementVNode("div", _hoisted_20, [
        createElementVNode("span", _hoisted_21, toDisplayString(metricsState.value === 'loading' ? '—' : fmtInt(metrics.unqual_cnt)), 1),
        createElementVNode("span", _hoisted_22, "不合格 / " + toDisplayString(fmtInt(metrics.base_cnt)) + " 题", 1),
        createElementVNode("span", {
          class: normalizeClass(["sz-hit-rate", { 'is-alert': hitRateHigh.value }])
        }, toDisplayString(rateText(metrics.unqual_rate)), 3)
      ]),
      createElementVNode("div", _hoisted_23, [
        createElementVNode("button", {
          class: "sz-btn is-ghost",
          type: "button",
          onClick: resetCaliber
        }, "重置默认口径"),
        createElementVNode("button", {
          class: "sz-btn is-ghost",
          type: "button",
          onClick: _cache[1] || (_cache[1] = $event => (caliberDlg.value = true))
        }, "判定口径")
      ])
    ]),
    createElementVNode("div", _hoisted_24, [
      createElementVNode("section", _hoisted_25, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("button", {
            key: card.key,
            type: "button",
            class: normalizeClass(["sz-kpi", 'is-' + card.tone]),
            title: card.hint,
            onClick: $event => (hitKpi())
          }, [
            createElementVNode("span", _hoisted_27, toDisplayString(card.glyph), 1),
            createElementVNode("b", _hoisted_28, [
              createTextVNode(toDisplayString(card.value), 1),
              (card.unit)
                ? (openBlock(), createElementBlock("i", _hoisted_29, toDisplayString(card.unit), 1))
                : createCommentVNode("", true)
            ]),
            createElementVNode("span", _hoisted_30, toDisplayString(card.name), 1),
            createElementVNode("span", _hoisted_31, toDisplayString(card.hint), 1)
          ], 10, _hoisted_26))
        }), 128))
      ]),
      createElementVNode("section", _hoisted_32, [
        createElementVNode("div", _hoisted_33, [
          _cache[28] || (_cache[28] = createElementVNode("header", { class: "sz-zone-head" }, [
            createElementVNode("h2", null, "四类结论分布"),
            createElementVNode("span", { class: "sz-zone-note" }, "失效 → 过难 → 过易 → 低区分（互斥）")
          ], -1)),
          createElementVNode("div", _hoisted_34, [
            createElementVNode("div", _hoisted_35, [
              (openBlock(), createElementBlock("svg", _hoisted_36, [
                _cache[27] || (_cache[27] = createElementVNode("circle", {
                  class: "sz-ring-track",
                  cx: "60",
                  cy: "60",
                  r: "46"
                }, null, -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(ringSegs.value, (s) => {
                  return (openBlock(), createElementBlock("circle", {
                    key: s.key,
                    class: normalizeClass(["sz-ring-seg", 'is-' + s.key]),
                    cx: "60",
                    cy: "60",
                    r: "46",
                    "stroke-dasharray": s.dash + ' ' + (ringC - s.dash),
                    "stroke-dashoffset": s.offset
                  }, null, 10, _hoisted_37))
                }), 128))
              ])),
              createElementVNode("div", _hoisted_38, [
                createElementVNode("b", null, toDisplayString(fmtInt(metrics.unqual_cnt)), 1),
                createElementVNode("span", null, "不合格 / 合格 " + toDisplayString(fmtInt(qualifiedCnt.value)), 1)
              ])
            ]),
            createElementVNode("ul", _hoisted_39, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(ringSegs.value, (s) => {
                return (openBlock(), createElementBlock("li", {
                  key: s.key,
                  class: normalizeClass({ 'is-zero': !s.cnt })
                }, [
                  createElementVNode("i", {
                    class: "sz-legend-dot",
                    style: normalizeStyle({ background: s.color }),
                    "aria-hidden": "true"
                  }, null, 4),
                  createElementVNode("span", _hoisted_40, toDisplayString(s.name), 1),
                  createElementVNode("b", null, toDisplayString(fmtInt(s.cnt)), 1),
                  createElementVNode("em", null, toDisplayString(s.share), 1)
                ], 2))
              }), 128))
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_41, [
          createElementVNode("header", _hoisted_42, [
            _cache[29] || (_cache[29] = createElementVNode("h2", null, "难度十档分布", -1)),
            createElementVNode("span", _hoisted_43, "区间内 " + toDisplayString(fmtInt(inBandCnt.value)) + " 条 · 区间外 " + toDisplayString(fmtInt(outBandCnt.value)) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_44, [
            (bandsState.value === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_45, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(10, (n) => {
                    return createElementVNode("span", {
                      key: n,
                      class: "sz-skeleton-bar"
                    })
                  }), 64))
                ]))
              : (bandsState.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_46, [
                    _cache[30] || (_cache[30] = createElementVNode("span", {
                      class: "sz-state-ico",
                      "aria-hidden": "true"
                    }, "!", -1)),
                    createElementVNode("p", null, "难度分档加载失败：" + toDisplayString(bandsErr.value), 1),
                    createElementVNode("button", {
                      class: "sz-btn is-line",
                      type: "button",
                      onClick: loadBands
                    }, "重试")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_47, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(bandBars.value, (b) => {
                      return (openBlock(), createElementBlock("div", {
                        key: b.key,
                        class: "sz-bar-col",
                        title: b.tip
                      }, [
                        createElementVNode("span", _hoisted_49, toDisplayString(b.count ? b.count : ''), 1),
                        createElementVNode("span", _hoisted_50, [
                          createElementVNode("span", {
                            class: normalizeClass(["sz-bar", 'is-' + b.tone]),
                            style: normalizeStyle({ height: b.height })
                          }, null, 6)
                        ]),
                        createElementVNode("span", _hoisted_51, toDisplayString(b.label), 1)
                      ], 8, _hoisted_48))
                    }), 128))
                  ]))
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_52, [
        createElementVNode("header", _hoisted_53, [
          _cache[31] || (_cache[31] = createElementVNode("h2", null, "实测 / 目标口径 双栏对照", -1)),
          createElementVNode("span", _hoisted_54, "每题一行、两栏同一排序 · 每页 12 条 · 共 " + toDisplayString(fmtInt(compare.total)) + " 题", 1),
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "sz-chip" }, "偏离目标降序", -1))
        ]),
        _cache[42] || (_cache[42] = createElementVNode("div", {
          class: "sz-compare-cols",
          "aria-hidden": "true"
        }, [
          createElementVNode("span", null, "实测（M20 原值 ×100）"),
          createElementVNode("span", null, "差异"),
          createElementVNode("span", null, "目标口径（当前滑块）")
        ], -1)),
        createElementVNode("div", _hoisted_55, [
          (compare.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_56, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "sz-skeleton-row"
                  })
                }), 64))
              ]))
            : (compare.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_57, [
                  _cache[33] || (_cache[33] = createElementVNode("span", {
                    class: "sz-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, "双栏对照加载失败：" + toDisplayString(compare.err), 1),
                  createElementVNode("button", {
                    class: "sz-btn is-line",
                    type: "button",
                    onClick: _cache[2] || (_cache[2] = $event => (loadCompare(compare.page)))
                  }, "重试")
                ]))
              : (!compareRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [
                    _cache[34] || (_cache[34] = createElementVNode("span", {
                      class: "sz-state-ico",
                      "aria-hidden": "true"
                    }, "∅", -1)),
                    _cache[35] || (_cache[35] = createElementVNode("p", null, "当前口径下没有可对照的试题快照", -1)),
                    _cache[36] || (_cache[36] = createElementVNode("span", { class: "sz-state-sub" }, "把难度区间放宽或把区分度下限调低后再看", -1)),
                    createElementVNode("button", {
                      class: "sz-btn is-line",
                      type: "button",
                      onClick: resetCaliber
                    }, "重置默认口径")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(compareRows.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 'c-' + row.id,
                      class: normalizeClass(["sz-crow", { 'is-active': activeId.value === row.id, 'is-fail': row.verdict !== '合格' }]),
                      role: "row",
                      tabindex: "0",
                      "aria-selected": activeId.value === row.id,
                      onClick: $event => (pickRow(row, 'compare')),
                      onKeydown: withKeys(withModifiers($event => (openDetail(row)), ["prevent"]), ["enter"])
                    }, [
                      createElementVNode("div", _hoisted_60, [
                        createElementVNode("div", _hoisted_61, [
                          createElementVNode("button", {
                            class: "sz-link",
                            type: "button",
                            title: row.title,
                            onClick: withModifiers($event => (openDetail(row)), ["stop"])
                          }, toDisplayString(row.stat_no), 9, _hoisted_62),
                          createElementVNode("span", _hoisted_63, toDisplayString(row.concl_name || '未定'), 1)
                        ]),
                        createElementVNode("dl", _hoisted_64, [
                          createElementVNode("div", null, [
                            _cache[37] || (_cache[37] = createElementVNode("dt", null, "正确率", -1)),
                            createElementVNode("dd", null, toDisplayString(pctText(row.correct_rate)), 1)
                          ]),
                          createElementVNode("div", null, [
                            _cache[38] || (_cache[38] = createElementVNode("dt", null, "难度", -1)),
                            createElementVNode("dd", null, toDisplayString(pctText(row.difficulty_index)), 1)
                          ]),
                          createElementVNode("div", null, [
                            _cache[39] || (_cache[39] = createElementVNode("dt", null, "区分度", -1)),
                            createElementVNode("dd", null, toDisplayString(pctText(row.discrimination)), 1)
                          ]),
                          createElementVNode("div", null, [
                            _cache[40] || (_cache[40] = createElementVNode("dt", null, "样本量", -1)),
                            createElementVNode("dd", null, toDisplayString(fmtInt(row.answer_count)), 1)
                          ])
                        ])
                      ]),
                      createElementVNode("div", _hoisted_65, [
                        createElementVNode("span", {
                          class: normalizeClass(["sz-verdict", 'is-' + verdictKey(row.verdict)])
                        }, toDisplayString(row.verdict), 3),
                        createElementVNode("div", {
                          class: normalizeClass(["sz-delta", 'is-' + row.dir])
                        }, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: row.deltaWidth })
                          }, null, 4)
                        ], 2),
                        createElementVNode("span", _hoisted_66, toDisplayString(ppText(row.off)), 1)
                      ]),
                      createElementVNode("div", _hoisted_67, [
                        createElementVNode("span", null, "难度 " + toDisplayString(pctText(diffMin.value)) + " ~ " + toDisplayString(pctText(diffMax.value)), 1),
                        createElementVNode("span", null, "区分度 ≥ " + toDisplayString(pctText(discMin.value)), 1),
                        createElementVNode("span", null, "正确率 " + toDisplayString(pctText(1 - diffMax.value)) + " ~ " + toDisplayString(pctText(1 - diffMin.value)), 1)
                      ])
                    ], 42, _hoisted_59))
                  }), 128))
        ]),
        createElementVNode("footer", _hoisted_68, [
          _cache[41] || (_cache[41] = createElementVNode("span", { class: "sz-foot-note" }, "两栏同序：偏离目标 → 难度 → id", -1)),
          createVNode(_component_el_pagination, {
            layout: "total, prev, pager, next",
            total: compare.total,
            "page-size": _ctx.comparePer,
            "current-page": compare.page,
            "pager-count": 5,
            background: "",
            onCurrentChange: onComparePage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_69, [
        createElementVNode("header", _hoisted_70, [
          _cache[43] || (_cache[43] = createElementVNode("h2", null, "不合格题差异表", -1)),
          _cache[44] || (_cache[44] = createElementVNode("span", { class: "sz-zone-note" }, "只列当前口径判为不合格的题 · 建议取 summary 原文 · 每页 20 条", -1)),
          createElementVNode("span", _hoisted_71, toDisplayString(fmtInt(diffTable.total)) + " 条命中", 1)
        ]),
        createElementVNode("div", _hoisted_72, [
          (diffTable.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_73, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "sz-skeleton-row"
                  })
                }), 64))
              ]))
            : (diffTable.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_74, [
                  _cache[45] || (_cache[45] = createElementVNode("span", {
                    class: "sz-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, "差异表加载失败：" + toDisplayString(diffTable.err), 1),
                  createElementVNode("button", {
                    class: "sz-btn is-line",
                    type: "button",
                    onClick: _cache[3] || (_cache[3] = $event => (loadDiff(diffTable.page)))
                  }, "重试")
                ]))
              : (!diffRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_75, [
                    _cache[46] || (_cache[46] = createElementVNode("span", {
                      class: "sz-state-ico",
                      "aria-hidden": "true"
                    }, "✓", -1)),
                    _cache[47] || (_cache[47] = createElementVNode("p", null, "本期无不合格题（当前口径）", -1)),
                    _cache[48] || (_cache[48] = createElementVNode("span", { class: "sz-state-sub" }, "阈值收紧到「不合格 0 条」时，差异表与优化清单都为空", -1)),
                    createElementVNode("button", {
                      class: "sz-btn is-line",
                      type: "button",
                      onClick: resetCaliber
                    }, "重置默认口径")
                  ]))
                : (openBlock(), createElementBlock("table", _hoisted_76, [
                    _cache[49] || (_cache[49] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "is-no" }, "题号"),
                        createElementVNode("th", null, "试卷"),
                        createElementVNode("th", null, "正确率"),
                        createElementVNode("th", null, "难度"),
                        createElementVNode("th", null, "区分度"),
                        createElementVNode("th", null, "判定"),
                        createElementVNode("th", null, "差距"),
                        createElementVNode("th", { class: "is-note" }, "建议"),
                        createElementVNode("th", { class: "is-act" }, "动作")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(diffRows.value, (r) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: 'd-' + r.id,
                          class: normalizeClass({ 'is-active': activeId.value === r.id }),
                          onClick: $event => (pickRow(r, 'diff'))
                        }, [
                          createElementVNode("td", _hoisted_78, [
                            createElementVNode("button", {
                              class: "sz-link",
                              type: "button",
                              title: r.title,
                              onClick: withModifiers($event => (openDetail(r)), ["stop"])
                            }, toDisplayString(r.stat_no), 9, _hoisted_79)
                          ]),
                          createElementVNode("td", {
                            title: r.paper_title || ''
                          }, toDisplayString(r.paper_no || '—'), 9, _hoisted_80),
                          createElementVNode("td", null, toDisplayString(pctText(r.correct_rate)), 1),
                          createElementVNode("td", null, toDisplayString(pctText(r.difficulty_index)), 1),
                          createElementVNode("td", null, toDisplayString(pctText(r.discrimination)), 1),
                          createElementVNode("td", null, [
                            createElementVNode("span", {
                              class: normalizeClass(["sz-tag", 'is-' + verdictKey(r.verdict)])
                            }, toDisplayString(r.verdict), 3)
                          ]),
                          createElementVNode("td", null, toDisplayString(ppText(r.off)), 1),
                          createElementVNode("td", {
                            class: "is-note",
                            title: r.summary || ''
                          }, [
                            createElementVNode("span", null, toDisplayString(r.summary || '—'), 1)
                          ], 8, _hoisted_81),
                          createElementVNode("td", _hoisted_82, [
                            createElementVNode("button", {
                              class: "sz-mini",
                              type: "button",
                              disabled: !r.shiti_id,
                              title: r.shiti_id ? '带 shitiId 定位到试题维护台' : '该快照未关联试题（关系表无 shiti_id）',
                              onClick: withModifiers($event => (locate(r)), ["stop"])
                            }, " 定位回题库 ", 8, _hoisted_83)
                          ])
                        ], 10, _hoisted_77))
                      }), 128))
                    ])
                  ]))
        ]),
        createElementVNode("footer", _hoisted_84, [
          _cache[50] || (_cache[50] = createElementVNode("span", { class: "sz-foot-note" }, "题号 → 单题详情（只读）· 动作列按关系表 shiti_id 带参定位", -1)),
          createVNode(_component_el_pagination, {
            layout: "total, prev, pager, next",
            total: diffTable.total,
            "page-size": _ctx.diffPer,
            "current-page": diffTable.page,
            "pager-count": 5,
            background: "",
            onCurrentChange: onDiffPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("footer", _hoisted_85, [
        createElementVNode("button", {
          class: "sz-foot-toggle",
          type: "button",
          onClick: _cache[4] || (_cache[4] = $event => (bandOpen.value = !bandOpen.value))
        }, toDisplayString(bandOpen.value ? '收起口径说明' : '展开口径说明'), 1),
        createElementVNode("p", _hoisted_86, " 口径基数 " + toDisplayString(fmtInt(metrics.base_cnt)) + " 条（已生成 " + toDisplayString(fmtInt(metrics.generated_cnt)) + " + 已归档 " + toDisplayString(fmtInt(metrics.archived_cnt)) + "；生成中 " + toDisplayString(fmtInt(generatingCnt.value)) + " 不计）· 难度＝1−正确率 · 判定优先级 失效→过难→过易→低区分 · 库内结论不改写 ", 1),
        (bandOpen.value)
          ? (openBlock(), createElementBlock("div", _hoisted_87, [...(_cache[51] || (_cache[51] = [
              createElementVNode("p", null, "① 分母：只算 M20 的已生成与已归档快照，生成中不计入任何指标；样本量取 answer_count 原值。", -1),
              createElementVNode("p", null, "② 量纲：M20 存 0~1 系数，页面统一乘 100 保留两位小数；难度与正确率互补，正确率期望＝[1−上限, 1−下限]。", -1),
              createElementVNode("p", null, "③ 判定：失效（库内结论）优先，其次过难、过易、低区分，四桶互斥；判定只在本页计算，不写回任何表。", -1)
            ]))]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: caliberDlg.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((caliberDlg).value = $event)),
      title: "判定口径",
      width: "560px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "sz-btn is-primary",
          type: "button",
          onClick: _cache[5] || (_cache[5] = $event => (caliberDlg.value = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_88, [
          createElementVNode("dl", _hoisted_89, [
            createElementVNode("div", null, [
              _cache[52] || (_cache[52] = createElementVNode("dt", null, "难度目标", -1)),
              createElementVNode("dd", null, toDisplayString(pctText(diffMin.value)) + " ~ " + toDisplayString(pctText(diffMax.value)) + "（默认 30.00% ~ 80.00%）", 1)
            ]),
            createElementVNode("div", null, [
              _cache[53] || (_cache[53] = createElementVNode("dt", null, "区分度下限", -1)),
              createElementVNode("dd", null, "≥ " + toDisplayString(pctText(discMin.value)) + "（默认 20.00%，可调到 45.00%）", 1)
            ]),
            createElementVNode("div", null, [
              _cache[54] || (_cache[54] = createElementVNode("dt", null, "正确率期望", -1)),
              createElementVNode("dd", null, toDisplayString(pctText(1 - diffMax.value)) + " ~ " + toDisplayString(pctText(1 - diffMin.value)) + "（由难度区间反算）", 1)
            ]),
            _cache[56] || (_cache[56] = createElementVNode("div", null, [
              createElementVNode("dt", null, "判定顺序"),
              createElementVNode("dd", null, "失效 → 过难 → 过易 → 低区分 → 合格，一条题只进一个桶")
            ], -1)),
            createElementVNode("div", null, [
              _cache[55] || (_cache[55] = createElementVNode("dt", null, "当前命中", -1)),
              createElementVNode("dd", null, "不合格 " + toDisplayString(fmtInt(metrics.unqual_cnt)) + " 条 / 口径 " + toDisplayString(fmtInt(metrics.base_cnt)) + " 条（" + toDisplayString(rateText(metrics.unqual_rate)) + "）", 1)
            ]),
            _cache[57] || (_cache[57] = createElementVNode("div", null, [
              createElementVNode("dt", null, "与库内结论"),
              createElementVNode("dd", null, "库内结论取 category_id，本页只展示不写回；两者不一致时差异即「为什么差」的证据")
            ], -1))
          ]),
          _cache[58] || (_cache[58] = createElementVNode("p", { class: "sz-dlg-lead" }, "阈值只写地址 query 与服务入参，不写 M20／M02／M09，刷新与分享可复现同一视图。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailDlg.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((detailDlg).value = $event)),
      title: "单题快照详情（只读）",
      width: "720px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "sz-btn is-line",
          type: "button",
          onClick: _cache[7] || (_cache[7] = $event => (detailDlg.value = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "sz-btn is-primary",
          type: "button",
          disabled: !detailRow.value || !detailRow.value.shiti_id,
          title: detailRow.value && detailRow.value.shiti_id ? '打开生成 form（mode=view）' : '该快照未关联试题',
          onClick: openShiti
        }, " 试题原题 ", 8, _hoisted_97)
      ]),
      default: withCtx(() => [
        (detailRow.value)
          ? (openBlock(), createElementBlock("div", _hoisted_90, [
              createElementVNode("div", _hoisted_91, [
                createElementVNode("b", null, toDisplayString(detailRow.value.stat_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["sz-tag", 'is-' + verdictKey(detailRow.value.verdict)])
                }, toDisplayString(detailRow.value.verdict), 3),
                createElementVNode("span", _hoisted_92, "库内：" + toDisplayString(detailRow.value.concl_name || '未定'), 1),
                createElementVNode("span", _hoisted_93, toDisplayString(detailRow.value.biz_name || '—'), 1)
              ]),
              createElementVNode("dl", _hoisted_94, [
                createElementVNode("div", null, [
                  _cache[59] || (_cache[59] = createElementVNode("dt", null, "分析主题", -1)),
                  createElementVNode("dd", null, toDisplayString(detailRow.value.title || '—'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[60] || (_cache[60] = createElementVNode("dt", null, "试卷 / 题号", -1)),
                  createElementVNode("dd", null, toDisplayString(detailRow.value.paper_no || '—') + " / " + toDisplayString(detailRow.value.question_no || '—'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[61] || (_cache[61] = createElementVNode("dt", null, "正确率 / 难度", -1)),
                  createElementVNode("dd", null, toDisplayString(pctText(detailRow.value.correct_rate)) + " / " + toDisplayString(pctText(detailRow.value.difficulty_index)), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[62] || (_cache[62] = createElementVNode("dt", null, "区分度 / 样本量", -1)),
                  createElementVNode("dd", null, toDisplayString(pctText(detailRow.value.discrimination)) + " / " + toDisplayString(fmtInt(detailRow.value.answer_count)), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[63] || (_cache[63] = createElementVNode("dt", null, "偏离目标", -1)),
                  createElementVNode("dd", null, toDisplayString(ppText(detailRow.value.off)) + "（当前口径 " + toDisplayString(pctText(diffMin.value)) + " ~ " + toDisplayString(pctText(diffMax.value)) + "）", 1)
                ]),
                createElementVNode("div", null, [
                  _cache[64] || (_cache[64] = createElementVNode("dt", null, "选项分布原文", -1)),
                  createElementVNode("dd", _hoisted_95, toDisplayString(detailRow.value.option_dist || '—'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[65] || (_cache[65] = createElementVNode("dt", null, "优化建议原文", -1)),
                  createElementVNode("dd", _hoisted_96, toDisplayString(detailRow.value.summary || '—'), 1)
                ])
              ]),
              _cache[66] || (_cache[66] = createElementVNode("p", { class: "sz-dlg-lead" }, "本页只读：判定与偏离由当前阈值算出，不写回库内结论、建议与选项分布。", -1))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: shitiDlg.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((shitiDlg.open) = $event)),
      title: shitiDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_98, [
          (shitiDlg.open && shitiDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: shitiDlg.path,
                mode: "view",
                id: shitiDlg.id,
                onSuccess: _cache[9] || (_cache[9] = $event => (shitiDlg.open = false)),
                onSwitchMode: _cache[10] || (_cache[10] = $event => (shitiDlg.open = false))
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((exportDlg).value = $event)),
      title: "导出优化清单",
      width: "520px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "sz-btn is-line",
          type: "button",
          disabled: exporting.value,
          onClick: _cache[12] || (_cache[12] = $event => (exportDlg.value = false))
        }, "取消", 8, _hoisted_101),
        createElementVNode("button", {
          class: "sz-btn is-primary",
          type: "button",
          disabled: exporting.value,
          onClick: confirmExport
        }, toDisplayString(exporting.value ? '导出中…' : '确认导出'), 9, _hoisted_102)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          createElementVNode("dl", _hoisted_100, [
            createElementVNode("div", null, [
              _cache[67] || (_cache[67] = createElementVNode("dt", null, "导出范围", -1)),
              createElementVNode("dd", null, toDisplayString(caliberSummary.value), 1)
            ]),
            createElementVNode("div", null, [
              _cache[68] || (_cache[68] = createElementVNode("dt", null, "预计行数", -1)),
              createElementVNode("dd", null, toDisplayString(fmtInt(diffTable.total)) + " 行（上限 5000 行）", 1)
            ]),
            _cache[69] || (_cache[69] = createElementVNode("div", null, [
              createElementVNode("dt", null, "导出列"),
              createElementVNode("dd", null, "题号／试卷／正确率／难度／区分度／库内结论／口径判定／差距／建议／选项分布")
            ], -1))
          ]),
          _cache[70] || (_cache[70] = createElementVNode("p", { class: "sz-dlg-lead" }, "只导出当前口径判为不合格的题，option_dist 与 summary 原样带出、不重算；不改任何字段。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8fe68cb7"]]);

export { Page, Page as default };
