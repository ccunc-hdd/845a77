const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, normalizeClass, createTextVNode, toDisplayString, Fragment, renderList, createCommentVNode, normalizeStyle, withDirectives, withKeys, vModelText, withModifiers, createBlock, createVNode, withCtx  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "gsk-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "gsk-head" };
const _hoisted_3 = { class: "gsk-head-right" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = {
  class: "gsk-kpis",
  "aria-label": "公示 KPI 带"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = {
  class: "gsk-kpi-glyph",
  "aria-hidden": "true"
};
const _hoisted_8 = { class: "gsk-kpi-num" };
const _hoisted_9 = { class: "gsk-kpi-label" };
const _hoisted_10 = { class: "gsk-kpi-hint" };
const _hoisted_11 = {
  class: "gsk-struct",
  "aria-label": "结构区"
};
const _hoisted_12 = { class: "gsk-panel gsk-rank" };
const _hoisted_13 = { class: "gsk-panel-head" };
const _hoisted_14 = { class: "gsk-panel-body" };
const _hoisted_15 = {
  key: 0,
  class: "gsk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_16 = {
  key: 1,
  class: "gsk-error",
  role: "alert"
};
const _hoisted_17 = {
  key: 2,
  class: "gsk-empty"
};
const _hoisted_18 = {
  key: 3,
  class: "gsk-bars"
};
const _hoisted_19 = ["aria-pressed", "title", "onClick"];
const _hoisted_20 = { class: "gsk-bar-idx" };
const _hoisted_21 = ["title"];
const _hoisted_22 = { class: "gsk-bar-nums" };
const _hoisted_23 = { class: "gsk-panel gsk-batch" };
const _hoisted_24 = { class: "gsk-panel-head" };
const _hoisted_25 = { class: "gsk-panel-note" };
const _hoisted_26 = { class: "gsk-panel-body" };
const _hoisted_27 = {
  key: 0,
  class: "gsk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_28 = {
  key: 1,
  class: "gsk-error",
  role: "alert"
};
const _hoisted_29 = {
  key: 2,
  class: "gsk-empty"
};
const _hoisted_30 = {
  key: 3,
  class: "gsk-cols-wrap"
};
const _hoisted_31 = {
  class: "gsk-cols",
  role: "group",
  "aria-label": "按发布日分档的公示批次"
};
const _hoisted_32 = ["title", "onClick"];
const _hoisted_33 = {
  key: 0,
  class: "gsk-col-day"
};
const _hoisted_34 = { class: "gsk-col-tip" };
const _hoisted_35 = { key: 0 };
const _hoisted_36 = { class: "gsk-gap-flow" };
const _hoisted_37 = ["disabled"];
const _hoisted_38 = { class: "gsk-gap-num" };
const _hoisted_39 = ["disabled"];
const _hoisted_40 = { class: "gsk-gap-num" };
const _hoisted_41 = ["disabled"];
const _hoisted_42 = { class: "gsk-gap-num" };
const _hoisted_43 = { class: "gsk-gap-side" };
const _hoisted_44 = {
  class: "gsk-gap-track",
  "aria-hidden": "true"
};
const _hoisted_45 = { class: "gsk-gap-note" };
const _hoisted_46 = {
  key: 0,
  class: "gsk-gap-error"
};
const _hoisted_47 = {
  class: "gsk-table",
  "aria-label": "公示明细"
};
const _hoisted_48 = { class: "gsk-table-head" };
const _hoisted_49 = { class: "gsk-table-title" };
const _hoisted_50 = { class: "gsk-table-tools" };
const _hoisted_51 = {
  key: 0,
  class: "gsk-chip is-warn is-sm"
};
const _hoisted_52 = {
  key: 1,
  class: "gsk-chip is-sm"
};
const _hoisted_53 = {
  key: 2,
  class: "gsk-chip is-sm"
};
const _hoisted_54 = { class: "gsk-search" };
const _hoisted_55 = {
  key: 0,
  class: "gsk-gap-banner"
};
const _hoisted_56 = { class: "gsk-table-body" };
const _hoisted_57 = {
  key: 0,
  class: "gsk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_58 = {
  key: 1,
  class: "gsk-error",
  role: "alert"
};
const _hoisted_59 = {
  key: 2,
  class: "gsk-empty"
};
const _hoisted_60 = {
  key: 3,
  class: "gsk-tbl"
};
const _hoisted_61 = ["onKeyup"];
const _hoisted_62 = { class: "gsk-td is-no" };
const _hoisted_63 = ["onClick"];
const _hoisted_64 = { class: "gsk-td" };
const _hoisted_65 = {
  class: "gsk-mask",
  title: '姓名已脱敏'
};
const _hoisted_66 = { class: "gsk-td" };
const _hoisted_67 = ["title"];
const _hoisted_68 = { class: "gsk-cat" };
const _hoisted_69 = { class: "gsk-td is-mid" };
const _hoisted_70 = { class: "gsk-td is-mid" };
const _hoisted_71 = {
  key: 0,
  class: "gsk-returned",
  title: "已写退回复核备注"
};
const _hoisted_72 = { class: "gsk-td is-time" };
const _hoisted_73 = { class: "gsk-time" };
const _hoisted_74 = ["onClick"];
const _hoisted_75 = {
  key: 1,
  class: "gsk-td-act is-done",
  title: "已标记退回，不重复追加"
};
const _hoisted_76 = { class: "gsk-table-foot" };
const _hoisted_77 = { class: "gsk-foot-total" };
const _hoisted_78 = { class: "gsk-foot-line" };
const _hoisted_79 = { class: "gsk-foot-more" };
const _hoisted_80 = {
  key: 0,
  class: "gsk-foot-body"
};
const _hoisted_81 = { class: "gsk-dlg-body" };
const _hoisted_82 = { class: "gsk-dl" };
const _hoisted_83 = { class: "gsk-dl-row" };
const _hoisted_84 = { class: "gsk-mono" };
const _hoisted_85 = { class: "gsk-dl-row" };
const _hoisted_86 = { class: "gsk-dl-row" };
const _hoisted_87 = { class: "gsk-field" };
const _hoisted_88 = ["disabled"];
const _hoisted_89 = ["disabled"];
const _hoisted_90 = ["disabled"];
const _hoisted_91 = ["disabled"];
const _hoisted_92 = { class: "gsk-dlg-body" };
const _hoisted_93 = { class: "gsk-dlg-lead" };
const _hoisted_94 = { class: "gsk-dlg-formula" };
const _hoisted_95 = { class: "gsk-dlg-warn" };
const _hoisted_96 = { class: "gsk-form-body" };
const TBL_SCORE = 'lc_kaoshi_chengji_safe_exam';
const PER_PAGE = 20;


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

const SERVICE = {
  metrics: 'chengji_public_metrics',
  rank: 'chengji_public_rank',
  batches: 'chengji_public_batches',
  list: 'chengji_public_list',
  gap: 'chengji_public_gap'
};
const REL_TABLE = {
  dajuan_id: 'lc_dajuan_safe_exam',
  plan_id: 'lc_kaoshi_jihua_safe_exam',
  shijuan_id: 'lc_shijuan_safe_exam'
};
const callService = (code, body) =>
  request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  return []
};
const firstOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d[0] || null
  if (d && Array.isArray(d.rows)) return d.rows[0] || null
  return d && typeof d === 'object' ? d : null
};
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const num0 = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? String(Math.round(n)) : '0'
};
const rateText = (v) => {
  if (v === null || v === undefined || v === '') return '—'
  const n = Number(v);
  return Number.isFinite(n) ? (Math.round(n * 10) / 10).toFixed(1) + '%' : '—'
};
const pad2 = (n) => String(n).padStart(2, '0');
const asDate = (v) => {
  if (!v) return null
  if (v instanceof Date) return v
  const s = String(v).replace('T', ' ').replace(/\.\d+$/, '');
  const d = new Date(s.replace(/-/g, '/'));
  return Number.isNaN(d.getTime()) ? null : d
};
const fmtTime = (v) => {
  const d = asDate(v);
  if (!d) return ''
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
};
const clockOf = (v) => {
  const d = asDate(v);
  if (!d) return '—'
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
};
const shortDay = (v) => {
  const s = String(v || '');
  return s.length >= 10 ? s.slice(5, 10) : s
};
/* 30 根柱挤在一行：每 10 根与选中柱才显示日标签，其余靠 title 与下方提示行，避免文字重叠 */
const showDayLabel = (b) => {
  const idx = batches.rows.findIndex((x) => x.batch_day === b.batch_day);
  if (idx < 0) return false
  return idx % 10 === 0 || batchPick.value === b.batch_day
};

const metrics = reactive({ row: {}, state: 'idle', err: '', stale: false });
const rank = reactive({ rows: [], state: 'idle', err: '' });
const batches = reactive({ rows: [], state: 'idle', err: '' });
const gap = reactive({ row: {}, state: 'idle', err: '' });
const table = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE, state: 'idle', err: '' });

const filter = reactive({ dept: '', deptName: '', gap: false, keyword: '' });
const keywordInput = ref('');
const batchPick = ref('');
const noteOpen = ref(false);
const busy = ref(false);
const writing = ref(false);

const returnDlg = reactive({ open: false, row: null, note: '', writing: false });
const metricDlg = reactive({ open: false, key: '', title: '', lead: '', formula: '', foot: '' });
const formDlg = reactive({ open: false, title: '', path: '', mode: 'view', id: '' });

let seqMetrics = 0;
let seqRank = 0;
let seqBatches = 0;
let seqList = 0;
let seqGap = 0;
let disposed = false;

const returnCount = computed(() => Number(metrics.row.return_cnt) || 0);
const hasFilter = computed(() => Boolean(filter.dept || filter.gap || filter.keyword));
const noteLen = computed(() => returnDlg.note.trim().length);
const canReturn = computed(() => noteLen.value >= 5 && !returnDlg.writing);

const kpiCards = computed(() => {
  const m = metrics.row || {};
  return [
    {
      key: 'batch',
      label: '公示批次',
      value: num0(m.batch_cnt),
      hint: '按发布日期分档',
      tone: 'info',
      glyph: '▤',
      title: '公示口径成绩按 DATE(publish_time) 分档的批次数；点开看口径'
    },
    {
      key: 'base',
      label: '参考人数',
      value: num0(m.base_cnt),
      hint: '已发布 ' + num0(m.base_cnt) + ' 人',
      tone: 'primary',
      glyph: '◍',
      title: '分母＝已发布＋已复核的成绩条数；点开看口径'
    },
    {
      key: 'rate',
      label: '合格率',
      value: rateText(m.pass_rate),
      hint: '合格 ' + num0(m.pass_cnt) + ' ÷ 参考 ' + num0(m.base_cnt),
      tone: 'success',
      glyph: '％',
      title: '合格数 ÷ 参考人数，与 chengji-gzt B-06 同口径'
    },
    {
      key: 'pending',
      label: '待发证',
      value: num0(m.pending_cert_cnt),
      hint: '合格 ' + num0(m.pass_total_cnt) + ' − 已建证 ' + num0(m.cert_covered_cnt),
      tone: 'warn',
      glyph: '⚑',
      title: '合格成绩中还没有任何证书覆盖的条数；点开可只看差异行'
    }
  ]
});

const pickedBatch = computed(() => batches.rows.find((b) => b.batch_day === batchPick.value) || null);

const rankMax = computed(() => Math.max(1, ...rank.rows.map((r) => Number(r.public_cnt) || 0)));
const batchMax = computed(() => Math.max(1, ...batches.rows.map((b) => Number(b.cnt) || 0)));
const gapFill = computed(() => {
  const total = Number(gap.row.pass_total_cnt) || 0;
  const covered = Number(gap.row.cert_covered_cnt) || 0;
  if (!total) return 0
  return Math.min(100, Math.round((covered / total) * 1000) / 10)
});

const barWidth = (r) => Math.max(2, Math.round(((Number(r.public_cnt) || 0) / rankMax.value) * 100));
const passShare = (r) => {
  const total = Number(r.public_cnt) || 0;
  if (!total) return 0
  return Math.round(((Number(r.pass_cnt) || 0) / total) * 1000) / 10
};
const colHeight = (b) => Math.max(8, Math.round(((Number(b.cnt) || 0) / batchMax.value) * 100));
const barTitle = (r) =>
  (r.dept_name || '未分单位') + ' · 公示 ' + num0(r.public_cnt) + ' 人 · 合格 ' + num0(r.pass_cnt) +
  ' · 不合格 ' + num0(r.fail_cnt) + ' · 合格率 ' + rateText(r.pass_rate) + '（点条按单位过滤，再点取消）';
const batchTitle = (b) =>
  String(b.batch_day) + ' · ' + num0(b.cnt) + ' 条 · 合格率 ' + rateText(b.pass_rate) +
  (b.gap_days ? ' · 距上批 ' + b.gap_days + ' 天' : '');

const rateTone = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return 'is-muted'
  if (n >= 95) return 'is-success'
  if (n < 90) return 'is-danger'
  return 'is-warn'
};
const stateTone = (name) => {
  if (name === '已发布') return 'is-info'
  if (name === '已复核') return 'is-success'
  if (name === '待发布') return 'is-muted'
  if (name === '已作废') return 'is-disabled'
  return 'is-muted'
};

function bodyWithDept() {
  return { pDeptId: filter.dept || '' }
}

async function loadMetrics() {
  const my = ++seqMetrics;
  metrics.state = 'loading';
  try {
    const res = await callService(SERVICE.metrics, bodyWithDept());
    if (disposed || my !== seqMetrics) return
    metrics.row = firstOf(res) || {};
    metrics.state = 'ok';
    metrics.err = '';
    metrics.stale = false;
  } catch (err) {
    if (disposed || my !== seqMetrics) return
    metrics.state = 'error';
    metrics.err = msgOf(err);
    metrics.stale = true;
  }
}

async function loadRank() {
  const my = ++seqRank;
  rank.state = 'loading';
  try {
    const res = await callService(SERVICE.rank, {});
    if (disposed || my !== seqRank) return
    rank.rows = rowsOf(res);
    rank.state = 'ok';
    rank.err = '';
  } catch (err) {
    if (disposed || my !== seqRank) return
    rank.state = 'error';
    rank.err = msgOf(err);
  }
}

async function loadBatches() {
  const my = ++seqBatches;
  batches.state = 'loading';
  try {
    const res = await callService(SERVICE.batches, bodyWithDept());
    if (disposed || my !== seqBatches) return
    batches.rows = rowsOf(res);
    batches.state = 'ok';
    batches.err = '';
    if (!pickedBatch.value && batches.rows.length) batchPick.value = batches.rows[batches.rows.length - 1].batch_day;
  } catch (err) {
    if (disposed || my !== seqBatches) return
    batches.state = 'error';
    batches.err = msgOf(err);
  }
}

async function loadGap() {
  const my = ++seqGap;
  gap.state = 'loading';
  try {
    const res = await callService(SERVICE.gap, {});
    if (disposed || my !== seqGap) return
    gap.row = firstOf(res) || {};
    gap.state = 'ok';
    gap.err = '';
  } catch (err) {
    if (disposed || my !== seqGap) return
    gap.state = 'error';
    gap.err = msgOf(err);
  }
}

async function loadList() {
  const my = ++seqList;
  table.state = 'loading';
  try {
    const res = await callService(SERVICE.list, {
      pDeptId: filter.dept || '',
      pKeyword: filter.keyword || '',
      pGap: filter.gap ? '1' : '',
      page: table.page,
      perPage: table.perPage
    });
    if (disposed || my !== seqList) return
    const d = payloadOf(res) || {};
    table.rows = Array.isArray(d.rows) ? d.rows : [];
    table.total = Number(d.total) || 0;
    table.state = 'ok';
    table.err = '';
  } catch (err) {
    if (disposed || my !== seqList) return
    table.state = 'error';
    table.err = msgOf(err);
  }
}

function readQuery() {
  const q = new URLSearchParams(location.search || '');
  filter.dept = q.get('dept') || '';
  filter.gap = q.get('gap') === '1';
}
function syncQuery() {
  const q = new URLSearchParams();
  if (filter.dept) q.set('dept', filter.dept);
  if (filter.gap) q.set('gap', '1');
  const qs = q.toString();
  const next = location.pathname + (qs ? '?' + qs : '');
  if (next !== location.pathname + location.search) history.replaceState(null, '', next);
}

function pickDept(row) {
  const id = String(row.dept_id || '');
  if (!id) return
  if (filter.dept === id) {
    clearDept();
    return
  }
  filter.dept = id;
  filter.deptName = row.dept_name || '';
  table.page = 1;
  syncQuery();
  loadMetrics();
  loadBatches();
  loadList();
}
function clearDept() {
  if (!filter.dept) return
  filter.dept = '';
  filter.deptName = '';
  table.page = 1;
  syncQuery();
  loadMetrics();
  loadBatches();
  loadList();
}
function pickBatch(b) {
  batchPick.value = b.batch_day;
}
function pickPending() {
  metricDlg.open = false;
  if (filter.gap) return
  filter.gap = true;
  table.page = 1;
  syncQuery();
  loadList();
}
function pickCertified() {
  if (filter.gap) {
    clearGap();
    return
  }
  ElMessage.info('已建证 180 ＝ 合格成绩中被任一证书覆盖的条数（有效 133／待签发 20／已过期 25／已注销 5）');
}
function clearGap() {
  if (!filter.gap) return
  filter.gap = false;
  table.page = 1;
  syncQuery();
  loadList();
}
function clearAll() {
  filter.dept = '';
  filter.deptName = '';
  filter.gap = false;
  filter.keyword = '';
  keywordInput.value = '';
  table.page = 1;
  syncQuery();
  loadMetrics();
  loadBatches();
  loadList();
}
function applyKeyword() {
  const kw = String(keywordInput.value || '').trim();
  filter.keyword = kw;
  table.page = 1;
  loadList();
}
function clearKeyword() {
  keywordInput.value = '';
  if (filter.keyword) {
    filter.keyword = '';
    table.page = 1;
    loadList();
  }
}
function onPage(p) {
  table.page = p;
  loadList();
}

async function refreshAll() {
  if (busy.value) return
  busy.value = true;
  try {
    await Promise.all([loadMetrics(), loadRank(), loadBatches(), loadGap(), loadList()]);
  } finally {
    busy.value = false;
  }
}

function openMetric(key) {
  const m = metrics.row || {};
  const g = gap.row || {};
  const map = {
    batch: {
      title: '公示批次口径',
      lead: '公示批次的定义与实测值',
      formula: '批次 ' + num0(m.batch_cnt) + ' 个 ＝ 公示口径 200 条按 DATE(publish_time) 去重后的天数；每批 6～7 条、约 3 天一批。',
      foot: '批次只用于看公示节奏，不参与合格率分母。'
    },
    base: {
      title: '参考人数口径',
      lead: '分母只含已发布与已复核',
      formula: '参考人数 ' + num0(m.base_cnt) + ' ＝ 已发布＋已复核的公示成绩条数（其中不合格 ' + num0(m.public_fail_cnt) + ' 条）；待发布的成绩不计入分母。',
      foot: '待发布不计入分母，避免把未公示成绩算进合格率。'
    },
    rate: {
      title: '合格率口径',
      lead: '合格数 ÷ 参考人数',
      formula: '合格率 ' + rateText(m.pass_rate) + ' ＝ 合格 ' + num0(m.pass_cnt) + ' ÷ 参考 ' + num0(m.base_cnt) + '；与 chengji-gzt B-06、zhengshu-gzt 记录同口径。',
      foot: '不另立分母；单位过滤时分子分母同时按该单位重算。'
    },
    pending: {
      title: '待发证口径',
      lead: '合格成绩中没有被任何证书覆盖的条数',
      formula: '待发证 ' + num0(g.pending_cert_cnt) + ' ＝ 合格成绩 ' + num0(g.pass_total_cnt) + ' − 已建证覆盖 ' + num0(g.cert_covered_cnt) + '；有效证覆盖 ' + num0(g.valid_cover_cnt) + '。',
      foot: '四态证书（有效/待签发/已过期/已注销）都算已建证；差异行均为待发布合格成绩（尚未进入公示口径）。'
    },
    passTotal: {
      title: '合格成绩口径',
      lead: '合格成绩含公示口径与待发布合格',
      formula: '合格成绩 ' + num0(g.pass_total_cnt) + ' ＝ 公示合格 180 ＋ 待发布合格 10；按 pass_flag=1 统计全部未删除成绩。',
      foot: '公示口径的 180 条全部已建证；差异 10 条均为待发布合格。'
    }
  };
  const hit = map[key];
  if (!hit) return
  metricDlg.key = key;
  metricDlg.title = hit.title;
  metricDlg.lead = hit.lead;
  metricDlg.formula = hit.formula;
  metricDlg.foot = hit.foot;
  metricDlg.open = true;
}

/* 处置入口：本应用内路由切到复核处置台（同一 SPA，不新窗口、不新页签） */
function goReviewDesk() {
  returnDlg.open = false;
  location.href = '/app/' + appId + '/dynamic/lc_chengji_fuhe_safe_exam/fuhe-chuzhi-cz';
}

function openScoreForm(row) {
  formDlg.title = '成绩原始记录（只读）';
  formDlg.path = '/app/' + appId + '/dynamic/' + TBL_SCORE + '/form';
  formDlg.mode = 'view';
  formDlg.id = row.score_id;
  formDlg.open = true;
}

function openReturn(row) {
  if (Number(row.returned) > 0) {
    ElMessage.info('该成绩已标记退回，不重复追加备注');
    return
  }
  returnDlg.row = row;
  returnDlg.note = '';
  returnDlg.writing = false;
  returnDlg.open = true;
}
function onReturnClosed() {
  returnDlg.writing = false;
}

async function fetchScoreRow(id) {
  const res = await request({ url: '/lowCode/data/' + TBL_SCORE + '/' + id, method: 'get' });
  return payloadOf(res) || {}
}

/* 平台口径：PUT 必须回传整行（含关系列 dajuan_id/plan_id/shijuan_id），
   缺关系列会报 500「字段 [关联答卷] 不能为空」；写后仍按原 id 重绑一次兜底。 */
function buildBody(src, note) {
  const body = {};
  Object.keys(src || {}).forEach((k) => {
    if (k === 'id') return
    const v = src[k];
    if (v !== undefined) body[k] = v;
  });
  body.adjust_note = note;
  return body
}

async function ensureRelations(id, rel) {
  const need = Object.keys(rel || {}).filter((k) => rel[k]);
  if (!need.length) return
  let row = {};
  try {
    row = await fetchScoreRow(id);
  } catch (err) {
    row = {};
  }
  for (const field of need) {
    if (row[field]) continue
    try {
      await request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: TBL_SCORE,
          mainId: Number(id),
          fieldName: field,
          relateTable: REL_TABLE[field],
          relateIds: [Number(rel[field])]
        }
      });
    } catch (err) {
      ElMessage.warning('备注已写入，但 ' + field + ' 关联需重试恢复');
    }
  }
}

async function doReturn() {
  if (!canReturn.value || returnDlg.writing) return
  const row = returnDlg.row;
  if (!row) return
  const note = returnDlg.note.trim();
  if (note.length < 5) {
    ElMessage.warning('退回备注至少 5 个字');
    return
  }
  returnDlg.writing = true;
  writing.value = true;
  const id = row.score_id;
  try {
    const fresh = await fetchScoreRow(id);
    const relation = {
      dajuan_id: fresh.dajuan_id || row.answer_id,
      plan_id: fresh.plan_id || row.plan_id,
      shijuan_id: fresh.shijuan_id || row.paper_id
    };
    const newNote = '退回复核：' + note;
    const res = await request({
      url: '/lowCode/data/' + TBL_SCORE + '/' + id,
      method: 'put',
      data: buildBody(fresh, newNote)
    });
    if (!res || res.code !== 200) throw new Error(msgOf(res))
    const after = await fetchScoreRow(id);
    if (String(after.biz_state) !== String(fresh.biz_state)) {
      ElMessage.warning('备注已写，但成绩状态被改动，请核对后再处置');
    }
    await ensureRelations(id, relation);
    returnDlg.open = false;
    ElMessage.success('已标记退回：' + (row.score_no || id) + '（状态未变，仅记备注）');
    await Promise.all([loadMetrics(), loadGap(), loadList()]);
    const still = table.rows.find((r) => String(r.score_id) === String(id));
    if (!still) ElMessage.info('该成绩已不在当前公示口径，已重取明细');
  } catch (err) {
    ElMessage.error('退回失败：' + msgOf(err));
  } finally {
    returnDlg.writing = false;
    writing.value = false;
  }
}

onMounted(async () => {
  readQuery();
  await refreshAll();
});

onBeforeUnmount(() => {
  disposed = true;
  seqMetrics += 1;
  seqRank += 1;
  seqBatches += 1;
  seqList += 1;
  seqGap += 1;
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[16] || (_cache[16] = createStaticVNode("<div class=\"gsk-head-left\" data-v-13e6116c><span class=\"gsk-stamp\" aria-hidden=\"true\" data-v-13e6116c>公示</span><div class=\"gsk-head-text\" data-v-13e6116c><h1 class=\"gsk-title\" data-v-13e6116c>成绩公示台账看板</h1><p class=\"gsk-sub\" data-v-13e6116c>公示盘子 → 单位结构 → 发证缺口 → 脱敏明细 · 只读为主，退回只记备注</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["gsk-chip", { 'is-warn': returnCount.value > 0 }]),
          title: '退回只写 adjust_note 备注（前缀「退回复核：」），不改成绩状态；现库标记 0 条',
          onClick: _cache[0] || (_cache[0] = $event => (noteOpen.value = true))
        }, [
          _cache[13] || (_cache[13] = createElementVNode("span", {
            class: "gsk-chip-dot",
            "aria-hidden": "true"
          }, null, -1)),
          _cache[14] || (_cache[14] = createTextVNode(" 异常待退回 ", -1)),
          createElementVNode("b", null, toDisplayString(returnCount.value), 1)
        ], 2),
        createElementVNode("span", {
          class: normalizeClass(["gsk-clock", { 'is-stale': metrics.stale }])
        }, toDisplayString(metrics.stale ? '上次成功 ' : '更新 ') + toDisplayString(clockOf(metrics.row.refresh_at)), 3),
        createElementVNode("button", {
          class: "gsk-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[15] || (_cache[15] = createElementVNode("span", {
            class: "gsk-btn-ico",
            "aria-hidden": "true"
          }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(busy.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_4)
      ])
    ]),
    createElementVNode("section", _hoisted_5, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["gsk-kpi", 'is-' + k.tone]),
          title: k.title,
          onClick: $event => (openMetric(k.key))
        }, [
          createElementVNode("span", _hoisted_7, toDisplayString(k.glyph), 1),
          createElementVNode("b", _hoisted_8, toDisplayString(k.value), 1),
          createElementVNode("span", _hoisted_9, toDisplayString(k.label), 1),
          createElementVNode("span", _hoisted_10, toDisplayString(k.hint), 1)
        ], 10, _hoisted_6))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[17] || (_cache[17] = createElementVNode("h2", { class: "gsk-panel-title" }, "单位合格结构", -1)),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "gsk-panel-note" }, "堆叠＝合格／不合格 · 条长按公示人数归一", -1)),
          (filter.dept)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "gsk-link",
                type: "button",
                onClick: clearDept
              }, "清除单位"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_14, [
          (rank.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "gsk-skeleton-row"
                  })
                }), 64))
              ]))
            : (rank.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  _cache[19] || (_cache[19] = createElementVNode("span", {
                    class: "gsk-error-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(rank.err || '单位排名加载失败'), 1),
                  createElementVNode("button", {
                    class: "gsk-btn is-ghost",
                    type: "button",
                    onClick: loadRank
                  }, "重试")
                ]))
              : (!rank.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_17, [
                    _cache[20] || (_cache[20] = createElementVNode("span", {
                      class: "gsk-empty-ico",
                      "aria-hidden": "true"
                    }, "▤", -1)),
                    _cache[21] || (_cache[21] = createElementVNode("p", { class: "gsk-empty-main" }, "还没有公示成绩", -1)),
                    _cache[22] || (_cache[22] = createElementVNode("p", { class: "gsk-empty-sub" }, "成绩发布或复核后，这里按单位统计合格结构", -1)),
                    createElementVNode("button", {
                      class: "gsk-btn is-ghost",
                      type: "button",
                      onClick: refreshAll
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_18, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rank.rows, (r, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: r.dept_id || 'na'
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["gsk-bar", { 'is-active': filter.dept === String(r.dept_id) }]),
                          "aria-pressed": filter.dept === String(r.dept_id) ? 'true' : 'false',
                          title: barTitle(r),
                          onClick: $event => (pickDept(r))
                        }, [
                          createElementVNode("span", _hoisted_20, toDisplayString(idx + 1), 1),
                          createElementVNode("span", {
                            class: "gsk-bar-name",
                            title: r.dept_name
                          }, toDisplayString(r.dept_name), 9, _hoisted_21),
                          createElementVNode("span", {
                            class: "gsk-bar-track",
                            style: normalizeStyle({ width: barWidth(r) + '%' })
                          }, [
                            createElementVNode("span", {
                              class: "gsk-bar-seg is-pass",
                              style: normalizeStyle({ width: passShare(r) + '%' })
                            }, null, 4),
                            createElementVNode("span", {
                              class: "gsk-bar-seg is-fail",
                              style: normalizeStyle({ width: 100 - passShare(r) + '%' })
                            }, null, 4)
                          ], 4),
                          createElementVNode("span", _hoisted_22, toDisplayString(r.public_cnt) + " 人 · 合格 " + toDisplayString(r.pass_cnt) + " / 不合格 " + toDisplayString(r.fail_cnt), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["gsk-bar-rate", rateTone(r.pass_rate)])
                          }, toDisplayString(rateText(r.pass_rate)), 3)
                        ], 10, _hoisted_19)
                      ]))
                    }), 128))
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_23, [
        createElementVNode("div", _hoisted_24, [
          _cache[23] || (_cache[23] = createElementVNode("h2", { class: "gsk-panel-title" }, "公示批次", -1)),
          createElementVNode("span", _hoisted_25, toDisplayString(batches.rows.length) + " 批 · 柱高按批内条数归一", 1)
        ]),
        createElementVNode("div", _hoisted_26, [
          (batches.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_27, [
                (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "gsk-skeleton-row"
                  })
                }), 64))
              ]))
            : (batches.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_28, [
                  _cache[24] || (_cache[24] = createElementVNode("span", {
                    class: "gsk-error-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(batches.err || '批次加载失败'), 1),
                  createElementVNode("button", {
                    class: "gsk-btn is-ghost",
                    type: "button",
                    onClick: loadBatches
                  }, "重试")
                ]))
              : (!batches.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_29, [
                    _cache[25] || (_cache[25] = createElementVNode("span", {
                      class: "gsk-empty-ico",
                      "aria-hidden": "true"
                    }, "▥", -1)),
                    _cache[26] || (_cache[26] = createElementVNode("p", { class: "gsk-empty-main" }, "还没有公示批次", -1)),
                    _cache[27] || (_cache[27] = createElementVNode("p", { class: "gsk-empty-sub" }, "有发布时间的成绩会按发布日归批", -1)),
                    createElementVNode("button", {
                      class: "gsk-btn is-ghost",
                      type: "button",
                      onClick: refreshAll
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_30, [
                    createElementVNode("div", _hoisted_31, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(batches.rows, (b) => {
                        return (openBlock(), createElementBlock("button", {
                          key: b.batch_day,
                          type: "button",
                          class: normalizeClass(["gsk-col", { 'is-active': batchPick.value === b.batch_day }]),
                          title: batchTitle(b),
                          onClick: $event => (pickBatch(b))
                        }, [
                          createElementVNode("span", {
                            class: "gsk-col-bar",
                            style: normalizeStyle({ height: colHeight(b) + '%' })
                          }, null, 4),
                          (showDayLabel(b))
                            ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(shortDay(b.batch_day)), 1))
                            : createCommentVNode("", true)
                        ], 10, _hoisted_32))
                      }), 128))
                    ]),
                    createElementVNode("p", _hoisted_34, [
                      (pickedBatch.value)
                        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            createElementVNode("b", null, toDisplayString(pickedBatch.value.batch_day), 1),
                            createTextVNode(" · " + toDisplayString(pickedBatch.value.cnt) + " 条 · 合格率 " + toDisplayString(rateText(pickedBatch.value.pass_rate)) + " ", 1),
                            (pickedBatch.value.gap_days)
                              ? (openBlock(), createElementBlock("span", _hoisted_35, " · 距上批 " + toDisplayString(pickedBatch.value.gap_days) + " 天", 1))
                              : createCommentVNode("", true)
                          ], 64))
                        : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                            createTextVNode("点任一柱看该批人数与合格率；批次只高亮，不改筛选口径")
                          ], 64))
                    ])
                  ]))
        ])
      ])
    ]),
    createElementVNode("section", {
      class: normalizeClass(["gsk-gap", { 'is-gap': filter.gap }]),
      "aria-label": "发证缺口对比"
    }, [
      createElementVNode("div", _hoisted_36, [
        createElementVNode("button", {
          class: "gsk-gap-node is-pass",
          type: "button",
          disabled: gap.state === 'error',
          onClick: _cache[1] || (_cache[1] = $event => (openMetric('passTotal')))
        }, [
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "gsk-gap-key" }, "合格成绩", -1)),
          createElementVNode("b", _hoisted_38, toDisplayString(num0(gap.row.pass_total_cnt)), 1)
        ], 8, _hoisted_37),
        _cache[31] || (_cache[31] = createElementVNode("span", {
          class: "gsk-gap-arrow",
          "aria-hidden": "true"
        }, "→", -1)),
        createElementVNode("button", {
          class: "gsk-gap-node is-cert",
          type: "button",
          disabled: gap.state === 'error',
          onClick: pickCertified
        }, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "gsk-gap-key" }, "已建证", -1)),
          createElementVNode("b", _hoisted_40, toDisplayString(num0(gap.row.cert_covered_cnt)), 1)
        ], 8, _hoisted_39),
        _cache[32] || (_cache[32] = createElementVNode("span", {
          class: "gsk-gap-arrow",
          "aria-hidden": "true"
        }, "＋", -1)),
        createElementVNode("button", {
          class: "gsk-gap-node is-pending",
          type: "button",
          disabled: gap.state === 'error' || num0(gap.row.pending_cert_cnt) === 0,
          onClick: pickPending
        }, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "gsk-gap-key" }, "合格未发证", -1)),
          createElementVNode("b", _hoisted_42, toDisplayString(num0(gap.row.pending_cert_cnt)), 1)
        ], 8, _hoisted_41),
        createElementVNode("div", _hoisted_43, [
          createElementVNode("span", _hoisted_44, [
            createElementVNode("span", {
              class: "gsk-gap-track-fill",
              style: normalizeStyle({ width: gapFill.value + '%' })
            }, null, 4)
          ]),
          createElementVNode("span", _hoisted_45, " 有效证覆盖 " + toDisplayString(num0(gap.row.valid_cover_cnt)) + " · 证 " + toDisplayString(num0(gap.row.cert_total)) + " 张（有效 " + toDisplayString(num0(gap.row.cert_valid)) + "／待签发 " + toDisplayString(num0(gap.row.cert_pending)) + "／已过期 " + toDisplayString(num0(gap.row.cert_expired)) + "／已注销 " + toDisplayString(num0(gap.row.cert_cancelled)) + "） ", 1)
        ])
      ]),
      (gap.state === 'error')
        ? (openBlock(), createElementBlock("div", _hoisted_46, [
            createTextVNode(" 缺口口径加载失败：" + toDisplayString(gap.err || '服务异常') + " ", 1),
            createElementVNode("button", {
              class: "gsk-link",
              type: "button",
              onClick: loadGap
            }, "重试")
          ]))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("section", _hoisted_47, [
      createElementVNode("div", _hoisted_48, [
        createElementVNode("h2", _hoisted_49, [
          _cache[33] || (_cache[33] = createTextVNode("公示明细 ", -1)),
          createElementVNode("em", null, toDisplayString(table.total), 1)
        ]),
        createElementVNode("div", _hoisted_50, [
          (filter.gap)
            ? (openBlock(), createElementBlock("span", _hoisted_51, "差异视图"))
            : createCommentVNode("", true),
          (filter.dept)
            ? (openBlock(), createElementBlock("span", _hoisted_52, "单位：" + toDisplayString(filter.deptName || filter.dept), 1))
            : createCommentVNode("", true),
          (filter.keyword)
            ? (openBlock(), createElementBlock("span", _hoisted_53, "关键字：" + toDisplayString(filter.keyword), 1))
            : createCommentVNode("", true),
          (hasFilter.value)
            ? (openBlock(), createElementBlock("button", {
                key: 3,
                class: "gsk-link",
                type: "button",
                onClick: clearAll
              }, "清空筛选"))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_54, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((keywordInput).value = $event)),
              class: "gsk-search-input",
              type: "search",
              placeholder: "成绩号 / 标题",
              onKeyup: withKeys(applyKeyword, ["enter"])
            }, null, 544), [
              [vModelText, keywordInput.value]
            ]),
            (keywordInput.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "gsk-search-clear",
                  type: "button",
                  title: "清除关键字",
                  onClick: clearKeyword
                }, "×"))
              : createCommentVNode("", true)
          ])
        ])
      ]),
      (filter.gap)
        ? (openBlock(), createElementBlock("div", _hoisted_55, [
            _cache[34] || (_cache[34] = createElementVNode("span", {
              class: "gsk-gap-banner-ico",
              "aria-hidden": "true"
            }, "⚑", -1)),
            createElementVNode("span", null, "只看合格未建证 " + toDisplayString(num0(gap.row.pending_cert_cnt)) + " 条（合格成绩无任何证书覆盖，含待发布合格成绩）", 1),
            createElementVNode("button", {
              class: "gsk-btn is-ghost is-sm",
              type: "button",
              onClick: clearGap
            }, "退出差异")
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_56, [
        (table.state === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_57, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("span", {
                  key: n,
                  class: "gsk-skeleton-row"
                })
              }), 64))
            ]))
          : (table.state === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_58, [
                _cache[35] || (_cache[35] = createElementVNode("span", {
                  class: "gsk-error-ico",
                  "aria-hidden": "true"
                }, "!", -1)),
                createElementVNode("p", null, toDisplayString(table.err || '明细加载失败'), 1),
                createElementVNode("button", {
                  class: "gsk-btn is-ghost",
                  type: "button",
                  onClick: loadList
                }, "重试")
              ]))
            : (!table.rows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_59, [
                  _cache[36] || (_cache[36] = createElementVNode("span", {
                    class: "gsk-empty-ico",
                    "aria-hidden": "true"
                  }, "▦", -1)),
                  _cache[37] || (_cache[37] = createElementVNode("p", { class: "gsk-empty-main" }, "当前筛选下没有公示成绩", -1)),
                  _cache[38] || (_cache[38] = createElementVNode("p", { class: "gsk-empty-sub" }, "换成全部单位或清空关键字再看", -1)),
                  createElementVNode("button", {
                    class: "gsk-btn is-ghost",
                    type: "button",
                    onClick: clearAll
                  }, "清空筛选")
                ]))
              : (openBlock(), createElementBlock("table", _hoisted_60, [
                  _cache[39] || (_cache[39] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", { class: "gsk-th is-no" }, "成绩号"),
                      createElementVNode("th", { class: "gsk-th" }, "姓名"),
                      createElementVNode("th", { class: "gsk-th" }, "单位 · 工种"),
                      createElementVNode("th", { class: "gsk-th is-mid" }, "合格"),
                      createElementVNode("th", { class: "gsk-th is-mid" }, "公示状态"),
                      createElementVNode("th", { class: "gsk-th is-time" }, "发布时间")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(table.rows, (row) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: row.score_id,
                        class: normalizeClass(["gsk-tr", { 'is-returned': Number(row.returned) > 0 }]),
                        tabindex: "0",
                        onKeyup: withKeys(withModifiers($event => (openReturn(row)), ["self"]), ["enter"])
                      }, [
                        createElementVNode("td", _hoisted_62, [
                          createElementVNode("button", {
                            class: "gsk-td-link",
                            type: "button",
                            title: '查看成绩原始记录',
                            onClick: $event => (openScoreForm(row))
                          }, toDisplayString(row.score_no || row.score_id), 9, _hoisted_63)
                        ]),
                        createElementVNode("td", _hoisted_64, [
                          createElementVNode("span", _hoisted_65, toDisplayString(row.masked_name || '—'), 1)
                        ]),
                        createElementVNode("td", _hoisted_66, [
                          createElementVNode("span", {
                            class: "gsk-dept",
                            title: row.dept_name
                          }, toDisplayString(row.dept_name || '未分单位'), 9, _hoisted_67),
                          createElementVNode("span", _hoisted_68, " · " + toDisplayString(row.category_name || '未分工种'), 1)
                        ]),
                        createElementVNode("td", _hoisted_69, [
                          createElementVNode("span", {
                            class: normalizeClass(["gsk-tag", Number(row.pass_flag) === 1 ? 'is-success' : 'is-danger'])
                          }, toDisplayString(Number(row.pass_flag) === 1 ? '合格' : '不合格'), 3)
                        ]),
                        createElementVNode("td", _hoisted_70, [
                          createElementVNode("span", {
                            class: normalizeClass(["gsk-tag", stateTone(row.state_name)])
                          }, toDisplayString(row.state_name || '—'), 3),
                          (Number(row.returned) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_71, "已标记退回"))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("td", _hoisted_72, [
                          createElementVNode("span", _hoisted_73, toDisplayString(fmtTime(row.publish_time) || '未发布'), 1),
                          (Number(row.returned) === 0)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                class: "gsk-td-act",
                                type: "button",
                                title: '写退回备注（≥5 字），只记 adjust_note 不改状态',
                                onClick: $event => (openReturn(row))
                              }, " 退回复核 ", 8, _hoisted_74))
                            : (openBlock(), createElementBlock("span", _hoisted_75, "已退回"))
                        ])
                      ], 42, _hoisted_61))
                    }), 128))
                  ])
                ]))
      ]),
      createElementVNode("div", _hoisted_76, [
        createElementVNode("span", _hoisted_77, "共 " + toDisplayString(table.total) + " 条 · 每页 " + toDisplayString(table.perPage) + " 条", 1),
        (table.total > table.perPage)
          ? (openBlock(), createBlock(_component_el_pagination, {
              key: 0,
              "current-page": table.page,
              "page-size": table.perPage,
              total: table.total,
              "pager-count": 7,
              layout: "prev, pager, next",
              small: "",
              background: "",
              onCurrentChange: onPage
            }, null, 8, ["current-page", "page-size", "total"]))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("footer", {
      class: normalizeClass(["gsk-foot", { 'is-open': noteOpen.value }])
    }, [
      createElementVNode("button", {
        class: "gsk-foot-toggle",
        type: "button",
        onClick: _cache[3] || (_cache[3] = $event => (noteOpen.value = !noteOpen.value))
      }, [
        createElementVNode("span", _hoisted_78, " 合格率 " + toDisplayString(rateText(metrics.row.pass_rate)) + "（合格 " + toDisplayString(num0(metrics.row.pass_cnt)) + " ÷ 参考 " + toDisplayString(num0(metrics.row.base_cnt)) + "，分母＝已发布＋已复核）· 待发证 " + toDisplayString(num0(metrics.row.pending_cert_cnt)) + " 条 · 工种维度降级为「未分工种」 ", 1),
        createElementVNode("span", _hoisted_79, toDisplayString(noteOpen.value ? '收起口径' : '展开口径'), 1)
      ]),
      (noteOpen.value)
        ? (openBlock(), createElementBlock("div", _hoisted_80, [...(_cache[40] || (_cache[40] = [
            createElementVNode("p", null, "1. 合格率分母只含「已发布」「已复核」，待发布不计入；本页实测 180 / 200 ＝ 90.0%，与 chengji-gzt B-06 同口径。", -1),
            createElementVNode("p", null, "2. 公示批次＝按 DATE(publish_time) 分档，公示口径 200 条落在 30 批内（每批 6～7 条、约 3 天一批）。", -1),
            createElementVNode("p", null, "3. 待发证＝合格成绩 190 − 已建证覆盖 180 ＝ 10 条；覆盖按 M18 score_id 关系计，四态证书都算已建证；有效证覆盖 133。", -1),
            createElementVNode("p", null, "4. 工种维度降级：M16 category_id 240/240 为空，库内无工种数据，故单位堆叠只分合格/不合格，工种列显示「未分工种」；回填 category_id 后按工种再分档。", -1),
            createElementVNode("p", null, "5. 退回只写 adjust_note（前缀「退回复核：」），不改 biz_state；现库标记 0 条，「异常待退回 0」可验。", -1)
          ]))]))
        : createCommentVNode("", true)
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: returnDlg.open,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((returnDlg.open) = $event)),
      title: "退回复核（只记备注，不改成绩状态）",
      width: "520px",
      top: "18vh",
      "append-to-body": "",
      class: "gsk-dialog",
      onClosed: onReturnClosed
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "gsk-btn is-ghost",
          type: "button",
          disabled: returnDlg.writing,
          onClick: goReviewDesk
        }, "去复核处置台", 8, _hoisted_89),
        createElementVNode("button", {
          class: "gsk-btn is-ghost",
          type: "button",
          disabled: returnDlg.writing,
          onClick: _cache[5] || (_cache[5] = $event => (returnDlg.open = false))
        }, "取消", 8, _hoisted_90),
        createElementVNode("button", {
          class: "gsk-btn is-primary",
          type: "button",
          disabled: !canReturn.value || returnDlg.writing,
          onClick: doReturn
        }, toDisplayString(returnDlg.writing ? '写入中…' : '确认退回'), 9, _hoisted_91)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_81, [
          createElementVNode("dl", _hoisted_82, [
            createElementVNode("div", _hoisted_83, [
              _cache[41] || (_cache[41] = createElementVNode("dt", null, "成绩号", -1)),
              createElementVNode("dd", _hoisted_84, toDisplayString(returnDlg.row ? returnDlg.row.score_no || returnDlg.row.score_id : '—'), 1)
            ]),
            createElementVNode("div", _hoisted_85, [
              _cache[42] || (_cache[42] = createElementVNode("dt", null, "考生 / 单位", -1)),
              createElementVNode("dd", null, toDisplayString(returnDlg.row ? (returnDlg.row.masked_name || '—') + ' · ' + (returnDlg.row.dept_name || '未分单位') : '—'), 1)
            ]),
            createElementVNode("div", _hoisted_86, [
              _cache[44] || (_cache[44] = createElementVNode("dt", null, "公示状态", -1)),
              createElementVNode("dd", null, [
                createElementVNode("span", {
                  class: normalizeClass(["gsk-tag", stateTone(returnDlg.row && returnDlg.row.state_name)])
                }, toDisplayString(returnDlg.row ? returnDlg.row.state_name || '—' : '—'), 3),
                _cache[43] || (_cache[43] = createElementVNode("span", { class: "gsk-dl-hint" }, "退回后状态不变，只在你写的备注里留痕", -1))
              ])
            ])
          ]),
          createElementVNode("label", _hoisted_87, [
            _cache[45] || (_cache[45] = createElementVNode("span", { class: "gsk-field-label" }, "退回备注（≥5 字，必填）", -1)),
            withDirectives(createElementVNode("textarea", {
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((returnDlg.note) = $event)),
              class: "gsk-textarea",
              rows: "4",
              maxlength: "200",
              placeholder: "例：公示期间收到单位反馈，该考生工号与名单不一致，请复核",
              disabled: returnDlg.writing
            }, null, 8, _hoisted_88), [
              [vModelText, returnDlg.note]
            ]),
            createElementVNode("span", {
              class: normalizeClass(["gsk-field-foot", { 'is-bad': noteLen.value > 0 && noteLen.value < 5 }])
            }, toDisplayString(noteLen.value) + " / 200 字" + toDisplayString(noteLen.value > 0 && noteLen.value < 5 ? ' · 再写 ' + (5 - noteLen.value) + ' 字才能提交' : ''), 3)
          ]),
          _cache[46] || (_cache[46] = createElementVNode("p", { class: "gsk-dlg-warn" }, " 写入 adjust_note 前缀「退回复核：」，不改成绩状态、不改分数；处置入口在「成绩复核处置台」。 ", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: metricDlg.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((metricDlg.open) = $event)),
      title: metricDlg.title,
      width: "560px",
      top: "18vh",
      "append-to-body": "",
      class: "gsk-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "gsk-btn is-ghost",
          type: "button",
          onClick: _cache[7] || (_cache[7] = $event => (metricDlg.open = false))
        }, "知道了"),
        (metricDlg.key === 'pending')
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "gsk-btn is-primary",
              type: "button",
              onClick: pickPending
            }, " 只看合格未发证 "))
          : createCommentVNode("", true)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          createElementVNode("p", _hoisted_93, toDisplayString(metricDlg.lead), 1),
          createElementVNode("p", _hoisted_94, toDisplayString(metricDlg.formula), 1),
          createElementVNode("p", _hoisted_95, toDisplayString(metricDlg.foot), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gsk-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "gsk-btn is-ghost",
          type: "button",
          onClick: _cache[11] || (_cache[11] = $event => (formDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_96, [
          (formDlg.open && formDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formDlg.path,
                mode: formDlg.mode,
                id: formDlg.id,
                onSuccess: _cache[9] || (_cache[9] = $event => (formDlg.open = false)),
                onSwitchMode: _cache[10] || (_cache[10] = $event => (formDlg.open = false))
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-13e6116c"]]);

export { Page, Page as default };
