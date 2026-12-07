const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createTextVNode, withDirectives, withKeys, vModelText, createVNode, withCtx, createBlock, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "gcz-page",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "gcz-head" };
const _hoisted_3 = {
  class: "gcz-kpis",
  role: "group",
  "aria-label": "全场面处置指标"
};
const _hoisted_4 = ["title", "onClick"];
const _hoisted_5 = {
  class: "gcz-kpi-glyph",
  "aria-hidden": "true"
};
const _hoisted_6 = { class: "gcz-kpi-num" };
const _hoisted_7 = { class: "gcz-kpi-label" };
const _hoisted_8 = { class: "gcz-head-side" };
const _hoisted_9 = ["title"];
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "gcz-band-main" };
const _hoisted_12 = {
  key: 0,
  class: "gcz-band-warn"
};
const _hoisted_13 = { class: "gcz-band-more" };
const _hoisted_14 = {
  key: 1,
  class: "gcz-band-note"
};
const _hoisted_15 = { class: "gcz-chain" };
const _hoisted_16 = {
  class: "gcz-pane gcz-pane-session",
  "aria-label": "第1栏 场次"
};
const _hoisted_17 = { class: "gcz-pane-head" };
const _hoisted_18 = { class: "gcz-pane-title" };
const _hoisted_19 = { class: "gcz-search" };
const _hoisted_20 = { class: "gcz-pane-tabs" };
const _hoisted_21 = { class: "gcz-pane-body" };
const _hoisted_22 = {
  key: 0,
  class: "gcz-skeleton",
  "aria-label": "加载中"
};
const _hoisted_23 = {
  key: 1,
  class: "gcz-error",
  role: "alert"
};
const _hoisted_24 = {
  key: 2,
  class: "gcz-empty"
};
const _hoisted_25 = {
  key: 3,
  class: "gcz-cards"
};
const _hoisted_26 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_27 = { class: "gcz-card-top" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "gcz-card-mid" };
const _hoisted_30 = { class: "gcz-mono" };
const _hoisted_31 = { class: "gcz-card-time" };
const _hoisted_32 = { class: "gcz-card-foot" };
const _hoisted_33 = { class: "gcz-count" };
const _hoisted_34 = {
  key: 0,
  class: "gcz-badge is-danger"
};
const _hoisted_35 = {
  key: 1,
  class: "gcz-badge is-warning"
};
const _hoisted_36 = {
  key: 2,
  class: "gcz-dict"
};
const _hoisted_37 = {
  key: 0,
  class: "gcz-pane-foot"
};
const _hoisted_38 = {
  class: "gcz-pane gcz-pane-candidate",
  "aria-label": "第2栏 考生答卷"
};
const _hoisted_39 = { class: "gcz-pane-head" };
const _hoisted_40 = { class: "gcz-pane-title" };
const _hoisted_41 = { class: "gcz-pane-sub" };
const _hoisted_42 = { class: "gcz-pane-body" };
const _hoisted_43 = {
  key: 0,
  class: "gcz-skeleton",
  "aria-label": "加载中"
};
const _hoisted_44 = {
  key: 1,
  class: "gcz-error",
  role: "alert"
};
const _hoisted_45 = {
  key: 2,
  class: "gcz-empty"
};
const _hoisted_46 = {
  key: 3,
  class: "gcz-cards"
};
const _hoisted_47 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_48 = { class: "gcz-card-top" };
const _hoisted_49 = ["title"];
const _hoisted_50 = { class: "gcz-card-mid" };
const _hoisted_51 = { class: "gcz-mono" };
const _hoisted_52 = { class: "gcz-card-score" };
const _hoisted_53 = { class: "gcz-card-foot" };
const _hoisted_54 = { class: "gcz-count" };
const _hoisted_55 = { class: "is-danger-text" };
const _hoisted_56 = ["disabled", "title", "onClick"];
const _hoisted_57 = {
  key: 0,
  class: "gcz-pane-foot"
};
const _hoisted_58 = {
  class: "gcz-pane gcz-pane-log",
  "aria-label": "第3栏 过程记录"
};
const _hoisted_59 = { class: "gcz-pane-head" };
const _hoisted_60 = { class: "gcz-pane-title" };
const _hoisted_61 = { class: "gcz-pane-sub" };
const _hoisted_62 = { class: "gcz-pane-body gcz-log-body" };
const _hoisted_63 = {
  key: 0,
  class: "gcz-skeleton",
  "aria-label": "加载中"
};
const _hoisted_64 = {
  key: 1,
  class: "gcz-error",
  role: "alert"
};
const _hoisted_65 = {
  key: 2,
  class: "gcz-empty"
};
const _hoisted_66 = { class: "gcz-tag is-plain" };
const _hoisted_67 = {
  key: 0,
  class: "gcz-result"
};
const _hoisted_68 = { class: "gcz-result-by" };
const _hoisted_69 = {
  key: 1,
  class: "gcz-pending"
};
const _hoisted_70 = ["onClick"];
const _hoisted_71 = ["onClick"];
const _hoisted_72 = {
  key: 0,
  class: "gcz-pane-foot"
};
const _hoisted_73 = { class: "gcz-modal" };
const _hoisted_74 = { class: "gcz-modal-facts" };
const _hoisted_75 = { class: "gcz-mono" };
const _hoisted_76 = { class: "gcz-field" };
const _hoisted_77 = {
  key: 0,
  class: "gcz-modal-tip"
};
const _hoisted_78 = ["disabled"];
const _hoisted_79 = ["disabled"];
const _hoisted_80 = { class: "gcz-modal" };
const _hoisted_81 = { class: "gcz-modal-facts" };
const _hoisted_82 = { class: "gcz-mono" };
const _hoisted_83 = { class: "gcz-field" };
const _hoisted_84 = {
  key: 0,
  class: "gcz-modal-tip is-warn"
};
const _hoisted_85 = ["disabled"];
const _hoisted_86 = ["disabled"];
const _hoisted_87 = { class: "gcz-form-body" };
const TBL_LOG = 'lc_kaoshi_guocheng_safe_exam';
const TBL_ANSWER = 'lc_dajuan_safe_exam';
const PAGE_SESSION = 8;
const PAGE_CANDIDATE = 10;
const PAGE_LOG = 10;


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
  kpi: 'zuoda_proc_kpi',
  sessions: 'zuoda_proc_sessions',
  candidates: 'zuoda_proc_candidates',
  logs: 'zuoda_proc_logs'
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
const shortId = (id) => (id ? safe(id).slice(-4) : '');
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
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
  return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`
};
const fmtClock = (v) => {
  const d = asDate(v);
  if (!d) return ''
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
};
const fmtRange = (a, b) => {
  const x = asDate(a);
  const y = asDate(b);
  if (!x || !y) return '时间待定'
  return `${pad2(x.getMonth() + 1)}-${pad2(x.getDate())} ${pad2(x.getHours())}:${pad2(x.getMinutes())} → ${pad2(y.getHours())}:${pad2(y.getMinutes())}`
};
const winLabel = (w) => (w === 'live' ? '进行中' : w === 'wait' ? '待开考' : '已结束');
const levelClass = (lv) => (lv === '严重' ? 'danger' : lv === '关注' ? 'warning' : 'normal');
const stateClass = (st) => {
  if (st === '已作废') return 'is-void'
  if (st === '已判分') return 'is-success'
  if (st === '已交卷') return 'is-info'
  if (st === '作答中') return 'is-primary'
  return 'is-muted'
};
const dictMismatch = (row) => {
  if (!row || !row.state_name) return false
  const byWindow = winLabel(row.window_state);
  return row.state_name !== byWindow
};

const me = reactive({ id: '', name: '' });
const busy = ref(false);
const stale = ref(false);
const bandOpen = ref(false);
const writing = ref(false);
const voiding = ref(false);
const lastKpiAt = ref(0);

const kpi = reactive({
  session_cnt: 0,
  live_cnt: 0,
  wait_cnt: 0,
  ended_cnt: 0,
  answer_cnt: 0,
  submitted_cnt: 0,
  doing_cnt: 0,
  void_cnt: 0,
  log_cnt: 0,
  severe_cnt: 0,
  pending_cnt: 0,
  abnormal_session_cnt: 0,
  window_source: '',
  refresh_at: ''
});

const stages = computed(() => [
  { value: 'live', label: '进行中', count: num(kpi.live_cnt) },
  { value: 'wait', label: '待开考', count: num(kpi.wait_cnt) },
  { value: 'ended', label: '已结束', count: num(kpi.ended_cnt) },
  { value: 'all', label: '全部', count: num(kpi.session_cnt) }
]);
const stageCount = computed(() => {
  const hit = stages.value.find((s) => s.value === sessions.stage);
  return hit ? hit.count : 0
});

const kpis = computed(() => [
  {
    key: 'exam',
    glyph: '考',
    tone: 'info',
    label: '应考',
    value: num(kpi.submitted_cnt) + num(kpi.doing_cnt),
    title: '已交卷 + 作答中；点数字看全部场次'
  },
  {
    key: 'submitted',
    glyph: '交',
    tone: 'success',
    label: '已交卷',
    value: num(kpi.submitted_cnt),
    title: '已交卷 + 已判分；点数字看全部场次'
  },
  {
    key: 'abnormal',
    glyph: '异',
    tone: 'danger',
    label: '异常场次',
    value: num(kpi.abnormal_session_cnt),
    title: '有严重记录的场次数；点数字按严重数排序'
  },
  {
    key: 'pending',
    glyph: '待',
    tone: 'warning',
    label: '待处置',
    value: num(kpi.pending_cnt),
    title: '尚无处置结论的记录数；点数字按待处置数排序'
  }
]);

const sessions = reactive({
  state: 'loading',
  error: '',
  list: [],
  page: 1,
  perPage: PAGE_SESSION,
  stage: 'live',
  keyword: '',
  sortMode: 'default',
  activeId: ''
});
const candidates = reactive({
  state: 'idle',
  error: '',
  list: [],
  page: 1,
  perPage: PAGE_CANDIDATE,
  sessionId: '',
  activeId: ''
});
const logs = reactive({
  state: 'idle',
  error: '',
  list: [],
  page: 1,
  perPage: PAGE_LOG,
  dajuanId: ''
});
const dispose = reactive({ open: false, row: {}, text: '' });
const voidDlg = reactive({ open: false, row: {}, reason: '' });
const record = reactive({ open: false, id: '', path: '' });

const sessionRows = computed(() => {
  const list = sessions.list.slice();
  if (sessions.sortMode === 'severe') {
    list.sort((a, b) => num(b.severe_cnt) - num(a.severe_cnt) || num(b.pending_cnt) - num(a.pending_cnt));
  } else if (sessions.sortMode === 'pending') {
    list.sort((a, b) => num(b.pending_cnt) - num(a.pending_cnt) || num(b.severe_cnt) - num(a.severe_cnt));
  }
  const start = (sessions.page - 1) * sessions.perPage;
  return list.slice(start, start + sessions.perPage)
});
const candidateRows = computed(() => {
  const start = (candidates.page - 1) * candidates.perPage;
  return candidates.list.slice(start, start + candidates.perPage)
});
const logRows = computed(() => {
  const start = (logs.page - 1) * logs.perPage;
  return logs.list.slice(start, start + logs.perPage)
});
const candidatePending = computed(() =>
  candidates.list.reduce((sum, row) => sum + num(row.pending_cnt), 0)
);
const disposeTextShort = computed(() => dispose.text.trim().length < 5);
const voidReasonShort = computed(() => voidDlg.reason.trim().length < 5);

let seqCandidate = 0;
let seqLog = 0;
let timer = null;

async function loadKpi() {
  try {
    const res = await callService(SERVICE.kpi, {});
    const d = payloadOf(res) || {};
    const one = Array.isArray(d) ? d[0] || {} : d;
    Object.keys(kpi).forEach((key) => {
      kpi[key] = one[key] === undefined || one[key] === null ? kpi[key] : one[key];
    });
    lastKpiAt.value = Date.now();
    stale.value = false;
  } catch (err) {
    stale.value = true;
  }
}

async function loadSessions(stage, keepPage) {
  sessions.state = 'loading';
  sessions.error = '';
  sessions.stage = stage || sessions.stage;
  if (!keepPage) sessions.page = 1;
  try {
    const res = await callService(SERVICE.sessions, {
      pStage: sessions.stage,
      pKeyword: sessions.keyword || ''
    });
    const list = rowsOf(res);
    sessions.list = list;
    sessions.state = 'ready';
    if (!list.length) {
      sessions.activeId = '';
      clearDownstream();
      return
    }
    const stillThere = list.some((row) => row.session_id === sessions.activeId);
    if (!stillThere) {
      const first = list[0];
      sessions.activeId = first.session_id;
      await selectSession(first, true);
    }
  } catch (err) {
    sessions.state = 'error';
    sessions.error = msgOf(err);
  }
}

function clearDownstream() {
  seqCandidate += 1;
  seqLog += 1;
  candidates.list = [];
  candidates.state = 'idle';
  candidates.error = '';
  candidates.sessionId = '';
  candidates.activeId = '';
  candidates.page = 1;
  logs.list = [];
  logs.state = 'idle';
  logs.error = '';
  logs.dajuanId = '';
  logs.page = 1;
}

async function selectSession(row, silent) {
  if (!row || !row.session_id) return
  sessions.activeId = row.session_id;
  const mySeq = ++seqCandidate;
  seqLog += 1;
  candidates.list = [];
  candidates.state = 'loading';
  candidates.error = '';
  candidates.sessionId = row.session_id;
  candidates.activeId = '';
  candidates.page = 1;
  logs.list = [];
  logs.state = 'idle';
  logs.error = '';
  logs.dajuanId = '';
  logs.page = 1;
  try {
    const res = await callService(SERVICE.candidates, { pSessionId: row.session_id });
    if (mySeq !== seqCandidate) return
    const list = rowsOf(res);
    candidates.list = list;
    candidates.state = 'ready';
    if (!list.length) return
    const first = list[0];
    candidates.activeId = first.dajuan_id;
    await selectCandidate(first);
  } catch (err) {
    if (mySeq !== seqCandidate) return
    candidates.state = 'error';
    candidates.error = msgOf(err);
  }
}

async function selectCandidate(row) {
  if (!row || !row.dajuan_id) return
  candidates.activeId = row.dajuan_id;
  const mySeq = ++seqLog;
  logs.list = [];
  logs.state = 'loading';
  logs.error = '';
  logs.dajuanId = row.dajuan_id;
  logs.page = 1;
  try {
    const res = await callService(SERVICE.logs, { pDajuanId: row.dajuan_id });
    if (mySeq !== seqLog) return
    logs.list = rowsOf(res);
    logs.state = 'ready';
  } catch (err) {
    if (mySeq !== seqLog) return
    logs.state = 'error';
    logs.error = msgOf(err);
  }
}

function onStageChange() {
  sessions.sortMode = 'default';
  sessions.activeId = '';
  loadSessions(sessions.stage);
}
function showAllStages() {
  sessions.keyword = '';
  sessions.sortMode = 'default';
  sessions.activeId = '';
  loadSessions('all');
}
function applyKeyword() {
  sessions.sortMode = 'default';
  sessions.activeId = '';
  loadSessions(sessions.stage === 'all' ? 'all' : sessions.stage);
}
function clearKeyword() {
  sessions.keyword = '';
  applyKeyword();
}
function pickKpi(key) {
  if (key === 'abnormal') {
    sessions.stage = 'all';
    sessions.sortMode = 'severe';
  } else if (key === 'pending') {
    sessions.stage = 'all';
    sessions.sortMode = 'pending';
  } else {
    sessions.stage = 'all';
    sessions.sortMode = 'default';
  }
  sessions.keyword = '';
  sessions.activeId = '';
  loadSessions('all');
}

async function refreshAll() {
  if (busy.value) return
  busy.value = true;
  try {
    await loadKpi();
    await loadSessions(sessions.stage, true);
    if (sessions.activeId) {
      const row = sessions.list.find((x) => x.session_id === sessions.activeId);
      if (row) await selectSession(row, true);
    }
  } finally {
    busy.value = false;
  }
}

function onCardKey(ev, kind, idx) {
  const key = ev.key;
  if (key !== 'ArrowDown' && key !== 'ArrowUp' && key !== 'Enter') return
  const list = kind === 'session' ? sessionRows.value : candidateRows.value;
  if (key === 'Enter') {
    ev.preventDefault();
    if (list[idx]) kind === 'session' ? selectSession(list[idx]) : selectCandidate(list[idx]);
    return
  }
  ev.preventDefault();
  const next = key === 'ArrowDown' ? idx + 1 : idx - 1;
  const host = ev.currentTarget.parentElement;
  const target = host && host.children[next];
  if (target && typeof target.focus === 'function') target.focus();
}

function openDispose(row) {
  dispose.row = row || {};
  dispose.text = safe(row && row.handle_result);
  dispose.open = true;
}

function openVoid(row) {
  if (!row || row.state_name === '已作废') return
  voidDlg.row = row || {};
  voidDlg.reason = '';
  voidDlg.open = true;
}

function openRecord(row) {
  if (!row || !row.log_id) return
  record.id = row.log_id;
  record.path = '/app/' + appId + '/dynamic/' + TBL_LOG + '/form';
  record.open = true;
}

async function saveDispose() {
  const row = dispose.row;
  const text = dispose.text.trim();
  if (!row || !row.log_id || text.length < 5) return
  if (safe(row.handle_result) === text) {
    ElMessage.info('已登记相同结论，未重复写入');
    dispose.open = false;
    return
  }
  writing.value = true;
  try {
    const res = await request({
      url: '/lowCode/data/' + TBL_LOG + '/' + row.log_id,
      method: 'put',
      data: {
        title: row.title || ('过程记录 ' + (row.log_no || '')),
        log_no: row.log_no,
        category_id: row.category_id,
        occur_time: row.occur_time,
        duration_sec: row.duration_sec,
        urgency_level: row.urgency_level,
        handle_result: text,
        handler_name: me.id || '1',
        dajuan_id: logs.dajuanId
      }
    });
    if (!res || res.code !== 200) {
      ElMessage.error('处置写入失败：' + msgOf(res));
      return
    }
    try {
      await request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: TBL_LOG,
          mainId: row.log_id,
          fieldName: 'handler_name',
          relateTable: 'sys_user',
          relateIds: [Number(me.id || 1)]
        }
      });
    } catch (err) {
      /* 关系行失败不回滚结论，结论列已落库 */
    }
    row.handle_result = text;
    row.handler_name = me.name || '当前登录人';
    row.handler_id = me.id || '1';
    row.handled_flag = 1;
    const card = candidates.list.find((x) => x.dajuan_id === logs.dajuanId);
    if (card && num(card.pending_cnt) > 0) card.pending_cnt = num(card.pending_cnt) - 1;
    kpi.pending_cnt = Math.max(0, num(kpi.pending_cnt) - 1);
    dispose.open = false;
    ElMessage.success('处置结论已登记');
  } catch (err) {
    ElMessage.error('处置失败：' + msgOf(err));
  } finally {
    writing.value = false;
  }
}

async function saveVoid() {
  const row = voidDlg.row;
  const reason = voidDlg.reason.trim();
  if (!row || !row.dajuan_id || reason.length < 5) return
  voiding.value = true;
  writing.value = true;
  let itemIds = [];
  try {
    /* 先读全量：平台 PUT 会清空未回传的关联列（作答明细 items 是一对多，回传会报「数量不能超过 1」），
       故先记住明细 id，写回后立刻重绑，避免作废把明细关联一起清掉。 */
    const detailRes = await request({ url: '/lowCode/data/' + TBL_ANSWER + '/' + row.dajuan_id, method: 'get' });
    const detail = payloadOf(detailRes) || {};
    const rawItems = detail.items;
    itemIds = (rawItems ? String(rawItems) : '').split(',').map((x) => x.trim()).filter(Boolean);
    const body = {
      title: detail.title,
      answer_no: detail.answer_no,
      start_time: detail.start_time,
      submit_time: detail.submit_time,
      use_minutes: detail.use_minutes,
      objective_score: detail.objective_score,
      total_score: detail.total_score,
      biz_state: row.void_state_id,
      shijuan_id: detail.shijuan_id,
      void_reason: reason
    };
    const res = await request({
      url: '/lowCode/data/' + TBL_ANSWER + '/' + row.dajuan_id,
      method: 'put',
      data: body
    });
    if (!res || res.code !== 200) {
      ElMessage.error('作废失败：' + msgOf(res));
      return
    }
    if (itemIds.length) {
      const back = await request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: TBL_ANSWER,
          mainId: Number(row.dajuan_id),
          fieldName: 'items',
          relateTable: 'lc_dajuan_mingxi_safe_exam',
          relateIds: itemIds.map((x) => Number(x))
        }
      });
      if (!back || back.code !== 200) {
        ElMessage.warning('答复已作废，但作答明细关联需重试恢复（明细 ' + itemIds.length + ' 条）');
      }
    }
    row.state_name = '已作废';
    row.void_reason = reason;
    voidDlg.open = false;
    await loadKpi();
    ElMessage.success('答卷已作废，成绩原值保留');
  } catch (err) {
    ElMessage.error('作废失败：' + msgOf(err));
  } finally {
    writing.value = false;
    voiding.value = false;
  }
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d;
    me.id = safe(user.userId || user.id || d.userId || '');
    me.name = user.nickName || user.userName || '';
  } catch (err) {
    me.id = me.id || '';
  }
}

onMounted(async () => {
  await loadMe();
  await loadKpi();
  await loadSessions('live');
  timer = setInterval(() => {
    if (dispose.open || voidDlg.open || writing.value) return
    loadKpi();
  }, 60000);
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
  timer = null;
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[21] || (_cache[21] = createStaticVNode("<div class=\"gcz-head-id\" data-v-3b279a2d><span class=\"gcz-stamp\" aria-hidden=\"true\" data-v-3b279a2d>监考</span><div class=\"gcz-head-text\" data-v-3b279a2d><h1 class=\"gcz-title\" data-v-3b279a2d>考试过程处置台</h1><p class=\"gcz-sub\" data-v-3b279a2d>场次 → 考生 → 过程记录 · 逐级钻取 · 行内处置留痕</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            type: "button",
            class: normalizeClass(["gcz-kpi", 'is-' + k.tone]),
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
        createElementVNode("span", {
          class: "gcz-updated",
          title: '指标刷新时间' + (kpi.refresh_at || '—')
        }, " 更新 " + toDisplayString(fmtClock(kpi.refresh_at) || '—'), 9, _hoisted_9),
        createElementVNode("button", {
          class: "gcz-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[20] || (_cache[20] = createElementVNode("svg", {
            class: "gcz-ico",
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
        ], 8, _hoisted_10)
      ])
    ]),
    createElementVNode("div", {
      class: normalizeClass(["gcz-band", { 'is-open': bandOpen.value }]),
      role: "note",
      onClick: _cache[0] || (_cache[0] = $event => (bandOpen.value = !bandOpen.value))
    }, [
      createElementVNode("span", _hoisted_11, " 场次→答卷：按计划试卷推断 · 场次 " + toDisplayString(kpi.session_cnt) + " · 记录 " + toDisplayString(kpi.log_cnt) + " · 待处置 " + toDisplayString(kpi.pending_cnt), 1),
      (stale.value)
        ? (openBlock(), createElementBlock("span", _hoisted_12, "数据可能过期"))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_13, toDisplayString(bandOpen.value ? '收起' : '口径说明'), 1),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("p", _hoisted_14, " 场次表与试卷表之间没有直连关系列，本页按「场次 ← 考试计划 sessions 关系 → 计划 shijuan_id 关系 → 试卷 ← 答卷 shijuan_id 关系」推断出每场考生， 一场多计划时按答卷去重累计，故计数只作监考参考；场次状态按时间窗判定，与字典态不一致时在卡片第三行标注字典态。 "))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("main", _hoisted_15, [
      createElementVNode("section", _hoisted_16, [
        createElementVNode("div", _hoisted_17, [
          createElementVNode("h2", _hoisted_18, [
            _cache[22] || (_cache[22] = createTextVNode("场次 ", -1)),
            createElementVNode("em", null, toDisplayString(stageCount.value), 1)
          ]),
          createElementVNode("div", _hoisted_19, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((sessions.keyword) = $event)),
              class: "gcz-search-input",
              type: "search",
              placeholder: "场次编号 / 名称 / 考场",
              onKeyup: withKeys(applyKeyword, ["enter"])
            }, null, 544), [
              [vModelText, sessions.keyword]
            ]),
            (sessions.keyword)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "gcz-search-clear",
                  type: "button",
                  title: "清除筛选",
                  onClick: clearKeyword
                }, "×"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", _hoisted_20, [
          createVNode(_component_el_tabs, {
            modelValue: sessions.stage,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((sessions.stage) = $event)),
            stretch: true,
            onTabChange: onStageChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (t) => {
                return (openBlock(), createBlock(_component_el_tab_pane, {
                  key: t.value,
                  name: t.value,
                  label: t.label + ' ' + t.count
                }, null, 8, ["name", "label"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_21, [
          (sessions.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "gcz-skeleton-row"
                  })
                }), 64))
              ]))
            : (sessions.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  _cache[23] || (_cache[23] = createElementVNode("span", { class: "gcz-error-ico" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(sessions.error || '场次加载失败'), 1),
                  createElementVNode("button", {
                    class: "gcz-btn is-ghost",
                    type: "button",
                    onClick: _cache[3] || (_cache[3] = $event => (loadSessions(sessions.stage)))
                  }, "重试")
                ]))
              : (!sessionRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[24] || (_cache[24] = createElementVNode("span", {
                      class: "gcz-empty-ico",
                      "aria-hidden": "true"
                    }, "▤", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("p", null, "该时间窗没有场次", -1)),
                    createElementVNode("button", {
                      class: "gcz-link",
                      type: "button",
                      onClick: showAllStages
                    }, "切到全部场次")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(sessionRows.value, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.session_id,
                        class: normalizeClass(["gcz-card gcz-card-session", { 'is-active': row.session_id === sessions.activeId }]),
                        tabindex: "0",
                        role: "option",
                        "aria-selected": row.session_id === sessions.activeId ? 'true' : 'false',
                        onClick: $event => (selectSession(row)),
                        onKeydown: $event => (onCardKey($event, 'session', idx))
                      }, [
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("span", {
                            class: "gcz-card-name",
                            title: row.title
                          }, toDisplayString(row.title || '未命名场次'), 9, _hoisted_28),
                          createElementVNode("span", {
                            class: normalizeClass(["gcz-tag", 'win-' + row.window_state])
                          }, toDisplayString(winLabel(row.window_state)), 3)
                        ]),
                        createElementVNode("div", _hoisted_29, [
                          createElementVNode("span", _hoisted_30, toDisplayString(row.session_no || '—'), 1),
                          createElementVNode("span", _hoisted_31, toDisplayString(fmtRange(row.start_time, row.end_time)), 1)
                        ]),
                        createElementVNode("div", _hoisted_32, [
                          createElementVNode("span", _hoisted_33, [
                            _cache[26] || (_cache[26] = createTextVNode("应考 ", -1)),
                            createElementVNode("b", null, toDisplayString(row.answer_cnt), 1),
                            _cache[27] || (_cache[27] = createTextVNode(" · 已交 ", -1)),
                            createElementVNode("b", null, toDisplayString(row.submitted_cnt), 1)
                          ]),
                          (Number(row.severe_cnt) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_34, "严重 " + toDisplayString(row.severe_cnt), 1))
                            : createCommentVNode("", true),
                          (Number(row.pending_cnt) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_35, "待处置 " + toDisplayString(row.pending_cnt), 1))
                            : createCommentVNode("", true),
                          (dictMismatch(row))
                            ? (openBlock(), createElementBlock("span", _hoisted_36, "字典态：" + toDisplayString(row.state_name), 1))
                            : createCommentVNode("", true)
                        ])
                      ], 42, _hoisted_26))
                    }), 128))
                  ]))
        ]),
        (sessions.list.length > sessions.perPage)
          ? (openBlock(), createElementBlock("div", _hoisted_37, [
              createVNode(_component_el_pagination, {
                "current-page": sessions.page,
                "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((sessions.page) = $event)),
                "page-size": sessions.perPage,
                total: sessions.list.length,
                layout: "prev, pager, next",
                small: "",
                background: ""
              }, null, 8, ["current-page", "page-size", "total"])
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_38, [
        createElementVNode("div", _hoisted_39, [
          createElementVNode("h2", _hoisted_40, [
            _cache[28] || (_cache[28] = createTextVNode("考生 ", -1)),
            createElementVNode("em", null, toDisplayString(candidates.list.length), 1)
          ]),
          createElementVNode("span", _hoisted_41, "本场 · 待处置 " + toDisplayString(candidatePending.value), 1)
        ]),
        createElementVNode("div", _hoisted_42, [
          (candidates.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "gcz-skeleton-row"
                  })
                }), 64))
              ]))
            : (candidates.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                  _cache[29] || (_cache[29] = createElementVNode("span", { class: "gcz-error-ico" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(candidates.error || '考生加载失败'), 1),
                  createElementVNode("button", {
                    class: "gcz-btn is-ghost",
                    type: "button",
                    onClick: _cache[5] || (_cache[5] = $event => (_ctx.loadCandidates(candidates.sessionId, true)))
                  }, "重试")
                ]))
              : (!candidateRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_45, [
                    _cache[30] || (_cache[30] = createElementVNode("span", {
                      class: "gcz-empty-ico",
                      "aria-hidden": "true"
                    }, "◫", -1)),
                    _cache[31] || (_cache[31] = createElementVNode("p", null, "这场还没有考生答卷", -1)),
                    createElementVNode("button", {
                      class: "gcz-link",
                      type: "button",
                      onClick: _cache[6] || (_cache[6] = $event => (_ctx.loadCandidates(candidates.sessionId, true)))
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_46, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(candidateRows.value, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.dajuan_id,
                        class: normalizeClass(["gcz-card gcz-card-candidate", { 'is-active': row.dajuan_id === candidates.activeId, 'is-void': row.state_name === '已作废' }]),
                        tabindex: "0",
                        role: "option",
                        "aria-selected": row.dajuan_id === candidates.activeId ? 'true' : 'false',
                        onClick: $event => (selectCandidate(row)),
                        onKeydown: $event => (onCardKey($event, 'candidate', idx))
                      }, [
                        createElementVNode("div", _hoisted_48, [
                          createElementVNode("span", {
                            class: "gcz-card-name",
                            title: row.answer_no
                          }, toDisplayString(row.candidate_name || '考生' + shortId(row.user_id)), 9, _hoisted_49),
                          createElementVNode("span", {
                            class: normalizeClass(["gcz-tag", stateClass(row.state_name)])
                          }, toDisplayString(row.state_name || '未知'), 3)
                        ]),
                        createElementVNode("div", _hoisted_50, [
                          createElementVNode("span", _hoisted_51, toDisplayString(row.answer_no || '—'), 1),
                          createElementVNode("span", _hoisted_52, toDisplayString(row.total_score === null || row.total_score === undefined ? '—' : row.total_score), 1)
                        ]),
                        createElementVNode("div", _hoisted_53, [
                          createElementVNode("span", _hoisted_54, [
                            _cache[32] || (_cache[32] = createTextVNode("切屏 ", -1)),
                            createElementVNode("b", null, toDisplayString(row.switch_cnt), 1),
                            _cache[33] || (_cache[33] = createTextVNode(" · 严重 ", -1)),
                            createElementVNode("b", _hoisted_55, toDisplayString(row.severe_cnt), 1),
                            createTextVNode(" · 记录 " + toDisplayString(row.log_cnt), 1)
                          ]),
                          createElementVNode("button", {
                            class: "gcz-card-act",
                            type: "button",
                            disabled: row.state_name === '已作废' || voiding.value,
                            title: row.state_name === '已作废' ? '该答卷已作废' : '作废这份答卷',
                            onClick: withModifiers($event => (openVoid(row)), ["stop"])
                          }, " 作废 ", 8, _hoisted_56)
                        ])
                      ], 42, _hoisted_47))
                    }), 128))
                  ]))
        ]),
        (candidates.list.length > candidates.perPage)
          ? (openBlock(), createElementBlock("div", _hoisted_57, [
              createVNode(_component_el_pagination, {
                "current-page": candidates.page,
                "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((candidates.page) = $event)),
                "page-size": candidates.perPage,
                total: candidates.list.length,
                layout: "prev, pager, next",
                small: "",
                background: ""
              }, null, 8, ["current-page", "page-size", "total"])
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_58, [
        createElementVNode("div", _hoisted_59, [
          createElementVNode("h2", _hoisted_60, [
            _cache[34] || (_cache[34] = createTextVNode("过程记录 ", -1)),
            createElementVNode("em", null, toDisplayString(logs.list.length), 1)
          ]),
          createElementVNode("span", _hoisted_61, toDisplayString(logs.list.length ? '按发生时间升序' : '选中考生后加载'), 1)
        ]),
        createElementVNode("div", _hoisted_62, [
          (logs.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_63, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "gcz-skeleton-row"
                  })
                }), 64))
              ]))
            : (logs.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  _cache[35] || (_cache[35] = createElementVNode("span", { class: "gcz-error-ico" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(logs.error || '记录加载失败'), 1),
                  createElementVNode("button", {
                    class: "gcz-btn is-ghost",
                    type: "button",
                    onClick: _cache[8] || (_cache[8] = $event => (_ctx.loadLogs(logs.dajuanId)))
                  }, "重试")
                ]))
              : (!logRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_65, [
                    _cache[36] || (_cache[36] = createElementVNode("span", {
                      class: "gcz-empty-ico",
                      "aria-hidden": "true"
                    }, "☰", -1)),
                    _cache[37] || (_cache[37] = createElementVNode("p", null, "该考生暂无过程记录", -1)),
                    createElementVNode("button", {
                      class: "gcz-link",
                      type: "button",
                      onClick: _cache[9] || (_cache[9] = $event => (_ctx.loadLogs(logs.dajuanId)))
                    }, "刷新")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: logRows.value,
                    class: "gcz-table",
                    size: "small",
                    "row-key": 'log_id',
                    "highlight-current-row": ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "log_no",
                        label: "记录编号",
                        width: "148",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "行为类型",
                        width: "94"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_66, toDisplayString(row.category_name || '未分类'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "级别",
                        width: "86"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["gcz-tag", levelClass(row.urgency_level)])
                          }, [
                            createElementVNode("i", {
                              class: normalizeClass(["gcz-dot-ico", 'lv-' + levelClass(row.urgency_level)]),
                              "aria-hidden": "true"
                            }, null, 2),
                            createTextVNode(toDisplayString(row.urgency_level || '一般'), 1)
                          ], 2)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "发生时间",
                        width: "150"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtTime(row.occur_time)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "时长",
                        width: "74",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.duration_sec === null ? '—' : row.duration_sec + 's'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "处置结论",
                        "min-width": "190",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          (row.handled_flag)
                            ? (openBlock(), createElementBlock("span", _hoisted_67, [
                                createTextVNode(toDisplayString(row.handle_result), 1),
                                createElementVNode("em", _hoisted_68, "· " + toDisplayString(row.handler_name || '—'), 1)
                              ]))
                            : (openBlock(), createElementBlock("span", _hoisted_69, "待处置"))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "118",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("button", {
                            class: "gcz-link",
                            type: "button",
                            onClick: withModifiers($event => (openDispose(row)), ["stop"])
                          }, "处置", 8, _hoisted_70),
                          createElementVNode("button", {
                            class: "gcz-link is-muted",
                            type: "button",
                            onClick: withModifiers($event => (openRecord(row)), ["stop"])
                          }, "原记录", 8, _hoisted_71)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        (logs.list.length > logs.perPage)
          ? (openBlock(), createElementBlock("div", _hoisted_72, [
              createVNode(_component_el_pagination, {
                "current-page": logs.page,
                "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((logs.page) = $event)),
                "page-size": logs.perPage,
                total: logs.list.length,
                layout: "prev, pager, next",
                small: "",
                background: ""
              }, null, 8, ["current-page", "page-size", "total"])
            ]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dispose.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((dispose.open) = $event)),
      title: "处置过程记录",
      width: "640px",
      top: "12vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gcz-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "gcz-btn is-ghost",
          type: "button",
          disabled: writing.value,
          onClick: _cache[12] || (_cache[12] = $event => (dispose.open = false))
        }, "取消", 8, _hoisted_78),
        createElementVNode("button", {
          class: "gcz-btn is-primary",
          type: "button",
          disabled: disposeTextShort.value || writing.value,
          onClick: saveDispose
        }, toDisplayString(writing.value ? '提交中…' : '确认处置'), 9, _hoisted_79)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_73, [
          createElementVNode("dl", _hoisted_74, [
            createElementVNode("div", null, [
              _cache[38] || (_cache[38] = createElementVNode("dt", null, "记录编号", -1)),
              createElementVNode("dd", _hoisted_75, toDisplayString(dispose.row.log_no || '—'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[39] || (_cache[39] = createElementVNode("dt", null, "行为类型", -1)),
              createElementVNode("dd", null, toDisplayString(dispose.row.category_name || '—'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[40] || (_cache[40] = createElementVNode("dt", null, "异常级别", -1)),
              createElementVNode("dd", null, [
                createElementVNode("span", {
                  class: normalizeClass(["gcz-tag", levelClass(dispose.row.urgency_level)])
                }, toDisplayString(dispose.row.urgency_level || '—'), 3)
              ])
            ]),
            createElementVNode("div", null, [
              _cache[41] || (_cache[41] = createElementVNode("dt", null, "发生时间", -1)),
              createElementVNode("dd", null, toDisplayString(fmtTime(dispose.row.occur_time)), 1)
            ]),
            createElementVNode("div", null, [
              _cache[42] || (_cache[42] = createElementVNode("dt", null, "持续时长", -1)),
              createElementVNode("dd", null, toDisplayString(dispose.row.duration_sec === null ? '—' : dispose.row.duration_sec + ' 秒'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[43] || (_cache[43] = createElementVNode("dt", null, "当前结论", -1)),
              createElementVNode("dd", null, toDisplayString(dispose.row.handle_result || '未处置'), 1)
            ])
          ]),
          createElementVNode("label", _hoisted_76, [
            _cache[44] || (_cache[44] = createElementVNode("span", { class: "gcz-field-label" }, [
              createTextVNode("处置结论 "),
              createElementVNode("em", { class: "gcz-req" }, "*"),
              createTextVNode(),
              createElementVNode("span", { class: "gcz-field-hint" }, "至少 5 字，最多 200 字")
            ], -1)),
            withDirectives(createElementVNode("textarea", {
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((dispose.text) = $event)),
              class: "gcz-textarea",
              rows: "4",
              maxlength: "200",
              placeholder: "例如：已通知监考复核并记录切屏 18 秒，允许继续作答"
            }, null, 512), [
              [vModelText, dispose.text]
            ]),
            createElementVNode("span", {
              class: normalizeClass(["gcz-field-count", { 'is-bad': disposeTextShort.value }])
            }, toDisplayString(dispose.text.length) + " / 200", 3)
          ]),
          (dispose.row.handled_flag)
            ? (openBlock(), createElementBlock("p", _hoisted_77, " 该记录已有处置结论；本次提交将覆盖结论并把处置人更新为当前登录人。 "))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: voidDlg.open,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((voidDlg.open) = $event)),
      title: "作废答卷",
      width: "560px",
      top: "14vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gcz-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "gcz-btn is-ghost",
          type: "button",
          disabled: writing.value,
          onClick: _cache[15] || (_cache[15] = $event => (voidDlg.open = false))
        }, "取消", 8, _hoisted_85),
        createElementVNode("button", {
          class: "gcz-btn is-danger",
          type: "button",
          disabled: voidReasonShort.value || writing.value,
          onClick: saveVoid
        }, toDisplayString(writing.value ? '处理中…' : '确认作废'), 9, _hoisted_86)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_80, [
          createElementVNode("dl", _hoisted_81, [
            createElementVNode("div", null, [
              _cache[45] || (_cache[45] = createElementVNode("dt", null, "考生", -1)),
              createElementVNode("dd", null, toDisplayString(voidDlg.row.candidate_name || '—'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[46] || (_cache[46] = createElementVNode("dt", null, "答卷编号", -1)),
              createElementVNode("dd", _hoisted_82, toDisplayString(voidDlg.row.answer_no || '—'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[47] || (_cache[47] = createElementVNode("dt", null, "当前状态", -1)),
              createElementVNode("dd", null, [
                createElementVNode("span", {
                  class: normalizeClass(["gcz-tag", stateClass(voidDlg.row.state_name)])
                }, toDisplayString(voidDlg.row.state_name || '—'), 3)
              ])
            ]),
            createElementVNode("div", null, [
              _cache[48] || (_cache[48] = createElementVNode("dt", null, "得分", -1)),
              createElementVNode("dd", null, toDisplayString(voidDlg.row.total_score === null || voidDlg.row.total_score === undefined ? '—' : voidDlg.row.total_score), 1)
            ])
          ]),
          createElementVNode("label", _hoisted_83, [
            _cache[49] || (_cache[49] = createElementVNode("span", { class: "gcz-field-label" }, [
              createTextVNode("作废原因 "),
              createElementVNode("em", { class: "gcz-req" }, "*"),
              createTextVNode(),
              createElementVNode("span", { class: "gcz-field-hint" }, "至少 5 字，最多 200 字")
            ], -1)),
            withDirectives(createElementVNode("textarea", {
              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((voidDlg.reason) = $event)),
              class: "gcz-textarea",
              rows: "3",
              maxlength: "200",
              placeholder: "例如：认定携带资料作弊，按考场规则作废本次成绩"
            }, null, 512), [
              [vModelText, voidDlg.reason]
            ]),
            createElementVNode("span", {
              class: normalizeClass(["gcz-field-count", { 'is-bad': voidReasonShort.value }])
            }, toDisplayString(voidDlg.reason.length) + " / 200", 3)
          ]),
          (voidDlg.row.state_name === '已判分')
            ? (openBlock(), createElementBlock("p", _hoisted_84, " 该答卷已判分：作废后成绩保留原值，须另行走复核流程；本页不改总得分。 "))
            : createCommentVNode("", true),
          _cache[50] || (_cache[50] = createElementVNode("p", { class: "gcz-modal-tip is-danger" }, "作废不可撤销，确认后该答卷状态置「已作废」。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: record.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((record.open) = $event)),
      title: "过程记录原记录",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gcz-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          (record.open && record.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: record.path,
                mode: "view",
                id: record.id,
                onSuccess: _cache[17] || (_cache[17] = $event => (record.open = false)),
                onSwitchMode: _cache[18] || (_cache[18] = $event => (record.open = false))
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-3b279a2d"]]);

export { Page, Page as default };
