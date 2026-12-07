const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createTextVNode, createStaticVNode, normalizeStyle, withDirectives, vModelSelect, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdj-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "wdj-head" };
const _hoisted_3 = { class: "wdj-head-id" };
const _hoisted_4 = { class: "wdj-head-text" };
const _hoisted_5 = { class: "wdj-sub" };
const _hoisted_6 = { class: "wdj-sub-name" };
const _hoisted_7 = {
  class: "wdj-kpis",
  role: "group",
  "aria-label": "我的成绩指标"
};
const _hoisted_8 = ["title", "onClick"];
const _hoisted_9 = {
  class: "wdj-kpi-glyph",
  "aria-hidden": "true"
};
const _hoisted_10 = { class: "wdj-kpi-num" };
const _hoisted_11 = { class: "wdj-kpi-label" };
const _hoisted_12 = { class: "wdj-kpi-hint" };
const _hoisted_13 = { class: "wdj-head-side" };
const _hoisted_14 = { class: "wdj-updated" };
const _hoisted_15 = ["disabled"];
const _hoisted_16 = {
  key: 0,
  class: "wdj-band-warn"
};
const _hoisted_17 = {
  key: 1,
  class: "wdj-band-warn"
};
const _hoisted_18 = {
  key: 2,
  class: "wdj-band-warn"
};
const _hoisted_19 = { class: "wdj-band-more" };
const _hoisted_20 = {
  key: 3,
  class: "wdj-band-note"
};
const _hoisted_21 = { class: "wdj-body" };
const _hoisted_22 = { class: "wdj-upper" };
const _hoisted_23 = {
  class: "wdj-card wdj-card-trend",
  "aria-label": "得分趋势"
};
const _hoisted_24 = { class: "wdj-cardhead" };
const _hoisted_25 = { class: "wdj-cardtitle" };
const _hoisted_26 = { class: "wdj-cardtitle-sub" };
const _hoisted_27 = { class: "wdj-cardbody wdj-chartbody" };
const _hoisted_28 = {
  key: 0,
  class: "wdj-skel is-chart"
};
const _hoisted_29 = {
  key: 1,
  class: "wdj-state is-error",
  role: "alert"
};
const _hoisted_30 = { class: "wdj-state-sub" };
const _hoisted_31 = {
  key: 2,
  class: "wdj-state is-empty"
};
const _hoisted_32 = ["viewBox"];
const _hoisted_33 = { class: "wdj-grid" };
const _hoisted_34 = ["x1", "x2", "y1", "y2"];
const _hoisted_35 = ["x", "y"];
const _hoisted_36 = ["x", "y"];
const _hoisted_37 = ["x1", "x2", "y1", "y2"];
const _hoisted_38 = ["x", "y"];
const _hoisted_39 = ["points"];
const _hoisted_40 = ["points"];
const _hoisted_41 = ["points"];
const _hoisted_42 = ["x", "y", "height", "onMouseenter", "onClick"];
const _hoisted_43 = ["cx", "cy", "r"];
const _hoisted_44 = ["cx", "cy", "r"];
const _hoisted_45 = ["cx", "cy"];
const _hoisted_46 = ["x", "y"];
const _hoisted_47 = ["x", "y"];
const _hoisted_48 = ["transform"];
const _hoisted_49 = ["width"];
const _hoisted_50 = {
  class: "wdj-tip-title",
  x: "10",
  y: "20"
};
const _hoisted_51 = {
  class: "wdj-tip-line",
  x: "10",
  y: "40"
};
const _hoisted_52 = {
  class: "wdj-tip-line",
  x: "10",
  y: "58"
};
const _hoisted_53 = {
  key: 0,
  class: "wdj-chart-hint"
};
const _hoisted_54 = {
  key: 1,
  class: "wdj-chart-hint"
};
const _hoisted_55 = {
  class: "wdj-card wdj-card-struct",
  "aria-label": "题型失分结构"
};
const _hoisted_56 = { class: "wdj-cardhead" };
const _hoisted_57 = { class: "wdj-cardtitle" };
const _hoisted_58 = { class: "wdj-cardtitle-sub" };
const _hoisted_59 = { class: "wdj-cardbody" };
const _hoisted_60 = {
  key: 0,
  class: "wdj-skel is-donut"
};
const _hoisted_61 = {
  key: 1,
  class: "wdj-state is-error",
  role: "alert"
};
const _hoisted_62 = { class: "wdj-state-sub" };
const _hoisted_63 = {
  key: 2,
  class: "wdj-state is-empty"
};
const _hoisted_64 = { class: "wdj-donutwrap" };
const _hoisted_65 = {
  class: "wdj-donut",
  viewBox: "0 0 200 200",
  role: "img",
  "aria-label": "题型得分率环图，点扇形过滤错题明细"
};
const _hoisted_66 = { transform: "rotate(-90 100 100)" };
const _hoisted_67 = ["stroke", "stroke-width", "stroke-dasharray", "stroke-dashoffset", "onClick", "onMouseenter"];
const _hoisted_68 = ["stroke-dasharray", "stroke-dashoffset"];
const _hoisted_69 = {
  class: "wdj-donut-num",
  x: "100",
  y: "96",
  "text-anchor": "middle"
};
const _hoisted_70 = {
  class: "wdj-donut-label",
  x: "100",
  y: "116",
  "text-anchor": "middle"
};
const _hoisted_71 = { class: "wdj-struct-list" };
const _hoisted_72 = ["onClick"];
const _hoisted_73 = { class: "wdj-struct-name" };
const _hoisted_74 = { class: "wdj-struct-share" };
const _hoisted_75 = {
  key: 0,
  class: "wdj-lowtag"
};
const _hoisted_76 = { class: "wdj-struct-cnt" };
const _hoisted_77 = { class: "wdj-lose" };
const _hoisted_78 = { class: "wdj-lose-list" };
const _hoisted_79 = ["onClick"];
const _hoisted_80 = { class: "wdj-lose-rank" };
const _hoisted_81 = { class: "wdj-lose-name" };
const _hoisted_82 = { class: "wdj-lose-bar" };
const _hoisted_83 = { class: "wdj-lose-num" };
const _hoisted_84 = {
  class: "wdj-card wdj-card-detail",
  "aria-label": "答卷明细"
};
const _hoisted_85 = {
  class: "wdj-tabs",
  role: "tablist",
  "aria-label": "答卷明细视图"
};
const _hoisted_86 = ["aria-selected"];
const _hoisted_87 = { class: "wdj-tabnum" };
const _hoisted_88 = ["aria-selected"];
const _hoisted_89 = { class: "wdj-tabnum" };
const _hoisted_90 = {
  key: 0,
  class: "wdj-pendtag"
};
const _hoisted_91 = {
  key: 1,
  class: "wdj-filters"
};
const _hoisted_92 = ["value"];
const _hoisted_93 = ["value"];
const _hoisted_94 = {
  key: 2,
  class: "wdj-tabhint"
};
const _hoisted_95 = { class: "wdj-tabbody" };
const _hoisted_96 = {
  key: 0,
  class: "wdj-pendnote",
  role: "status"
};
const _hoisted_97 = {
  key: 0,
  class: "wdj-skel is-table"
};
const _hoisted_98 = {
  key: 1,
  class: "wdj-state is-error",
  role: "alert"
};
const _hoisted_99 = { class: "wdj-state-sub" };
const _hoisted_100 = {
  key: 2,
  class: "wdj-state is-empty"
};
const _hoisted_101 = { class: "wdj-state-main" };
const _hoisted_102 = {
  key: 3,
  class: "wdj-tablewrap"
};
const _hoisted_103 = { class: "wdj-table" };
const _hoisted_104 = { class: "is-num" };
const _hoisted_105 = ["title"];
const _hoisted_106 = { class: "is-type" };
const _hoisted_107 = ["title"];
const _hoisted_108 = { class: "wdj-td-ans" };
const _hoisted_109 = { class: "is-std" };
const _hoisted_110 = { class: "is-num" };
const _hoisted_111 = { class: "wdj-score is-zero" };
const _hoisted_112 = { class: "is-act" };
const _hoisted_113 = ["disabled", "title", "onClick"];
const _hoisted_114 = {
  key: 0,
  class: "wdj-skel is-table"
};
const _hoisted_115 = {
  key: 1,
  class: "wdj-state is-error",
  role: "alert"
};
const _hoisted_116 = { class: "wdj-state-sub" };
const _hoisted_117 = {
  key: 2,
  class: "wdj-state is-empty"
};
const _hoisted_118 = {
  key: 3,
  class: "wdj-tl"
};
const _hoisted_119 = { class: "wdj-tl-main" };
const _hoisted_120 = { class: "wdj-tl-head" };
const _hoisted_121 = { class: "wdj-tltag" };
const _hoisted_122 = { class: "wdj-tl-no" };
const _hoisted_123 = { class: "wdj-tl-meta" };
const _hoisted_124 = { key: 0 };
const _hoisted_125 = { class: "wdj-tl-sheet" };
const _hoisted_126 = { class: "wdj-tabfoot" };
const _hoisted_127 = { class: "wdj-foot-text" };
const _hoisted_128 = {
  key: 0,
  class: "wdj-foot-warn"
};
const _hoisted_129 = { class: "wdj-formbody" };
const PAGE_SIZE = 10;
const TREND_POINTS = 6;
const TBL_DAJUAN = 'lc_dajuan_safe_exam';
const TBL_SHITI = 'lc_shiti_safe_exam';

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
  metrics: 'zuoda_my_sheet_metrics',
  list: 'zuoda_my_sheet_list',
  stat: 'zuoda_my_sheet_score_stat',
  detail: 'zuoda_my_sheet_detail',
  alerts: 'zuoda_my_sheet_alerts'
};
const TYPE_COLOR = {
  单选: '#1B5FA8',
  多选: '#2E7BC4',
  判断: '#7FB6E8',
  简答: '#2E9E5B',
  未归类: '#B9C4D4'
};

const callService = (code, body) =>
  request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const safe = (v) => String(v === null || v === undefined ? '' : v);
const numText = (v) => {
  const n = Number(v);
  if (v === null || v === '' || !Number.isFinite(n)) return '—'
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
};

const me = reactive({ id: '', name: '', dept: '' });
const metrics = reactive({
  state: 'loading',
  sheet_cnt: 0,
  graded_cnt: 0,
  submitted_cnt: 0,
  doing_cnt: 0,
  void_cnt: 0,
  avg_score: null,
  max_score: null,
  min_score: null,
  avg_rate: null,
  avg_minutes: null,
  no_submit_cnt: 0,
  last_at: '',
  refresh_at: ''
});
const sheetRows = ref([]);
const trend = reactive({ state: 'loading', error: '', rows: [] });
const stat = reactive({ state: 'loading', error: '', rows: [] });
const detail = reactive({ state: 'loading', error: '', rows: [], page: 1 });
const alerts = reactive({ state: 'loading', error: '', rows: [] });

const pickedId = ref('');
const pickedType = ref('');
const filterDajuan = ref('');
const filterType = ref('');
const tab = ref('wrong');
const bandOpen = ref(false);
const busy = ref(false);
const hover = reactive({ idx: -1 });
const hoverSeg = ref('');
const form = reactive({ open: false, title: '', path: '', mode: 'view', id: '' });
const band = reactive({ open: false });

let seqMetrics = 0;
let seqTrend = 0;
let seqStat = 0;
let seqDetail = 0;
let seqAlerts = 0;

/* ---------------- 格式化 ---------------- */
function fmtFull(v) {
  const s = safe(v);
  return s ? s.replace('T', ' ').slice(0, 16) : ''
}
function fmtClock(v) {
  const s = safe(v);
  return s ? s.replace('T', ' ').slice(11, 19) : ''
}
function shortTitle(row) {
  const no = safe(row && row.answer_no).replace('TEST-ANSWER-', '');
  return no ? no + ' · ' + numText(row.score) + ' 分' : numText(row && row.score) + ' 分'
}
function sheetTitle(row) {
  const no = safe(row && row.answer_no).replace('TEST-ANSWER-', '') || '答卷';
  const state = safe(row && row.state_name);
  if (state && state !== '已判分') return no + ' · ' + state + (state === '已交卷' ? '（判分中）' : '')
  return no + ' · ' + numText(row && row.score) + ' 分'
}
function partLabel(row) {
  const no = safe(row.part_no);
  const title = safe(row.part_title);
  if (!title) return '未归类'
  return no ? '第 ' + no + ' 大题 · ' + title.replace(/^【测试】/, '') : title
}

/* ---------------- 登录态 ---------------- */
async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const data = payloadOf(res) || {};
    const user = data.user || data.userInfo || {};
    me.id = safe(user.userId || user.id);
    me.name = safe(user.nickName || user.userName);
    me.dept = safe(user.deptName || (user.dept && user.dept.deptName));
  } catch (err) {
    me.id = '';
  }
}

/* ---------------- KPI ---------------- */
async function loadMetrics() {
  const seq = ++seqMetrics;
  try {
    const res = await callService(SERVICE.metrics, { pUserId: me.id });
    if (seq !== seqMetrics) return
    const row = rowsOf(res)[0] || {};
    Object.keys(metrics).forEach((key) => {
      if (key !== 'state' && key in row && row[key] !== null) metrics[key] = row[key];
    });
    metrics.state = 'ready';
  } catch (err) {
    if (seq !== seqMetrics) return
    metrics.state = 'error';
  }
}

const kpis = computed(() => [
  {
    key: 'graded',
    label: '作答次数',
    value: numText(metrics.graded_cnt),
    hint: '已交卷 ' + numText(metrics.submitted_cnt) + ' · 作答中 ' + numText(metrics.doing_cnt),
    tone: 'info',
    glyph: '卷',
    tab: 'wrong',
    title: '本人已判分答卷数（KPI 只取已判分答卷）'
  },
  {
    key: 'avg',
    label: '平均分',
    value: numText(metrics.avg_score),
    hint: '最低 ' + numText(metrics.min_score) + ' 分',
    tone: 'ok',
    glyph: '均',
    tab: 'wrong',
    title: '已判分答卷的总得分均值'
  },
  {
    key: 'max',
    label: '最高分',
    value: numText(metrics.max_score),
    hint: '平均用时 ' + numText(metrics.avg_minutes) + ' 分',
    tone: 'done',
    glyph: '高',
    tab: 'wrong',
    title: '已判分答卷中的最高总得分'
  },
  {
    key: 'rate',
    label: '平均正确率',
    value: numText(metrics.avg_rate) + '%',
    hint: '已作废 ' + numText(metrics.void_cnt) + ' 卷',
    tone: 'warn',
    glyph: '率',
    tab: 'alerts',
    title: '已判分答卷的答对题数占比均值'
  }
]);

function onKpi(k) {
  tab.value = k.tab;
  detail.page = 1;
}

/* ---------------- 趋势 ---------------- */
async function loadTrend() {
  const seq = ++seqTrend;
  if (!trend.rows.length) trend.state = 'loading';
  trend.error = '';
  try {
    const res = await callService(SERVICE.list, { pUserId: me.id });
    if (seq !== seqTrend) return
    const list = rowsOf(res);
    sheetRows.value = list.slice().sort((a, b) => safe(b.occur_at).localeCompare(safe(a.occur_at)));
    const graded = list
      .filter((r) => safe(r.state_name) === '已判分')
      .slice(0, TREND_POINTS)
      .sort((a, b) => safe(a.occur_at).localeCompare(safe(b.occur_at)));
    trend.rows = graded;
    trend.state = 'ready';
    if (pickedId.value && !sheetRows.value.some((r) => safe(r.dajuan_id) === pickedId.value)) {
      pickedId.value = '';
      filterDajuan.value = '';
    }
  } catch (err) {
    if (seq !== seqTrend) return
    trend.state = 'error';
    trend.error = msgOf(err);
  }
}

const chart = computed(() => {
  const rows = trend.rows;
  const W = 760;
  const H = 300;
  const padL = 46;
  const padR = 46;
  const padT = 20;
  const padB = 46;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const passScore = Number(rows.length ? rows[0].pass_score : 60) || 60;
  const maxScore = Math.max(100, passScore, ...rows.map((r) => Number(r.score) || 0));
  const maxMin = Math.max(60, ...rows.map((r) => Number(r.use_minutes) || 0));
  const xAt = (i) => (rows.length <= 1 ? padL + innerW / 2 : padL + (i * innerW) / (rows.length - 1));
  const yScore = (v) => padT + (1 - (Number(v) || 0) / maxScore) * innerH;
  const yMin = (v) => padT + (1 - (Number(v) || 0) / maxMin) * innerH;
  const points = rows.map((row, i) => {
    const d = safe(row.occur_at);
    return {
      id: safe(row.dajuan_id),
      row,
      x: xAt(i),
      yScore: yScore(row.score),
      yMinutes: yMin(row.use_minutes),
      label: d.slice(5, 10) || '—',
      subLabel: numText(row.score),
      pass: Number(row.pass_flag) === 1
    }
  });
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
    v: Math.round(maxScore * f),
    y: padT + (1 - f) * innerH
  }));
  return {
    W,
    H,
    padL,
    padR,
    padT,
    padB,
    passScore,
    passY: yScore(passScore),
    points,
    yTicks: ticks,
    scorePoints: points.map((p) => p.x + ',' + p.yScore).join(' '),
    minutesPoints: points.length > 1 ? points.map((p) => p.x + ',' + p.yMinutes).join(' ') : '',
    areaPoints: points.length > 1
      ? points.map((p) => p.x + ',' + p.yScore).join(' ') + ' ' +
        points[points.length - 1].x + ',' + (H - padB) + ' ' + points[0].x + ',' + (H - padB)
      : ''
  }
});

const hovered = computed(() => {
  const i = hover.idx;
  if (i < 0 || !chart.value.points[i]) return null
  const p = chart.value.points[i];
  const tipW = 214;
  const tipX = Math.min(Math.max(p.x + 12, 12), chart.value.W - tipW - 8);
  const tipY = Math.max(p.yScore - 96, 6);
  return {
    row: p.row,
    tipW,
    tipX,
    tipY,
    title: shortTitle(p.row)
  }
});

const pickedRow = computed(() => {
  if (!pickedId.value) return null
  return sheetRows.value.find((r) => safe(r.dajuan_id) === pickedId.value) || null
});
const pickedGraded = computed(() => !pickedRow.value || safe(pickedRow.value.state_name) === '已判分');
const pickedLabel = computed(() => {
  const row = pickedRow.value;
  if (!row) return '本人全部已判分'
  return sheetTitle(row)
});

const reconcileCnt = computed(() => {
  const rows = pickedId.value && pickedGraded.value
    ? trend.rows.filter((r) => safe(r.dajuan_id) === pickedId.value)
    : trend.rows;
  return rows.filter((r) => {
    const total = Number(r.score);
    const sum = Number(r.item_sum);
    return Number.isFinite(total) && Number.isFinite(sum) && Math.abs(total - sum) > 0.05
  }).length
});

function selectPoint(row, silent) {
  const id = safe(row && row.dajuan_id);
  if (!id) return
  pickedId.value = id;
  filterDajuan.value = id;
  detail.page = 1;
  syncQuery();
  loadStat();
  loadDetail();
  loadAlerts();
}
function clearAll() {
  pickedId.value = '';
  pickedType.value = '';
  filterDajuan.value = '';
  filterType.value = '';
  detail.page = 1;
  syncQuery();
  loadStat();
  loadDetail();
  loadAlerts();
}
function clearType() {
  pickedType.value = '';
  filterType.value = '';
  detail.page = 1;
  syncQuery();
  loadDetail();
}
function onFilterDajuan() {
  if (!filterDajuan.value) {
    clearAll();
    return
  }
  const row = sheetRows.value.find((r) => safe(r.dajuan_id) === filterDajuan.value);
  if (row) selectPoint(row);
}
function onFilterType() {
  pickedType.value = filterType.value;
  detail.page = 1;
  syncQuery();
  loadDetail();
}
function onChartKey(e) {
  if (!trend.rows.length) return
  const idx = trend.rows.findIndex((r) => safe(r.dajuan_id) === pickedId.value);
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const next = e.key === 'ArrowRight'
      ? Math.min(trend.rows.length - 1, (idx < 0 ? -1 : idx) + 1)
      : Math.max(0, (idx < 0 ? trend.rows.length : idx) - 1);
    selectPoint(trend.rows[next]);
  } else if (e.key === 'Enter' && idx >= 0) {
    openSheet(trend.rows[idx]);
  } else if (e.key === 'Escape') {
    clearAll();
  }
}

/* ---------------- 题型结构 ---------------- */
async function loadStat() {
  const seq = ++seqStat;
  if (!stat.rows.length) stat.state = 'loading';
  stat.error = '';
  try {
    const res = await callService(SERVICE.stat, { pUserId: me.id, pDajuanId: pickedId.value || '' });
    if (seq !== seqStat) return
    stat.rows = rowsOf(res).map((r) => ({
      name: safe(r.type_name) || '未归类',
      item_cnt: Number(r.item_cnt) || 0,
      right_cnt: Number(r.right_cnt) || 0,
      wrong_cnt: Number(r.wrong_cnt) || 0,
      rate: Number(r.rate) || 0,
      share: Number(r.share) || 0,
      got_score: Number(r.got_score) || 0
    }));
    stat.state = 'ready';
    if (pickedType.value && !stat.rows.some((r) => r.name === pickedType.value)) {
      pickedType.value = '';
      filterType.value = '';
    }
  } catch (err) {
    if (seq !== seqStat) return
    stat.state = 'error';
    stat.error = msgOf(err);
  }
}

const donut = computed(() => {
  const rows = stat.rows;
  const total = rows.reduce((s, r) => s + r.item_cnt, 0);
  const wrong = rows.reduce((s, r) => s + r.wrong_cnt, 0);
  const R = 70;
  const R2 = 90;
  const C = 2 * Math.PI * R;
  const C2 = 2 * Math.PI * R2;
  let acc = 0;
  let acc2 = 0;
  const segments = rows.map((r) => {
    const frac = total ? r.item_cnt / total : 0;
    const full = frac * C;
    const full2 = frac * C2;
    const len = Math.max(full - 2.5, 0);
    const len2 = Math.max(full2 - 2.5, 0);
    const seg = {
      name: r.name,
      item_cnt: r.item_cnt,
      right_cnt: r.right_cnt,
      wrong_cnt: r.wrong_cnt,
      rate: r.rate,
      pct: frac * 100,
      got_score: r.got_score,
      color: r.rate < 60 ? '#D98A1F' : TYPE_COLOR[r.name] || '#5B6B82',
      dash: len + ' ' + (C - len),
      offset: -acc,
      dash2: len2 + ' ' + (C2 - len2),
      offset2: -acc2
    };
    acc += full;
    acc2 += full2;
    return seg
  });
  return {
    segments,
    lowSegments: segments.filter((s) => s.rate < 60),
    total,
    wrong
  }
});

const loseTop = computed(() => {
  const rows = stat.rows.filter((r) => r.wrong_cnt > 0).slice().sort((a, b) => b.wrong_cnt - a.wrong_cnt);
  const max = rows.length ? rows[0].wrong_cnt : 1;
  return rows.slice(0, 3).map((r) => ({
    name: r.name,
    wrong_cnt: r.wrong_cnt,
    item_cnt: r.item_cnt,
    rate: r.rate,
    color: r.rate < 60 ? '#D98A1F' : TYPE_COLOR[r.name] || '#5B6B82',
    barW: Math.max(6, Math.round((r.wrong_cnt / max) * 100))
  }))
});

function selectType(seg) {
  const name = safe(seg && seg.name);
  if (!name) return
  if (pickedType.value === name) {
    clearType();
    return
  }
  pickedType.value = name;
  filterType.value = name;
  detail.page = 1;
  tab.value = 'wrong';
  syncQuery();
  loadDetail();
}

/* ---------------- 错题明细 ---------------- */
async function loadDetail() {
  const seq = ++seqDetail;
  if (!detail.rows.length) detail.state = 'loading';
  detail.error = '';
  try {
    const res = await callService(SERVICE.detail, {
      pUserId: me.id,
      pDajuanId: pickedId.value || '',
      pType: pickedType.value || ''
    });
    if (seq !== seqDetail) return
    detail.rows = rowsOf(res);
    detail.state = 'ready';
    const pages = Math.max(1, Math.ceil(detail.rows.length / PAGE_SIZE));
    if (detail.page > pages) detail.page = pages;
    if (detail.page < 1) detail.page = 1;
  } catch (err) {
    if (seq !== seqDetail) return
    detail.state = 'error';
    detail.error = msgOf(err);
  }
}

const pageRows = computed(() => {
  const rows = tab.value === 'alerts' ? alerts.rows : detail.rows;
  const start = (detail.page - 1) * PAGE_SIZE;
  return rows.slice(start, start + PAGE_SIZE)
});
const alertRows = computed(() => pageRows.value);

/* ---------------- 异常标记 ---------------- */
async function loadAlerts() {
  const seq = ++seqAlerts;
  if (!alerts.rows.length) alerts.state = 'loading';
  alerts.error = '';
  try {
    const res = await callService(SERVICE.alerts, {
      pUserId: me.id,
      pDajuanId: pickedId.value || ''
    });
    if (seq !== seqAlerts) return
    alerts.rows = rowsOf(res);
    alerts.state = 'ready';
    clampPage();
  } catch (err) {
    if (seq !== seqAlerts) return
    alerts.state = 'error';
    alerts.error = msgOf(err);
  }
}
function levelTone(level) {
  if (level === '严重') return 'danger'
  if (level === '关注') return 'warn'
  return 'info'
}
function sheetOfAlert(row) {
  const id = safe(row.dajuan_id);
  const hit = sheetRows.value.find((r) => safe(r.dajuan_id) === id);
  return hit ? sheetTitle(hit) : ''
}

/* ---------------- 页签 / 刷新 / 跳转 ---------------- */
function setTab(value) {
  tab.value = value;
  detail.page = 1;
  if (value === 'alerts' && alerts.state !== 'ready') loadAlerts();
}
function clampPage() {
  const len = tab.value === 'alerts' ? alerts.rows.length : detail.rows.length;
  const pages = Math.max(1, Math.ceil(len / PAGE_SIZE));
  if (detail.page > pages) detail.page = pages;
  if (detail.page < 1) detail.page = 1;
}
async function refreshAll() {
  if (busy.value) return
  busy.value = true;
  try {
    await loadMetrics();
    await loadTrend();
    await loadStat();
    await loadDetail();
    await loadAlerts();
  } finally {
    busy.value = false;
  }
}
function goPage(code) {
  location.href = '/app/' + appId + '/dynamic/lc_dajuan_safe_exam/' + code;
}

/* ---------------- 模态 ---------------- */
function canOpenQuestion(row) {
  const id = safe(row && row.shiti_id);
  return !!id && id !== '0'
}
function openQuestion(row) {
  if (!canOpenQuestion(row)) {
    ElMessage.warning('本题未关联试题，看不了原题');
    return
  }
  form.title = '试题只读详情';
  form.path = '/app/' + appId + '/dynamic/' + TBL_SHITI + '/form';
  form.mode = 'view';
  form.id = safe(row.shiti_id);
  form.open = true;
}
function openSheet(row) {
  const id = safe(row && row.dajuan_id);
  if (!id) return
  form.title = '答卷只读详情';
  form.path = '/app/' + appId + '/dynamic/' + TBL_DAJUAN + '/form';
  form.mode = 'view';
  form.id = id;
  form.open = true;
}

/* ---------------- URL query ---------------- */
function syncQuery() {
  try {
    const params = new URLSearchParams(location.search);
    if (pickedId.value) params.set('dajuanId', pickedId.value);
    else params.delete('dajuanId');
    if (pickedType.value) params.set('type', pickedType.value);
    else params.delete('type');
    const qs = params.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  } catch (err) {
    /* 无 history 权限时忽略 */
  }
}
function readQuery() {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('dajuanId') || '';
    const type = params.get('type') || '';
    if (id) {
      pickedId.value = id;
      filterDajuan.value = id;
    }
    if (type) {
      pickedType.value = type;
      filterType.value = type;
    }
  } catch (err) {
    /* ignore */
  }
}

onMounted(async () => {
  readQuery();
  await loadMe();
  await loadMetrics();
  await loadTrend();
  await loadStat();
  await loadDetail();
  await loadAlerts();
});

onBeforeUnmount(() => {
  hover.idx = -1;
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[24] || (_cache[24] = createElementVNode("span", {
          class: "wdj-stamp",
          "aria-hidden": "true"
        }, "考生", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[23] || (_cache[23] = createElementVNode("h1", { class: "wdj-title" }, "我的答卷", -1)),
          createElementVNode("p", _hoisted_5, [
            createElementVNode("span", _hoisted_6, toDisplayString(me.name || '未取到登录人'), 1),
            _cache[21] || (_cache[21] = createElementVNode("span", { class: "wdj-dot" }, "·", -1)),
            createElementVNode("span", null, toDisplayString(me.dept || '未设部门'), 1),
            _cache[22] || (_cache[22] = createElementVNode("span", { class: "wdj-dot" }, "·", -1)),
            createElementVNode("span", null, "近 6 次已判分 · 明细 " + toDisplayString(donut.value.total) + " 条", 1)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            class: normalizeClass(["wdj-kpi", 'is-' + k.tone]),
            type: "button",
            title: k.title,
            onClick: $event => (onKpi(k))
          }, [
            createElementVNode("span", _hoisted_9, toDisplayString(k.glyph), 1),
            createElementVNode("b", _hoisted_10, toDisplayString(k.value), 1),
            createElementVNode("span", _hoisted_11, toDisplayString(k.label), 1),
            createElementVNode("span", _hoisted_12, toDisplayString(k.hint), 1)
          ], 10, _hoisted_8))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("span", _hoisted_14, "更新 " + toDisplayString(fmtClock(metrics.refresh_at) || '—'), 1),
        createElementVNode("button", {
          class: "wdj-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[25] || (_cache[25] = createElementVNode("svg", {
            class: "wdj-ico",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            createElementVNode("path", {
              d: "M8 2.6a5.4 5.4 0 1 1-5.2 6.8",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round"
            }),
            createElementVNode("path", {
              d: "M2.4 2.2v3.6h3.6",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
          ], -1)),
          createElementVNode("span", null, toDisplayString(busy.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_15),
        createElementVNode("button", {
          class: "wdj-btn is-ghost",
          type: "button",
          onClick: _cache[0] || (_cache[0] = $event => (goPage('kaosheng-gzt')))
        }, "我的考试"),
        createElementVNode("button", {
          class: "wdj-btn is-primary",
          type: "button",
          onClick: _cache[1] || (_cache[1] = $event => (goPage('dajuan-dati')))
        }, "去作答")
      ])
    ]),
    createElementVNode("div", {
      class: normalizeClass(["wdj-band", { 'is-open': bandOpen.value }]),
      role: "note"
    }, [
      createElementVNode("button", {
        class: "wdj-band-main",
        type: "button",
        onClick: _cache[2] || (_cache[2] = $event => (bandOpen.value = !bandOpen.value))
      }, " 按交卷时间（缺失回退创建时间）· 近 6 次已判分 · 已判分 " + toDisplayString(metrics.graded_cnt) + " 卷 / 明细 " + toDisplayString(donut.value.total) + " 条 ", 1),
      (reconcileCnt.value > 0)
        ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(reconcileCnt.value) + " 卷总分与明细合计不一致", 1))
        : createCommentVNode("", true),
      (metrics.no_submit_cnt > 0)
        ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(metrics.no_submit_cnt) + " 卷无交卷时间", 1))
        : createCommentVNode("", true),
      (metrics.state === 'error')
        ? (openBlock(), createElementBlock("span", _hoisted_18, "指标没取到，点右上「刷新」重试"))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_19, toDisplayString(bandOpen.value ? '收起' : '口径说明'), 1),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("p", _hoisted_20, " 横轴取「交卷时间」，为空时回退「创建时间」；成绩只统计已判分答卷，已交卷未判分不计入 KPI 与走势。 题型得分率＝该题型答对题数 ÷ 该题型题数；明细未绑定大题时落「未归类」段，不按题号区间推断。 某卷「总分」与错题明细「本题得分」之和对不上时，只在口径条与本页页脚提示口径差，不擅自改数。 "))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("main", _hoisted_21, [
      createElementVNode("section", _hoisted_22, [
        createElementVNode("article", _hoisted_23, [
          createElementVNode("div", _hoisted_24, [
            createElementVNode("h2", _hoisted_25, [
              _cache[26] || (_cache[26] = createTextVNode(" 得分趋势 ", -1)),
              createElementVNode("span", _hoisted_26, toDisplayString(trend.rows.length) + " 次已判分", 1)
            ]),
            _cache[27] || (_cache[27] = createStaticVNode("<div class=\"wdj-legend\" data-v-55e34781><span class=\"wdj-legend-item\" data-v-55e34781><i class=\"wdj-legend-line is-score\" data-v-55e34781></i>得分</span><span class=\"wdj-legend-item\" data-v-55e34781><i class=\"wdj-legend-line is-minutes\" data-v-55e34781></i>用时（分）</span><span class=\"wdj-legend-item\" data-v-55e34781><i class=\"wdj-legend-line is-pass\" data-v-55e34781></i>及格线</span></div>", 1)),
            (pickedId.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "wdj-btn is-mini",
                  type: "button",
                  onClick: clearAll
                }, "看全部"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_27, [
            (trend.state === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_28, [...(_cache[28] || (_cache[28] = [
                  createElementVNode("span", { class: "wdj-skel-line is-w90" }, null, -1),
                  createElementVNode("span", { class: "wdj-skel-line is-w60" }, null, -1),
                  createElementVNode("span", { class: "wdj-skel-line is-w80" }, null, -1)
                ]))]))
              : (trend.state === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_29, [
                    _cache[29] || (_cache[29] = createElementVNode("span", {
                      class: "wdj-state-glyph",
                      "aria-hidden": "true"
                    }, "!", -1)),
                    _cache[30] || (_cache[30] = createElementVNode("p", { class: "wdj-state-main" }, "趋势数据没取到", -1)),
                    createElementVNode("p", _hoisted_30, toDisplayString(trend.error || '服务暂时不可用'), 1),
                    createElementVNode("button", {
                      class: "wdj-btn is-primary",
                      type: "button",
                      onClick: _cache[3] || (_cache[3] = $event => (loadTrend()))
                    }, "重试")
                  ]))
                : (!trend.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_31, [
                      _cache[31] || (_cache[31] = createElementVNode("span", {
                        class: "wdj-state-glyph",
                        "aria-hidden": "true"
                      }, "卷", -1)),
                      _cache[32] || (_cache[32] = createElementVNode("p", { class: "wdj-state-main" }, "还没有已判分的答卷", -1)),
                      _cache[33] || (_cache[33] = createElementVNode("p", { class: "wdj-state-sub" }, "交卷判分后，这里会出现你每次的得分与用时", -1)),
                      createElementVNode("button", {
                        class: "wdj-btn is-primary",
                        type: "button",
                        onClick: _cache[4] || (_cache[4] = $event => (goPage('dajuan-dati')))
                      }, "去作答")
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      (openBlock(), createElementBlock("svg", {
                        class: "wdj-chart",
                        viewBox: '0 0 ' + chart.value.W + ' ' + chart.value.H,
                        role: "img",
                        "aria-label": "最近若干次已判分答卷的得分与用时趋势，可用左右键切换数据点",
                        tabindex: "0",
                        onKeydown: onChartKey,
                        onMouseleave: _cache[6] || (_cache[6] = $event => (hover.idx = -1))
                      }, [
                        _cache[34] || (_cache[34] = createElementVNode("defs", null, [
                          createElementVNode("linearGradient", {
                            id: "wdjArea",
                            x1: "0",
                            y1: "0",
                            x2: "0",
                            y2: "1"
                          }, [
                            createElementVNode("stop", {
                              offset: "0%",
                              "stop-color": "#1B5FA8",
                              "stop-opacity": "0.18"
                            }),
                            createElementVNode("stop", {
                              offset: "100%",
                              "stop-color": "#1B5FA8",
                              "stop-opacity": "0"
                            })
                          ])
                        ], -1)),
                        createElementVNode("g", _hoisted_33, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.yTicks, (t) => {
                            return (openBlock(), createElementBlock("line", {
                              key: 'gy' + t.v,
                              x1: chart.value.padL,
                              x2: chart.value.W - chart.value.padR,
                              y1: t.y,
                              y2: t.y
                            }, null, 8, _hoisted_34))
                          }), 128)),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.yTicks, (t) => {
                            return (openBlock(), createElementBlock("text", {
                              key: 'ty' + t.v,
                              x: chart.value.padL - 8,
                              y: t.y + 4,
                              "text-anchor": "end"
                            }, toDisplayString(t.v), 9, _hoisted_35))
                          }), 128)),
                          createElementVNode("text", {
                            x: chart.value.W - chart.value.padR + 4,
                            y: chart.value.padT + 10,
                            "text-anchor": "start"
                          }, "分", 8, _hoisted_36)
                        ]),
                        createElementVNode("line", {
                          class: "wdj-passline",
                          x1: chart.value.padL,
                          x2: chart.value.W - chart.value.padR,
                          y1: chart.value.passY,
                          y2: chart.value.passY
                        }, null, 8, _hoisted_37),
                        createElementVNode("text", {
                          class: "wdj-passlabel",
                          x: chart.value.padL + 4,
                          y: chart.value.passY - 6
                        }, " 及格线 " + toDisplayString(chart.value.passScore), 9, _hoisted_38),
                        (chart.value.areaPoints)
                          ? (openBlock(), createElementBlock("polygon", {
                              key: 0,
                              class: "wdj-area",
                              points: chart.value.areaPoints
                            }, null, 8, _hoisted_39))
                          : createCommentVNode("", true),
                        createElementVNode("polyline", {
                          class: "wdj-poly is-score",
                          points: chart.value.scorePoints
                        }, null, 8, _hoisted_40),
                        (chart.value.minutesPoints)
                          ? (openBlock(), createElementBlock("polyline", {
                              key: 1,
                              class: "wdj-poly is-minutes",
                              points: chart.value.minutesPoints
                            }, null, 8, _hoisted_41))
                          : createCommentVNode("", true),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.points, (p, i) => {
                          return (openBlock(), createElementBlock("g", {
                            key: p.id,
                            class: "wdj-pt"
                          }, [
                            createElementVNode("rect", {
                              class: "wdj-pthit",
                              x: p.x - 26,
                              y: chart.value.padT,
                              width: 52,
                              height: chart.value.H - chart.value.padT - chart.value.padB,
                              onMouseenter: $event => (hover.idx = i),
                              onClick: $event => (selectPoint(p.row))
                            }, null, 40, _hoisted_42),
                            createElementVNode("circle", {
                              class: "wdj-dot is-minutes",
                              cx: p.x,
                              cy: p.yMinutes,
                              r: hover.idx === i ? 4.5 : 3
                            }, null, 8, _hoisted_43),
                            createElementVNode("circle", {
                              class: normalizeClass(["wdj-dot is-score", { 'is-picked': pickedId.value === p.id, 'is-fail': !p.pass }]),
                              cx: p.x,
                              cy: p.yScore,
                              r: pickedId.value === p.id ? 6.5 : 4.5
                            }, null, 10, _hoisted_44),
                            (pickedId.value === p.id)
                              ? (openBlock(), createElementBlock("circle", {
                                  key: 0,
                                  class: "wdj-dot-halo",
                                  cx: p.x,
                                  cy: p.yScore,
                                  r: "12"
                                }, null, 8, _hoisted_45))
                              : createCommentVNode("", true),
                            createElementVNode("text", {
                              class: "wdj-axis-x",
                              x: p.x,
                              y: chart.value.H - chart.value.padB + 18,
                              "text-anchor": "middle"
                            }, toDisplayString(p.label), 9, _hoisted_46),
                            createElementVNode("text", {
                              class: "wdj-axis-x is-sub",
                              x: p.x,
                              y: chart.value.H - chart.value.padB + 32,
                              "text-anchor": "middle"
                            }, toDisplayString(p.subLabel), 9, _hoisted_47)
                          ]))
                        }), 128)),
                        (hovered.value)
                          ? (openBlock(), createElementBlock("g", {
                              key: 2,
                              class: "wdj-tip",
                              transform: 'translate(' + hovered.value.tipX + ',' + hovered.value.tipY + ')'
                            }, [
                              createElementVNode("rect", {
                                class: "wdj-tip-box",
                                width: hovered.value.tipW,
                                height: "86",
                                rx: "8"
                              }, null, 8, _hoisted_49),
                              createElementVNode("text", _hoisted_50, toDisplayString(hovered.value.title), 1),
                              createElementVNode("text", _hoisted_51, "得分 " + toDisplayString(numText(hovered.value.row.score)) + " · 用时 " + toDisplayString(numText(hovered.value.row.use_minutes)) + " 分", 1),
                              createElementVNode("text", _hoisted_52, "正确率 " + toDisplayString(numText(hovered.value.row.rate)) + "% · " + toDisplayString(hovered.value.row.pass_flag == 1 ? '及格' : '未及格'), 1),
                              createElementVNode("text", {
                                class: "wdj-tip-link",
                                x: "10",
                                y: "76",
                                onClick: _cache[5] || (_cache[5] = $event => (openSheet(hovered.value.row)))
                              }, "看这次答卷 ›")
                            ], 8, _hoisted_48))
                          : createCommentVNode("", true)
                      ], 40, _hoisted_32)),
                      (trend.rows.length < 2)
                        ? (openBlock(), createElementBlock("p", _hoisted_53, " 只有 1 次已判分答卷，再考一次就能看出走势 "))
                        : (openBlock(), createElementBlock("p", _hoisted_54, " 点数据点（或按 ← → 再 Enter）下钻到该次答卷，环图与错题明细会同步收窄 "))
                    ], 64))
          ])
        ]),
        createElementVNode("article", _hoisted_55, [
          createElementVNode("div", _hoisted_56, [
            createElementVNode("h2", _hoisted_57, [
              _cache[35] || (_cache[35] = createTextVNode(" 题型失分结构 ", -1)),
              createElementVNode("span", _hoisted_58, toDisplayString(pickedLabel.value), 1)
            ]),
            (pickedType.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "wdj-btn is-mini",
                  type: "button",
                  onClick: clearType
                }, "清除题型"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_59, [
            (stat.state === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_60, [...(_cache[36] || (_cache[36] = [
                  createElementVNode("span", { class: "wdj-skel-ring" }, null, -1),
                  createElementVNode("span", { class: "wdj-skel-line is-w70" }, null, -1)
                ]))]))
              : (stat.state === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_61, [
                    _cache[37] || (_cache[37] = createElementVNode("span", {
                      class: "wdj-state-glyph",
                      "aria-hidden": "true"
                    }, "!", -1)),
                    _cache[38] || (_cache[38] = createElementVNode("p", { class: "wdj-state-main" }, "题型结构没取到", -1)),
                    createElementVNode("p", _hoisted_62, toDisplayString(stat.error || '服务暂时不可用'), 1),
                    createElementVNode("button", {
                      class: "wdj-btn is-primary",
                      type: "button",
                      onClick: _cache[7] || (_cache[7] = $event => (loadStat()))
                    }, "重试")
                  ]))
                : (!stat.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_63, [
                      _cache[39] || (_cache[39] = createElementVNode("span", {
                        class: "wdj-state-glyph",
                        "aria-hidden": "true"
                      }, "类", -1)),
                      _cache[40] || (_cache[40] = createElementVNode("p", { class: "wdj-state-main" }, "本次没有判分明细", -1)),
                      _cache[41] || (_cache[41] = createElementVNode("p", { class: "wdj-state-sub" }, "该答卷的作答明细尚未落库，换个已判分的答卷试试", -1)),
                      (pickedId.value)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "wdj-btn is-primary",
                            type: "button",
                            onClick: clearAll
                          }, "看全部答卷"))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      createElementVNode("div", _hoisted_64, [
                        (openBlock(), createElementBlock("svg", _hoisted_65, [
                          _cache[42] || (_cache[42] = createElementVNode("circle", {
                            class: "wdj-donut-track",
                            cx: "100",
                            cy: "100",
                            r: "70"
                          }, null, -1)),
                          createElementVNode("g", _hoisted_66, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(donut.value.segments, (seg) => {
                              return (openBlock(), createElementBlock("circle", {
                                key: 'arc' + seg.name,
                                class: normalizeClass(["wdj-arc", { 'is-picked': pickedType.value === seg.name, 'is-dim': pickedType.value && pickedType.value !== seg.name }]),
                                cx: "100",
                                cy: "100",
                                r: "70",
                                fill: "none",
                                stroke: seg.color,
                                "stroke-width": pickedType.value === seg.name ? 26 : 20,
                                "stroke-dasharray": seg.dash,
                                "stroke-dashoffset": seg.offset,
                                onClick: $event => (selectType(seg)),
                                onMouseenter: $event => (hoverSeg.value = seg.name),
                                onMouseleave: _cache[8] || (_cache[8] = $event => (hoverSeg.value = ''))
                              }, [
                                createElementVNode("title", null, toDisplayString(seg.name) + " " + toDisplayString(seg.item_cnt) + " 题 · 得分率 " + toDisplayString(numText(seg.rate)) + "%", 1)
                              ], 42, _hoisted_67))
                            }), 128)),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(donut.value.lowSegments, (seg) => {
                              return (openBlock(), createElementBlock("circle", {
                                key: 'low' + seg.name,
                                class: "wdj-arc-low",
                                cx: "100",
                                cy: "100",
                                r: "90",
                                fill: "none",
                                "stroke-dasharray": seg.dash2,
                                "stroke-dashoffset": seg.offset2
                              }, null, 8, _hoisted_68))
                            }), 128))
                          ]),
                          createElementVNode("text", _hoisted_69, toDisplayString(donut.value.total), 1),
                          createElementVNode("text", _hoisted_70, "判分明细 · 错 " + toDisplayString(donut.value.wrong), 1)
                        ])),
                        createElementVNode("ul", _hoisted_71, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(donut.value.segments, (seg) => {
                            return (openBlock(), createElementBlock("li", {
                              key: 'lg' + seg.name,
                              class: normalizeClass(["wdj-struct-item", { 'is-picked': pickedType.value === seg.name }]),
                              onClick: $event => (selectType(seg))
                            }, [
                              createElementVNode("i", {
                                class: "wdj-swatch",
                                style: normalizeStyle({ background: seg.color })
                              }, null, 4),
                              createElementVNode("span", _hoisted_73, toDisplayString(seg.name), 1),
                              createElementVNode("span", _hoisted_74, toDisplayString(numText(seg.pct)) + "%", 1),
                              createElementVNode("span", {
                                class: normalizeClass(["wdj-struct-rate", { 'is-low': seg.rate < 60 }])
                              }, [
                                createTextVNode(toDisplayString(numText(seg.rate)) + "% ", 1),
                                (seg.rate < 60)
                                  ? (openBlock(), createElementBlock("b", _hoisted_75, "低于60%"))
                                  : createCommentVNode("", true)
                              ], 2),
                              createElementVNode("span", _hoisted_76, toDisplayString(seg.item_cnt) + "/" + toDisplayString(seg.wrong_cnt) + " 错", 1)
                            ], 10, _hoisted_72))
                          }), 128))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_77, [
                        _cache[43] || (_cache[43] = createElementVNode("h3", { class: "wdj-lose-title" }, [
                          createTextVNode("失分榜 "),
                          createElementVNode("span", null, "按错题数降序，点行过滤明细")
                        ], -1)),
                        createElementVNode("ul", _hoisted_78, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(loseTop.value, (r, i) => {
                            return (openBlock(), createElementBlock("li", {
                              key: 'lose' + r.name,
                              class: normalizeClass(["wdj-lose-row", { 'is-picked': pickedType.value === r.name }]),
                              onClick: $event => (selectType(r))
                            }, [
                              createElementVNode("span", _hoisted_80, toDisplayString(i + 1), 1),
                              createElementVNode("span", _hoisted_81, toDisplayString(r.name), 1),
                              createElementVNode("span", _hoisted_82, [
                                createElementVNode("i", {
                                  style: normalizeStyle({ width: r.barW + '%', background: r.color })
                                }, null, 4)
                              ]),
                              createElementVNode("span", _hoisted_83, "错 " + toDisplayString(r.wrong_cnt) + " 题", 1)
                            ], 10, _hoisted_79))
                          }), 128))
                        ])
                      ])
                    ], 64))
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_84, [
        createElementVNode("div", _hoisted_85, [
          createElementVNode("button", {
            class: normalizeClass(["wdj-tab", { 'is-active': tab.value === 'wrong' }]),
            type: "button",
            role: "tab",
            "aria-selected": tab.value === 'wrong' ? 'true' : 'false',
            onClick: _cache[9] || (_cache[9] = $event => (setTab('wrong')))
          }, [
            _cache[44] || (_cache[44] = createTextVNode(" 错题明细 ", -1)),
            createElementVNode("b", _hoisted_87, toDisplayString(detail.rows.length), 1)
          ], 10, _hoisted_86),
          createElementVNode("button", {
            class: normalizeClass(["wdj-tab", { 'is-active': tab.value === 'alerts' }]),
            type: "button",
            role: "tab",
            "aria-selected": tab.value === 'alerts' ? 'true' : 'false',
            onClick: _cache[10] || (_cache[10] = $event => (setTab('alerts')))
          }, [
            _cache[45] || (_cache[45] = createTextVNode(" 异常标记 ", -1)),
            createElementVNode("b", _hoisted_89, toDisplayString(alerts.rows.length), 1)
          ], 10, _hoisted_88),
          (pickedRow.value && !pickedGraded.value)
            ? (openBlock(), createElementBlock("span", _hoisted_90, "已交卷·判分中"))
            : createCommentVNode("", true),
          (tab.value === 'wrong')
            ? (openBlock(), createElementBlock("div", _hoisted_91, [
                withDirectives(createElementVNode("select", {
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((filterDajuan).value = $event)),
                  class: "wdj-select",
                  "aria-label": "按答卷筛选",
                  onChange: onFilterDajuan
                }, [
                  _cache[46] || (_cache[46] = createElementVNode("option", { value: "" }, "全部已判分答卷", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(sheetRows.value, (r) => {
                    return (openBlock(), createElementBlock("option", {
                      key: 'fd' + r.dajuan_id,
                      value: r.dajuan_id
                    }, toDisplayString(sheetTitle(r)), 9, _hoisted_92))
                  }), 128))
                ], 544), [
                  [vModelSelect, filterDajuan.value]
                ]),
                withDirectives(createElementVNode("select", {
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((filterType).value = $event)),
                  class: "wdj-select",
                  "aria-label": "按题型筛选",
                  onChange: onFilterType
                }, [
                  _cache[47] || (_cache[47] = createElementVNode("option", { value: "" }, "全部题型", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(stat.rows, (s) => {
                    return (openBlock(), createElementBlock("option", {
                      key: 'ft' + s.type_name,
                      value: s.type_name
                    }, toDisplayString(s.type_name), 9, _hoisted_93))
                  }), 128))
                ], 544), [
                  [vModelSelect, filterType.value]
                ]),
                (filterDajuan.value || filterType.value)
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "wdj-chip",
                      type: "button",
                      onClick: clearAll
                    }, " 清除筛选 × "))
                  : createCommentVNode("", true)
              ]))
            : (openBlock(), createElementBlock("span", _hoisted_94, toDisplayString(pickedLabel.value) + " · 按发生时间倒序，只读", 1))
        ]),
        createElementVNode("div", _hoisted_95, [
          (pickedRow.value && !pickedGraded.value)
            ? (openBlock(), createElementBlock("p", _hoisted_96, " 简答题待判分，判分后计入 KPI 与走势 "))
            : createCommentVNode("", true),
          (tab.value === 'wrong')
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (detail.state === 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_97, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                        return createElementVNode("span", {
                          key: 'ds' + n,
                          class: "wdj-skel-line is-w90"
                        })
                      }), 64))
                    ]))
                  : (detail.state === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_98, [
                        _cache[48] || (_cache[48] = createElementVNode("span", {
                          class: "wdj-state-glyph",
                          "aria-hidden": "true"
                        }, "!", -1)),
                        _cache[49] || (_cache[49] = createElementVNode("p", { class: "wdj-state-main" }, "错题明细没取到", -1)),
                        createElementVNode("p", _hoisted_99, toDisplayString(detail.error || '服务暂时不可用'), 1),
                        createElementVNode("button", {
                          class: "wdj-btn is-primary",
                          type: "button",
                          onClick: _cache[13] || (_cache[13] = $event => (loadDetail()))
                        }, "重试")
                      ]))
                    : (!detail.rows.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_100, [
                          _cache[50] || (_cache[50] = createElementVNode("span", {
                            class: "wdj-state-glyph",
                            "aria-hidden": "true"
                          }, "✓", -1)),
                          createElementVNode("p", _hoisted_101, toDisplayString(pickedId.value || pickedType.value ? '这一段没有错题' : '还没有错题'), 1),
                          _cache[51] || (_cache[51] = createElementVNode("p", { class: "wdj-state-sub" }, "保持这个状态，答题时注意多选题的选项组合", -1)),
                          (filterDajuan.value || filterType.value)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                class: "wdj-btn is-primary",
                                type: "button",
                                onClick: clearAll
                              }, "看全部"))
                            : createCommentVNode("", true)
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_102, [
                          createElementVNode("table", _hoisted_103, [
                            _cache[52] || (_cache[52] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", { class: "is-num" }, "题号"),
                                createElementVNode("th", null, "大题"),
                                createElementVNode("th", { class: "is-type" }, "题型"),
                                createElementVNode("th", { class: "is-know" }, "知识点"),
                                createElementVNode("th", null, "我的答案"),
                                createElementVNode("th", { class: "is-std" }, "标准答案"),
                                createElementVNode("th", { class: "is-num" }, "得分"),
                                createElementVNode("th", { class: "is-act" }, "操作")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: row.item_id
                                }, [
                                  createElementVNode("td", _hoisted_104, toDisplayString(row.item_no), 1),
                                  createElementVNode("td", {
                                    class: "wdj-td-part",
                                    title: row.part_title
                                  }, toDisplayString(partLabel(row)), 9, _hoisted_105),
                                  createElementVNode("td", _hoisted_106, toDisplayString(row.type_name), 1),
                                  createElementVNode("td", {
                                    class: "is-know",
                                    title: row.knowledge
                                  }, toDisplayString(row.knowledge || '—'), 9, _hoisted_107),
                                  createElementVNode("td", _hoisted_108, toDisplayString(row.my_answer || '未作答'), 1),
                                  createElementVNode("td", _hoisted_109, toDisplayString(row.std_answer || '未关联'), 1),
                                  createElementVNode("td", _hoisted_110, [
                                    createElementVNode("span", _hoisted_111, toDisplayString(numText(row.my_score)), 1)
                                  ]),
                                  createElementVNode("td", _hoisted_112, [
                                    createElementVNode("button", {
                                      class: "wdj-btn is-mini",
                                      type: "button",
                                      disabled: !canOpenQuestion(row),
                                      title: canOpenQuestion(row) ? '只读查看该试题题干与解析' : '本题未关联试题',
                                      onClick: $event => (openQuestion(row))
                                    }, " 看原题 ", 8, _hoisted_113)
                                  ])
                                ]))
                              }), 128))
                            ])
                          ])
                        ]))
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                (alerts.state === 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_114, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                        return createElementVNode("span", {
                          key: 'as' + n,
                          class: "wdj-skel-line is-w80"
                        })
                      }), 64))
                    ]))
                  : (alerts.state === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_115, [
                        _cache[53] || (_cache[53] = createElementVNode("span", {
                          class: "wdj-state-glyph",
                          "aria-hidden": "true"
                        }, "!", -1)),
                        _cache[54] || (_cache[54] = createElementVNode("p", { class: "wdj-state-main" }, "异常记录没取到", -1)),
                        createElementVNode("p", _hoisted_116, toDisplayString(alerts.error || '服务暂时不可用'), 1),
                        createElementVNode("button", {
                          class: "wdj-btn is-primary",
                          type: "button",
                          onClick: _cache[14] || (_cache[14] = $event => (loadAlerts()))
                        }, "重试")
                      ]))
                    : (!alerts.rows.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_117, [...(_cache[55] || (_cache[55] = [
                          createElementVNode("span", {
                            class: "wdj-state-glyph",
                            "aria-hidden": "true"
                          }, "✓", -1),
                          createElementVNode("p", { class: "wdj-state-main" }, "本人暂无异常记录", -1),
                          createElementVNode("p", { class: "wdj-state-sub" }, "切屏、离开页面、断线重连都会在这里留痕", -1)
                        ]))]))
                      : (openBlock(), createElementBlock("ol", _hoisted_118, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(alertRows.value, (row) => {
                            return (openBlock(), createElementBlock("li", {
                              key: row.log_id,
                              class: "wdj-tl-item"
                            }, [
                              createElementVNode("span", {
                                class: normalizeClass(["wdj-tl-dot", 'is-' + levelTone(row.urgency_name)]),
                                "aria-hidden": "true"
                              }, null, 2),
                              createElementVNode("div", _hoisted_119, [
                                createElementVNode("div", _hoisted_120, [
                                  createElementVNode("span", _hoisted_121, toDisplayString(row.category_name || '未分类'), 1),
                                  createElementVNode("span", {
                                    class: normalizeClass(["wdj-tl-lv", 'is-' + levelTone(row.urgency_name)])
                                  }, toDisplayString(row.urgency_name || '一般'), 3),
                                  createElementVNode("span", _hoisted_122, toDisplayString(row.log_no), 1)
                                ]),
                                createElementVNode("p", _hoisted_123, [
                                  createElementVNode("span", null, toDisplayString(fmtFull(row.occur_time)), 1),
                                  (row.duration_sec)
                                    ? (openBlock(), createElementBlock("span", _hoisted_124, "持续 " + toDisplayString(row.duration_sec) + " 秒", 1))
                                    : createCommentVNode("", true),
                                  createElementVNode("span", _hoisted_125, toDisplayString(sheetOfAlert(row)), 1)
                                ])
                              ])
                            ]))
                          }), 128))
                        ]))
              ], 64))
        ]),
        createElementVNode("div", _hoisted_126, [
          createElementVNode("span", _hoisted_127, [
            createTextVNode(" 错题 " + toDisplayString(detail.rows.length) + " 条 · 异常 " + toDisplayString(alerts.rows.length) + " 条 · 数据截至 " + toDisplayString(fmtClock(metrics.refresh_at) || '—') + " ", 1),
            (reconcileCnt.value > 0)
              ? (openBlock(), createElementBlock("span", _hoisted_128, "· " + toDisplayString(reconcileCnt.value) + " 卷存在口径差", 1))
              : createCommentVNode("", true)
          ]),
          createVNode(_component_el_pagination, {
            "current-page": detail.page,
            "onUpdate:currentPage": _cache[15] || (_cache[15] = $event => ((detail.page) = $event)),
            class: "wdj-pager",
            "page-size": PAGE_SIZE,
            total: tab.value === 'wrong' ? detail.rows.length : alerts.rows.length,
            layout: "total, prev, pager, next",
            background: "",
            small: ""
          }, null, 8, ["current-page", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.open,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.open) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wdj-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_129, [
          (form.open && form.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: form.path,
                mode: form.mode,
                id: form.id,
                onSuccess: _cache[16] || (_cache[16] = $event => (form.open = false)),
                onSwitchMode: _cache[17] || (_cache[17] = $event => (form.open = false))
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: band.open,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((band.open) = $event)),
      title: "口径与对账说明",
      width: "560px",
      top: "16vh",
      "append-to-body": "",
      class: "wdj-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "wdj-btn is-primary",
          type: "button",
          onClick: _cache[19] || (_cache[19] = $event => (band.open = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        _cache[56] || (_cache[56] = createElementVNode("div", { class: "wdj-note" }, [
          createElementVNode("p", null, "1. 统计范围：只统计「已判分」答卷；已交卷未判分不计入 KPI、走势与题型结构。"),
          createElementVNode("p", null, "2. 时间口径：横轴取「交卷时间」，为空时回退「创建时间」，故极少数点的日期是创建日期。"),
          createElementVNode("p", null, "3. 得分率：题型得分率＝该题型答对题数 ÷ 该题型题数；低于 60% 在环图与失分榜标黄。"),
          createElementVNode("p", null, "4. 未归类：作答明细未绑定试卷大题时落「未归类」段，页面不按题号区间推断题型。"),
          createElementVNode("p", null, "5. 对账差：某卷「总得分」与错题明细「本题得分」之和不一致时，在该行右侧标「口径差」，以答卷总分为准，不擅自改数。")
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-55e34781"]]);

export { Page, Page as default };
