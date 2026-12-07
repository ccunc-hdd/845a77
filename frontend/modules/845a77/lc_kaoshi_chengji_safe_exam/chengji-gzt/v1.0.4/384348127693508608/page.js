const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createTextVNode, withDirectives, withKeys, vModelText, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cjg-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "cjg-head" };
const _hoisted_3 = {
  class: "cjg-kpis",
  role: "group",
  "aria-label": "本批成绩基本面"
};
const _hoisted_4 = ["title", "onClick"];
const _hoisted_5 = {
  class: "cjg-kpi-ico",
  "aria-hidden": "true"
};
const _hoisted_6 = { class: "cjg-kpi-num" };
const _hoisted_7 = { class: "cjg-kpi-label" };
const _hoisted_8 = { class: "cjg-head-side" };
const _hoisted_9 = {
  class: "cjg-updated",
  title: "指标刷新时间"
};
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "cjg-band-main" };
const _hoisted_12 = { class: "cjg-band-more" };
const _hoisted_13 = {
  key: 0,
  class: "cjg-band-note"
};
const _hoisted_14 = { class: "cjg-desk" };
const _hoisted_15 = {
  class: "cjg-pane cjg-pane-queue",
  "aria-label": "第1栏 成绩队列"
};
const _hoisted_16 = { class: "cjg-pane-head" };
const _hoisted_17 = { class: "cjg-pane-title" };
const _hoisted_18 = { class: "cjg-search" };
const _hoisted_19 = {
  class: "cjg-groups",
  role: "group",
  "aria-label": "按成绩状态分组"
};
const _hoisted_20 = ["onClick"];
const _hoisted_21 = { class: "cjg-pane-body" };
const _hoisted_22 = {
  key: 0,
  class: "cjg-skeleton",
  "aria-label": "加载中"
};
const _hoisted_23 = {
  key: 1,
  class: "cjg-error",
  role: "alert"
};
const _hoisted_24 = {
  key: 2,
  class: "cjg-empty"
};
const _hoisted_25 = {
  key: 3,
  class: "cjg-cards"
};
const _hoisted_26 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_27 = { class: "cjg-card-top" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "cjg-card-mid" };
const _hoisted_30 = { class: "cjg-line" };
const _hoisted_31 = { class: "cjg-card-foot" };
const _hoisted_32 = { class: "cjg-mono" };
const _hoisted_33 = ["title"];
const _hoisted_34 = {
  key: 0,
  class: "cjg-badge is-info"
};
const _hoisted_35 = {
  key: 1,
  class: "cjg-badge is-success"
};
const _hoisted_36 = {
  key: 0,
  class: "cjg-pane-foot"
};
const _hoisted_37 = { class: "cjg-foot-total" };
const _hoisted_38 = {
  class: "cjg-pane cjg-pane-detail",
  "aria-label": "第2栏 成绩单详情"
};
const _hoisted_39 = { class: "cjg-pane-head" };
const _hoisted_40 = {
  key: 0,
  class: "cjg-pane-head-side"
};
const _hoisted_41 = { class: "cjg-pane-body" };
const _hoisted_42 = {
  key: 0,
  class: "cjg-skeleton",
  "aria-label": "加载中"
};
const _hoisted_43 = {
  key: 1,
  class: "cjg-error",
  role: "alert"
};
const _hoisted_44 = {
  key: 2,
  class: "cjg-empty"
};
const _hoisted_45 = {
  key: 3,
  class: "cjg-detail"
};
const _hoisted_46 = { class: "cjg-detail-head" };
const _hoisted_47 = ["title"];
const _hoisted_48 = { class: "cjg-detail-sub" };
const _hoisted_49 = { class: "cjg-mono" };
const _hoisted_50 = { class: "cjg-detail-sub" };
const _hoisted_51 = ["title"];
const _hoisted_52 = ["title"];
const _hoisted_53 = { class: "cjg-scoreboard" };
const _hoisted_54 = { class: "cjg-scoreboard-cell is-total" };
const _hoisted_55 = { class: "cjg-scoreboard-num" };
const _hoisted_56 = { class: "cjg-scoreboard-cell" };
const _hoisted_57 = { class: "cjg-scoreboard-num is-plain" };
const _hoisted_58 = { class: "cjg-scoreboard-num" };
const _hoisted_59 = { class: "cjg-scoreboard-cell" };
const _hoisted_60 = { class: "cjg-dl" };
const _hoisted_61 = { class: "cjg-dl-row" };
const _hoisted_62 = { class: "cjg-mono" };
const _hoisted_63 = { class: "cjg-dl-note" };
const _hoisted_64 = { class: "cjg-dl-row" };
const _hoisted_65 = { class: "cjg-dl-note" };
const _hoisted_66 = { class: "cjg-dl-row" };
const _hoisted_67 = { key: 0 };
const _hoisted_68 = { key: 1 };
const _hoisted_69 = {
  key: 2,
  class: "cjg-dl-muted"
};
const _hoisted_70 = { key: 3 };
const _hoisted_71 = { class: "cjg-dl-row" };
const _hoisted_72 = { class: "cjg-dl-row" };
const _hoisted_73 = { class: "cjg-dl-row" };
const _hoisted_74 = { class: "cjg-dl-note" };
const _hoisted_75 = {
  class: "cjg-reviews",
  "aria-label": "复核摘要"
};
const _hoisted_76 = { class: "cjg-reviews-head" };
const _hoisted_77 = {
  key: 0,
  class: "cjg-reviews-loading"
};
const _hoisted_78 = {
  key: 1,
  class: "cjg-reviews-error"
};
const _hoisted_79 = {
  key: 2,
  class: "cjg-reviews-empty"
};
const _hoisted_80 = {
  key: 3,
  class: "cjg-table"
};
const _hoisted_81 = { class: "cjg-mono" };
const _hoisted_82 = ["title"];
const _hoisted_83 = { class: "cjg-td-act" };
const _hoisted_84 = ["onClick"];
const _hoisted_85 = { class: "cjg-pane-foot cjg-actbar" };
const _hoisted_86 = ["disabled", "title"];
const _hoisted_87 = { class: "cjg-actbar-hint" };
const _hoisted_88 = {
  class: "cjg-pane cjg-pane-act",
  "aria-label": "第3栏 发布与改判"
};
const _hoisted_89 = { class: "cjg-pane-body" };
const _hoisted_90 = {
  key: 0,
  class: "cjg-empty"
};
const _hoisted_91 = { class: "cjg-act-card" };
const _hoisted_92 = { class: "cjg-act-title" };
const _hoisted_93 = { class: "cjg-act-sub" };
const _hoisted_94 = { class: "cjg-field" };
const _hoisted_95 = { class: "cjg-field-label" };
const _hoisted_96 = { class: "cjg-field" };
const _hoisted_97 = { class: "cjg-field-label" };
const _hoisted_98 = ["disabled", "title"];
const _hoisted_99 = { class: "cjg-act-card" };
const _hoisted_100 = { class: "cjg-dl is-compact" };
const _hoisted_101 = { class: "cjg-dl-row" };
const _hoisted_102 = { class: "cjg-dl-row" };
const _hoisted_103 = { class: "cjg-dl-row" };
const _hoisted_104 = { class: "cjg-dl-row" };
const _hoisted_105 = { class: "cjg-dialog-body" };
const _hoisted_106 = { class: "cjg-dl is-compact" };
const _hoisted_107 = { class: "cjg-dl-row" };
const _hoisted_108 = { class: "cjg-dl-row" };
const _hoisted_109 = { class: "cjg-dl-row" };
const _hoisted_110 = ["disabled"];
const _hoisted_111 = { class: "cjg-dialog-body" };
const _hoisted_112 = { class: "cjg-dl is-compact" };
const _hoisted_113 = { class: "cjg-dl-row" };
const _hoisted_114 = { class: "cjg-em" };
const _hoisted_115 = { class: "cjg-dl-row" };
const _hoisted_116 = { class: "cjg-dl-row" };
const _hoisted_117 = { class: "cjg-dl-row" };
const _hoisted_118 = ["disabled"];
const _hoisted_119 = {
  key: 0,
  class: "cjg-review-modal"
};
const _hoisted_120 = { class: "cjg-dl" };
const _hoisted_121 = { class: "cjg-dl-row" };
const _hoisted_122 = { class: "cjg-mono" };
const _hoisted_123 = { class: "cjg-dl-row" };
const _hoisted_124 = { class: "cjg-dl-row" };
const _hoisted_125 = { class: "cjg-dl-row" };
const _hoisted_126 = { class: "cjg-dl-row" };
const _hoisted_127 = { class: "cjg-dl-row" };
const _hoisted_128 = { class: "cjg-dl-row" };
const _hoisted_129 = { class: "cjg-dl-row" };
const _hoisted_130 = { class: "cjg-dl-row" };
const _hoisted_131 = { class: "cjg-form-body" };
const _hoisted_132 = { class: "cjg-dialog-body" };
const _hoisted_133 = { class: "cjg-dialog-lead" };
const _hoisted_134 = { class: "cjg-dialog-formula" };
const TBL_SCORE = 'lc_kaoshi_chengji_safe_exam';
const TBL_ANSWER = 'lc_dajuan_safe_exam';
const TBL_PLAN = 'lc_kaoshi_jihua_safe_exam';
const TBL_PAPER = 'lc_shijuan_safe_exam';
const PAGE_SIZE = 20;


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
  metrics: 'chengji_desk_metrics',
  list: 'chengji_desk_score_list',
  detail: 'chengji_desk_score_detail',
  reviews: 'chengji_desk_reviews',
  passRate: 'chengji_desk_pass_rate'
};
const GROUPS = [
  { key: '待发布', label: '待发布', tone: 'muted' },
  { key: '已发布', label: '已发布', tone: 'info' },
  { key: '已复核', label: '已复核', tone: 'success' },
  { key: '', label: '全部', tone: 'plain' }
];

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
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n * 10) / 10 : 0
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
  if (!d) return '—'
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
    pad2(d.getHours()) + ':' + pad2(d.getMinutes())
};
const clockOf = (v) => {
  const d = asDate(v);
  if (!d) return '—'
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
};
const nowStamp = () => fmtTime(new Date()) + ':00';
/* 发布时间取服务器时间：用指标服务的 NOW() 归一，免得浏览器时区不同写出偏移时间 */
async function serverStamp() {
  try {
    const res = await callService(SERVICE.metrics, {});
    const t = (firstOf(res) || {}).refresh_at;
    if (t) return String(t).replace('T', ' ').slice(0, 19)
  } catch (err) {
    /* 指标服务不可用时退化为本机时间，仍可发布 */
  }
  return nowStamp()
}
const passOf = (row) => num(row && row.total_score) >= num(row && row.pass_score);
const deltaOf = (row) => Math.round((num(row && row.total_score) - num(row && row.pass_score)) * 10) / 10;

const stateTone = (name) => {
  if (name === '待发布') return 'is-muted'
  if (name === '已发布') return 'is-info'
  if (name === '已复核') return 'is-success'
  if (name === '已作废') return 'is-disabled'
  return 'is-plain'
};
const reviewTone = (name) => {
  if (name === '待审') return 'is-muted'
  if (name === '复核中') return 'is-warning'
  if (name === '已完成') return 'is-success'
  if (name === '已驳回') return 'is-danger'
  return 'is-plain'
};
const passTone = (row) => (passOf(row) ? 'is-success' : 'is-danger');
const passText = (row) => (passOf(row) ? '合格' : '不合格');
const deltaTone = (row) => (deltaOf(row) >= 0 ? 'is-success' : 'is-danger');
const deltaText = (row) => {
  const d = deltaOf(row);
  return (d >= 0 ? '+' : '') + d.toFixed(1)
};

const busy = ref(false);
const writing = ref(false);
const bandOpen = ref(false);
const kpi = reactive({
  pending_cnt: 0, published_cnt: 0, reviewed_cnt: 0, void_cnt: 0,
  base_cnt: 0, pass_cnt: 0, pass_rate: 0, pending_cert_cnt: 0,
  review_pending_cnt: 0, cert_pending_cnt: 0, refresh_at: '',
  state: 'loading', err: ''
});
const queue = reactive({
  group: '待发布', keyword: '', page: 1, perPage: PAGE_SIZE,
  total: 0, rows: [], activeId: '', state: 'loading', err: ''
});
const detail = reactive({ row: null, state: 'idle', err: '' });
const reviews = reactive({ rows: [], state: 'idle', err: '' });
const same = reactive({ row: null, state: 'idle', err: '' });
const adjust = reactive({ score: 0, note: '', baseScore: 0 });
const pub = reactive({ open: false, writing: false, at: '' });
const adj = reactive({ open: false, writing: false });
const reviewDlg = reactive({ open: false, row: null });
const metricDlg = reactive({ open: false, title: '', lead: '', formula: '', kind: '' });
const form = reactive({ open: false, title: '', path: '', mode: 'view', id: '' });

let seqQueue = 0;
let seqDetail = 0;
let seqReviews = 0;
let seqSame = 0;

const totalCnt = computed(() =>
  Number(kpi.pending_cnt) + Number(kpi.published_cnt) + Number(kpi.reviewed_cnt) + Number(kpi.void_cnt));
const kpiCards = computed(() => [
  {
    key: 'pending', label: '待发布', value: Number(kpi.pending_cnt), tone: 'muted',
    glyph: '◷', title: '点数字把左栏切到「待发布」分组；待发布成绩未进入公示口径'
  },
  {
    key: 'published', label: '已发布', value: Number(kpi.published_cnt), tone: 'info',
    glyph: '✓', title: '点数字把左栏切到「已发布」分组'
  },
  {
    key: 'rate', label: '合格率 %', value: Number(kpi.pass_rate), tone: 'success',
    glyph: '％', title: '合格数 / （已发布＋已复核）；点数字看口径并可筛出合格成绩'
  },
  {
    key: 'cert', label: '待发证', value: Number(kpi.pending_cert_cnt), tone: 'warning',
    glyph: '◈', title: '合格成绩数 − 有效证书数；点数字看口径，签发去「证书签发页」'
  }
]);
const groupList = computed(() => GROUPS.map((g) => {
  let count = 0;
  if (g.key === '待发布') count = Number(kpi.pending_cnt);
  else if (g.key === '已发布') count = Number(kpi.published_cnt);
  else if (g.key === '已复核') count = Number(kpi.reviewed_cnt);
  else count = totalCnt.value;
  return { ...g, count }
}));
const canPublish = computed(() => !!detail.row && detail.row.state_name === '待发布');
const publishHint = computed(() => {
  if (!detail.row) return '先选一条成绩'
  if (detail.row.state_name === '待发布') return '发布后进入公示口径，状态不可回退'
  if (detail.row.state_name === '已作废') return '已作废成绩不可发布'
  return '已' + detail.row.state_name + '，不可重复发布'
});
const noteLen = computed(() => adjust.note.trim().length);
const adjustPass = computed(() => num(adjust.score) >= num(detail.row && detail.row.pass_score));
const adjustValid = computed(() => {
  if (!detail.row) return false
  if (noteLen.value < 10) return false
  const top = num(detail.row.paper_total) || 100;
  const v = num(adjust.score);
  return v >= 0 && v <= top
});
const adjustHint = computed(() => {
  if (!detail.row) return '先选一条成绩'
  if (noteLen.value < 10) return '改判说明再写 ' + (10 - noteLen.value) + ' 字即可提交'
  const top = num(detail.row.paper_total) || 100;
  if (num(adjust.score) > top) return '新得分不能超过卷面总分 ' + top
  return adjustPass.value ? '改判后判定为合格，提交前请再核对依据' : '改判后仍不合格，提交后状态转「已复核」'
});
const publishTimePreview = computed(() => (pub.at ? pub.at : nowStamp()));

function resetAdjust(row) {
  if (!row) {
    adjust.score = 0;
    adjust.note = '';
    adjust.baseScore = 0;
    return
  }
  adjust.score = num(row.total_score);
  adjust.note = '';
  adjust.baseScore = num(row.total_score);
}

async function loadKpi() {
  kpi.state = 'loading';
  kpi.err = '';
  try {
    const res = await callService(SERVICE.metrics, {});
    const row = firstOf(res) || {};
    Object.keys(row).forEach((k) => {
      if (k === 'refresh_at') kpi.refresh_at = row[k];
      else if (k in kpi) kpi[k] = row[k];
    });
    kpi.state = 'ready';
  } catch (err) {
    kpi.state = 'error';
    kpi.err = msgOf(err);
  }
}

async function loadQueue() {
  const token = ++seqQueue;
  queue.state = 'loading';
  queue.err = '';
  try {
    const res = await callService(SERVICE.list, {
      pState: queue.group,
      pKeyword: queue.keyword,
      page: queue.page,
      perPage: queue.perPage
    });
    if (token !== seqQueue) return
    const d = payloadOf(res) || {};
    queue.rows = Array.isArray(d.rows) ? d.rows : [];
    queue.total = Number(d.total || queue.rows.length);
    queue.state = 'ready';
  } catch (err) {
    if (token !== seqQueue) return
    queue.state = 'error';
    queue.err = msgOf(err);
    queue.rows = [];
    queue.total = 0;
    return
  }
  if (!queue.rows.some((r) => r.score_id === queue.activeId)) {
    const wanted = new URLSearchParams(location.search).get('scoreId');
    const hit = wanted && queue.rows.find((r) => r.score_id === wanted);
    await selectRow(hit || queue.rows[0]);
  }
}

async function loadDetail(scoreId) {
  if (!scoreId) return
  const token = ++seqDetail;
  detail.state = 'loading';
  detail.err = '';
  try {
    const res = await callService(SERVICE.detail, { pScoreId: scoreId });
    if (token !== seqDetail) return
    detail.row = firstOf(res);
    detail.state = detail.row ? 'ready' : 'empty';
  } catch (err) {
    if (token !== seqDetail) return
    detail.state = 'error';
    detail.err = msgOf(err);
  }
}

async function loadReviews(row) {
  if (!row) return
  const token = ++seqReviews;
  reviews.state = 'loading';
  reviews.rows = [];
  try {
    const res = await callService(SERVICE.reviews, { pScoreId: row.score_id });
    if (token !== seqReviews) return
    reviews.rows = rowsOf(res);
    reviews.state = 'ready';
  } catch (err) {
    if (token !== seqReviews) return
    reviews.state = 'error';
  }
}

async function loadSame(row) {
  if (!row || !row.paper_id) return
  const token = ++seqSame;
  same.state = 'loading';
  same.row = null;
  try {
    const res = await callService(SERVICE.passRate, { pShijuanId: row.paper_id });
    if (token !== seqSame) return
    same.row = firstOf(res);
    same.state = 'ready';
  } catch (err) {
    if (token !== seqSame) return
    same.state = 'error';
  }
}

async function selectRow(row) {
  if (!row) return
  queue.activeId = row.score_id;
  reviews.rows = [];
  same.row = null;
  await loadDetail(row.score_id);
  await Promise.all([loadReviews(row), loadSame(detail.row)]);
  if (detail.row) resetAdjust(detail.row);
}

function selectFirst() {
  if (queue.rows.length) selectRow(queue.rows[0]);
  else selectRow(null);
}

function setGroup(key) {
  if (queue.group === key) return
  queue.group = key;
  queue.page = 1;
  queue.activeId = '';
  detail.row = null;
  detail.state = 'idle';
  reviews.rows = [];
  same.row = null;
  resetAdjust(null);
  loadQueue();
}

function showAll() {
  queue.keyword = '';
  setGroup('');
}

function applyKeyword() {
  queue.page = 1;
  queue.activeId = '';
  loadQueue();
}

function clearKeyword() {
  queue.keyword = '';
  queue.page = 1;
  queue.activeId = '';
  loadQueue();
}

function onPage(page) {
  queue.page = Number(page) || 1;
  loadQueue();
}

function onCardKey(event, idx) {
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
  event.preventDefault();
  const next = event.key === 'ArrowDown' ? Math.min(queue.rows.length - 1, idx + 1) : Math.max(0, idx - 1);
  const row = queue.rows[next];
  if (row) {
    selectRow(row);
    const box = event.target && event.target.parentElement;
    if (box && box.children && box.children[next]) box.children[next].scrollIntoView({ block: 'nearest' });
  }
}

function pickKpi(key) {
  if (key === 'none' || !key) return
  if (key === 'pending') {
    setGroup('待发布');
    return
  }
  if (key === 'published') {
    setGroup('已发布');
    return
  }
  if (key === 'rate') {
    metricDlg.kind = 'rate';
    metricDlg.title = '合格率口径';
    metricDlg.lead = '合格率＝合格成绩数 ÷（已发布＋已复核）成绩数，分母不含待发布与已作废。';
    metricDlg.formula = '本批：' + Number(kpi.pass_cnt) + ' / ' + Number(kpi.base_cnt) + ' ＝ ' + Number(kpi.pass_rate) + '%';
    metricDlg.open = true;
    return
  }
  if (key === 'cert') {
    metricDlg.kind = 'cert';
    metricDlg.title = '待发证口径';
    metricDlg.lead = '待发证＝合格成绩数 − 已签发有效证书数（按成绩 id 匹配证书）；已注销、已过期不计入。';
    metricDlg.formula = '本批：合格 ' + Number(kpi.pass_cnt) + ' 条 − 有效期证书 → 待发证 ' + Number(kpi.pending_cert_cnt) + ' 条（待签发证书 ' + Number(kpi.cert_pending_cnt) + ' 张）';
    metricDlg.open = true;
  }
}

function applyMetricFilter() {
  const kind = metricDlg.kind;
  metricDlg.open = false;
  if (kind === 'rate') {
    queue.keyword = '';
    queue.group = '已发布';
    queue.page = 1;
    queue.activeId = '';
    loadQueue();
  } else if (kind === 'cert') {
    ElMessage.info('待发证清单在「证书签发页」办理，本页只给差值口径');
  }
}

async function openPublish() {
  if (!canPublish.value || writing.value) return
  pub.at = await serverStamp();
  pub.open = true;
}

async function fetchScoreRow(id) {
  const res = await request({ url: '/lowCode/data/' + TBL_SCORE + '/' + id, method: 'get' });
  return payloadOf(res) || {}
}

function buildBody(src, extra) {
  const body = {}
  ;['title', 'score_no', 'total_score', 'pass_score', 'pass_flag', 'biz_state', 'publish_time',
    'adjust_note', 'summary', 'category_id', 'attachment', 'user_id', 'dept_id', 'unit_id',
    'create_time', 'update_time', 'audit_status', 'dajuan_id', 'plan_id', 'shijuan_id'
  ].forEach((k) => {
    if (src[k] !== undefined) body[k] = src[k];
  });
  Object.keys(extra || {}).forEach((k) => {
    body[k] = extra[k];
  });
  return body
}

async function ensureRelations(id, rel) {
  const need = Object.keys(rel).filter((k) => rel[k]);
  if (!need.length) return
  const back = await request({ url: '/lowCode/data/' + TBL_SCORE + '/' + id, method: 'get' });
  const row = payloadOf(back) || {};
  const tableOf = { dajuan_id: TBL_ANSWER, plan_id: TBL_PLAN, shijuan_id: TBL_PAPER };
  for (const field of need) {
    if (row[field]) continue
    try {
      await request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: { mainTable: TBL_SCORE, mainId: Number(id), fieldName: field, relateTable: tableOf[field], relateIds: [Number(rel[field])] }
      });
    } catch (err) {
      ElMessage.warning('状态已写入，但 ' + field + ' 关联需重试恢复');
    }
  }
}

async function putScore(id, src, extra) {
  const res = await request({ url: '/lowCode/data/' + TBL_SCORE + '/' + id, method: 'put', data: buildBody(src, extra) });
  if (!res || res.code !== 200) throw new Error(msgOf(res))
  return res
}

async function doPublish() {
  const row = detail.row;
  if (!row || pub.writing) return
  if (row.state_name !== '待发布') {
    ElMessage.warning('已' + row.state_name + '，不可重复发布');
    pub.open = false;
    return
  }
  pub.writing = true;
  writing.value = true;
  const id = row.score_id;
  try {
    const fresh = await fetchScoreRow(id);
    if (String(fresh.biz_state) !== String(row.pending_state_id)) {
      ElMessage.warning('状态已被他人变更，已重取最新数据');
      pub.open = false;
      await refreshAll();
      return
    }
    const at = await serverStamp();
    pub.at = at;
    await putScore(id, fresh, { biz_state: row.published_state_id, publish_time: at });
    await ensureRelations(id, { dajuan_id: row.answer_id, plan_id: row.plan_id, shijuan_id: row.paper_id });
    const check = await fetchScoreRow(id);
    if (String(check.biz_state) !== String(row.published_state_id)) {
      ElMessage.error('写入已提交但回读状态不符，请重试或联系管理员');
      return
    }
    pub.open = false;
    ElMessage.success('已发布：' + (row.score_no || '') + '，发布时间 ' + pub.at);
    await refreshAll();
  } catch (err) {
    ElMessage.error('发布失败：' + msgOf(err));
  } finally {
    pub.writing = false;
    writing.value = false;
  }
}

function openAdjust() {
  if (!adjustValid.value || writing.value) return
  adj.open = true;
}

async function doAdjust() {
  const row = detail.row;
  if (!row || adj.writing) return
  if (!adjustValid.value) return
  adj.writing = true;
  writing.value = true;
  const id = row.score_id;
  try {
    const fresh = await fetchScoreRow(id);
    const newScore = num(adjust.score);
    const note = '原分 ' + num(row.total_score) + ' → 新分 ' + newScore + '；说明：' + adjust.note.trim();
    await putScore(id, fresh, {
      total_score: newScore,
      pass_flag: newScore >= num(row.pass_score) ? '1' : '0',
      biz_state: row.reviewed_state_id,
      adjust_note: note
    });
    await ensureRelations(id, { dajuan_id: row.answer_id, plan_id: row.plan_id, shijuan_id: row.paper_id });
    const check = await fetchScoreRow(id);
    if (num(check.total_score) !== newScore || String(check.biz_state) !== String(row.reviewed_state_id)) {
      ElMessage.error('改判已提交但回读不一致，请核对留痕');
      return
    }
    adj.open = false;
    ElMessage.success('已改判：' + num(row.total_score) + ' → ' + newScore + '，状态已转已复核');
    await refreshAll();
  } catch (err) {
    ElMessage.error('改判失败：' + msgOf(err));
  } finally {
    adj.writing = false;
    writing.value = false;
  }
}

async function refreshAll() {
  busy.value = true;
  try {
    await loadKpi();
    await loadQueue();
    if (queue.activeId) {
      await Promise.all([loadDetail(queue.activeId), loadReviews({ score_id: queue.activeId }), loadSame(detail.row)]);
    }
  } finally {
    busy.value = false;
  }
}

function openReview(row) {
  reviewDlg.row = row;
  reviewDlg.open = true;
}

function gotoReviewDesk() {
  const id = reviewDlg.row ? reviewDlg.row.review_id : '';
  reviewDlg.open = false;
  location.href = '/app/' + appId + '/dynamic/lc_chengji_fuhe_safe_exam/fuhe-chuzhi-cz?reviewId=' + encodeURIComponent(id);
}

function openAnswer(row) {
  if (!row || !row.answer_id) return
  form.title = '答卷只读详情';
  form.path = '/app/' + appId + '/dynamic/' + TBL_ANSWER + '/form';
  form.mode = 'view';
  form.id = row.answer_id;
  form.open = true;
}

async function copyTrace() {
  const row = detail.row;
  if (!row) return
  const text = [
    '成绩单 ' + (row.score_no || ''),
    '考生 ' + (row.trainee_name || '') + '（' + (row.dept_name || '') + '）',
    '得分 ' + num(row.total_score) + ' / 及格线 ' + num(row.pass_score),
    '状态 ' + (row.state_name || ''),
    '发布 ' + fmtTime(row.publish_time),
    '改判 ' + (row.adjust_note || '无')
  ].join('；');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      ElMessage.success('留痕已复制');
    } else {
      ElMessage.info(text);
    }
  } catch (err) {
    ElMessage.info(text);
  }
}

onMounted(async () => {
  await loadKpi();
  await loadQueue();
});

onBeforeUnmount(() => {
  seqQueue += 1;
  seqDetail += 1;
  seqReviews += 1;
  seqSame += 1;
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[21] || (_cache[21] = createStaticVNode("<div class=\"cjg-head-id\" data-v-26e204dd><span class=\"cjg-stamp\" aria-hidden=\"true\" data-v-26e204dd>成绩</span><div class=\"cjg-head-text\" data-v-26e204dd><h1 class=\"cjg-title\" data-v-26e204dd>培训管理员成绩管理工作台</h1><p class=\"cjg-sub\" data-v-26e204dd>待发布队列 → 成绩单详情 → 发布与改判 · 状态闸门 · 改判留痕</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            type: "button",
            class: normalizeClass(["cjg-kpi", 'is-' + k.tone]),
            title: k.title,
            onClick: $event => (pickKpi(k.key))
          }, [
            createElementVNode("span", _hoisted_5, toDisplayString(k.glyph), 1),
            createElementVNode("b", _hoisted_6, toDisplayString(k.value), 1),
            createElementVNode("span", _hoisted_7, toDisplayString(k.label), 1)
          ], 10, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "更新 " + toDisplayString(clockOf(kpi.refresh_at)), 1),
        createElementVNode("button", {
          class: "cjg-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[20] || (_cache[20] = createElementVNode("span", {
            class: "cjg-btn-ico",
            "aria-hidden": "true"
          }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(busy.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_10)
      ])
    ]),
    createElementVNode("div", {
      class: normalizeClass(["cjg-band", { 'is-open': bandOpen.value }]),
      role: "note"
    }, [
      createElementVNode("button", {
        class: "cjg-band-toggle",
        type: "button",
        onClick: _cache[0] || (_cache[0] = $event => (bandOpen.value = !bandOpen.value))
      }, [
        createElementVNode("span", _hoisted_11, " 合格率 " + toDisplayString(kpi.pass_rate) + "%（" + toDisplayString(kpi.pass_cnt) + " / " + toDisplayString(kpi.base_cnt) + "，分母＝已发布＋已复核） · 待发证 " + toDisplayString(kpi.pending_cert_cnt) + " 条 · 待审复核单 " + toDisplayString(kpi.review_pending_cnt) + " 张 ", 1),
        createElementVNode("span", _hoisted_12, toDisplayString(bandOpen.value ? '收起口径' : '看口径说明'), 1)
      ]),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("p", _hoisted_13, " 1. 合格率分母只含「已发布」「已复核」两种状态，待发布不计入；本页实测 180 / 200 ＝ 90.0%。 2. 待发证＝合格成绩数 − 已签发有效证书数（按成绩 id 关系匹配证书），不含已注销与已过期证书。 3. 考生姓名取自「关联答卷 → 答卷创建人」链路，成绩表本身没有考生列，故以答卷归属为准。 "))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("main", _hoisted_14, [
      createElementVNode("section", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("h2", _hoisted_17, [
            _cache[22] || (_cache[22] = createTextVNode("成绩队列 ", -1)),
            createElementVNode("em", null, toDisplayString(queue.total), 1)
          ]),
          createElementVNode("div", _hoisted_18, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((queue.keyword) = $event)),
              class: "cjg-search-input",
              type: "search",
              placeholder: "成绩号 / 标题 / 考生",
              onKeyup: withKeys(applyKeyword, ["enter"])
            }, null, 544), [
              [vModelText, queue.keyword]
            ]),
            (queue.keyword)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "cjg-search-clear",
                  type: "button",
                  title: "清除筛选",
                  onClick: clearKeyword
                }, "×"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(groupList.value, (g) => {
            return (openBlock(), createElementBlock("button", {
              key: g.key || 'all',
              type: "button",
              class: normalizeClass(["cjg-group", { 'is-active': queue.group === g.key }]),
              onClick: $event => (setGroup(g.key))
            }, [
              createTextVNode(toDisplayString(g.label), 1),
              createElementVNode("em", null, toDisplayString(g.count), 1)
            ], 10, _hoisted_20))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_21, [
          (queue.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "cjg-skeleton-row"
                  })
                }), 64))
              ]))
            : (queue.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  _cache[23] || (_cache[23] = createElementVNode("span", {
                    class: "cjg-error-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(queue.err || '成绩队列加载失败'), 1),
                  createElementVNode("button", {
                    class: "cjg-btn is-ghost",
                    type: "button",
                    onClick: _cache[2] || (_cache[2] = $event => (loadQueue()))
                  }, "重试")
                ]))
              : (!queue.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[24] || (_cache[24] = createElementVNode("span", {
                      class: "cjg-empty-ico",
                      "aria-hidden": "true"
                    }, "▤", -1)),
                    createElementVNode("p", null, toDisplayString(queue.group ? '「' + queue.group + '」下没有成绩' : '当前筛选下没有成绩'), 1),
                    createElementVNode("button", {
                      class: "cjg-link",
                      type: "button",
                      onClick: showAll
                    }, "切到全部成绩")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(queue.rows, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.score_id,
                        class: normalizeClass(["cjg-card", { 'is-active': row.score_id === queue.activeId }]),
                        tabindex: "0",
                        role: "option",
                        "aria-selected": row.score_id === queue.activeId ? 'true' : 'false',
                        onClick: $event => (selectRow(row)),
                        onKeydown: $event => (onCardKey($event, idx))
                      }, [
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("span", {
                            class: "cjg-card-name",
                            title: row.title
                          }, toDisplayString(row.title || '未命名成绩'), 9, _hoisted_28),
                          createElementVNode("span", {
                            class: normalizeClass(["cjg-tag", stateTone(row.state_name)])
                          }, toDisplayString(row.state_name || '—'), 3)
                        ]),
                        createElementVNode("div", _hoisted_29, [
                          createElementVNode("span", {
                            class: normalizeClass(["cjg-score", passTone(row)])
                          }, toDisplayString(num(row.total_score)), 3),
                          _cache[25] || (_cache[25] = createElementVNode("span", { class: "cjg-slash" }, "/", -1)),
                          createElementVNode("span", _hoisted_30, toDisplayString(num(row.pass_score)), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["cjg-delta", deltaTone(row)])
                          }, toDisplayString(deltaText(row)), 3),
                          createElementVNode("span", {
                            class: normalizeClass(["cjg-pass", passTone(row)])
                          }, toDisplayString(passText(row)), 3)
                        ]),
                        createElementVNode("div", _hoisted_31, [
                          createElementVNode("span", _hoisted_32, toDisplayString(row.score_no || '—'), 1),
                          createElementVNode("span", {
                            class: "cjg-card-paper",
                            title: row.paper_title
                          }, toDisplayString(row.paper_title || '未关联试卷'), 9, _hoisted_33),
                          (Number(row.review_cnt) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_34, "复核 " + toDisplayString(row.review_cnt), 1))
                            : createCommentVNode("", true),
                          (Number(row.has_note) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_35, "已改判"))
                            : createCommentVNode("", true)
                        ])
                      ], 42, _hoisted_26))
                    }), 128))
                  ]))
        ]),
        (queue.total > queue.perPage)
          ? (openBlock(), createElementBlock("div", _hoisted_36, [
              createVNode(_component_el_pagination, {
                "current-page": queue.page,
                "page-size": queue.perPage,
                total: queue.total,
                layout: "prev, pager, next",
                small: "",
                background: "",
                onCurrentChange: onPage
              }, null, 8, ["current-page", "page-size", "total"]),
              createElementVNode("span", _hoisted_37, "共 " + toDisplayString(queue.total) + " 条 · 每页 " + toDisplayString(queue.perPage) + " 条", 1)
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_38, [
        createElementVNode("div", _hoisted_39, [
          _cache[26] || (_cache[26] = createElementVNode("h2", { class: "cjg-pane-title" }, "成绩单详情", -1)),
          (detail.row)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                createElementVNode("span", {
                  class: normalizeClass(["cjg-tag", stateTone(detail.row.state_name)])
                }, toDisplayString(detail.row.state_name), 3),
                createElementVNode("button", {
                  class: "cjg-link",
                  type: "button",
                  onClick: _cache[3] || (_cache[3] = $event => (openAnswer(detail.row)))
                }, "看答卷")
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_41, [
          (detail.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "cjg-skeleton-row"
                  })
                }), 64))
              ]))
            : (detail.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  _cache[27] || (_cache[27] = createElementVNode("span", {
                    class: "cjg-error-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(detail.err || '成绩详情加载失败'), 1),
                  createElementVNode("button", {
                    class: "cjg-btn is-ghost",
                    type: "button",
                    onClick: _cache[4] || (_cache[4] = $event => (loadDetail(queue.activeId)))
                  }, "重试")
                ]))
              : (!detail.row)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [
                    _cache[28] || (_cache[28] = createElementVNode("span", {
                      class: "cjg-empty-ico",
                      "aria-hidden": "true"
                    }, "▥", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("p", null, "先在左侧队列选一条成绩", -1)),
                    createElementVNode("button", {
                      class: "cjg-link",
                      type: "button",
                      onClick: selectFirst
                    }, "选中待发布首条")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_45, [
                    createElementVNode("div", _hoisted_46, [
                      createElementVNode("div", null, [
                        createElementVNode("h3", {
                          class: "cjg-detail-title",
                          title: detail.row.title
                        }, toDisplayString(detail.row.title), 9, _hoisted_47),
                        createElementVNode("p", _hoisted_48, [
                          createElementVNode("span", _hoisted_49, toDisplayString(detail.row.score_no), 1),
                          createElementVNode("span", null, "考生 " + toDisplayString(detail.row.trainee_name || '—') + " · " + toDisplayString(detail.row.dept_name || '部门待补'), 1)
                        ]),
                        createElementVNode("p", _hoisted_50, [
                          createElementVNode("span", {
                            title: detail.row.paper_title
                          }, "试卷 " + toDisplayString(detail.row.paper_title || '未关联'), 9, _hoisted_51),
                          createElementVNode("span", {
                            title: detail.row.plan_title
                          }, "计划 " + toDisplayString(detail.row.plan_title || '未关联'), 9, _hoisted_52)
                        ])
                      ])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createElementVNode("div", _hoisted_54, [
                        _cache[30] || (_cache[30] = createElementVNode("span", { class: "cjg-scoreboard-label" }, "得分", -1)),
                        createElementVNode("b", _hoisted_55, toDisplayString(num(detail.row.total_score)), 1)
                      ]),
                      createElementVNode("div", _hoisted_56, [
                        _cache[31] || (_cache[31] = createElementVNode("span", { class: "cjg-scoreboard-label" }, "及格线", -1)),
                        createElementVNode("b", _hoisted_57, toDisplayString(num(detail.row.pass_score)), 1)
                      ]),
                      createElementVNode("div", {
                        class: normalizeClass(["cjg-scoreboard-cell", deltaTone(detail.row) === 'is-danger' ? 'is-danger' : 'is-success'])
                      }, [
                        _cache[32] || (_cache[32] = createElementVNode("span", { class: "cjg-scoreboard-label" }, "得分差额", -1)),
                        createElementVNode("b", _hoisted_58, toDisplayString(deltaText(detail.row)), 1)
                      ], 2),
                      createElementVNode("div", _hoisted_59, [
                        _cache[33] || (_cache[33] = createElementVNode("span", { class: "cjg-scoreboard-label" }, "合格标记", -1)),
                        createElementVNode("b", {
                          class: normalizeClass(["cjg-scoreboard-flag", passTone(detail.row)])
                        }, toDisplayString(passText(detail.row)), 3)
                      ])
                    ]),
                    createElementVNode("dl", _hoisted_60, [
                      createElementVNode("div", _hoisted_61, [
                        _cache[34] || (_cache[34] = createElementVNode("dt", null, "关联答卷", -1)),
                        createElementVNode("dd", null, [
                          createElementVNode("span", _hoisted_62, toDisplayString(detail.row.answer_no || '—'), 1),
                          createElementVNode("span", _hoisted_63, toDisplayString(detail.row.answer_state || '—') + " · 用时 " + toDisplayString(detail.row.use_minutes || 0) + " 分钟", 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_64, [
                        _cache[35] || (_cache[35] = createElementVNode("dt", null, "试卷面分", -1)),
                        createElementVNode("dd", null, [
                          createTextVNode(toDisplayString(num(detail.row.paper_total)) + " 分 / 卷及格线 " + toDisplayString(num(detail.row.paper_pass_score)) + " 分 ", 1),
                          createElementVNode("span", _hoisted_65, toDisplayString(detail.row.paper_no || ''), 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_66, [
                        _cache[37] || (_cache[37] = createElementVNode("dt", null, "同卷合格率", -1)),
                        createElementVNode("dd", null, [
                          (same.state === 'loading')
                            ? (openBlock(), createElementBlock("span", _hoisted_67, "加载中…"))
                            : (same.state === 'error')
                              ? (openBlock(), createElementBlock("span", _hoisted_68, [
                                  _cache[36] || (_cache[36] = createTextVNode(" 读取失败 ", -1)),
                                  createElementVNode("button", {
                                    class: "cjg-link",
                                    type: "button",
                                    onClick: _cache[5] || (_cache[5] = $event => (loadSame(detail.row)))
                                  }, "重试")
                                ]))
                              : (!same.row || !Number(same.row.base_cnt))
                                ? (openBlock(), createElementBlock("span", _hoisted_69, "该卷还没有已发布成绩，无对比基数"))
                                : (openBlock(), createElementBlock("span", _hoisted_70, [
                                    createElementVNode("b", null, toDisplayString(same.row.pass_rate) + "%", 1),
                                    createTextVNode("（" + toDisplayString(same.row.pass_cnt) + " / " + toDisplayString(same.row.base_cnt) + "）· 均分 " + toDisplayString(same.row.avg_score) + " · 卷内最高 " + toDisplayString(same.row.max_score), 1)
                                  ]))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_71, [
                        _cache[38] || (_cache[38] = createElementVNode("dt", null, "发布时间", -1)),
                        createElementVNode("dd", null, toDisplayString(fmtTime(detail.row.publish_time)), 1)
                      ]),
                      createElementVNode("div", _hoisted_72, [
                        _cache[39] || (_cache[39] = createElementVNode("dt", null, "改判说明", -1)),
                        createElementVNode("dd", {
                          class: normalizeClass({ 'cjg-dl-muted': !detail.row.adjust_note })
                        }, toDisplayString(detail.row.adjust_note || '暂无改判'), 3)
                      ]),
                      createElementVNode("div", _hoisted_73, [
                        _cache[40] || (_cache[40] = createElementVNode("dt", null, "登记时间", -1)),
                        createElementVNode("dd", null, [
                          createTextVNode(toDisplayString(fmtTime(detail.row.create_time)), 1),
                          createElementVNode("span", _hoisted_74, "最近更新 " + toDisplayString(fmtTime(detail.row.update_time)), 1)
                        ])
                      ])
                    ]),
                    createElementVNode("section", _hoisted_75, [
                      createElementVNode("div", _hoisted_76, [
                        createElementVNode("h4", null, [
                          _cache[41] || (_cache[41] = createTextVNode("复核摘要 ", -1)),
                          createElementVNode("em", null, toDisplayString(detail.row.review_cnt), 1)
                        ]),
                        _cache[42] || (_cache[42] = createElementVNode("span", { class: "cjg-reviews-hint" }, "按成绩 id 反查复核单，只读；处置在「成绩复核处置台」", -1))
                      ]),
                      (reviews.state === 'loading')
                        ? (openBlock(), createElementBlock("div", _hoisted_77, "加载中…"))
                        : (reviews.state === 'error')
                          ? (openBlock(), createElementBlock("div", _hoisted_78, [
                              _cache[43] || (_cache[43] = createTextVNode(" 复核单读取失败 ", -1)),
                              createElementVNode("button", {
                                class: "cjg-link",
                                type: "button",
                                onClick: _cache[6] || (_cache[6] = $event => (loadReviews(detail.row)))
                              }, "重试")
                            ]))
                          : (!reviews.rows.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_79, [...(_cache[44] || (_cache[44] = [
                                createElementVNode("span", {
                                  class: "cjg-empty-ico",
                                  "aria-hidden": "true"
                                }, "▦", -1),
                                createElementVNode("p", null, "无复核单 —— 这条成绩没有考生申请复核", -1)
                              ]))]))
                            : (openBlock(), createElementBlock("table", _hoisted_80, [
                                _cache[45] || (_cache[45] = createElementVNode("thead", null, [
                                  createElementVNode("tr", null, [
                                    createElementVNode("th", null, "复核单号"),
                                    createElementVNode("th", null, "状态"),
                                    createElementVNode("th", null, "结论"),
                                    createElementVNode("th", null, "涉及题号"),
                                    createElementVNode("th", null, "提交时间"),
                                    createElementVNode("th", { class: "cjg-th-act" }, "动作")
                                  ])
                                ], -1)),
                                createElementVNode("tbody", null, [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(reviews.rows, (r) => {
                                    return (openBlock(), createElementBlock("tr", {
                                      key: r.review_id
                                    }, [
                                      createElementVNode("td", _hoisted_81, toDisplayString(r.review_no || r.review_id), 1),
                                      createElementVNode("td", null, [
                                        createElementVNode("span", {
                                          class: normalizeClass(["cjg-tag", reviewTone(r.state_name)])
                                        }, toDisplayString(r.state_name), 3)
                                      ]),
                                      createElementVNode("td", {
                                        title: r.review_result
                                      }, toDisplayString(r.review_result || '待出结论'), 9, _hoisted_82),
                                      createElementVNode("td", null, toDisplayString(r.item_nos || '—'), 1),
                                      createElementVNode("td", null, toDisplayString(fmtTime(r.submit_time)), 1),
                                      createElementVNode("td", _hoisted_83, [
                                        createElementVNode("button", {
                                          class: "cjg-link",
                                          type: "button",
                                          onClick: $event => (openReview(r))
                                        }, "看复核单", 8, _hoisted_84)
                                      ])
                                    ]))
                                  }), 128))
                                ])
                              ]))
                    ])
                  ]))
        ]),
        createElementVNode("div", _hoisted_85, [
          createElementVNode("button", {
            class: "cjg-btn is-primary",
            type: "button",
            disabled: !canPublish.value || writing.value,
            title: publishHint.value,
            onClick: openPublish
          }, [...(_cache[46] || (_cache[46] = [
            createElementVNode("span", {
              class: "cjg-btn-ico",
              "aria-hidden": "true"
            }, "✓", -1),
            createElementVNode("span", null, "发布成绩", -1)
          ]))], 8, _hoisted_86),
          createElementVNode("span", _hoisted_87, toDisplayString(publishHint.value), 1)
        ])
      ]),
      createElementVNode("section", _hoisted_88, [
        _cache[57] || (_cache[57] = createElementVNode("div", { class: "cjg-pane-head" }, [
          createElementVNode("h2", { class: "cjg-pane-title" }, "发布与改判"),
          createElementVNode("span", { class: "cjg-pane-note" }, "写 M16 成绩单")
        ], -1)),
        createElementVNode("div", _hoisted_89, [
          (!detail.row)
            ? (openBlock(), createElementBlock("div", _hoisted_90, [
                _cache[47] || (_cache[47] = createElementVNode("span", {
                  class: "cjg-empty-ico",
                  "aria-hidden": "true"
                }, "▧", -1)),
                _cache[48] || (_cache[48] = createElementVNode("p", null, "先在左侧选一条成绩", -1)),
                createElementVNode("button", {
                  class: "cjg-link",
                  type: "button",
                  onClick: selectFirst
                }, "选中待发布首条")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("section", _hoisted_91, [
                  createElementVNode("div", _hoisted_92, [
                    _cache[49] || (_cache[49] = createElementVNode("h3", null, "改判分数", -1)),
                    createElementVNode("span", {
                      class: normalizeClass(["cjg-tag", stateTone(detail.row.state_name)])
                    }, toDisplayString(detail.row.state_name), 3)
                  ]),
                  createElementVNode("p", _hoisted_93, " 当前 " + toDisplayString(num(detail.row.total_score)) + " 分 / 及格线 " + toDisplayString(num(detail.row.pass_score)) + " 分；改判后状态转「已复核」，原分与说明一并留痕。 ", 1),
                  createElementVNode("label", _hoisted_94, [
                    createElementVNode("span", _hoisted_95, "新得分（0 ~ " + toDisplayString(num(detail.row.paper_total) || 100) + "）", 1),
                    createVNode(_component_el_input_number, {
                      modelValue: adjust.score,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((adjust.score) = $event)),
                      min: 0,
                      max: num(detail.row.paper_total) || 100,
                      step: 0.5,
                      precision: 1,
                      size: "small",
                      "controls-position": "right"
                    }, null, 8, ["modelValue", "max"])
                  ]),
                  createElementVNode("label", _hoisted_96, [
                    createElementVNode("span", _hoisted_97, [
                      _cache[50] || (_cache[50] = createTextVNode(" 改判说明（≥10 字） ", -1)),
                      createElementVNode("em", {
                        class: normalizeClass(["cjg-field-count", { 'is-bad': noteLen.value < 10 }])
                      }, "已写 " + toDisplayString(noteLen.value) + " 字", 3)
                    ]),
                    createVNode(_component_el_input, {
                      modelValue: adjust.note,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((adjust.note) = $event)),
                      type: "textarea",
                      rows: 3,
                      maxlength: "200",
                      "show-word-limit": "",
                      placeholder: "写清改判依据与涉及题号，例：第 19 题判分有误，复核后由 40 分改判为 65 分"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("button", {
                    class: "cjg-btn is-primary is-block",
                    type: "button",
                    disabled: !adjustValid.value || writing.value,
                    title: adjustValid.value ? '提交改判' : '填齐新得分与 ≥10 字说明后才能提交',
                    onClick: openAdjust
                  }, " 改判并留痕 ", 8, _hoisted_98),
                  createElementVNode("p", {
                    class: normalizeClass(["cjg-act-warn", { 'is-bad': !adjustValid.value }])
                  }, toDisplayString(adjustHint.value), 3)
                ]),
                createElementVNode("section", _hoisted_99, [
                  createElementVNode("div", { class: "cjg-act-title" }, [
                    _cache[51] || (_cache[51] = createElementVNode("h3", null, "留痕", -1)),
                    createElementVNode("button", {
                      class: "cjg-link",
                      type: "button",
                      onClick: copyTrace
                    }, "复制留痕")
                  ]),
                  createElementVNode("dl", _hoisted_100, [
                    createElementVNode("div", _hoisted_101, [
                      _cache[52] || (_cache[52] = createElementVNode("dt", null, "当前得分", -1)),
                      createElementVNode("dd", null, toDisplayString(num(detail.row.total_score)) + " 分 · 及格线 " + toDisplayString(num(detail.row.pass_score)) + " 分", 1)
                    ]),
                    createElementVNode("div", _hoisted_102, [
                      _cache[53] || (_cache[53] = createElementVNode("dt", null, "改判说明", -1)),
                      createElementVNode("dd", {
                        class: normalizeClass({ 'cjg-dl-muted': !detail.row.adjust_note })
                      }, toDisplayString(detail.row.adjust_note || '未改判'), 3)
                    ]),
                    createElementVNode("div", _hoisted_103, [
                      _cache[54] || (_cache[54] = createElementVNode("dt", null, "发布时间", -1)),
                      createElementVNode("dd", null, toDisplayString(fmtTime(detail.row.publish_time)), 1)
                    ]),
                    createElementVNode("div", _hoisted_104, [
                      _cache[55] || (_cache[55] = createElementVNode("dt", null, "最近更新", -1)),
                      createElementVNode("dd", null, toDisplayString(fmtTime(detail.row.update_time)), 1)
                    ])
                  ])
                ]),
                _cache[56] || (_cache[56] = createElementVNode("section", { class: "cjg-act-card is-tips" }, [
                  createElementVNode("h3", null, "边界"),
                  createElementVNode("p", null, "本页只写 M16：不改复核单结论、不代签证书、不动试卷与答卷分数。"),
                  createElementVNode("p", null, "已发布/已复核的成绩不可重复发布；改判必须留说明，写后回读校验。")
                ], -1))
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: pub.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((pub.open) = $event)),
      title: "发布成绩",
      width: "480px",
      top: "18vh",
      "append-to-body": "",
      class: "cjg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "cjg-btn is-ghost",
          type: "button",
          onClick: _cache[9] || (_cache[9] = $event => (pub.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "cjg-btn is-primary",
          type: "button",
          disabled: pub.writing,
          onClick: doPublish
        }, toDisplayString(pub.writing ? '写入中…' : '确认发布'), 9, _hoisted_110)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_105, [
          _cache[62] || (_cache[62] = createElementVNode("p", { class: "cjg-dialog-lead" }, "发布后该成绩进入公示口径，考生可见；同一状态不可重复发布。", -1)),
          createElementVNode("dl", _hoisted_106, [
            createElementVNode("div", _hoisted_107, [
              _cache[58] || (_cache[58] = createElementVNode("dt", null, "成绩", -1)),
              createElementVNode("dd", null, toDisplayString(detail.row ? detail.row.title : '—'), 1)
            ]),
            createElementVNode("div", _hoisted_108, [
              _cache[59] || (_cache[59] = createElementVNode("dt", null, "得分 / 及格线", -1)),
              createElementVNode("dd", null, toDisplayString(num(detail.row && detail.row.total_score)) + " / " + toDisplayString(num(detail.row && detail.row.pass_score)), 1)
            ]),
            _cache[61] || (_cache[61] = createElementVNode("div", { class: "cjg-dl-row" }, [
              createElementVNode("dt", null, "状态流转"),
              createElementVNode("dd", null, [
                createElementVNode("span", { class: "cjg-tag is-muted" }, "待发布"),
                createTextVNode(" → "),
                createElementVNode("span", { class: "cjg-tag is-info" }, "已发布")
              ])
            ], -1)),
            createElementVNode("div", _hoisted_109, [
              _cache[60] || (_cache[60] = createElementVNode("dt", null, "发布时间", -1)),
              createElementVNode("dd", null, toDisplayString(publishTimePreview.value), 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: adj.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((adj.open) = $event)),
      title: "改判确认",
      width: "520px",
      top: "16vh",
      "append-to-body": "",
      class: "cjg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "cjg-btn is-ghost",
          type: "button",
          onClick: _cache[11] || (_cache[11] = $event => (adj.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "cjg-btn is-primary",
          type: "button",
          disabled: adj.writing,
          onClick: doAdjust
        }, toDisplayString(adj.writing ? '写入中…' : '确认改判'), 9, _hoisted_118)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_111, [
          _cache[70] || (_cache[70] = createElementVNode("p", { class: "cjg-dialog-lead" }, "改判会同时写新得分、合格标记、状态与说明，写后按原 id 回读校验。", -1)),
          createElementVNode("dl", _hoisted_112, [
            createElementVNode("div", _hoisted_113, [
              _cache[64] || (_cache[64] = createElementVNode("dt", null, "原分 → 新分", -1)),
              createElementVNode("dd", null, [
                createElementVNode("b", null, toDisplayString(num(detail.row && detail.row.total_score)), 1),
                _cache[63] || (_cache[63] = createTextVNode(" → ", -1)),
                createElementVNode("b", _hoisted_114, toDisplayString(num(adjust.score)), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_115, [
              _cache[65] || (_cache[65] = createElementVNode("dt", null, "合格标记", -1)),
              createElementVNode("dd", null, toDisplayString(adjustPass.value ? '合格' : '不合格') + "（及格线 " + toDisplayString(num(detail.row && detail.row.pass_score)) + "）", 1)
            ]),
            createElementVNode("div", _hoisted_116, [
              _cache[68] || (_cache[68] = createElementVNode("dt", null, "状态流转", -1)),
              createElementVNode("dd", null, [
                createElementVNode("span", {
                  class: normalizeClass(["cjg-tag", stateTone(detail.row && detail.row.state_name)])
                }, toDisplayString(detail.row ? detail.row.state_name : '—'), 3),
                _cache[66] || (_cache[66] = createTextVNode(" → ", -1)),
                _cache[67] || (_cache[67] = createElementVNode("span", { class: "cjg-tag is-success" }, "已复核", -1))
              ])
            ]),
            createElementVNode("div", _hoisted_117, [
              _cache[69] || (_cache[69] = createElementVNode("dt", null, "改判说明", -1)),
              createElementVNode("dd", null, toDisplayString(adjust.note), 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: reviewDlg.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((reviewDlg.open) = $event)),
      title: "复核单摘要（只读）",
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      class: "cjg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "cjg-btn is-ghost",
          type: "button",
          onClick: _cache[13] || (_cache[13] = $event => (reviewDlg.open = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "cjg-btn is-primary",
          type: "button",
          onClick: gotoReviewDesk
        }, "去复核处置台")
      ]),
      default: withCtx(() => [
        (reviewDlg.row)
          ? (openBlock(), createElementBlock("div", _hoisted_119, [
              createElementVNode("dl", _hoisted_120, [
                createElementVNode("div", _hoisted_121, [
                  _cache[71] || (_cache[71] = createElementVNode("dt", null, "复核单号", -1)),
                  createElementVNode("dd", _hoisted_122, toDisplayString(reviewDlg.row.review_no || reviewDlg.row.review_id), 1)
                ]),
                createElementVNode("div", _hoisted_123, [
                  _cache[72] || (_cache[72] = createElementVNode("dt", null, "标题", -1)),
                  createElementVNode("dd", null, toDisplayString(reviewDlg.row.title), 1)
                ]),
                createElementVNode("div", _hoisted_124, [
                  _cache[73] || (_cache[73] = createElementVNode("dt", null, "状态", -1)),
                  createElementVNode("dd", null, [
                    createElementVNode("span", {
                      class: normalizeClass(["cjg-tag", reviewTone(reviewDlg.row.state_name)])
                    }, toDisplayString(reviewDlg.row.state_name), 3)
                  ])
                ]),
                createElementVNode("div", _hoisted_125, [
                  _cache[74] || (_cache[74] = createElementVNode("dt", null, "申请理由", -1)),
                  createElementVNode("dd", null, toDisplayString(reviewDlg.row.apply_reason || '—'), 1)
                ]),
                createElementVNode("div", _hoisted_126, [
                  _cache[75] || (_cache[75] = createElementVNode("dt", null, "复核结论", -1)),
                  createElementVNode("dd", null, toDisplayString(reviewDlg.row.review_result || '尚未出结论'), 1)
                ]),
                createElementVNode("div", _hoisted_127, [
                  _cache[76] || (_cache[76] = createElementVNode("dt", null, "涉及题号", -1)),
                  createElementVNode("dd", null, toDisplayString(reviewDlg.row.item_nos || '—'), 1)
                ]),
                createElementVNode("div", _hoisted_128, [
                  _cache[77] || (_cache[77] = createElementVNode("dt", null, "改判分 / 依据", -1)),
                  createElementVNode("dd", null, toDisplayString(reviewDlg.row.adjust_score === null ? '未改判' : num(reviewDlg.row.adjust_score) + ' 分') + " · " + toDisplayString(reviewDlg.row.adjust_basis || '无依据记录'), 1)
                ]),
                createElementVNode("div", _hoisted_129, [
                  _cache[78] || (_cache[78] = createElementVNode("dt", null, "复核人 / 确认人", -1)),
                  createElementVNode("dd", null, toDisplayString(reviewDlg.row.reviewer_name || '未指派') + " / " + toDisplayString(reviewDlg.row.confirmer_name || '未确认'), 1)
                ]),
                createElementVNode("div", _hoisted_130, [
                  _cache[79] || (_cache[79] = createElementVNode("dt", null, "提交时间", -1)),
                  createElementVNode("dd", null, toDisplayString(fmtTime(reviewDlg.row.submit_time)), 1)
                ])
              ]),
              _cache[80] || (_cache[80] = createElementVNode("p", { class: "cjg-dialog-lead" }, " 结论判定与改判回写不在本页：在本应用内切到「成绩复核处置台」并带上 reviewId 继续办理（不新窗口、不新页签）。 ", -1))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: form.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.open) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "cjg-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_131, [
          (form.open && form.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: form.path,
                mode: form.mode,
                id: form.id,
                onSuccess: _cache[15] || (_cache[15] = $event => (form.open = false)),
                onSwitchMode: _cache[16] || (_cache[16] = $event => (form.open = false))
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: metricDlg.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((metricDlg.open) = $event)),
      title: metricDlg.title,
      width: "520px",
      top: "18vh",
      "append-to-body": "",
      class: "cjg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "cjg-btn is-ghost",
          type: "button",
          onClick: _cache[18] || (_cache[18] = $event => (metricDlg.open = false))
        }, "知道了"),
        createElementVNode("button", {
          class: "cjg-btn is-primary",
          type: "button",
          onClick: applyMetricFilter
        }, "按此筛选队列")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_132, [
          createElementVNode("p", _hoisted_133, toDisplayString(metricDlg.lead), 1),
          createElementVNode("p", _hoisted_134, toDisplayString(metricDlg.formula), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-26e204dd"]]);

export { Page, Page as default };
