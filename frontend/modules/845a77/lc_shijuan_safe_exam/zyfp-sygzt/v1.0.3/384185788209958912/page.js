const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createTextVNode, createCommentVNode, withDirectives, vModelText, Fragment, renderList, createVNode, withKeys, withModifiers, createBlock, withCtx, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sud-page",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "sud-head" };
const _hoisted_3 = { class: "sud-head-id" };
const _hoisted_4 = { class: "sud-head-text" };
const _hoisted_5 = { class: "sud-sub" };
const _hoisted_6 = { class: "sud-sub-name" };
const _hoisted_7 = { class: "sud-stats" };
const _hoisted_8 = { class: "sud-stat" };
const _hoisted_9 = { class: "sud-stat" };
const _hoisted_10 = { class: "sud-stat" };
const _hoisted_11 = { class: "sud-head-side" };
const _hoisted_12 = ["title"];
const _hoisted_13 = ["title"];
const _hoisted_14 = ["disabled"];
const _hoisted_15 = { class: "sud-band-main" };
const _hoisted_16 = {
  key: 0,
  class: "sud-band-warn"
};
const _hoisted_17 = { class: "sud-band-more" };
const _hoisted_18 = {
  key: 1,
  class: "sud-band-note"
};
const _hoisted_19 = { class: "sud-body" };
const _hoisted_20 = {
  class: "sud-col sud-col-plan",
  "aria-label": "考试计划"
};
const _hoisted_21 = { class: "sud-colhead" };
const _hoisted_22 = { class: "sud-ch-top" };
const _hoisted_23 = { class: "sud-ch-num" };
const _hoisted_24 = { class: "sud-search" };
const _hoisted_25 = {
  class: "sud-chips",
  role: "group",
  "aria-label": "计划状态筛选"
};
const _hoisted_26 = ["onClick"];
const _hoisted_27 = {
  key: 1,
  class: "sud-state is-error"
};
const _hoisted_28 = { class: "sud-state-d" };
const _hoisted_29 = {
  key: 2,
  class: "sud-state is-empty"
};
const _hoisted_30 = { class: "sud-state-t" };
const _hoisted_31 = { class: "sud-state-d" };
const _hoisted_32 = {
  key: 3,
  class: "sud-cards",
  role: "listbox",
  "aria-label": "考试计划"
};
const _hoisted_33 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_34 = { class: "sud-card-main" };
const _hoisted_35 = { class: "sud-card-l1" };
const _hoisted_36 = { class: "sud-no" };
const _hoisted_37 = ["title"];
const _hoisted_38 = { class: "sud-card-l3" };
const _hoisted_39 = { class: "sud-work" };
const _hoisted_40 = { class: "sud-win" };
const _hoisted_41 = { class: "sud-card-side" };
const _hoisted_42 = { class: "sud-side-num" };
const _hoisted_43 = { class: "sud-side-num is-sub" };
const _hoisted_44 = { class: "sud-colfoot" };
const _hoisted_45 = { class: "sud-pg-note" };
const _hoisted_46 = {
  class: "sud-col sud-col-session",
  "aria-label": "考试场次"
};
const _hoisted_47 = { class: "sud-colhead" };
const _hoisted_48 = { class: "sud-ch-top" };
const _hoisted_49 = { class: "sud-ch-num" };
const _hoisted_50 = ["disabled"];
const _hoisted_51 = ["title"];
const _hoisted_52 = {
  key: 1,
  class: "sud-state is-error"
};
const _hoisted_53 = { class: "sud-state-d" };
const _hoisted_54 = {
  key: 2,
  class: "sud-state is-empty"
};
const _hoisted_55 = { class: "sud-state-t" };
const _hoisted_56 = {
  key: 3,
  class: "sud-cards",
  role: "listbox",
  "aria-label": "考试场次"
};
const _hoisted_57 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_58 = { class: "sud-card-main" };
const _hoisted_59 = { class: "sud-card-l1" };
const _hoisted_60 = { class: "sud-no" };
const _hoisted_61 = { class: "sud-winbadge" };
const _hoisted_62 = { class: "sud-win-day" };
const _hoisted_63 = { class: "sud-win-time" };
const _hoisted_64 = { class: "sud-card-l3" };
const _hoisted_65 = { class: "sud-colfoot" };
const _hoisted_66 = { class: "sud-pg-note" };
const _hoisted_67 = {
  class: "sud-col sud-col-record",
  "aria-label": "本人分配记录"
};
const _hoisted_68 = { class: "sud-colhead is-record" };
const _hoisted_69 = { class: "sud-ch-top" };
const _hoisted_70 = { class: "sud-ch-title" };
const _hoisted_71 = { class: "sud-ch-num" };
const _hoisted_72 = {
  class: "sud-viewtabs",
  role: "tablist",
  "aria-label": "第 3 栏视图"
};
const _hoisted_73 = ["aria-selected"];
const _hoisted_74 = ["aria-selected"];
const _hoisted_75 = ["title"];
const _hoisted_76 = { class: "sud-colbody is-table" };
const _hoisted_77 = {
  key: 1,
  class: "sud-state is-error"
};
const _hoisted_78 = { class: "sud-state-d" };
const _hoisted_79 = {
  key: 2,
  class: "sud-state is-empty"
};
const _hoisted_80 = { class: "sud-state-t" };
const _hoisted_81 = {
  key: 3,
  class: "sud-tbl",
  "aria-label": "本人分配记录表"
};
const _hoisted_82 = ["onKeydown"];
const _hoisted_83 = { class: "is-c-no" };
const _hoisted_84 = ["title", "onClick"];
const _hoisted_85 = { class: "is-c-win" };
const _hoisted_86 = { class: "sud-td-line" };
const _hoisted_87 = { class: "is-c-paper" };
const _hoisted_88 = ["disabled", "title", "onClick"];
const _hoisted_89 = { class: "is-c-state" };
const _hoisted_90 = { class: "is-c-min" };
const _hoisted_91 = { class: "sud-min-cap" };
const _hoisted_92 = { class: "is-c-act" };
const _hoisted_93 = { class: "sud-actstack" };
const _hoisted_94 = ["disabled", "title", "onClick"];
const _hoisted_95 = ["onClick"];
const _hoisted_96 = {
  key: 1,
  class: "sud-state is-error"
};
const _hoisted_97 = { class: "sud-state-d" };
const _hoisted_98 = {
  key: 2,
  class: "sud-state is-empty"
};
const _hoisted_99 = {
  class: "sud-tbl is-parts",
  "aria-label": "按大题视图"
};
const _hoisted_100 = { class: "is-c-partno" };
const _hoisted_101 = ["title"];
const _hoisted_102 = { class: "is-c-qc" };
const _hoisted_103 = { class: "is-c-sc" };
const _hoisted_104 = { class: "is-c-act" };
const _hoisted_105 = { class: "sud-colfoot" };
const _hoisted_106 = { class: "sud-pg-note" };
const _hoisted_107 = {
  class: "sud-confirm",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "sud-confirm-t"
};
const _hoisted_108 = { class: "sud-confirm-list" };
const _hoisted_109 = { class: "sud-confirm-row" };
const _hoisted_110 = { class: "sud-confirm-row" };
const _hoisted_111 = ["title"];
const _hoisted_112 = { class: "sud-confirm-row" };
const _hoisted_113 = { class: "sud-confirm-row" };
const _hoisted_114 = { class: "is-strong" };
const _hoisted_115 = { class: "sud-confirm-foot" };
const _hoisted_116 = ["disabled"];
const _hoisted_117 = ["disabled"];
const _hoisted_118 = { class: "sud-dialog-body" };
const BULK = 300;
const ROUTE_DAJUAN = '/dynamic/lc_dajuan_safe_exam/dajuan-dati';
const ROUTE_MY_PLAN = '/dynamic/lc_kaoshi_jihua_safe_exam/wode-jihua';
const TBL_PAPER = 'lc_shijuan_safe_exam';
const TBL_SESSION = 'lc_kaoshi_changci_safe_exam';
const TBL_APPLY = 'lc_kaoshi_baoming_safe_exam';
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
  plan: 'kaoshi_use_desk_plan_list',
  session: 'kaoshi_use_desk_session_list',
  alloc: 'kaoshi_use_desk_alloc_list',
  part: 'kaoshi_use_desk_part_list',
  metrics: 'kaoshi_use_desk_metrics'
};
const PAGE = { plan: 8, session: 10, alloc: 10 };
const CHIPS = ['全部', '已发布', '进行中', '已结束'];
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
const stamp = () => Date.now();

const me = reactive({ id: '', name: '', dept: '' });
const metrics = reactive({
  state: 'loading',
  apply_cnt: 0,
  plan_cnt: 0,
  session_cnt: 0,
  live_cnt: 0,
  next_exam_at: '',
  refresh_at: '',
  degrade_flag: 1,
  at: 0
});
const plan = reactive({ state: 'loading', error: '', items: [], page: 1, total: 0, keyword: '', chip: '全部' });
const session = reactive({ state: 'idle', error: '', items: [], page: 1, total: 0, at: 0 });
const record = reactive({ state: 'idle', error: '', items: [], page: 1, total: 0, view: 'alloc', at: 0 });
const parts = reactive({ state: 'idle', error: '', items: [], page: 1, total: 0 });
const sel = reactive({ planId: '', planTitle: '', workName: '', sessionId: '', sessionTitle: '', allocId: '', allocNo: '' });
const form = reactive({ open: false, title: '', path: '', id: '' });
const confirm = reactive({ open: false, row: {} });
const bandOpen = ref(false);
const busy = ref(false);
const starting = ref(false);
const nowTick = ref(Date.now());
const planBody = ref(null);
const sessionBody = ref(null);

const cardRefs = { plan: [], session: [] };
const setCardRef = (col, idx, el) => {
  if (Array.isArray(cardRefs[col])) cardRefs[col][idx] = el || null;
};
let seqPlan = 0;
let seqSession = 0;
let seqAlloc = 0;
let seqMetrics = 0;
let keywordTimer = null;
let tickTimer = null;
let autoTimer = null;

const filtered = computed(() => plan.chip !== '全部' || !!plan.keyword);
const stale = computed(() => metrics.at > 0 && nowTick.value - metrics.at > STALE_MS);
const liveTone = computed(() => {
  if (metrics.state === 'error') return 'is-bad'
  if (Number(metrics.live_cnt) > 0) return 'is-ok'
  return 'is-wait'
});
const liveTitle = computed(() =>
  Number(metrics.live_cnt) > 0 ? '当前有 ' + metrics.live_cnt + ' 场可以开始作答' : '当前没有到点的场次'
);
const recordTitle = computed(() => (record.view === 'alloc' ? '本人记录' : '按大题'));

const planPaged = computed(() => slice(plan.items, plan.page, PAGE.plan));
const sessionPaged = computed(() => slice(session.items, session.page, PAGE.session));
const allocPaged = computed(() => slice(record.items, record.page, PAGE.alloc));
const partPaged = computed(() => slice(parts.items, parts.page, PAGE.alloc));
const selectedSession = computed(() => session.items.find((row) => safe(row.session_id) === safe(sel.sessionId)) || {});
const currentSession = computed(() => selectedSession.value);

function slice(list, page, size) {
  const start = (Math.max(1, Number(page) || 1) - 1) * size;
  return list.slice(start, start + size)
}

function fmtClock(value) {
  const text = safe(value);
  const hit = text.match(/^\d{4}-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return hit ? hit[3] + ':' + hit[4] : ''
}
function fmtDay(value) {
  const text = safe(value);
  const hit = text.match(/^\d{4}-(\d{2})-(\d{2})/);
  return hit ? hit[1] + '-' + hit[2] : ''
}
function fmtRange(start, end) {
  if (!start && !end) return '未设时间窗'
  const left = fmtDay(start) + ' ' + (fmtClock(start) || '—');
  const right = fmtClock(end) || '—';
  return left + ' → ' + right
}
function planTone(row) {
  const name = safe(row && row.state_name);
  if (name === '已结束') return 'is-done'
  if (name === '已终止') return 'is-bad'
  if (name === '草稿') return 'is-warn'
  if (name === '进行中') return 'is-live'
  return 'is-wait'
}
function srcText(flag) {
  if (flag === 'both') return '双来源'
  if (flag === 'plan') return '计划排场'
  return '我的报考'
}
function srcTone(flag) {
  if (flag === 'both') return 'is-live'
  if (flag === 'plan') return 'is-wait'
  return 'is-neutral'
}
function useStateText(row) {
  const state = safe(row && row.use_state);
  if (state === 'live') return '可开考'
  if (state === 'wait') return '待开考'
  if (state === 'notready') return '未绑定'
  return '已结束'
}

/* 时间以服务端 minutes 为基准，前端 1s 只做展示递减 */
function drift(row) {
  const at = Number(row && row.__at) || 0;
  if (!at) return 0
  return Math.max(0, Math.floor((nowTick.value - at) / 60000))
}
function leftMinutes(row) {
  return Math.max(0, (Number(row && row.minutes_left) || 0) - drift(row))
}
function toStartMinutes(row) {
  return Math.max(0, (Number(row && row.minutes_to_start) || 0) - drift(row))
}
function minutesText(row) {
  const state = safe(row && row.use_state);
  if (state === 'live') return '剩余 ' + leftMinutes(row) + ' 分钟'
  if (state === 'wait') return '距开考 ' + toStartMinutes(row) + ' 分钟'
  if (state === 'notready') return '—'
  return '已结束'
}
function minCaption(row) {
  const state = safe(row && row.use_state);
  if (state === 'live') return '剩余'
  if (state === 'wait') return '距开考'
  return ''
}
function minValue(row) {
  const state = safe(row && row.use_state);
  if (state === 'live') return leftMinutes(row) + ' 分钟'
  if (state === 'wait') return toStartMinutes(row) + ' 分钟'
  if (state === 'notready') return '—'
  return '已结束'
}
function minTone(row) {
  if (safe(row && row.use_state) !== 'live') return ''
  const left = leftMinutes(row);
  if (left < 5) return 'is-critical'
  if (left < 15) return 'is-urgent'
  return ''
}
function startHint(row) {
  const state = safe(row && row.use_state);
  if (state === 'live') return '校验时间窗与试卷绑定后进入答题'
  if (state === 'wait') return '距开考 ' + toStartMinutes(row) + ' 分钟，未到时间'
  if (state === 'notready') return '试卷未绑定，请联系管理员'
  return '本场已结束'
}

function isPlan(row) {
  return !!row && safe(row.plan_id) === safe(sel.planId)
}
function isSession(row) {
  return !!row && safe(row.session_id) === safe(sel.sessionId)
}
function isAlloc(row) {
  return !!row && safe(row.alloc_id) === safe(sel.allocId)
}

function markAt(list) {
  const at = stamp();
  return list.map((row) => Object.assign({}, row, { __at: at }))
}

/* ---------------- 读登录态：不认 URL 里的他人 id ---------------- */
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

/* ---------------- 指标 ---------------- */
async function loadMetrics() {
  const seq = ++seqMetrics;
  if (!metrics.at) metrics.state = 'loading';
  try {
    const res = await callService(SERVICE.metrics, { pUserId: me.id });
    if (seq !== seqMetrics) return
    const row = rowsOf(res)[0] || {};
    Object.keys(metrics).forEach((key) => {
      if (key in row) metrics[key] = row[key];
    });
    metrics.at = stamp();
    metrics.state = 'ready';
  } catch (err) {
    if (seq !== seqMetrics) return
    metrics.state = 'error';
  }
}

/* ---------------- 第 1 栏 ---------------- */
function planParams() {
  return { pUserId: me.id, pKeyword: plan.keyword || null, pState: plan.chip === '全部' ? null : plan.chip, page: 1, perPage: BULK }
}

async function loadPlans(preserve) {
  const seq = ++seqPlan;
  if (!plan.items.length) plan.state = 'loading';
  plan.error = '';
  try {
    const res = await callService(SERVICE.plan, planParams());
    if (seq !== seqPlan) return
    const list = markAt(rowsOf(res));
    plan.items = list;
    plan.total = totalOf(res) || list.length;
    plan.state = 'ready';
    if (!list.length) {
      plan.page = 1;
      clearDownstream();
      return
    }
    const hit = preserve && list.find((row) => safe(row.plan_id) === safe(sel.planId));
    if (hit) {
      sel.planTitle = safe(hit.plan_title);
      sel.workName = safe(hit.work_name);
      await loadSessions(true);
    } else {
      plan.page = 1;
      await selectPlan(list[0]);
    }
  } catch (err) {
    if (seq !== seqPlan) return
    plan.state = 'error';
    plan.error = msgOf(err);
  }
}

async function selectPlan(row) {
  if (!row) return
  const nextId = safe(row.plan_id);
  if (nextId === safe(sel.planId) && session.items.length && session.state === 'ready') return
  sel.planId = nextId;
  sel.planTitle = safe(row.plan_title);
  sel.workName = safe(row.work_name);
  syncQuery();
  /* 改选上级：先清空下游再置加载态，seq 令牌丢弃过期响应 */
  const seq = ++seqSession;
  session.items = [];
  session.total = 0;
  session.page = 1;
  session.error = '';
  session.state = 'loading';
  cardRefs.session = [];
  sel.sessionId = '';
  sel.sessionTitle = '';
  clearRecord();
  await fetchSessions(seq);
}

async function fetchSessions(seq) {
  try {
    const res = await callService(SERVICE.session, {
      pUserId: me.id,
      pPlanId: sel.planId,
      page: 1,
      perPage: BULK
    });
    if (seq !== seqSession) return
    const list = markAt(rowsOf(res));
    session.items = list;
    session.total = totalOf(res) || list.length;
    session.state = 'ready';
    session.at = stamp();
    if (!list.length) {
      clearRecord();
      record.state = 'empty';
      return
    }
    const keep = list.find((row) => safe(row.session_id) === safe(sel.sessionId));
    await selectSession(keep || list[0]);
  } catch (err) {
    if (seq !== seqSession) return
    session.state = 'error';
    session.error = msgOf(err);
  }
}

async function loadSessions(keep) {
  const seq = ++seqSession;
  session.error = '';
  if (!keep) {
    session.items = [];
    session.page = 1;
    session.state = 'loading';
  }
  try {
    const res = await callService(SERVICE.session, {
      pUserId: me.id,
      pPlanId: sel.planId,
      page: 1,
      perPage: BULK
    });
    if (seq !== seqSession) return
    const list = markAt(rowsOf(res));
    session.items = list;
    session.total = totalOf(res) || list.length;
    session.state = 'ready';
    session.at = stamp();
    if (!list.length) {
      clearRecord();
      record.state = 'empty';
      return
    }
    const hit = list.find((row) => safe(row.session_id) === safe(sel.sessionId));
    await selectSession(hit || list[0]);
  } catch (err) {
    if (seq !== seqSession) return
    session.state = 'error';
    session.error = msgOf(err);
  }
}

/* ---------------- 第 2 栏 → 第 3 栏 ---------------- */
async function selectSession(row) {
  if (!row) return
  const nextId = safe(row.session_id);
  const same = nextId === safe(sel.sessionId) && record.state === 'ready';
  sel.sessionId = nextId;
  sel.sessionTitle = safe(row.session_title);
  syncQuery();
  if (same) return
  const seq = ++seqAlloc;
  record.items = [];
  record.total = 0;
  record.page = 1;
  record.error = '';
  record.state = 'loading';
  sel.allocId = '';
  sel.allocNo = '';
  parts.items = [];
  parts.total = 0;
  parts.state = 'idle';
  await fetchRecords(seq);
}

async function fetchRecords(seq) {
  try {
    const res = await callService(SERVICE.alloc, {
      pUserId: me.id,
      pPlanId: sel.planId,
      pSessionId: sel.sessionId,
      page: 1,
      perPage: BULK
    });
    if (seq !== seqAlloc) return
    const list = markAt(rowsOf(res));
    record.items = list;
    record.total = totalOf(res) || list.length;
    record.state = 'ready';
    record.at = stamp();
    if (!list.length) {
      sel.allocId = '';
      sel.allocNo = '';
      parts.items = [];
      parts.total = 0;
      parts.state = 'empty';
      return
    }
    const keep = list.find((row) => safe(row.alloc_id) === safe(sel.allocId));
    const picked = keep || list[0];
    sel.allocId = safe(picked.alloc_id);
    sel.allocNo = safe(picked.apply_no);
    if (record.view === 'part') await loadParts();
  } catch (err) {
    if (seq !== seqAlloc) return
    record.state = 'error';
    record.error = msgOf(err);
  }
}

async function loadRecords() {
  const seq = ++seqAlloc;
  record.error = '';
  try {
    const res = await callService(SERVICE.alloc, {
      pUserId: me.id,
      pPlanId: sel.planId,
      pSessionId: sel.sessionId,
      page: 1,
      perPage: BULK
    });
    if (seq !== seqAlloc) return
    const list = markAt(rowsOf(res));
    record.items = list;
    record.total = totalOf(res) || list.length;
    record.state = 'ready';
    record.at = stamp();
    const keep = list.find((row) => safe(row.alloc_id) === safe(sel.allocId)) || list[0];
    if (keep) {
      sel.allocId = safe(keep.alloc_id);
      sel.allocNo = safe(keep.apply_no);
    }
    if (record.view === 'part') await loadParts();
  } catch (err) {
    if (seq !== seqAlloc) return
    record.state = 'error';
    record.error = msgOf(err);
  }
}

/* ---------------- 按大题 ---------------- */
async function loadParts() {
  if (!sel.allocId) {
    parts.state = 'empty';
    return
  }
  parts.state = 'loading';
  parts.error = '';
  try {
    const res = await callService(SERVICE.part, { pAllocId: sel.allocId });
    const list = rowsOf(res);
    parts.items = list;
    parts.total = totalOf(res) || list.length;
    parts.page = 1;
    parts.state = 'ready';
  } catch (err) {
    parts.state = 'error';
    parts.error = msgOf(err);
  }
}

function switchView(view) {
  if (record.view === view) return
  record.view = view === 'part' ? 'part' : 'alloc';
  record.page = 1;
  syncQuery();
  if (record.view === 'part') loadParts();
}

/* ---------------- 分页 ---------------- */
function turnPlanPage(pageNum) {
  plan.page = Math.max(1, Number(pageNum) || 1);
  const list = planPaged.value;
  if (list.length) selectPlan(list[0]);
}
function turnSessionPage(pageNum) {
  session.page = Math.max(1, Number(pageNum) || 1);
  const list = sessionPaged.value;
  if (list.length) selectSession(list[0]);
}
function turnRecordPage(pageNum) {
  record.page = Math.max(1, Number(pageNum) || 1);
}
function turnPartPage(pageNum) {
  parts.page = Math.max(1, Number(pageNum) || 1);
}
function reloadSessions() {
  return loadSessions(false)
}
function reloadRecords() {
  return loadRecords()
}

/* ---------------- 筛选 ---------------- */
function onKeyword() {
  if (keywordTimer) window.clearTimeout(keywordTimer);
  keywordTimer = window.setTimeout(() => {
    plan.page = 1;
    loadPlans(false);
  }, 300);
}
function clearKeyword() {
  plan.keyword = '';
  onKeyword();
}
function pickChip(chip) {
  if (plan.chip === chip) return
  plan.chip = chip;
  plan.page = 1;
  loadPlans(false);
}
function resetFilter() {
  plan.keyword = '';
  plan.chip = '全部';
  plan.page = 1;
  loadPlans(false);
}

/* ---------------- 键盘 ---------------- */
function onCardKey(event, col, idx) {
  const list = col === 'plan' ? planPaged.value : sessionPaged.value;
  if (!list.length) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const next = event.key === 'ArrowDown' ? Math.min(list.length - 1, idx + 1) : Math.max(0, idx - 1);
    const el = (cardRefs[col] || [])[next];
    if (el && el.focus) el.focus();
    return
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    if (col === 'plan') {
      selectPlan(list[idx]).then(() => nextTick(() => focusColumn()));
    } else {
      selectSession(list[idx]).then(() => nextTick(() => focusRecord()));
    }
  }
}
function focusColumn(col) {
  const el = sessionBody.value;
  if (el && el.focus) el.focus();
}
function focusRecord() {
  const el = document.querySelector('.sud-col-record .sud-trow');
  if (el && el.focus) el.focus();
}
function onRowEnter(row) {
  if (safe(row && row.use_state) === 'live') openStart(row);
}

/* ---------------- 模态：生成 form 只读 ---------------- */
function openFormModal(title, table, id) {
  if (!id) return
  form.title = title;
  form.path = '/app/' + appId + '/dynamic/' + table + '/form';
  form.id = safe(id);
  form.open = true;
}
function openPaperOf(row) {
  if (!row || !row.paper_id) return
  openFormModal('试卷只读详情', TBL_PAPER, row.paper_id);
}
function openSessionOf(row) {
  const id = row && row.session_id ? row.session_id : sel.sessionId;
  if (!id) return
  openFormModal('场次只读详情', TBL_SESSION, id);
}
function openApplyOf(row) {
  if (!row || !row.alloc_id) return
  openFormModal('本人报名单', TBL_APPLY, row.alloc_id);
}

/* ---------------- 开考：确认 → registry 探测 → 跳转 ---------------- */
function openStart(row) {
  if (!row || safe(row.use_state) !== 'live' || starting.value) return
  confirm.row = row;
  confirm.open = true;
}
function closeConfirm() {
  if (starting.value) return
  confirm.open = false;
  confirm.row = {};
}
async function doStart() {
  const row = confirm.row;
  if (!row) return
  starting.value = true;
  try {
    let published = false;
    try {
      const res = await request({
        url: '/api/lowcode/page/registry?route=' + encodeURIComponent(ROUTE_DAJUAN),
        method: 'get'
      });
      const data = payloadOf(res);
      published = !!(res && res.code === 200 && data && (data.route || data.remoteUrl || data.currentVersion));
    } catch (err) {
      published = false;
    }
    if (!published) {
      ElMessage.closeAll();
      ElMessage.warning('答题页还没上线');
      return
    }
    const query =
      '?allocId=' + encodeURIComponent(safe(row.alloc_id)) +
      '&allocSource=apply' +
      '&planId=' + encodeURIComponent(safe(sel.planId)) +
      '&sessionId=' + encodeURIComponent(safe(sel.sessionId)) +
      '&paperId=' + encodeURIComponent(safe(row.paper_id)) +
      '&from=sygzt';
    location.href = '/app/' + appId + ROUTE_DAJUAN + query;
  } finally {
    starting.value = false;
    confirm.open = false;
    confirm.row = {};
  }
}

function goMyPlan() {
  location.href = '/app/' + appId + ROUTE_MY_PLAN;
}
function goMySignup() {
  location.href = '/app/' + appId + ROUTE_MY_PLAN;
}
function goProgress(row) {
  goProgressOf(row && row.alloc_id);
}
function goProgressOf(allocId) {
  const base = '/app/' + appId + '/dynamic/lc_shijuan_safe_exam/zyfp-sygk';
  const query = allocId ? '?allocId=' + encodeURIComponent(safe(allocId)) + '&from=sygzt' : '';
  const url = new URL(base + query, location.origin);
  location.href = url.toString();
}

/* ---------------- URL query ---------------- */
function readQuery() {
  const q = new URLSearchParams(location.search || '');
  return {
    planId: q.get('pPlanId') || q.get('planId') || '',
    sessionId: q.get('pSessionId') || q.get('sessionId') || '',
    view: q.get('view') === 'part' ? 'part' : 'alloc'
  }
}
function syncQuery() {
  const url = new URL(location.href);
  const setOrDrop = (key, value) => {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  };
  setOrDrop('pPlanId', sel.planId);
  setOrDrop('pSessionId', sel.sessionId);
  setOrDrop('view', record.view === 'part' ? 'part' : '');
  window.history.replaceState({}, '', url.toString());
}

function clearRecord() {
  record.items = [];
  record.total = 0;
  record.page = 1;
  record.state = 'idle';
  record.error = '';
  sel.allocId = '';
  sel.allocNo = '';
  parts.items = [];
  parts.total = 0;
  parts.state = 'idle';
  parts.error = '';
}
function clearDownstream() {
  session.items = [];
  session.total = 0;
  session.page = 1;
  session.state = 'empty';
  session.error = '';
  sel.sessionId = '';
  sel.sessionTitle = '';
  cardRefs.session = [];
  clearRecord();
}

/* ---------------- 刷新：手动 + 60s 自刷 ---------------- */
async function refreshAll(manual) {
  if (busy.value) return
  busy.value = true;
  try {
    await Promise.all([loadMetrics(), loadPlans(true)]);
  } finally {
    busy.value = false;
  }
  if (manual) {
    if (metrics.state === 'error') ElMessage.warning('指标刷新失败，保留上次数值');
    else ElMessage.success('已刷新');
  }
}

function seedSelection() {
  const q = readQuery();
  record.view = q.view;
  if (q.planId) sel.planId = q.planId;
  if (q.sessionId) sel.sessionId = q.sessionId;
}

onMounted(async () => {
  seedSelection();
  tickTimer = window.setInterval(() => {
    nowTick.value = Date.now();
  }, 1000);
  autoTimer = window.setInterval(() => {
    if (!confirm.open && !busy.value) refreshAll(false);
  }, 60000);
  await loadMe();
  await loadMetrics();
  await loadPlans(true);
});

onBeforeUnmount(() => {
  if (tickTimer) window.clearInterval(tickTimer);
  if (autoTimer) window.clearInterval(autoTimer);
  if (keywordTimer) window.clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[18] || (_cache[18] = createElementVNode("span", {
          class: "sud-stamp",
          "aria-hidden": "true"
        }, "使用台", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[14] || (_cache[14] = createElementVNode("h1", { class: "sud-title" }, "资源使用工作台", -1)),
          createElementVNode("p", _hoisted_5, [
            createElementVNode("span", _hoisted_6, toDisplayString(me.name || '—'), 1),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "sud-sep" }, "·", -1)),
            createElementVNode("span", null, toDisplayString(me.dept || '未设部门'), 1),
            _cache[13] || (_cache[13] = createElementVNode("span", { class: "sud-sep" }, "·", -1)),
            createElementVNode("span", null, toDisplayString(sel.workName || '未设工种'), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("span", _hoisted_8, [
            _cache[15] || (_cache[15] = createElementVNode("i", null, "报名", -1)),
            createElementVNode("b", null, toDisplayString(metrics.apply_cnt), 1)
          ]),
          createElementVNode("span", _hoisted_9, [
            _cache[16] || (_cache[16] = createElementVNode("i", null, "计划", -1)),
            createElementVNode("b", null, toDisplayString(metrics.plan_cnt), 1)
          ]),
          createElementVNode("span", _hoisted_10, [
            _cache[17] || (_cache[17] = createElementVNode("i", null, "场次", -1)),
            createElementVNode("b", null, toDisplayString(metrics.session_cnt), 1)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_11, [
        createElementVNode("span", {
          class: normalizeClass(["sud-livepill", liveTone.value]),
          title: liveTitle.value
        }, [
          _cache[19] || (_cache[19] = createElementVNode("span", {
            class: "sud-live-dot",
            "aria-hidden": "true"
          }, null, -1)),
          createTextVNode(" 可开考 " + toDisplayString(metrics.live_cnt), 1)
        ], 10, _hoisted_12),
        createElementVNode("span", {
          class: "sud-next",
          title: '最近开考：' + (fmtClock(metrics.next_exam_at) || '无')
        }, " 下一场 " + toDisplayString(fmtClock(metrics.next_exam_at) || '—'), 9, _hoisted_13),
        createElementVNode("button", {
          class: "sud-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: _cache[0] || (_cache[0] = $event => (refreshAll(true)))
        }, [
          _cache[20] || (_cache[20] = createElementVNode("svg", {
            class: "sud-ico",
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
          class: "sud-btn is-ghost",
          type: "button",
          onClick: goMyPlan
        }, "我的报名")
      ])
    ]),
    createElementVNode("div", {
      class: normalizeClass(["sud-band", { 'is-open': bandOpen.value }]),
      role: "note",
      onClick: _cache[1] || (_cache[1] = $event => (bandOpen.value = !bandOpen.value))
    }, [
      createElementVNode("span", _hoisted_15, " 按报名归属 · " + toDisplayString(metrics.apply_cnt) + " 行 / " + toDisplayString(metrics.plan_cnt) + " 计划 / " + toDisplayString(metrics.session_cnt) + " 场次 · 更新至 " + toDisplayString(fmtClock(metrics.refresh_at) || '—'), 1),
      (stale.value)
        ? (openBlock(), createElementBlock("span", _hoisted_16, "数据可能过期"))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_17, toDisplayString(bandOpen.value ? '收起' : '降级说明'), 1),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("p", _hoisted_18, " 分配表（O13）本应用未生成：第 3 栏取本人「已通过」报名行，allocId＝报名 id、allocSource＝apply； 「按大题」取计划绑定试卷的大题骨架，已答 / 进度 / 正确率待答卷与成绩模型上线后回填。 "))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("main", _hoisted_19, [
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            _cache[21] || (_cache[21] = createElementVNode("h2", { class: "sud-ch-title" }, "考试计划", -1)),
            createElementVNode("span", _hoisted_23, toDisplayString(plan.total) + " 个", 1)
          ]),
          createElementVNode("label", _hoisted_24, [
            _cache[22] || (_cache[22] = createElementVNode("svg", {
              class: "sud-ico is-search",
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
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((plan.keyword) = $event)),
              class: "sud-input",
              type: "search",
              placeholder: "计划名称 / 编号",
              "aria-label": "按计划名称或编号筛选",
              onInput: onKeyword
            }, null, 544), [
              [vModelText, plan.keyword]
            ]),
            (plan.keyword)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "sud-input-clear",
                  type: "button",
                  title: "清空关键词",
                  onClick: clearKeyword
                }, "×"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_25, [
            (openBlock(), createElementBlock(Fragment, null, renderList(CHIPS, (chip) => {
              return createElementVNode("button", {
                key: chip,
                class: normalizeClass(["sud-chip", { 'is-on': plan.chip === chip }]),
                type: "button",
                onClick: $event => (pickChip(chip))
              }, toDisplayString(chip), 11, _hoisted_26)
            }), 64))
          ])
        ]),
        createElementVNode("div", {
          ref_key: "planBody",
          ref: planBody,
          class: "sud-colbody",
          tabindex: "0",
          "aria-label": "计划卡列表，可用上下键切换"
        }, [
          (plan.state === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(4, (n) => {
                return createElementVNode("div", {
                  key: 'ps' + n,
                  class: "sud-sk sud-sk-plan"
                }, [...(_cache[23] || (_cache[23] = [
                  createElementVNode("span", { class: "sud-sk-line is-w40" }, null, -1),
                  createElementVNode("span", { class: "sud-sk-line is-w90" }, null, -1),
                  createElementVNode("span", { class: "sud-sk-line is-w60" }, null, -1)
                ]))])
              }), 64))
            : (plan.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_27, [
                  _cache[24] || (_cache[24] = createElementVNode("p", { class: "sud-state-t" }, "计划取数失败", -1)),
                  createElementVNode("p", _hoisted_28, toDisplayString(plan.error), 1),
                  createElementVNode("button", {
                    class: "sud-btn is-primary is-mini",
                    type: "button",
                    onClick: _cache[3] || (_cache[3] = $event => (loadPlans(false)))
                  }, "重试")
                ]))
              : (!plan.items.length)
                ? (openBlock(), createElementBlock("div", _hoisted_29, [
                    createElementVNode("p", _hoisted_30, toDisplayString(filtered.value ? '没有命中筛选条件的计划' : '你还没有可用的考试计划'), 1),
                    createElementVNode("p", _hoisted_31, toDisplayString(filtered.value ? '换个关键词或切回「全部」再看看。' : '报名通过后，计划会出现在这里。'), 1),
                    (filtered.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "sud-btn is-primary is-mini",
                          type: "button",
                          onClick: resetFilter
                        }, "清除筛选"))
                      : (openBlock(), createElementBlock("button", {
                          key: 1,
                          class: "sud-btn is-primary is-mini",
                          type: "button",
                          onClick: goMyPlan
                        }, "去报名"))
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_32, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(planPaged.value, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.plan_id,
                        class: "sud-card-li"
                      }, [
                        createElementVNode("div", {
                          class: normalizeClass(["sud-card sud-card-plan", { 'is-active': isPlan(row) }]),
                          role: "option",
                          "aria-selected": isPlan(row) ? 'true' : 'false',
                          tabindex: "0",
                          ref_for: true,
                          ref: (el) => setCardRef('plan', idx, el),
                          onClick: $event => (selectPlan(row)),
                          onKeydown: $event => (onCardKey($event, 'plan', idx))
                        }, [
                          _cache[28] || (_cache[28] = createElementVNode("span", {
                            class: "sud-edge",
                            "aria-hidden": "true"
                          }, null, -1)),
                          createElementVNode("div", _hoisted_34, [
                            createElementVNode("div", _hoisted_35, [
                              createElementVNode("span", _hoisted_36, toDisplayString(row.plan_no || '未编号'), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["sud-tag", planTone(row)])
                              }, toDisplayString(row.state_name || '未标注'), 3)
                            ]),
                            createElementVNode("p", {
                              class: "sud-card-t",
                              title: row.plan_title
                            }, toDisplayString(row.plan_title || '未命名计划'), 9, _hoisted_37),
                            createElementVNode("div", _hoisted_38, [
                              createElementVNode("span", _hoisted_39, toDisplayString(row.work_name || '未设工种'), 1),
                              _cache[25] || (_cache[25] = createElementVNode("span", { class: "sud-sep" }, "·", -1)),
                              createElementVNode("span", _hoisted_40, toDisplayString(fmtRange(row.exam_start, row.exam_end)), 1)
                            ])
                          ]),
                          createElementVNode("div", _hoisted_41, [
                            createElementVNode("span", _hoisted_42, toDisplayString(row.session_cnt), 1),
                            _cache[26] || (_cache[26] = createElementVNode("span", { class: "sud-side-cap" }, "场次", -1)),
                            createElementVNode("span", _hoisted_43, toDisplayString(row.apply_cnt), 1),
                            _cache[27] || (_cache[27] = createElementVNode("span", { class: "sud-side-cap" }, "报考", -1))
                          ])
                        ], 42, _hoisted_33)
                      ]))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_44, [
          createElementVNode("span", _hoisted_45, "共 " + toDisplayString(plan.total) + " 个", 1),
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: plan.total,
            "page-size": PAGE.plan,
            "pager-count": 5,
            "current-page": plan.page,
            disabled: plan.state !== 'ready',
            onCurrentChange: turnPlanPage
          }, null, 8, ["total", "page-size", "current-page", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_46, [
        createElementVNode("div", _hoisted_47, [
          createElementVNode("div", _hoisted_48, [
            _cache[29] || (_cache[29] = createElementVNode("h2", { class: "sud-ch-title" }, "考试场次", -1)),
            createElementVNode("span", _hoisted_49, toDisplayString(session.total) + " 场", 1),
            createElementVNode("button", {
              class: "sud-mini is-link",
              type: "button",
              disabled: !sel.sessionId,
              onClick: _cache[4] || (_cache[4] = $event => (openSessionOf(selectedSession.value)))
            }, "看场次", 8, _hoisted_50)
          ]),
          createElementVNode("p", {
            class: "sud-ch-sub",
            title: sel.planTitle
          }, toDisplayString(sel.planTitle || '未选计划'), 9, _hoisted_51)
        ]),
        createElementVNode("div", {
          ref_key: "sessionBody",
          ref: sessionBody,
          class: "sud-colbody",
          tabindex: "0",
          "aria-label": "场次卡列表，可用上下键切换"
        }, [
          (session.state === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: 'ss' + n,
                  class: "sud-sk sud-sk-session"
                }, [...(_cache[30] || (_cache[30] = [
                  createElementVNode("span", { class: "sud-sk-line is-w50" }, null, -1),
                  createElementVNode("span", { class: "sud-sk-line is-w80" }, null, -1),
                  createElementVNode("span", { class: "sud-sk-line is-w40" }, null, -1)
                ]))])
              }), 64))
            : (session.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_52, [
                  _cache[31] || (_cache[31] = createElementVNode("p", { class: "sud-state-t" }, "场次取数失败", -1)),
                  createElementVNode("p", _hoisted_53, toDisplayString(session.error), 1),
                  createElementVNode("button", {
                    class: "sud-btn is-primary is-mini",
                    type: "button",
                    onClick: reloadSessions
                  }, "重试")
                ]))
              : (!session.items.length)
                ? (openBlock(), createElementBlock("div", _hoisted_54, [
                    createElementVNode("p", _hoisted_55, toDisplayString(sel.planId ? '该计划还没排场次' : '先选一个考试计划'), 1),
                    _cache[32] || (_cache[32] = createElementVNode("p", { class: "sud-state-d" }, "场次由管理员在「考场编排」里排定。", -1)),
                    (sel.planId)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "sud-btn is-primary is-mini",
                          type: "button",
                          onClick: reloadSessions
                        }, "刷新"))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_56, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(sessionPaged.value, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.session_id,
                        class: "sud-card-li"
                      }, [
                        createElementVNode("div", {
                          class: normalizeClass(["sud-card sud-card-session", { 'is-active': isSession(row) }]),
                          role: "option",
                          "aria-selected": isSession(row) ? 'true' : 'false',
                          tabindex: "0",
                          ref_for: true,
                          ref: (el) => setCardRef('session', idx, el),
                          onClick: $event => (selectSession(row)),
                          onKeydown: $event => (onCardKey($event, 'session', idx))
                        }, [
                          _cache[35] || (_cache[35] = createElementVNode("span", {
                            class: "sud-edge",
                            "aria-hidden": "true"
                          }, null, -1)),
                          createElementVNode("div", _hoisted_58, [
                            createElementVNode("div", _hoisted_59, [
                              createElementVNode("span", _hoisted_60, toDisplayString(row.session_title || '未命名场次'), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["sud-tag", srcTone(row.src_flag)])
                              }, toDisplayString(srcText(row.src_flag)), 3)
                            ]),
                            createElementVNode("div", _hoisted_61, [
                              createElementVNode("span", _hoisted_62, toDisplayString(fmtDay(row.start_time)), 1),
                              createElementVNode("span", _hoisted_63, toDisplayString(fmtClock(row.start_time)) + " → " + toDisplayString(fmtClock(row.end_time)), 1)
                            ]),
                            createElementVNode("div", _hoisted_64, [
                              createElementVNode("span", null, toDisplayString(row.room_name || '未排考场'), 1),
                              _cache[33] || (_cache[33] = createElementVNode("span", { class: "sud-sep" }, "·", -1)),
                              createElementVNode("span", null, "容量 " + toDisplayString(row.capacity), 1),
                              _cache[34] || (_cache[34] = createElementVNode("span", { class: "sud-sep" }, "·", -1)),
                              createElementVNode("span", null, "本场记录 " + toDisplayString(row.my_record_cnt), 1)
                            ])
                          ])
                        ], 42, _hoisted_57)
                      ]))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_65, [
          createElementVNode("span", _hoisted_66, "共 " + toDisplayString(session.total) + " 场", 1),
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: session.total,
            "page-size": PAGE.session,
            "pager-count": 5,
            "current-page": session.page,
            disabled: session.state !== 'ready',
            onCurrentChange: turnSessionPage
          }, null, 8, ["total", "page-size", "current-page", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_67, [
        createElementVNode("div", _hoisted_68, [
          createElementVNode("div", _hoisted_69, [
            createElementVNode("h2", _hoisted_70, toDisplayString(recordTitle.value), 1),
            createElementVNode("span", _hoisted_71, toDisplayString(record.view === 'alloc' ? record.total : parts.total) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_72, [
            createElementVNode("button", {
              class: normalizeClass(["sud-viewtab", { 'is-on': record.view === 'alloc' }]),
              type: "button",
              role: "tab",
              "aria-selected": record.view === 'alloc' ? 'true' : 'false',
              onClick: _cache[5] || (_cache[5] = $event => (switchView('alloc')))
            }, "按记录", 10, _hoisted_73),
            createElementVNode("button", {
              class: normalizeClass(["sud-viewtab", { 'is-on': record.view === 'part' }]),
              type: "button",
              role: "tab",
              "aria-selected": record.view === 'part' ? 'true' : 'false',
              onClick: _cache[6] || (_cache[6] = $event => (switchView('part')))
            }, "按大题", 10, _hoisted_74),
            createElementVNode("span", {
              class: "sud-viewsub",
              title: '当前记录号 ' + (sel.allocNo || '—')
            }, "记录号 " + toDisplayString(sel.allocNo || '—'), 9, _hoisted_75)
          ])
        ]),
        createElementVNode("div", _hoisted_76, [
          (record.view === 'alloc')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                (record.state === 'loading')
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(4, (n) => {
                      return createElementVNode("div", {
                        key: 'as' + n,
                        class: "sud-sk sud-sk-row"
                      }, [...(_cache[36] || (_cache[36] = [
                        createElementVNode("span", { class: "sud-sk-line is-w60" }, null, -1),
                        createElementVNode("span", { class: "sud-sk-line is-w30" }, null, -1)
                      ]))])
                    }), 64))
                  : (record.state === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_77, [
                        _cache[37] || (_cache[37] = createElementVNode("p", { class: "sud-state-t" }, "记录取数失败", -1)),
                        createElementVNode("p", _hoisted_78, toDisplayString(record.error), 1),
                        createElementVNode("button", {
                          class: "sud-btn is-primary is-mini",
                          type: "button",
                          onClick: reloadRecords
                        }, "重试")
                      ]))
                    : (!record.items.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_79, [
                          createElementVNode("p", _hoisted_80, toDisplayString(sel.sessionId ? '该场次没有你的记录' : '先选一个考试场次'), 1),
                          _cache[38] || (_cache[38] = createElementVNode("p", { class: "sud-state-d" }, "只显示本人「已通过」的报名记录。", -1)),
                          createElementVNode("button", {
                            class: "sud-btn is-primary is-mini",
                            type: "button",
                            onClick: goMySignup
                          }, "去我的报名")
                        ]))
                      : (openBlock(), createElementBlock("table", _hoisted_81, [
                          _cache[39] || (_cache[39] = createElementVNode("thead", null, [
                            createElementVNode("tr", null, [
                              createElementVNode("th", { class: "is-c-no" }, "记录号"),
                              createElementVNode("th", { class: "is-c-win" }, "场次起止"),
                              createElementVNode("th", { class: "is-c-paper" }, "试卷"),
                              createElementVNode("th", { class: "is-c-state" }, "状态"),
                              createElementVNode("th", { class: "is-c-min" }, "剩余"),
                              createElementVNode("th", { class: "is-c-act" }, "操作")
                            ])
                          ], -1)),
                          createElementVNode("tbody", null, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(allocPaged.value, (row) => {
                              return (openBlock(), createElementBlock("tr", {
                                key: row.alloc_id,
                                class: normalizeClass(["sud-trow", ['is-' + row.use_state, { 'is-active': isAlloc(row) }]]),
                                tabindex: "0",
                                onKeydown: withKeys(withModifiers($event => (onRowEnter(row)), ["prevent"]), ["enter"])
                              }, [
                                createElementVNode("td", _hoisted_83, [
                                  createElementVNode("button", {
                                    class: "sud-link",
                                    type: "button",
                                    title: '查看报名单 ' + (row.apply_no || ''),
                                    onClick: $event => (openApplyOf(row))
                                  }, toDisplayString(row.apply_no || '—'), 9, _hoisted_84)
                                ]),
                                createElementVNode("td", _hoisted_85, [
                                  createElementVNode("span", _hoisted_86, toDisplayString(fmtDay(row.session_start)) + " " + toDisplayString(fmtClock(row.session_start)), 1),
                                  createElementVNode("button", {
                                    class: "sud-link is-tiny",
                                    type: "button",
                                    onClick: _cache[7] || (_cache[7] = $event => (openSessionOf(currentSession.value)))
                                  }, "看场次")
                                ]),
                                createElementVNode("td", _hoisted_87, [
                                  createElementVNode("button", {
                                    class: "sud-link is-ellipsis",
                                    type: "button",
                                    disabled: !row.paper_id,
                                    title: row.paper_title || '试卷未绑定',
                                    onClick: $event => (openPaperOf(row))
                                  }, toDisplayString(row.paper_title || '试卷未绑定'), 9, _hoisted_88)
                                ]),
                                createElementVNode("td", _hoisted_89, [
                                  createElementVNode("span", {
                                    class: normalizeClass(["sud-tag", 'is-' + row.use_state])
                                  }, toDisplayString(useStateText(row)), 3)
                                ]),
                                createElementVNode("td", _hoisted_90, [
                                  createElementVNode("span", _hoisted_91, toDisplayString(minCaption(row)), 1),
                                  createElementVNode("span", {
                                    class: normalizeClass(["sud-min", ['is-' + row.use_state, minTone(row)]])
                                  }, toDisplayString(minValue(row)), 3)
                                ]),
                                createElementVNode("td", _hoisted_92, [
                                  createElementVNode("div", _hoisted_93, [
                                    createElementVNode("button", {
                                      class: "sud-mini is-primary",
                                      type: "button",
                                      disabled: row.use_state !== 'live' || starting.value,
                                      title: startHint(row),
                                      onClick: $event => (openStart(row))
                                    }, "开始作答", 8, _hoisted_94),
                                    createElementVNode("button", {
                                      class: "sud-mini",
                                      type: "button",
                                      onClick: $event => (goProgress(row))
                                    }, "看进度", 8, _hoisted_95)
                                  ])
                                ])
                              ], 42, _hoisted_82))
                            }), 128))
                          ])
                        ]))
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (parts.state === 'loading')
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(3, (n) => {
                      return createElementVNode("div", {
                        key: 'pt' + n,
                        class: "sud-sk sud-sk-row"
                      }, [...(_cache[40] || (_cache[40] = [
                        createElementVNode("span", { class: "sud-sk-line is-w50" }, null, -1),
                        createElementVNode("span", { class: "sud-sk-line is-w20" }, null, -1)
                      ]))])
                    }), 64))
                  : (parts.state === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_96, [
                        _cache[41] || (_cache[41] = createElementVNode("p", { class: "sud-state-t" }, "大题取数失败", -1)),
                        createElementVNode("p", _hoisted_97, toDisplayString(parts.error), 1),
                        createElementVNode("button", {
                          class: "sud-btn is-primary is-mini",
                          type: "button",
                          onClick: loadParts
                        }, "重试")
                      ]))
                    : (!parts.items.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_98, [
                          _cache[42] || (_cache[42] = createElementVNode("p", { class: "sud-state-t" }, "这张试卷还没有大题", -1)),
                          _cache[43] || (_cache[43] = createElementVNode("p", { class: "sud-state-d" }, "按大题口径＝本行试卷的大题骨架，分配表未建模。", -1)),
                          createElementVNode("button", {
                            class: "sud-btn is-primary is-mini",
                            type: "button",
                            onClick: loadParts
                          }, "刷新")
                        ]))
                      : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                          createElementVNode("table", _hoisted_99, [
                            _cache[47] || (_cache[47] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", { class: "is-c-partno" }, "序号"),
                                createElementVNode("th", { class: "is-c-part" }, "大题"),
                                createElementVNode("th", { class: "is-c-qc" }, "题量"),
                                createElementVNode("th", { class: "is-c-sc" }, "分值"),
                                createElementVNode("th", { class: "is-c-min" }, "已答"),
                                createElementVNode("th", { class: "is-c-min" }, "进度"),
                                createElementVNode("th", { class: "is-c-min" }, "正确率"),
                                createElementVNode("th", { class: "is-c-act" }, "操作")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(partPaged.value, (row) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: row.part_id,
                                  class: "sud-trow is-part"
                                }, [
                                  createElementVNode("td", _hoisted_100, toDisplayString(row.part_no), 1),
                                  createElementVNode("td", {
                                    class: "is-c-part",
                                    title: row.part_title
                                  }, toDisplayString(row.part_title), 9, _hoisted_101),
                                  createElementVNode("td", _hoisted_102, toDisplayString(row.question_count), 1),
                                  createElementVNode("td", _hoisted_103, toDisplayString(row.part_score), 1),
                                  _cache[44] || (_cache[44] = createElementVNode("td", {
                                    class: "is-c-min",
                                    title: "答卷模型未上线"
                                  }, "—", -1)),
                                  _cache[45] || (_cache[45] = createElementVNode("td", {
                                    class: "is-c-min",
                                    title: "答卷模型未上线"
                                  }, "—", -1)),
                                  _cache[46] || (_cache[46] = createElementVNode("td", {
                                    class: "is-c-min",
                                    title: "成绩模型未上线"
                                  }, "—", -1)),
                                  createElementVNode("td", _hoisted_104, [
                                    createElementVNode("button", {
                                      class: "sud-mini",
                                      type: "button",
                                      onClick: _cache[8] || (_cache[8] = $event => (goProgressOf(sel.allocId)))
                                    }, "看进度")
                                  ])
                                ]))
                              }), 128))
                            ])
                          ]),
                          _cache[48] || (_cache[48] = createElementVNode("p", { class: "sud-tbl-note" }, " 按大题口径：子分配记录＝试卷大题（分配表未建模）；已答 / 进度 / 正确率待答卷与成绩模型上线后回填。 ", -1))
                        ], 64))
              ], 64))
        ]),
        createElementVNode("div", _hoisted_105, [
          createElementVNode("span", _hoisted_106, toDisplayString(record.view === 'alloc' ? '按报名 · 共 ' + record.total + ' 条' : '共 ' + parts.total + ' 个大题'), 1),
          (record.view === 'alloc')
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                small: "",
                background: "",
                layout: "prev, pager, next",
                total: record.total,
                "page-size": PAGE.alloc,
                "pager-count": 5,
                "current-page": record.page,
                disabled: record.state !== 'ready',
                onCurrentChange: turnRecordPage
              }, null, 8, ["total", "page-size", "current-page", "disabled"]))
            : (openBlock(), createBlock(_component_el_pagination, {
                key: 1,
                small: "",
                background: "",
                layout: "prev, pager, next",
                total: parts.total,
                "page-size": PAGE.alloc,
                "pager-count": 5,
                "current-page": parts.page,
                disabled: parts.state !== 'ready',
                onCurrentChange: turnPartPage
              }, null, 8, ["total", "page-size", "current-page", "disabled"]))
        ])
      ])
    ]),
    (confirm.open)
      ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "sud-mask",
          onClick: withModifiers(closeConfirm, ["self"])
        }, [
          createElementVNode("div", _hoisted_107, [
            _cache[53] || (_cache[53] = createElementVNode("h3", {
              id: "sud-confirm-t",
              class: "sud-confirm-t"
            }, "开始作答确认", -1)),
            createElementVNode("dl", _hoisted_108, [
              createElementVNode("div", _hoisted_109, [
                _cache[49] || (_cache[49] = createElementVNode("dt", null, "记录号", -1)),
                createElementVNode("dd", null, toDisplayString(confirm.row.apply_no || '—'), 1)
              ]),
              createElementVNode("div", _hoisted_110, [
                _cache[50] || (_cache[50] = createElementVNode("dt", null, "试卷", -1)),
                createElementVNode("dd", {
                  title: confirm.row.paper_title
                }, toDisplayString(confirm.row.paper_title || '试卷未绑定'), 9, _hoisted_111)
              ]),
              createElementVNode("div", _hoisted_112, [
                _cache[51] || (_cache[51] = createElementVNode("dt", null, "场次", -1)),
                createElementVNode("dd", null, toDisplayString(fmtRange(confirm.row.session_start, confirm.row.session_end)), 1)
              ]),
              createElementVNode("div", _hoisted_113, [
                _cache[52] || (_cache[52] = createElementVNode("dt", null, "剩余", -1)),
                createElementVNode("dd", _hoisted_114, toDisplayString(minutesText(confirm.row)), 1)
              ])
            ]),
            _cache[54] || (_cache[54] = createElementVNode("p", { class: "sud-confirm-tip" }, "进入答题页后开始计时；本页只做资格校验，不改报名与分配数据。", -1)),
            createElementVNode("div", _hoisted_115, [
              createElementVNode("button", {
                class: "sud-btn is-ghost",
                type: "button",
                disabled: starting.value,
                onClick: closeConfirm
              }, "取消", 8, _hoisted_116),
              createElementVNode("button", {
                class: "sud-btn is-primary",
                type: "button",
                disabled: starting.value,
                onClick: doStart
              }, toDisplayString(starting.value ? '校验中' : '进入答题'), 9, _hoisted_117)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createVNode(_component_el_dialog, {
      modelValue: form.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.open) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      class: "sud-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_118, [
          (form.open && form.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: form.path,
                mode: "view",
                id: form.id,
                onSuccess: _cache[9] || (_cache[9] = $event => (form.open = false)),
                onSwitchMode: _cache[10] || (_cache[10] = $event => (form.open = false))
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-511bf0fc"]]);

export { Page, Page as default };
