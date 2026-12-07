const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, createVNode, withCtx, withDirectives, vModelText, createStaticVNode, createTextVNode, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ksg-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "ksg-head" };
const _hoisted_3 = { class: "ksg-head-id" };
const _hoisted_4 = { class: "ksg-head-text" };
const _hoisted_5 = { class: "ksg-sub" };
const _hoisted_6 = { class: "ksg-sub-name" };
const _hoisted_7 = {
  class: "ksg-kpis",
  role: "group",
  "aria-label": "我的考试指标"
};
const _hoisted_8 = ["title", "onClick"];
const _hoisted_9 = {
  class: "ksg-kpi-glyph",
  "aria-hidden": "true"
};
const _hoisted_10 = { class: "ksg-kpi-num" };
const _hoisted_11 = { class: "ksg-kpi-label" };
const _hoisted_12 = { class: "ksg-head-side" };
const _hoisted_13 = ["title"];
const _hoisted_14 = ["disabled"];
const _hoisted_15 = { class: "ksg-band-main" };
const _hoisted_16 = {
  key: 0,
  class: "ksg-band-warn"
};
const _hoisted_17 = { class: "ksg-band-more" };
const _hoisted_18 = {
  key: 1,
  class: "ksg-band-note"
};
const _hoisted_19 = { class: "ksg-body" };
const _hoisted_20 = {
  class: "ksg-col ksg-col-queue",
  "aria-label": "待考队列"
};
const _hoisted_21 = { class: "ksg-colhead" };
const _hoisted_22 = { class: "ksg-ch-top" };
const _hoisted_23 = { class: "ksg-ch-num" };
const _hoisted_24 = { class: "ksg-search" };
const _hoisted_25 = {
  key: 1,
  class: "ksg-state is-error"
};
const _hoisted_26 = { class: "ksg-state-d" };
const _hoisted_27 = {
  key: 2,
  class: "ksg-state is-empty"
};
const _hoisted_28 = { class: "ksg-state-t" };
const _hoisted_29 = { class: "ksg-state-d" };
const _hoisted_30 = {
  key: 3,
  class: "ksg-cards",
  role: "listbox",
  "aria-label": "答卷队列"
};
const _hoisted_31 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_32 = { class: "ksg-card-main" };
const _hoisted_33 = { class: "ksg-card-l1" };
const _hoisted_34 = { class: "ksg-card-no" };
const _hoisted_35 = ["title"];
const _hoisted_36 = { class: "ksg-card-l2" };
const _hoisted_37 = { class: "ksg-card-time" };
const _hoisted_38 = ["title"];
const _hoisted_39 = { class: "ksg-colfoot" };
const _hoisted_40 = { class: "ksg-foot-hint" };
const _hoisted_41 = {
  class: "ksg-col ksg-col-detail",
  "aria-label": "场次详情"
};
const _hoisted_42 = { class: "ksg-colhead" };
const _hoisted_43 = { class: "ksg-ch-top" };
const _hoisted_44 = ["title"];
const _hoisted_45 = { class: "ksg-colbody" };
const _hoisted_46 = {
  key: 1,
  class: "ksg-state is-error"
};
const _hoisted_47 = { class: "ksg-state-d" };
const _hoisted_48 = {
  key: 2,
  class: "ksg-state is-empty"
};
const _hoisted_49 = { class: "ksg-clock-label" };
const _hoisted_50 = { class: "ksg-clock-num" };
const _hoisted_51 = { class: "ksg-clock-hint" };
const _hoisted_52 = { class: "ksg-facts" };
const _hoisted_53 = { class: "ksg-fact" };
const _hoisted_54 = ["title"];
const _hoisted_55 = { class: "ksg-fact" };
const _hoisted_56 = ["title"];
const _hoisted_57 = { class: "ksg-fact is-wide" };
const _hoisted_58 = ["title"];
const _hoisted_59 = { class: "ksg-fact is-wide" };
const _hoisted_60 = ["title"];
const _hoisted_61 = { class: "ksg-fact is-wide" };
const _hoisted_62 = ["title"];
const _hoisted_63 = { class: "ksg-fact" };
const _hoisted_64 = ["title"];
const _hoisted_65 = {
  key: 0,
  class: "ksg-fact"
};
const _hoisted_66 = {
  key: 1,
  class: "ksg-fact"
};
const _hoisted_67 = {
  key: 2,
  class: "ksg-fact is-wide"
};
const _hoisted_68 = {
  class: "ksg-specs",
  "aria-label": "试卷规格"
};
const _hoisted_69 = { class: "ksg-spec" };
const _hoisted_70 = { class: "ksg-spec" };
const _hoisted_71 = { class: "ksg-spec" };
const _hoisted_72 = { class: "ksg-spec" };
const _hoisted_73 = { class: "ksg-spec" };
const _hoisted_74 = { class: "ksg-actions" };
const _hoisted_75 = ["disabled"];
const _hoisted_76 = { class: "ksg-actions-sub" };
const _hoisted_77 = ["disabled"];
const _hoisted_78 = {
  class: "ksg-col ksg-col-side",
  "aria-label": "动作与提醒"
};
const _hoisted_79 = { class: "ksg-colhead" };
const _hoisted_80 = { class: "ksg-ch-top" };
const _hoisted_81 = { class: "ksg-ch-num" };
const _hoisted_82 = { class: "ksg-colbody" };
const _hoisted_83 = { class: "ksg-sidebox" };
const _hoisted_84 = ["disabled"];
const _hoisted_85 = { class: "ksg-act-d" };
const _hoisted_86 = ["disabled"];
const _hoisted_87 = ["disabled"];
const _hoisted_88 = { class: "ksg-alert-head" };
const _hoisted_89 = {
  key: 0,
  class: "ksg-tag is-danger"
};
const _hoisted_90 = {
  key: 1,
  class: "ksg-alert-quiet"
};
const _hoisted_91 = {
  key: 1,
  class: "ksg-state is-error"
};
const _hoisted_92 = { class: "ksg-state-d" };
const _hoisted_93 = {
  key: 2,
  class: "ksg-state is-empty"
};
const _hoisted_94 = {
  key: 3,
  class: "ksg-state is-empty is-quiet"
};
const _hoisted_95 = {
  key: 4,
  class: "ksg-timeline",
  "aria-label": "本人异常记录时间轴"
};
const _hoisted_96 = { class: "ksg-tl-main" };
const _hoisted_97 = { class: "ksg-tl-l1" };
const _hoisted_98 = { class: "ksg-tl-cat" };
const _hoisted_99 = { class: "ksg-tl-time" };
const _hoisted_100 = {
  key: 0,
  class: "ksg-tl-dur"
};
const _hoisted_101 = {
  key: 5,
  class: "ksg-alert-foot"
};
const _hoisted_102 = { class: "ksg-notice" };
const _hoisted_103 = { class: "ksg-notice-row" };
const _hoisted_104 = { class: "ksg-confirm" };
const _hoisted_105 = { class: "ksg-confirm-row" };
const _hoisted_106 = { class: "ksg-confirm-row" };
const _hoisted_107 = { class: "ksg-confirm-row" };
const _hoisted_108 = { class: "is-strong" };
const _hoisted_109 = ["disabled"];
const _hoisted_110 = ["disabled"];
const _hoisted_111 = { class: "ksg-form-body" };
const PAGE_QUEUE = 8;
const PAGE_ALERT = 6;
const BULK = 300;
// 长窗口（演示用常开计划）阈值：剩余 > 7 天按「长期开放」显示，不折算成巨型分秒
const LONG_OPEN_SEC = 7 * 86400;
const LONG_OPEN_MIN = 7 * 1440;
const ROUTE_ANSWER = '/dynamic/lc_dajuan_safe_exam/dajuan-dati';
const ROUTE_MY_SHEET = '/dynamic/lc_dajuan_safe_exam/wode-dajuan';
const ROUTE_MY_PLAN = '/dynamic/lc_kaoshi_jihua_safe_exam/wode-jihua';
const TBL_DAJUAN = 'lc_dajuan_safe_exam';
const TBL_PAPER = 'lc_shijuan_safe_exam';
const STALE_MS = 5 * 60 * 1000;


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
  metrics: 'zuoda_desk_metrics',
  papers: 'zuoda_desk_papers',
  detail: 'zuoda_desk_detail',
  alerts: 'zuoda_desk_alerts'
};
const STAGES = [
  { value: 'all', label: '全部' },
  { value: 'todo', label: '待考' },
  { value: 'doing', label: '进行中' },
  { value: 'done', label: '已交卷' }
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
const totalOf = (res) => {
  const d = payloadOf(res);
  if (d && !Array.isArray(d) && d.total !== undefined) return Number(d.total) || 0
  return rowsOf(res).length
};
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const safe = (v) => String(v === null || v === undefined ? '' : v);
const pad2 = (n) => String(n).padStart(2, '0');
const numText = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && v !== null && v !== '' ? (Number.isInteger(n) ? String(n) : n.toFixed(1)) : '—'
};

const me = reactive({ id: '', name: '', dept: '' });
const metrics = reactive({
  state: 'loading',
  answer_cnt: 0,
  todo_cnt: 0,
  live_cnt: 0,
  done_cnt: 0,
  submitted_cnt: 0,
  graded_cnt: 0,
  void_cnt: 0,
  avg_score: null,
  next_exam_at: '',
  refresh_at: '',
  degrade_flag: 1,
  at: 0
});
const queue = reactive({ state: 'loading', error: '', items: [], total: 0, page: 1, stage: 'all', keyword: '' });
const detail = reactive({
  state: 'idle',
  error: '',
  row: null,
  baseLeft: null,
  baseToStart: null,
  at: 0
});
const alerts = reactive({ state: 'idle', error: '', items: [], page: 1 });
const pickedId = ref('');
const bandOpen = ref(false);
const busy = ref(false);
const writing = ref(false);
const nowTick = ref(Date.now());
const queueBody = ref(null);
const notice = reactive({ open: false });
const confirm = reactive({ open: false, row: {} });
const form = reactive({ open: false, title: '', path: '', mode: 'view', id: '' });

const cardRefs = ref([]);
const setCardRef = (idx, el) => {
  cardRefs.value[idx] = el || null;
};
let seqQueue = 0;
let seqDetail = 0;
let seqAlerts = 0;
let seqMetrics = 0;
let keywordTimer = null;
let tickTimer = null;
let calibTimer = null;

/* ---------------- 展示格式化 ---------------- */
function fmtFull(v) {
  const s = safe(v);
  if (!s) return ''
  return s.replace('T', ' ').slice(0, 16)
}
function fmtClock(v) {
  const s = safe(v);
  if (!s) return ''
  return s.replace('T', ' ').slice(11, 19)
}
function fmtRange(a, b) {
  const s = safe(a);
  const e = safe(b);
  if (!s || !e) return '未排时间窗'
  const dayA = s.slice(5, 10);
  const dayB = e.slice(5, 10);
  const tA = s.slice(11, 16);
  const tB = e.slice(11, 16);
  return dayA === dayB ? dayA + ' ' + tA + ' → ' + tB : dayA + ' ' + tA + ' → ' + dayB + ' ' + tB
}
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
    ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
}
function mmss(sec) {
  const n = Math.max(0, Math.floor(sec));
  const h = Math.floor(n / 3600);
  const m = Math.floor((n % 3600) / 60);
  const s = n % 60;
  return h > 0 ? h + ':' + pad2(m) + ':' + pad2(s) : pad2(m) + ':' + pad2(s)
}

/* ---------------- 登录态 ---------------- */
async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const data = payloadOf(res) || {};
    const user = data.user || data.userInfo || {};
    me.id = safe(user.userId || user.id || '1');
    me.name = safe(user.nickName || user.userName);
    me.dept = safe(user.deptName || (user.dept && user.dept.deptName));
  } catch (err) {
    me.id = '1';
  }
}

/* ---------------- 指标 ---------------- */
async function loadMetrics() {
  const seq = ++seqMetrics;
  if (!metrics.at) metrics.state = 'loading';
  try {
    const res = await callService(SERVICE.metrics, { pUserId: me.id || '1' });
    if (seq !== seqMetrics) return
    const row = rowsOf(res)[0] || {};
    Object.keys(metrics).forEach((key) => {
      if (key !== 'state' && key !== 'at' && key in row) metrics[key] = row[key];
    });
    metrics.at = Date.now();
    metrics.state = 'ready';
  } catch (err) {
    if (seq !== seqMetrics) return
    metrics.state = 'error';
  }
}

const kpis = computed(() => [
  { key: 'all', label: '我的答卷', value: metrics.answer_cnt, tone: 'info', glyph: '卷', stage: 'all', title: '本人全部答卷' },
  { key: 'todo', label: '待考', value: metrics.todo_cnt, tone: 'todo', glyph: '待', stage: 'todo', title: '未到开考时间的答卷' },
  { key: 'doing', label: '进行中', value: metrics.live_cnt, tone: 'ok', glyph: '答', stage: 'doing', title: '当前时间窗内可作答的答卷' },
  { key: 'graded', label: '已判分', value: metrics.graded_cnt, tone: 'done', glyph: '分', stage: 'done', title: '已判分答卷，平均分 ' + numText(metrics.avg_score) }
]);
const stale = computed(() => metrics.at > 0 && Date.now() - metrics.at > STALE_MS);

/* ---------------- 队列 ---------------- */
async function loadQueue(preserve) {
  const seq = ++seqQueue;
  if (!queue.items.length) queue.state = 'loading';
  queue.error = '';
  try {
    const res = await callService(SERVICE.papers, {
      pUserId: me.id || '1',
      pStage: queue.stage,
      pKeyword: queue.keyword || '',
      page: 1,
      perPage: BULK
    });
    if (seq !== seqQueue) return
    const list = rowsOf(res);
    queue.items = list;
    queue.total = totalOf(res) || list.length;
    queue.state = 'ready';
    const pages = Math.max(1, Math.ceil(queue.total / PAGE_QUEUE));
    if (queue.page > pages) queue.page = pages;
    const keep = preserve && list.some((row) => safe(row.dajuan_id) === safe(pickedId.value));
    if (keep) {
      const row = list.find((item) => safe(item.dajuan_id) === safe(pickedId.value));
      selectRow(row, true);
    } else if (list.length) {
      queue.page = 1;
      selectRow(list[0], true);
    } else {
      pickedId.value = '';
      detail.row = null;
      detail.state = 'empty';
      alerts.items = [];
      alerts.state = 'empty';
    }
  } catch (err) {
    if (seq !== seqQueue) return
    queue.state = 'error';
    queue.error = msgOf(err);
  }
}

function stageLabel(tab) {
  const map = { all: metrics.answer_cnt, todo: metrics.todo_cnt, doing: metrics.live_cnt, done: metrics.done_cnt };
  const n = Number(map[tab.value] || 0);
  return tab.label + (n > 0 ? ' ' + n : '')
}
function onStageChange() {
  queue.page = 1;
  loadQueue(false);
}
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    queue.page = 1;
    loadQueue(false);
  }, 300);
}
function clearKeyword() {
  queue.keyword = '';
  queue.page = 1;
  loadQueue(false);
}
function pickStage(stage) {
  if (queue.stage === stage) return
  queue.stage = stage;
  queue.page = 1;
  loadQueue(false);
}

const queuePaged = computed(() => {
  const start = (queue.page - 1) * PAGE_QUEUE;
  return queue.items.slice(start, start + PAGE_QUEUE)
});
const queuePages = computed(() => Math.max(1, Math.ceil(queue.total / PAGE_QUEUE)));

function cardTone(row) {
  const state = safe(row && row.state_name);
  if (state === '已作废') return 'void'
  if (state === '已交卷') return 'submitted'
  if (state === '已判分') return 'graded'
  const win = safe(row && row.window_state);
  if (win === 'live') return 'live'
  if (win === 'past') return 'past'
  return 'wait'
}
function cardLeft(row) {
  const win = safe(row && row.window_state);
  if (win === 'live' && Number(row.minutes_left) > LONG_OPEN_MIN) return '长期开放'
  if (win === 'live') return '剩余 ' + numText(row.minutes_left) + ' 分'
  if (win === 'wait') return '距开考 ' + numText(row.minutes_to_start) + ' 分'
  if (win === 'past') return '本场已结束'
  return '未排计划'
}
function isPicked(row) {
  return !!row && safe(row.dajuan_id) === safe(pickedId.value)
}
function selectRow(row, silent) {
  if (!row) return
  const id = safe(row.dajuan_id);
  const changed = id !== safe(pickedId.value);
  pickedId.value = id;
  loadDetail(id);
  loadAlerts(id);
  if (changed && !silent) {
    const el = cardRefs.value[queuePaged.value.findIndex((item) => safe(item.dajuan_id) === id)];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }
}
function onCardKey(event, idx) {
  const key = event && event.key;
  if (key === 'ArrowDown' || key === 'ArrowUp') {
    event.preventDefault();
    const next = key === 'ArrowDown' ? idx + 1 : idx - 1;
    const list = queuePaged.value;
    if (next >= 0 && next < list.length) {
      selectRow(list[next]);
      const el = cardRefs.value[next];
      if (el && el.focus) el.focus();
    } else if (next >= list.length && queue.page < queuePages.value) {
      queue.page += 1;
      setTimeout(() => {
        const first = queuePaged.value[0];
        if (first) selectRow(first);
      }, 0);
    }
    return
  }
  if (key === 'Enter' && !primary.value.disabled && detail.row) {
    event.preventDefault();
    primary.value.action();
  }
}

/* ---------------- 详情与倒计时 ---------------- */
async function loadDetail(id, silent) {
  const seq = ++seqDetail;
  if (!id) return
  if (!silent) detail.state = 'loading';
  detail.error = '';
  try {
    const res = await callService(SERVICE.detail, { pUserId: me.id || '1', pDajuanId: id });
    if (seq !== seqDetail) return
    const row = rowsOf(res)[0] || null;
    if (!row) {
      detail.row = null;
      detail.state = 'empty';
      return
    }
    detail.row = row;
    detail.baseLeft = row.seconds_left === null || row.seconds_left === undefined ? null : Number(row.seconds_left);
    detail.baseToStart = row.seconds_to_start === null || row.seconds_to_start === undefined ? null : Number(row.seconds_to_start);
    detail.at = Date.now();
    detail.state = 'ready';
  } catch (err) {
    if (seq !== seqDetail) return
    detail.state = 'error';
    detail.error = msgOf(err);
  }
}

const clock = computed(() => {
  const row = detail.row;
  if (!row) return { label: '选择一场考试', text: '--:--', hint: '', tone: 'idle' }
  const win = safe(row.window_state);
  const secondsSince = detail.at ? Math.floor((nowTick.value - detail.at) / 1000) : 0;
  if (win === 'live') {
    const left = detail.baseLeft === null ? null : detail.baseLeft - secondsSince;
    if (left === null) return { label: '剩余', text: '--:--', hint: '以服务端为准', tone: 'info' }
    if (left > LONG_OPEN_SEC) return { label: '剩余', text: '长期开放', hint: '演示时间窗不设结束，随时可续答', tone: 'info' }
    const tone = left <= 60 ? 'danger' : left <= 300 ? 'warn' : 'info';
    const hint = left <= 0 ? '时间到，请尽快交卷' : left <= 60 ? '不足 1 分钟' : left <= 300 ? '不足 5 分钟，请尽快作答' : '按服务器时间倒计时';
    return { label: '剩余', text: mmss(left), hint: hint, tone: tone }
  }
  if (win === 'wait') {
    const toStart = detail.baseToStart === null ? null : detail.baseToStart - secondsSince;
    if (toStart === null) return { label: '距开考', text: '--:--', hint: '以服务端为准', tone: 'todo' }
    return { label: '距开考', text: mmss(toStart), hint: '未到时间，按钮不可点', tone: 'todo' }
  }
  if (win === 'past') return { label: '本场已结束', text: '00:00', hint: '时间窗已过，不能再进入', tone: 'past' }
  return { label: '未排考试计划', text: '--:--', hint: '试卷未关联到考试计划', tone: 'idle' }
});

const winText = computed(() => {
  const row = detail.row;
  if (!row) return '—'
  const s = fmtFull(row.win_start) || '—';
  const e = fmtFull(row.win_end);
  if (!e) return s + ' 起 · 长期开放'
  const year = Number(e.slice(0, 4));
  return s + ' 至 ' + e + (year >= 2090 ? ' · 长期开放（演示）' : '')
});
const detailTone = computed(() => (detail.row ? cardTone(detail.row) : 'idle'));
const isGraded = computed(() => !!detail.row && safe(detail.row.state_name) === '已判分');
const passTone = computed(() => {
  if (!detail.row || !isGraded.value) return ''
  return Number(detail.row.score) >= Number(detail.row.pass_score) ? 'is-pass' : 'is-fail'
});
const passText = computed(() => {
  if (!detail.row) return ''
  return Number(detail.row.score) >= Number(detail.row.pass_score) ? '及格' : '不及格'
});

const primary = computed(() => {
  const row = detail.row;
  if (!row) return { label: '先选一场考试', reason: '', disabled: true, action: () => {} }
  const state = safe(row.state_name);
  const win = safe(row.window_state);
  if (state === '已作废') return { label: '不可开考 · 已作废', reason: row.void_reason ? '作废原因：' + row.void_reason : '该答卷已作废', disabled: true, action: () => {} }
  if (state === '已交卷') return { label: '已交卷 · 判分中', reason: '已交卷但未判分，暂不能回看，稍后刷新', disabled: true, action: () => {} }
  if (state === '已判分') return { label: '已判分 · 不可再进', reason: '本场已判分，右栏「看答卷」可回看成绩与错题', disabled: true, action: () => {} }
  if (win === 'nowin') return { label: '不可开考 · 未排计划', reason: '试卷未关联考试计划，请联系管理员', disabled: true, action: () => {} }
  if (win === 'wait') return { label: '未到开考时间', reason: '距开考 ' + numText(row.minutes_to_start) + ' 分钟，到点后按钮自动可点', disabled: true, action: () => {} }
  if (win === 'past') return { label: '不可开考 · 时间窗已结束', reason: '时间窗已过，不能再进入作答', disabled: true, action: () => {} }
  if (!row.start_time) return { label: '开始作答', reason: '校验时间窗与状态后进入答题页，进入即开始计时', disabled: false, action: () => openConfirm() }
  return { label: '继续作答', reason: '已开考，继续进入答题页断点续答', disabled: false, action: () => openConfirm() }
});

const sheet = computed(() => {
  const row = detail.row;
  const state = safe(row && row.state_name);
  if (!row) return { disabled: true, hint: '先选一场考试' }
  if (state === '已判分') return { disabled: false, hint: '打开成绩与错题明细（带本场 dajuanId）' }
  if (state === '已交卷') return { disabled: true, hint: '判分中，暂不可回看' }
  if (state === '已作废') return { disabled: true, hint: '已作废，不提供回看' }
  return { disabled: true, hint: '本场还没交卷，交卷判分后可回看' }
});

/* ---------------- 提醒条 ---------------- */
async function loadAlerts(id) {
  const seq = ++seqAlerts;
  if (!id) return
  alerts.state = 'loading';
  alerts.error = '';
  alerts.page = 1;
  try {
    const res = await callService(SERVICE.alerts, { pUserId: me.id || '1', pDajuanId: id, page: 1, perPage: BULK });
    if (seq !== seqAlerts) return
    const list = rowsOf(res);
    alerts.items = list;
    alerts.state = list.length ? 'ready' : 'empty';
  } catch (err) {
    if (seq !== seqAlerts) return
    alerts.items = [];
    alerts.state = 'error';
    alerts.error = msgOf(err);
  }
}
const alertsPaged = computed(() => {
  const start = (alerts.page - 1) * PAGE_ALERT;
  return alerts.items.slice(start, start + PAGE_ALERT)
});
function urgencyTone(level) {
  const s = safe(level);
  if (s === '严重') return 'danger'
  if (s === '关注') return 'warn'
  return 'info'
}

/* ---------------- 刷新 ---------------- */
async function refreshAll(reload) {
  if (busy.value) return
  busy.value = true;
  try {
    await loadMetrics();
    if (reload) await loadQueue(true);
  } finally {
    busy.value = false;
  }
}

/* ---------------- 模态 ---------------- */
function openNotice() {
  notice.open = true;
}
function openPaper() {
  const row = detail.row;
  if (!row || !row.paper_id || safe(row.paper_id) === '0') {
    ElMessage.warning('试卷未绑定，无法查看');
    return
  }
  form.title = '试卷只读详情';
  form.path = '/app/' + appId + '/dynamic/' + TBL_PAPER + '/form';
  form.mode = 'view';
  form.id = safe(row.paper_id);
  form.open = true;
}
function openSheetForm() {
  const row = detail.row;
  if (!row) return
  form.title = '答卷只读详情';
  form.path = '/app/' + appId + '/dynamic/' + TBL_DAJUAN + '/form';
  form.mode = 'view';
  form.id = safe(row.dajuan_id);
  form.open = true;
}

/* ---------------- 开考闸门 ---------------- */
function openConfirm() {
  const row = detail.row;
  if (!row || primary.value.disabled || writing.value) return
  confirm.row = row;
  confirm.open = true;
}
function closeConfirm() {
  if (writing.value) return
  confirm.open = false;
  confirm.row = {};
}

async function pagePublished(route) {
  try {
    const res = await request({
      url: '/api/lowcode/page/registry?route=' + encodeURIComponent(route),
      method: 'get'
    });
    const data = payloadOf(res);
    return !!(res && res.code === 200 && data && (data.route || data.remoteUrl || data.currentVersion || data.current_version))
  } catch (err) {
    return false
  }
}

function jumpTo(route, query) {
  location.href = '/app/' + appId + route + (query || '');
}

async function doStart() {
  const row = confirm.row;
  if (!row || writing.value) return
  writing.value = true;
  try {
    const id = safe(row.dajuan_id);
    if (!row.start_time) {
      const res = await request({
        url: '/lowCode/data/' + TBL_DAJUAN + '/' + id,
        method: 'put',
        data: {
          title: row.title,
          answer_no: row.answer_no,
          biz_state: row.state_id,
          shijuan_id: row.paper_id,
          start_time: nowText()
        }
      });
      const code = res && res.code;
      if (code !== 200) {
        ElMessage.error('开考时间写入失败：' + msgOf(res));
        return
      }
      await loadDetail(id, true);
      await loadQueue(true);
    }
    const ok = await pagePublished(ROUTE_ANSWER);
    confirm.open = false;
    confirm.row = {};
    if (!ok) {
      ElMessage.warning('答题页还没上线，已记录开考时间');
      return
    }
    jumpTo(ROUTE_ANSWER, '?dajuanId=' + encodeURIComponent(id) + '&paperId=' + encodeURIComponent(safe(row.paper_id)) + '&from=gzt');
  } catch (err) {
    ElMessage.error('开考处理失败：' + msgOf(err));
  } finally {
    writing.value = false;
  }
}

async function openMySheet() {
  const row = detail.row;
  if (!row) return
  if (safe(row.state_name) !== '已判分') return
  const ok = await pagePublished(ROUTE_MY_SHEET);
  if (ok) {
    jumpTo(ROUTE_MY_SHEET, '?dajuanId=' + encodeURIComponent(safe(row.dajuan_id)));
    return
  }
  ElMessage.info('「我的答卷」还没上线，先打开答卷只读详情');
  openSheetForm();
}

function goMyPlan() {
  const ok = pagePublished(ROUTE_MY_PLAN);
  ok.then((published) => {
    if (published) jumpTo(ROUTE_MY_PLAN, '');
    else ElMessage.warning('「我的考试计划」还没上线');
  });
}

/* ---------------- 生命周期 ---------------- */
onMounted(async () => {
  await loadMe();
  await Promise.all([loadMetrics(), loadQueue(false)]);
  tickTimer = setInterval(() => {
    nowTick.value = Date.now();
  }, 1000);
  calibTimer = setInterval(() => {
    if (detail.row && !busy.value) loadDetail(pickedId.value, true);
    if (metrics.at && Date.now() - metrics.at > 60000) loadMetrics();
  }, 60000);
});
onBeforeUnmount(() => {
  if (tickTimer) clearInterval(tickTimer);
  if (calibTimer) clearInterval(calibTimer);
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[20] || (_cache[20] = createElementVNode("span", {
          class: "ksg-stamp",
          "aria-hidden": "true"
        }, "考生", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[19] || (_cache[19] = createElementVNode("h1", { class: "ksg-title" }, "考生考试工作台", -1)),
          createElementVNode("p", _hoisted_5, [
            createElementVNode("span", _hoisted_6, toDisplayString(me.name || '未取到登录人'), 1),
            _cache[17] || (_cache[17] = createElementVNode("span", { class: "ksg-dot" }, "·", -1)),
            createElementVNode("span", null, toDisplayString(me.dept || '未设部门'), 1),
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "ksg-dot" }, "·", -1)),
            createElementVNode("span", null, "本人答卷 " + toDisplayString(metrics.answer_cnt) + " 份", 1)
          ])
        ]),
        createElementVNode("div", _hoisted_7, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
            return (openBlock(), createElementBlock("button", {
              key: k.key,
              class: normalizeClass(["ksg-kpi", 'is-' + k.tone]),
              type: "button",
              title: k.title,
              onClick: $event => (pickStage(k.stage))
            }, [
              createElementVNode("span", _hoisted_9, toDisplayString(k.glyph), 1),
              createElementVNode("b", _hoisted_10, toDisplayString(k.value), 1),
              createElementVNode("span", _hoisted_11, toDisplayString(k.label), 1)
            ], 10, _hoisted_8))
          }), 128))
        ])
      ]),
      createElementVNode("div", _hoisted_12, [
        createElementVNode("span", {
          class: "ksg-next",
          title: '下一场开考：' + (fmtFull(metrics.next_exam_at) || '暂无')
        }, " 下一场 " + toDisplayString(fmtClock(metrics.next_exam_at) || '—'), 9, _hoisted_13),
        createElementVNode("button", {
          class: "ksg-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: _cache[0] || (_cache[0] = $event => (refreshAll(true)))
        }, [
          _cache[21] || (_cache[21] = createElementVNode("svg", {
            class: "ksg-ico",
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
        ], 8, _hoisted_14),
        createElementVNode("button", {
          class: "ksg-btn is-ghost",
          type: "button",
          onClick: goMyPlan
        }, "我的考试计划")
      ])
    ]),
    createElementVNode("div", {
      class: normalizeClass(["ksg-band", { 'is-open': bandOpen.value }]),
      role: "note",
      onClick: _cache[1] || (_cache[1] = $event => (bandOpen.value = !bandOpen.value))
    }, [
      createElementVNode("span", _hoisted_15, " 按计划时间窗推断 · 本人答卷 " + toDisplayString(metrics.answer_cnt) + " 行 · 更新至 " + toDisplayString(fmtClock(metrics.refresh_at) || '—'), 1),
      (stale.value)
        ? (openBlock(), createElementBlock("span", _hoisted_16, "数据可能过期"))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_17, toDisplayString(bandOpen.value ? '收起' : '口径说明'), 1),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("p", _hoisted_18, " 答卷表没有可直接使用的时间列（start_time / submit_time 全为空），时间窗按「答卷 → 试卷 → 考试计划」取： 一卷多计划时依次取窗内计划、最近将开考计划、最近已结束计划，故仅作开考闸门参考，不代表平台真值。 "))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("main", _hoisted_19, [
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            _cache[22] || (_cache[22] = createElementVNode("h2", { class: "ksg-ch-title" }, "待考队列", -1)),
            createElementVNode("span", _hoisted_23, toDisplayString(queue.total) + " 份", 1)
          ]),
          createVNode(_component_el_tabs, {
            modelValue: queue.stage,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((queue.stage) = $event)),
            class: "ksg-tabs",
            stretch: true,
            onTabChange: onStageChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(STAGES, (tab) => {
                return createVNode(_component_el_tab_pane, {
                  key: tab.value,
                  label: stageLabel(tab),
                  name: tab.value
                }, null, 8, ["label", "name"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("label", _hoisted_24, [
            _cache[23] || (_cache[23] = createElementVNode("svg", {
              class: "ksg-ico is-search",
              viewBox: "0 0 16 16",
              "aria-hidden": "true"
            }, [
              createElementVNode("circle", {
                cx: "7",
                cy: "7",
                r: "4.2",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.5"
              }),
              createElementVNode("path", {
                d: "M10.2 10.2 13.5 13.5",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.5",
                "stroke-linecap": "round"
              })
            ], -1)),
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((queue.keyword) = $event)),
              class: "ksg-input",
              type: "search",
              placeholder: "答卷编号 / 卷名",
              "aria-label": "按答卷编号或卷名筛选",
              onInput: onKeyword
            }, null, 544), [
              [vModelText, queue.keyword]
            ]),
            (queue.keyword)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "ksg-input-clear",
                  type: "button",
                  title: "清空关键词",
                  onClick: clearKeyword
                }, "×"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "queueBody",
          ref: queueBody,
          class: "ksg-colbody",
          tabindex: "0",
          "aria-label": "答卷队列，可用上下键切换"
        }, [
          (queue.state === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(4, (n) => {
                return createElementVNode("div", {
                  key: 'qs' + n,
                  class: "ksg-skel is-card"
                }, [...(_cache[24] || (_cache[24] = [
                  createElementVNode("span", { class: "ksg-skel-line is-w40" }, null, -1),
                  createElementVNode("span", { class: "ksg-skel-line is-w90" }, null, -1),
                  createElementVNode("span", { class: "ksg-skel-line is-w70" }, null, -1)
                ]))])
              }), 64))
            : (queue.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "ksg-state-t" }, "队列取数失败", -1)),
                  createElementVNode("p", _hoisted_26, toDisplayString(queue.error), 1),
                  createElementVNode("button", {
                    class: "ksg-btn is-primary is-mini",
                    type: "button",
                    onClick: _cache[4] || (_cache[4] = $event => (loadQueue(false)))
                  }, "重试")
                ]))
              : (!queue.items.length)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    createElementVNode("p", _hoisted_28, toDisplayString(queue.keyword ? '没有命中关键词的答卷' : '你还没有答卷'), 1),
                    createElementVNode("p", _hoisted_29, toDisplayString(queue.keyword ? '换个关键词，或点下面的按钮清空。' : '报名通过并开考后，答卷会出现在这里。'), 1),
                    (queue.keyword)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "ksg-btn is-primary is-mini",
                          type: "button",
                          onClick: clearKeyword
                        }, "清空关键词"))
                      : (openBlock(), createElementBlock("button", {
                          key: 1,
                          class: "ksg-btn is-primary is-mini",
                          type: "button",
                          onClick: goMyPlan
                        }, "去我的考试计划"))
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_30, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(queuePaged.value, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.dajuan_id,
                        class: "ksg-card-li"
                      }, [
                        createElementVNode("div", {
                          class: normalizeClass(["ksg-card", ['is-' + cardTone(row), { 'is-active': isPicked(row) }]]),
                          role: "option",
                          "aria-selected": isPicked(row) ? 'true' : 'false',
                          tabindex: "0",
                          ref_for: true,
                          ref: (el) => setCardRef(idx, el),
                          onClick: $event => (selectRow(row)),
                          onKeydown: $event => (onCardKey($event, idx))
                        }, [
                          _cache[26] || (_cache[26] = createElementVNode("span", {
                            class: "ksg-edge",
                            "aria-hidden": "true"
                          }, null, -1)),
                          createElementVNode("div", _hoisted_32, [
                            createElementVNode("div", _hoisted_33, [
                              createElementVNode("span", _hoisted_34, toDisplayString(row.answer_no), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["ksg-tag", 'is-' + cardTone(row)])
                              }, toDisplayString(row.state_name), 3)
                            ]),
                            createElementVNode("p", {
                              class: "ksg-card-title",
                              title: row.title
                            }, toDisplayString(row.title), 9, _hoisted_35),
                            createElementVNode("div", _hoisted_36, [
                              createElementVNode("span", _hoisted_37, toDisplayString(fmtRange(row.win_start, row.win_end)), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["ksg-card-left", { 'is-urgent': row.window_state === 'live' }])
                              }, toDisplayString(cardLeft(row)), 3)
                            ])
                          ]),
                          (row.alert_cnt > 0)
                            ? (openBlock(), createElementBlock("span", {
                                key: 0,
                                class: "ksg-card-alert",
                                title: '本人过程记录 ' + row.alert_cnt + ' 条'
                              }, toDisplayString(row.alert_cnt), 9, _hoisted_38))
                            : createCommentVNode("", true)
                        ], 42, _hoisted_31)
                      ]))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_39, [
          createElementVNode("span", _hoisted_40, "第 " + toDisplayString(queue.page) + " / " + toDisplayString(queuePages.value) + " 页", 1),
          createVNode(_component_el_pagination, {
            "current-page": queue.page,
            "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((queue.page) = $event)),
            small: "",
            background: "",
            layout: "prev, pager, next",
            "page-size": PAGE_QUEUE,
            total: queue.total,
            "hide-on-single-page": false
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          createElementVNode("div", _hoisted_43, [
            _cache[27] || (_cache[27] = createElementVNode("h2", { class: "ksg-ch-title" }, "场次详情", -1)),
            (detail.row)
              ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["ksg-tag", 'is-' + detailTone.value])
                }, toDisplayString(detail.row.state_name), 3))
              : createCommentVNode("", true)
          ]),
          createElementVNode("p", {
            class: "ksg-ch-sub",
            title: detail.row ? detail.row.paper_title : ''
          }, toDisplayString(detail.row ? detail.row.paper_title || '试卷未绑定' : '选一场考试看详情'), 9, _hoisted_44)
        ]),
        createElementVNode("div", _hoisted_45, [
          (detail.state === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                _cache[28] || (_cache[28] = createStaticVNode("<div class=\"ksg-skel is-block\" data-v-eaeb5217><span class=\"ksg-skel-line is-w60\" data-v-eaeb5217></span><span class=\"ksg-skel-line is-w90\" data-v-eaeb5217></span></div><div class=\"ksg-skel is-block\" data-v-eaeb5217><span class=\"ksg-skel-line is-w40\" data-v-eaeb5217></span><span class=\"ksg-skel-line is-w80\" data-v-eaeb5217></span></div><div class=\"ksg-skel is-block\" data-v-eaeb5217><span class=\"ksg-skel-line is-w70\" data-v-eaeb5217></span></div>", 3))
              ], 64))
            : (detail.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_46, [
                  _cache[29] || (_cache[29] = createElementVNode("p", { class: "ksg-state-t" }, "详情取数失败", -1)),
                  createElementVNode("p", _hoisted_47, toDisplayString(detail.error), 1),
                  createElementVNode("button", {
                    class: "ksg-btn is-primary is-mini",
                    type: "button",
                    onClick: _cache[6] || (_cache[6] = $event => (loadDetail(pickedId.value)))
                  }, "重试")
                ]))
              : (!detail.row)
                ? (openBlock(), createElementBlock("div", _hoisted_48, [...(_cache[30] || (_cache[30] = [
                    createElementVNode("p", { class: "ksg-state-t" }, "先选一场考试", -1),
                    createElementVNode("p", { class: "ksg-state-d" }, "在左侧点一张答卷卡，这里显示卷名、时间窗与剩余时长。", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", {
                      class: normalizeClass(["ksg-clock", 'is-' + clock.value.tone])
                    }, [
                      createElementVNode("span", _hoisted_49, toDisplayString(clock.value.label), 1),
                      createElementVNode("b", _hoisted_50, toDisplayString(clock.value.text), 1),
                      createElementVNode("span", _hoisted_51, toDisplayString(clock.value.hint), 1)
                    ], 2),
                    createElementVNode("dl", _hoisted_52, [
                      createElementVNode("div", _hoisted_53, [
                        _cache[31] || (_cache[31] = createElementVNode("dt", null, "答卷编号", -1)),
                        createElementVNode("dd", {
                          title: detail.row.answer_no
                        }, toDisplayString(detail.row.answer_no), 9, _hoisted_54)
                      ]),
                      createElementVNode("div", _hoisted_55, [
                        _cache[32] || (_cache[32] = createElementVNode("dt", null, "考场", -1)),
                        createElementVNode("dd", {
                          title: detail.row.room_name
                        }, toDisplayString(detail.row.room_name || '未排考场'), 9, _hoisted_56)
                      ]),
                      createElementVNode("div", _hoisted_57, [
                        _cache[33] || (_cache[33] = createElementVNode("dt", null, "试卷", -1)),
                        createElementVNode("dd", {
                          title: detail.row.paper_title
                        }, toDisplayString(detail.row.paper_no ? detail.row.paper_no + ' · ' : '') + toDisplayString(detail.row.paper_title || '未绑定'), 9, _hoisted_58)
                      ]),
                      createElementVNode("div", _hoisted_59, [
                        _cache[34] || (_cache[34] = createElementVNode("dt", null, "考试计划", -1)),
                        createElementVNode("dd", {
                          title: detail.row.plan_title
                        }, toDisplayString(detail.row.plan_no || '未排计划') + toDisplayString(detail.row.plan_title ? ' · ' + detail.row.plan_title : ''), 9, _hoisted_60)
                      ]),
                      createElementVNode("div", _hoisted_61, [
                        _cache[35] || (_cache[35] = createElementVNode("dt", null, "时间窗", -1)),
                        createElementVNode("dd", {
                          title: (fmtFull(detail.row.win_start) || '—') + ' 至 ' + (fmtFull(detail.row.win_end) || '—')
                        }, toDisplayString(winText.value), 9, _hoisted_62)
                      ]),
                      createElementVNode("div", _hoisted_63, [
                        _cache[36] || (_cache[36] = createElementVNode("dt", null, "开考时间", -1)),
                        createElementVNode("dd", {
                          title: fmtFull(detail.row.start_time)
                        }, toDisplayString(fmtFull(detail.row.start_time) || '尚未开考'), 9, _hoisted_64)
                      ]),
                      (isGraded.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_65, [
                            _cache[37] || (_cache[37] = createElementVNode("dt", null, "得分", -1)),
                            createElementVNode("dd", {
                              class: normalizeClass(["is-strong", passTone.value])
                            }, toDisplayString(numText(detail.row.score)) + " 分 · " + toDisplayString(passText.value), 3)
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_66, [
                            _cache[38] || (_cache[38] = createElementVNode("dt", null, "检查项", -1)),
                            createElementVNode("dd", null, toDisplayString(Number(detail.row.alert_serious_cnt) > 0 ? '有严重过程记录 ' + detail.row.alert_serious_cnt + ' 条' : '无严重过程记录'), 1)
                          ])),
                      (detail.row.void_reason)
                        ? (openBlock(), createElementBlock("div", _hoisted_67, [
                            _cache[39] || (_cache[39] = createElementVNode("dt", null, "作废原因", -1)),
                            createElementVNode("dd", null, toDisplayString(detail.row.void_reason), 1)
                          ]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_68, [
                      createElementVNode("span", _hoisted_69, [
                        createElementVNode("b", null, toDisplayString(numText(detail.row.paper_total)), 1),
                        _cache[40] || (_cache[40] = createTextVNode(" 分卷", -1))
                      ]),
                      createElementVNode("span", _hoisted_70, [
                        _cache[41] || (_cache[41] = createTextVNode("及格 ", -1)),
                        createElementVNode("b", null, toDisplayString(numText(detail.row.pass_score)), 1)
                      ]),
                      createElementVNode("span", _hoisted_71, [
                        _cache[42] || (_cache[42] = createTextVNode("时长 ", -1)),
                        createElementVNode("b", null, toDisplayString(numText(detail.row.duration_min)), 1),
                        _cache[43] || (_cache[43] = createTextVNode(" 分钟", -1))
                      ]),
                      createElementVNode("span", _hoisted_72, [
                        createElementVNode("b", null, toDisplayString(numText(detail.row.part_cnt)), 1),
                        _cache[44] || (_cache[44] = createTextVNode(" 大题 / ", -1)),
                        createElementVNode("b", null, toDisplayString(numText(detail.row.item_declared)), 1),
                        _cache[45] || (_cache[45] = createTextVNode(" 题", -1))
                      ]),
                      createElementVNode("span", _hoisted_73, [
                        _cache[46] || (_cache[46] = createTextVNode("已答 ", -1)),
                        createElementVNode("b", null, toDisplayString(numText(detail.row.answered_cnt)), 1),
                        _cache[47] || (_cache[47] = createTextVNode(" 题", -1))
                      ])
                    ]),
                    createElementVNode("div", { class: "ksg-notes" }, [
                      _cache[48] || (_cache[48] = createElementVNode("span", { class: "ksg-note-chip" }, "计时不暂停", -1)),
                      _cache[49] || (_cache[49] = createElementVNode("span", { class: "ksg-note-chip" }, "切屏与断线记过程记录", -1)),
                      _cache[50] || (_cache[50] = createElementVNode("span", { class: "ksg-note-chip" }, "交卷后不可改", -1)),
                      createElementVNode("button", {
                        class: "ksg-note-link",
                        type: "button",
                        onClick: openNotice
                      }, "完整须知")
                    ]),
                    createElementVNode("div", _hoisted_74, [
                      createElementVNode("button", {
                        class: "ksg-btn is-primary is-wide",
                        type: "button",
                        disabled: primary.value.disabled || writing.value,
                        onClick: _cache[7] || (_cache[7] = (...args) => (primary.value.action && primary.value.action(...args)))
                      }, toDisplayString(writing.value ? '提交中…' : primary.value.label), 9, _hoisted_75),
                      createElementVNode("div", _hoisted_76, [
                        createElementVNode("button", {
                          class: "ksg-btn is-ghost",
                          type: "button",
                          onClick: openNotice
                        }, "考试须知"),
                        createElementVNode("button", {
                          class: "ksg-btn is-ghost",
                          type: "button",
                          disabled: !detail.row.paper_id || detail.row.paper_id === '0',
                          onClick: openPaper
                        }, "看试卷", 8, _hoisted_77)
                      ]),
                      createElementVNode("p", {
                        class: normalizeClass(["ksg-actions-tip", { 'is-warn': primary.value.disabled }])
                      }, toDisplayString(primary.value.reason), 3)
                    ])
                  ], 64))
        ])
      ]),
      createElementVNode("section", _hoisted_78, [
        createElementVNode("div", _hoisted_79, [
          createElementVNode("div", _hoisted_80, [
            _cache[51] || (_cache[51] = createElementVNode("h2", { class: "ksg-ch-title" }, "动作与提醒", -1)),
            createElementVNode("span", _hoisted_81, toDisplayString(alerts.items.length) + " 条记录", 1)
          ]),
          _cache[52] || (_cache[52] = createElementVNode("p", { class: "ksg-ch-sub" }, "本人过程记录只读回看，不做处置", -1))
        ]),
        createElementVNode("div", _hoisted_82, [
          createElementVNode("div", _hoisted_83, [
            createElementVNode("button", {
              class: "ksg-act",
              type: "button",
              disabled: sheet.value.disabled,
              onClick: openMySheet
            }, [
              _cache[53] || (_cache[53] = createElementVNode("span", { class: "ksg-act-t" }, "看答卷", -1)),
              createElementVNode("span", _hoisted_85, toDisplayString(sheet.value.hint), 1)
            ], 8, _hoisted_84),
            createElementVNode("button", {
              class: "ksg-act",
              type: "button",
              disabled: !detail.row || !detail.row.paper_id || detail.row.paper_id === '0',
              onClick: openPaper
            }, [...(_cache[54] || (_cache[54] = [
              createElementVNode("span", { class: "ksg-act-t" }, "看试卷", -1),
              createElementVNode("span", { class: "ksg-act-d" }, "打开试卷只读详情，不改组卷", -1)
            ]))], 8, _hoisted_86),
            createElementVNode("button", {
              class: "ksg-act",
              type: "button",
              disabled: busy.value,
              onClick: _cache[8] || (_cache[8] = $event => (refreshAll(true)))
            }, [...(_cache[55] || (_cache[55] = [
              createElementVNode("span", { class: "ksg-act-t" }, "刷新本页", -1),
              createElementVNode("span", { class: "ksg-act-d" }, "指标、队列、详情与提醒一起重取", -1)
            ]))], 8, _hoisted_87)
          ]),
          createElementVNode("div", _hoisted_88, [
            _cache[56] || (_cache[56] = createElementVNode("h3", { class: "ksg-alert-title" }, "异常提醒", -1)),
            (detail.row && Number(detail.row.alert_serious_cnt) > 0)
              ? (openBlock(), createElementBlock("span", _hoisted_89, " 严重 " + toDisplayString(detail.row.alert_serious_cnt), 1))
              : (detail.row)
                ? (openBlock(), createElementBlock("span", _hoisted_90, "无严重记录"))
                : createCommentVNode("", true)
          ]),
          (alerts.state === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: 'as' + n,
                  class: "ksg-skel is-line"
                }, [...(_cache[57] || (_cache[57] = [
                  createElementVNode("span", { class: "ksg-skel-dot" }, null, -1),
                  createElementVNode("span", { class: "ksg-skel-line is-w70" }, null, -1)
                ]))])
              }), 64))
            : (alerts.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_91, [
                  _cache[58] || (_cache[58] = createElementVNode("p", { class: "ksg-state-t" }, "提醒条取数失败", -1)),
                  createElementVNode("p", _hoisted_92, toDisplayString(alerts.error), 1),
                  createElementVNode("button", {
                    class: "ksg-btn is-primary is-mini",
                    type: "button",
                    onClick: _cache[9] || (_cache[9] = $event => (loadAlerts(pickedId.value)))
                  }, "重试")
                ]))
              : (!detail.row)
                ? (openBlock(), createElementBlock("div", _hoisted_93, [...(_cache[59] || (_cache[59] = [
                    createElementVNode("p", { class: "ksg-state-t" }, "先选一场考试", -1),
                    createElementVNode("p", { class: "ksg-state-d" }, "选中后这里显示该场本人的切屏、断线等过程记录。", -1)
                  ]))]))
                : (!alerts.items.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_94, [...(_cache[60] || (_cache[60] = [
                      createElementVNode("p", { class: "ksg-state-t" }, "本场没有异常记录", -1),
                      createElementVNode("p", { class: "ksg-state-d" }, "切屏、离开页面、断线重连会由答题页写入，这里只做回看。", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("ol", _hoisted_95, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(alertsPaged.value, (log) => {
                        return (openBlock(), createElementBlock("li", {
                          key: log.log_id,
                          class: normalizeClass(["ksg-tl-item", 'is-' + urgencyTone(log.urgency_name)])
                        }, [
                          _cache[61] || (_cache[61] = createElementVNode("span", {
                            class: "ksg-tl-dot",
                            "aria-hidden": "true"
                          }, null, -1)),
                          createElementVNode("div", _hoisted_96, [
                            createElementVNode("div", _hoisted_97, [
                              createElementVNode("span", {
                                class: normalizeClass(["ksg-tag", 'is-' + urgencyTone(log.urgency_name)])
                              }, toDisplayString(log.urgency_name || '一般'), 3),
                              createElementVNode("span", _hoisted_98, toDisplayString(log.category_name || '未分类'), 1)
                            ]),
                            createElementVNode("p", _hoisted_99, [
                              createTextVNode(toDisplayString(fmtFull(log.occur_time)) + " ", 1),
                              (Number(log.duration_sec) > 0)
                                ? (openBlock(), createElementBlock("span", _hoisted_100, "持续 " + toDisplayString(Number(log.duration_sec)) + " 秒", 1))
                                : createCommentVNode("", true)
                            ])
                          ])
                        ], 2))
                      }), 128))
                    ])),
          (alerts.items.length > PAGE_ALERT)
            ? (openBlock(), createElementBlock("div", _hoisted_101, [
                createVNode(_component_el_pagination, {
                  "current-page": alerts.page,
                  "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((alerts.page) = $event)),
                  small: "",
                  background: "",
                  layout: "prev, pager, next",
                  "page-size": PAGE_ALERT,
                  total: alerts.items.length
                }, null, 8, ["current-page", "total"])
              ]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: notice.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((notice.open) = $event)),
      title: "考试须知",
      width: "560px",
      top: "12vh",
      "append-to-body": "",
      class: "ksg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "ksg-btn is-primary",
          type: "button",
          onClick: _cache[11] || (_cache[11] = $event => (notice.open = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_102, [
          _cache[63] || (_cache[63] = createElementVNode("p", { class: "ksg-notice-row" }, [
            createElementVNode("b", null, "1. 计时不暂停"),
            createElementVNode("span", null, "进入作答即开始计时，离开页面或断线都不停止倒计时。")
          ], -1)),
          _cache[64] || (_cache[64] = createElementVNode("p", { class: "ksg-notice-row" }, [
            createElementVNode("b", null, "2. 行为会被记录"),
            createElementVNode("span", null, "切屏、离开页面、断线重连、超时未答会写过程记录，本人可在右栏回看。")
          ], -1)),
          _cache[65] || (_cache[65] = createElementVNode("p", { class: "ksg-notice-row" }, [
            createElementVNode("b", null, "3. 交卷后不可改"),
            createElementVNode("span", null, "交卷与判分在答题页完成，判分后可在「我的答卷」看错题与得分。")
          ], -1)),
          createElementVNode("p", _hoisted_103, [
            _cache[62] || (_cache[62] = createElementVNode("b", null, "4. 本场信息", -1)),
            createElementVNode("span", null, toDisplayString(detail.row ? (detail.row.paper_title + ' · 时长 ' + numText(detail.row.duration_min) + ' 分钟 · 及格 ' + numText(detail.row.pass_score) + ' 分') : '未选场'), 1)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: confirm.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((confirm.open) = $event)),
      title: "确认开始作答",
      width: "480px",
      top: "18vh",
      "append-to-body": "",
      class: "ksg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "ksg-btn is-ghost",
          type: "button",
          disabled: writing.value,
          onClick: closeConfirm
        }, "取消", 8, _hoisted_109),
        createElementVNode("button", {
          class: "ksg-btn is-primary",
          type: "button",
          disabled: writing.value,
          onClick: doStart
        }, toDisplayString(writing.value ? '处理中…' : '确认进入'), 9, _hoisted_110)
      ]),
      default: withCtx(() => [
        createElementVNode("dl", _hoisted_104, [
          createElementVNode("div", _hoisted_105, [
            _cache[66] || (_cache[66] = createElementVNode("dt", null, "试卷", -1)),
            createElementVNode("dd", null, toDisplayString(confirm.row.paper_title || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_106, [
            _cache[67] || (_cache[67] = createElementVNode("dt", null, "时间窗", -1)),
            createElementVNode("dd", null, toDisplayString(fmtRange(confirm.row.win_start, confirm.row.win_end)), 1)
          ]),
          createElementVNode("div", _hoisted_107, [
            _cache[68] || (_cache[68] = createElementVNode("dt", null, "剩余", -1)),
            createElementVNode("dd", _hoisted_108, toDisplayString(clock.value.text), 1)
          ])
        ]),
        _cache[69] || (_cache[69] = createElementVNode("p", { class: "ksg-confirm-tip" }, "确认后记录开考时间并进入答题页；进入后开始计时，切屏会记异常。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: form.open,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.open) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "ksg-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_111, [
          (form.open && form.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: form.path,
                mode: form.mode,
                id: form.id,
                onSuccess: _cache[14] || (_cache[14] = $event => (form.open = false)),
                onSwitchMode: _cache[15] || (_cache[15] = $event => (form.open = false))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-eaeb5217"]]);

export { Page, Page as default };
