const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createCommentVNode, normalizeStyle, Fragment, renderList, createStaticVNode, createTextVNode, createBlock, createVNode, withCtx  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ddp",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "ddp-head" };
const _hoisted_3 = { class: "ddp-head-id" };
const _hoisted_4 = { class: "ddp-head-text" };
const _hoisted_5 = { class: "ddp-sub" };
const _hoisted_6 = { class: "ddp-paper" };
const _hoisted_7 = {
  key: 0,
  class: "ddp-dot"
};
const _hoisted_8 = { key: 1 };
const _hoisted_9 = { class: "ddp-head-side" };
const _hoisted_10 = { class: "ddp-clock-num" };
const _hoisted_11 = { class: "ddp-clock-note" };
const _hoisted_12 = ["title"];
const _hoisted_13 = ["disabled"];
const _hoisted_14 = {
  class: "ddp-band",
  role: "note"
};
const _hoisted_15 = { class: "ddp-band-main" };
const _hoisted_16 = { class: "ddp-band-strong" };
const _hoisted_17 = {
  class: "ddp-bar",
  "aria-hidden": "true"
};
const _hoisted_18 = { class: "ddp-band-pct" };
const _hoisted_19 = { class: "ddp-band-side" };
const _hoisted_20 = { key: 0 };
const _hoisted_21 = { key: 1 };
const _hoisted_22 = ["disabled"];
const _hoisted_23 = {
  key: 0,
  class: "ddp-body ddp-state-wrap",
  "aria-busy": "true"
};
const _hoisted_24 = {
  key: 1,
  class: "ddp-body ddp-state-wrap"
};
const _hoisted_25 = { class: "ddp-state is-error" };
const _hoisted_26 = { class: "ddp-state-d" };
const _hoisted_27 = {
  key: 2,
  class: "ddp-body ddp-state-wrap"
};
const _hoisted_28 = { class: "ddp-state is-empty" };
const _hoisted_29 = { class: "ddp-state-t" };
const _hoisted_30 = { class: "ddp-state-d" };
const _hoisted_31 = {
  key: 0,
  class: "ddp-steps",
  "aria-label": "按大题分步"
};
const _hoisted_32 = ["aria-current", "onClick"];
const _hoisted_33 = { class: "ddp-step-no" };
const _hoisted_34 = { class: "ddp-step-main" };
const _hoisted_35 = { class: "ddp-step-title" };
const _hoisted_36 = { class: "ddp-step-sub" };
const _hoisted_37 = {
  key: 1,
  class: "ddp-body"
};
const _hoisted_38 = { class: "ddp-part" };
const _hoisted_39 = { class: "ddp-part-head" };
const _hoisted_40 = { class: "ddp-part-title" };
const _hoisted_41 = { class: "ddp-part-meta" };
const _hoisted_42 = { key: 0 };
const _hoisted_43 = {
  key: 0,
  class: "ddp-part-guide"
};
const _hoisted_44 = {
  class: "ddp-qnav",
  role: "navigation",
  "aria-label": "题号导航"
};
const _hoisted_45 = { class: "ddp-qnav-chips" };
const _hoisted_46 = ["title", "onClick"];
const _hoisted_47 = {
  key: 0,
  class: "ddp-chip-mark",
  "aria-hidden": "true"
};
const _hoisted_48 = { class: "ddp-q-head" };
const _hoisted_49 = { class: "ddp-q-no" };
const _hoisted_50 = { class: "ddp-q-type" };
const _hoisted_51 = { class: "ddp-q-score" };
const _hoisted_52 = { class: "ddp-q-title" };
const _hoisted_53 = {
  key: 0,
  class: "ddp-opts"
};
const _hoisted_54 = ["onClick"];
const _hoisted_55 = { class: "ddp-opt-key" };
const _hoisted_56 = { class: "ddp-opt-text" };
const _hoisted_57 = {
  class: "ddp-opt-check",
  "aria-hidden": "true"
};
const _hoisted_58 = {
  key: 0,
  class: "ddp-opt-empty"
};
const _hoisted_59 = { class: "ddp-hint" };
const _hoisted_60 = {
  key: 1,
  class: "ddp-judge"
};
const _hoisted_61 = ["onClick"];
const _hoisted_62 = {
  class: "ddp-judge-glyph",
  "aria-hidden": "true"
};
const _hoisted_63 = {
  key: 2,
  class: "ddp-short"
};
const _hoisted_64 = ["value"];
const _hoisted_65 = { class: "ddp-short-meta" };
const _hoisted_66 = { class: "ddp-q-foot" };
const _hoisted_67 = { class: "ddp-q-pos" };
const _hoisted_68 = {
  key: 1,
  class: "ddp-state is-empty"
};
const _hoisted_69 = {
  key: 2,
  class: "ddp-body"
};
const _hoisted_70 = { class: "ddp-receipt" };
const _hoisted_71 = { class: "ddp-receipt-head" };
const _hoisted_72 = { class: "ddp-receipt-sub" };
const _hoisted_73 = { class: "ddp-kpis" };
const _hoisted_74 = { class: "ddp-kpi is-score" };
const _hoisted_75 = { class: "ddp-kpi-num" };
const _hoisted_76 = { class: "ddp-kpi-note" };
const _hoisted_77 = { class: "ddp-kpi is-use" };
const _hoisted_78 = { class: "ddp-kpi-num" };
const _hoisted_79 = { class: "ddp-kpi-note" };
const _hoisted_80 = { class: "ddp-kpi is-obj" };
const _hoisted_81 = { class: "ddp-kpi-num" };
const _hoisted_82 = { class: "ddp-kpi-num" };
const _hoisted_83 = { class: "ddp-kpi-note" };
const _hoisted_84 = { class: "ddp-receipt-rows" };
const _hoisted_85 = { class: "ddp-receipt-row" };
const _hoisted_86 = { class: "ddp-receipt-row" };
const _hoisted_87 = { class: "ddp-receipt-row" };
const _hoisted_88 = { class: "ddp-receipt-row" };
const _hoisted_89 = {
  key: 3,
  class: "ddp-body"
};
const _hoisted_90 = { class: "ddp-review" };
const _hoisted_91 = { class: "ddp-review-head" };
const _hoisted_92 = { class: "ddp-review-title" };
const _hoisted_93 = { class: "ddp-review-sub" };
const _hoisted_94 = { class: "ddp-review-rows" };
const _hoisted_95 = { class: "ddp-receipt-row" };
const _hoisted_96 = { class: "ddp-receipt-row" };
const _hoisted_97 = { class: "ddp-receipt-row" };
const _hoisted_98 = { class: "ddp-receipt-row" };
const _hoisted_99 = {
  key: 0,
  class: "ddp-void"
};
const _hoisted_100 = { class: "ddp-rq-list" };
const _hoisted_101 = { class: "ddp-rq-top" };
const _hoisted_102 = { class: "ddp-rq-no" };
const _hoisted_103 = { class: "ddp-rq-title" };
const _hoisted_104 = { class: "ddp-rq-ans" };
const _hoisted_105 = { class: "ddp-ck" };
const _hoisted_106 = { class: "ddp-ck-row" };
const _hoisted_107 = { class: "ddp-ck-row" };
const _hoisted_108 = { class: "ddp-ck-row" };
const _hoisted_109 = { class: "ddp-ck-row is-block" };
const _hoisted_110 = {
  key: 0,
  class: "ddp-ck-nos"
};
const _hoisted_111 = {
  key: 1,
  class: "is-ok"
};
const _hoisted_112 = ["disabled"];
const _hoisted_113 = ["disabled"];
const _hoisted_114 = { class: "ddp-notice" };
const _hoisted_115 = { class: "ddp-notice-row" };
const _hoisted_116 = { class: "ddp-notice-row" };
const _hoisted_117 = { class: "ddp-notice-row" };
const PAGE_Q = 8;
const ROUTE_SHEET = '/dynamic/lc_dajuan_safe_exam/wode-dajuan';
const ROUTE_DESK = '/dynamic/lc_dajuan_safe_exam/kaosheng-gzt';
const LONG_OPEN_SEC = 7 * 86400;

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


const SVC = {
  load: 'zuoda_answer_load_q',
  paper: 'zuoda_answer_paper_q',
  progress: 'zuoda_answer_progress_q',
  draft: 'zuoda_answer_draft_q',
  submit: 'zuoda_answer_submit_q'
};
const TBL = {
  dajuan: 'lc_dajuan_safe_exam',
  mingxi: 'lc_dajuan_mingxi_safe_exam',
  log: 'lc_kaoshi_guocheng_safe_exam'
};
const appId = (() => {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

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
  return Number.isFinite(n) && v !== null && v !== '' ? (Number.isInteger(n) ? String(n) : n.toFixed(1)) : '—'
};
const pad2 = (n) => String(n).padStart(2, '0');
let serverBaseMs = 0;
let serverAtClient = 0;
const setServerClock = (text) => {
  const s = safe(text);
  if (!s) return
  const d = new Date(s.replace(/-/g, '/'));
  if (!Number.isNaN(d.getTime())) {
    serverBaseMs = d.getTime();
    serverAtClient = Date.now();
  }
};
const serverNowMs = () => (serverBaseMs ? serverBaseMs + (Date.now() - serverAtClient) : Date.now());
const serverText = () => {
  const d = new Date(serverNowMs());
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
    ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
};
const nowText = () => serverText();
const mmss = (sec) => {
  const n = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(n / 3600);
  const m = Math.floor((n % 3600) / 60);
  const s = n % 60;
  return h > 0 ? h + ':' + pad2(m) + ':' + pad2(s) : pad2(m) + ':' + pad2(s)
};
// 长窗口（演示用常开计划）：剩余 > 7 天按「长期开放」显示，不折算成巨型分秒
const leftText = (sec) => (Number(sec) > LONG_OPEN_SEC ? '长期开放' : mmss(sec));
const fmtMinute = (v) => {
  const s = safe(v);
  return s ? s.replace('T', ' ').slice(5, 16) : ''
};

const me = reactive({ id: '', name: '' });
const head = reactive({
  dajuan_id: '', answer_no: '', title: '', state_key: 'doing', state_name: '',
  start_time: '', submit_time: '', use_minutes: 0, objective_score: 0, total_score: 0,
  void_reason: '', paper_id: '', paper_title: '', paper_no: '', paper_total: 0,
  pass_score: 0, duration_min: 0, draft_cnt: 0, answered_cnt: 0, item_total: 0,
  part_cnt: 0, short_cnt: 0, server_now: '', submit_deadline: '', seconds_left: 0,
  submitted_state_id: '', graded_state_id: ''
});
const paper = reactive({ parts: [] });
const answers = reactive({});
const savedValues = reactive({});
const m14Ids = reactive({});
reactive({});
const pageState = ref('loading');
const pageError = ref('');
const emptyTitle = ref('你现在没有进行中的考试');
const emptyDesc = ref('从考生考试工作台点「开始/继续作答」进入答题页。');
const viewMode = ref('answer');
const busy = ref(false);
const submitting = ref(false);
const curPart = ref(0);
const curQ = ref(0);
const navPage = ref(1);
const saveState = ref('idle');
const savedAt = ref('');
const saveError = ref('');
const saveTimer = ref(null);
const noticeOpen = ref(false);
const logs = ref(0);
const clockLeft = ref(0);
const clockBase = ref(0);
const clockAt = ref(0);
const receipt = reactive({ pass: false, unanswered: 0 });
const submitCk = reactive({ open: false, answered: 0, total: 0, seconds: 0, unanswered: [] });
const dict = reactive({ category: {} });
let tickTimer = null;
let autoSubmitted = false;
let lastBlurLog = 0;
let offlineAt = 0;

const parts = computed(() => paper.parts);
const curPartObj = computed(() => parts.value[curPart.value] || { questions: [], title: '', no: 0, type: '', score: 0 });
const navQuestions = computed(() => curPartObj.value.questions || []);
const curQuestion = computed(() => navQuestions.value[curQ.value] || null);
computed(() => Math.max(1, Math.ceil(navQuestions.value.length / PAGE_Q)));
const navSlice = computed(() => navQuestions.value.slice((navPage.value - 1) * PAGE_Q, navPage.value * PAGE_Q));
const allQuestions = computed(() => parts.value.reduce((acc, p) => acc.concat(p.questions), []));
const totalQ = computed(() => allQuestions.value.length);
const answeredQ = computed(() => allQuestions.value.filter((q) => safe(q.answer).trim() !== '').length);
const progressPct = computed(() => (totalQ.value ? Math.round((answeredQ.value * 100) / totalQ.value) : 0));
const partAnswered = computed(() => navQuestions.value.filter((q) => safe(q.answer).trim() !== '').length);
const partStats = computed(() =>
  parts.value.map((p) => ({
    id: p.id, no: p.no, type: p.type, total: p.questions.length,
    answered: p.questions.filter((q) => safe(q.answer).trim() !== '').length
  }))
);
const stateTone = computed(() => {
  if (head.state_key === 'doing') return 'doing'
  if (head.state_key === 'void') return 'void'
  return 'done'
});
const clockText = computed(() => (head.state_key === 'doing' ? leftText(clockLeft.value) : '—'));
const clockTone = computed(() => {
  if (head.state_key !== 'doing') return 'is-idle'
  if (clockLeft.value <= 300) return 'is-danger'
  if (clockLeft.value <= 600) return 'is-warn'
  return ''
});
const clockNote = computed(() => {
  if (head.state_key !== 'doing') return '已停表'
  if (clockLeft.value > LONG_OPEN_SEC) return '演示时间窗不设结束'
  if (clockLeft.value <= 300) return '即将到时'
  return '以服务端为准'
});
const saveText = computed(() => {
  if (viewMode.value !== 'answer') return '只读'
  if (saveState.value === 'saving') return '保存中…'
  if (saveState.value === 'saved') return '已保存 ' + fmtMinute(savedAt.value).slice(6)
  if (saveState.value === 'error') return '保存失败'
  return '自动保存已开启'
});
const saveTitle = computed(() => (saveState.value === 'error' ? saveError.value : '切题/失焦自动暂存草稿'));
const reviewPass = computed(() => Number(head.total_score) >= Number(head.pass_score));
const reviewUnanswered = computed(() => allQuestions.value.filter((q) => safe(q.answer).trim() === '').length);

function parseOptions(json) {
  const text = safe(json);
  if (!text) return []
  return text.split(';;').filter(Boolean).map((seg) => {
    const arr = seg.split('\t');
    return {
      label: safe(arr[0]),
      title: safe(arr[1]),
      correct: safe(arr[2]) === '1',
      score: Number(arr[3]) || 0
    }
  })
}
function normType(name) {
  const s = safe(name);
  if (s.indexOf('多选') >= 0) return '多选'
  if (s.indexOf('判断') >= 0) return '判断'
  if (s.indexOf('简答') >= 0) return '简答'
  return '单选'
}
function buildParts(rows) {
  Object.keys(answers).forEach((k) => { delete answers[k]; });
  Object.keys(savedValues).forEach((k) => { delete savedValues[k]; });
  Object.keys(m14Ids).forEach((k) => { delete m14Ids[k]; });
  const map = new Map();
  rows.forEach((r) => {
    const pid = safe(r.part_id);
    let part = map.get(pid);
    if (!part) {
      part = {
        id: pid, no: Number(r.part_no) || 0, title: safe(r.part_title),
        score: Number(r.part_score) || 0, type: safe(r.part_type_name),
        guide: safe(r.guide_text), questions: []
      };
      map.set(pid, part);
    }
    part.questions.push({
      id: safe(r.item_id), no: Number(r.item_no) || 0, score: Number(r.item_score) || 0,
      shiti_id: safe(r.shiti_id), part_id: pid, type: normType(r.question_type_name),
      title: safe(r.question_title), std: safe(r.std_answer),
      options: parseOptions(r.options_json),
      m14_id: safe(r.m14_id) && safe(r.m14_id) !== '0' ? safe(r.m14_id) : '',
      answer: safe(r.my_answer), savedAnswer: safe(r.my_answer),
      flag: safe(r.correct_flag), got: Number(r.my_score) || 0, marked: false
    });
  });
  const list = Array.from(map.values()).sort((a, b) => a.no - b.no);
  list.forEach((p) => p.questions.sort((a, b) => a.no - b.no));
  let seq = 0;
  list.forEach((p) => p.questions.forEach((q) => { seq += 1; q.seq = seq; }));
  return list
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const data = payloadOf(res) || {};
    const user = data.user || data.userInfo || {};
    me.id = safe(user.userId || user.id || '1');
    me.name = safe(user.nickName || user.userName);
  } catch (e) {
    me.id = '1';
  }
}

function queryDajuanId() {
  try {
    return new URLSearchParams(location.search).get('dajuanId') || ''
  } catch (e) {
    return ''
  }
}

async function loadDict() {
  try {
    const res = await request({
      url: '/system/categoryTree/list?categoryType=lc_kaoshi_guocheng_safe_exam_category_id',
      method: 'get'
    });
    const list = payloadOf(res) || []
    ;(Array.isArray(list) ? list : []).forEach((item) => {
      if (item && item.label) dict.category[item.label] = safe(item.id);
    });
  } catch (e) {
    console.warn('[答题页] 行为字典未取到，本次不写过程记录', msgOf(e));
  }
}

async function reload(showBusy) {
  if (busy.value) return
  busy.value = true;
  try {
    await loadAll();
    if (showBusy) ElMessage.success('已刷新');
  } catch (e) {
    pageState.value = 'error';
    pageError.value = msgOf(e);
  } finally {
    busy.value = false;
  }
}

async function loadAll() {
  pageState.value = 'loading';
  pageError.value = '';
  const wantId = queryDajuanId();
  let res;
  try {
    res = await callService(SVC.load, { pUserId: me.id || '1', pDajuanId: wantId });
  } catch (e) {
    pageState.value = 'error';
    pageError.value = msgOf(e);
    return
  }
  const row = rowsOf(res)[0];
  if (!row) {
    pageState.value = 'empty';
    if (wantId) {
      emptyTitle.value = '答卷不存在，或不属于当前登录人';
      emptyDesc.value = '这份答卷可能已被删除/作废，或你打开的是他人的答卷。';
    } else {
      emptyTitle.value = '你现在没有进行中的考试';
      emptyDesc.value = '从「考生考试工作台」点开始/继续作答进入答题页。';
    }
    return
  }
  Object.keys(head).forEach((key) => {
    if (row[key] !== undefined && row[key] !== null) head[key] = row[key];
  });
  head.dajuan_id = safe(row.dajuan_id);
  setServerClock(row.server_now);
  if (!wantId) {
    try {
      const url = new URL(location.href);
      url.searchParams.set('dajuanId', head.dajuan_id);
      history.replaceState(null, '', url.toString());
    } catch (e) { /* 忽略 */ }
  }
  let paperRows = [];
  try {
    const pres = await callService(SVC.paper, { pDajuanId: head.dajuan_id });
    paperRows = rowsOf(pres);
  } catch (e) {
    pageState.value = 'error';
    pageError.value = '试卷结构取不到：' + msgOf(e);
    return
  }
  paper.parts = buildParts(paperRows);
  if (!paper.parts.length) {
    pageState.value = 'empty';
    emptyTitle.value = '这份试卷还没有题目';
    emptyDesc.value = '请联系管理员补题后再进入；本次不写任何答题记录。';
    return
  }
  viewMode.value = head.state_key === 'doing' ? 'answer' : 'review';
  curPart.value = 0;
  curQ.value = 0;
  navPage.value = 1;
  pageState.value = 'ready';
  startClock();
  if (head.state_key === 'doing') {
    saveState.value = 'idle';
    autoSubmitted = false;
  }
}

function startClock() {
  if (tickTimer) clearInterval(tickTimer);
  clockBase.value = Number(head.seconds_left) || 0;
  clockAt.value = Date.now();
  clockLeft.value = clockBase.value;
  tickTimer = setInterval(() => {
    if (head.state_key !== 'doing') return
    const left = clockBase.value - Math.floor((Date.now() - clockAt.value) / 1000);
    clockLeft.value = Math.max(0, left);
    if (clockLeft.value <= 0 && !autoSubmitted) {
      autoSubmitted = true;
      clearInterval(tickTimer);
      tickTimer = null;
      autoSubmit();
    }
  }, 1000);
}

/* ---------------- 作答与暂存 ---------------- */
function canEdit() {
  return viewMode.value === 'answer' && head.state_key === 'doing' && !submitting.value
}
function selected(q, label) {
  const ans = safe(q.answer);
  if (q.type === '多选') return ans.split('').indexOf(label) >= 0
  return ans === label
}
function optClass(q, o) {
  const on = selected(q, o.label);
  return { 'is-on': on, 'is-multi': q.type === '多选' }
}
function choose(q, label) {
  if (!canEdit() || !q) return
  if (q.type === '多选') {
    const set = new Set(safe(q.answer).split('').filter(Boolean));
    if (set.has(label)) set.delete(label);
    else set.add(label);
    q.answer = Array.from(set).sort().join('');
  } else {
    q.answer = safe(q.answer) === label ? '' : label;
  }
  scheduleSave(q);
}
function chooseJudge(q, val) {
  if (!canEdit() || !q) return
  q.answer = safe(q.answer) === val ? '' : val;
  scheduleSave(q);
}
function onShortInput(q, ev) {
  if (!canEdit()) return
  q.answer = ev && ev.target ? ev.target.value : '';
  scheduleSave(q);
}
function onShortBlur(q) {
  if (!canEdit()) return
  flushTimer();
  saveQuestion(q, false);
}
function scheduleSave(q) {
  if (!canEdit() || !q) return
  saveState.value = 'saving';
  if (saveTimer.value) clearTimeout(saveTimer.value);
  saveTimer.value = setTimeout(() => {
    saveTimer.value = null;
    saveQuestion(q, false);
  }, 400);
}
function flushTimer() {
  if (saveTimer.value) {
    clearTimeout(saveTimer.value);
    saveTimer.value = null;
  }
}
function detailTitle(q) {
  const t = '【作答】' + (head.answer_no || '答卷') + ' 第' + q.seq + '题';
  return t.slice(0, 120)
}
async function saveQuestion(q, force) {
  if (!canEdit() || !q) return
  if (!force && safe(q.answer) === safe(q.savedAnswer) && q.m14_id) {
    if (saveState.value === 'saving') saveState.value = 'saved';
    return
  }
  if (q.saving) {
    q.pending = true;
    return
  }
  q.saving = true;
  saveState.value = 'saving';
  try {
    const id = await persistDetail(q, null);
    q.m14_id = id;
    q.savedAnswer = safe(q.answer);
    savedAt.value = nowText();
    saveState.value = 'saved';
    saveError.value = '';
    refreshProgress();
  } catch (e) {
    saveState.value = 'error';
    saveError.value = msgOf(e);
    console.warn('[答题页] 暂存失败', msgOf(e));
  } finally {
    q.saving = false;
    if (q.pending) {
      q.pending = false;
      saveQuestion(q, true);
    }
  }
}
async function persistDetail(q, grade) {
  const body = {
    title: detailTitle(q),
    item_no: String(q.no),
    shiti_id: safe(q.shiti_id),
    part_id: safe(q.part_id),
    answer_content: safe(q.answer),
    biz_state: grade ? '已锁定' : '草稿'
  };
  if (grade) {
    body.correct_flag = grade.flag;
    body.item_score = grade.score;
  }
  if (q.m14_id) {
    const res = await request({ url: '/lowCode/data/' + TBL.mingxi + '/' + q.m14_id, method: 'put', data: body });
    if (!res || res.code !== 200) throw new Error(msgOf(res))
    return q.m14_id
  }
  const res = await request({ url: '/lowCode/data/' + TBL.mingxi, method: 'post', data: body });
  if (!res || res.code !== 200) throw new Error(msgOf(res))
  const id = safe(payloadOf(res));
  if (!id) throw new Error('新增作答明细未返回 id')
  await bindDetail(q, id);
  return id
}
async function bindDetail(q, id) {
  await bindRelation(TBL.dajuan, head.dajuan_id, 'items', TBL.mingxi, id);
  await bindRelation(TBL.mingxi, id, 'shiti_id', 'lc_shiti_safe_exam', q.shiti_id);
  await bindRelation(TBL.mingxi, id, 'part_id', 'lc_shijuan_dati_safe_exam', q.part_id);
}
function bindRelation(mainTable, mainId, fieldName, relateTable, relateId) {
  return request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: { mainTable, mainId: safe(mainId), fieldName, relateTable, relateIds: [safe(relateId)] }
  })
}
function retrySave() {
  const q = curQuestion.value;
  if (q) saveQuestion(q, true);
  else reload(true);
}
let progressTimer = null;
function refreshProgress() {
  if (progressTimer) clearTimeout(progressTimer);
  progressTimer = setTimeout(async () => {
    try {
      await callService(SVC.progress, { pDajuanId: head.dajuan_id });
    } catch (e) {
      /* 进度只是辅读，失败不打扰作答 */
    }
  }, 600);
}
async function flushAll() {
  flushTimer();
  const pending = allQuestions.value.filter((q) => safe(q.answer) !== safe(q.savedAnswer));
  for (let i = 0; i < pending.length; i += 1) {
    // 串行写，避免同一父记录并发 bind 造成关系行乱序
    await saveQuestion(pending[i], true);
  }
  return pending.length
}

/* ---------------- 切题与导航 ---------------- */
async function switchPart(idx) {
  if (idx === curPart.value || submitting.value) return
  await flushAll();
  curPart.value = idx;
  curQ.value = 0;
  navPage.value = 1;
}
async function jumpTo(q) {
  const idx = navQuestions.value.findIndex((item) => item.shiti_id === q.shiti_id);
  if (idx < 0) return
  await flushAll();
  curQ.value = idx;
  navPage.value = Math.floor(idx / PAGE_Q) + 1;
}
async function prevQ() {
  await flushAll();
  if (curQ.value > 0) {
    curQ.value -= 1;
  } else if (curPart.value > 0) {
    curPart.value -= 1;
    curQ.value = Math.max(0, navQuestions.value.length - 1);
  }
  navPage.value = Math.floor(curQ.value / PAGE_Q) + 1;
}
async function nextQ() {
  await flushAll();
  if (curQ.value < navQuestions.value.length - 1) {
    curQ.value += 1;
  } else if (curPart.value < parts.value.length - 1) {
    curPart.value += 1;
    curQ.value = 0;
  }
  navPage.value = Math.floor(curQ.value / PAGE_Q) + 1;
}
function onNavPage(p) {
  navPage.value = p;
}
function toggleMark(q) {
  q.marked = !q.marked;
}
function chipClass(q) {
  return {
    'is-done': safe(q.answer).trim() !== '',
    'is-todo': safe(q.answer).trim() === '',
    'is-mark': q.marked,
    'is-current': curQuestion.value && curQuestion.value.shiti_id === q.shiti_id
  }
}
function chipTitle(q) {
  const base = '第 ' + q.seq + ' 题';
  if (q.marked) return base + '（已标记）'
  return safe(q.answer).trim() !== '' ? base + '（已答）' : base + '（未答）'
}
function flagClass(q) {
  if (q.flag === '1') return 'is-ok'
  if (q.flag === '0') return 'is-bad'
  return 'is-none'
}
function flagText(q) {
  if (q.flag === '1') return '答对 +' + numText(q.got)
  if (q.flag === '0') return '答错 0'
  return q.type === '简答' ? '主观题待判' : '未判'
}

/* ---------------- 交卷 ---------------- */
function unansweredList() {
  return allQuestions.value.filter((q) => safe(q.answer).trim() === '').map((q) => '第 ' + q.seq + ' 题')
}
async function openSubmit() {
  if (submitting.value || !canEdit()) return
  try {
    await flushAll();
    const res = await callService(SVC.submit, { pDajuanId: head.dajuan_id, pUserId: me.id || '1' });
    const row = rowsOf(res)[0] || {};
    if (safe(row.already) === '1') {
      await loadAll();
      viewMode.value = 'receipt';
      return
    }
    submitCk.answered = Number(row.answered_cnt) || answeredQ.value;
    submitCk.total = Number(row.total_cnt) || totalQ.value;
    submitCk.seconds = Number(row.seconds_left) || clockLeft.value;
    submitCk.unanswered = unansweredList();
    submitCk.open = true;
  } catch (e) {
    ElMessage.error('取交卷校验清单失败：' + msgOf(e));
  }
}
function judgeOne(q) {
  if (q.type === '简答') return { flag: '', score: 0, correct: null }
  const mine = safe(q.answer).trim().toUpperCase();
  const std = safe(q.std).trim().toUpperCase();
  if (!mine) return { flag: '0', score: 0, correct: false }
  let correct = false;
  if (q.type === '多选') {
    const a = mine.split('').filter((ch) => ch.trim()).sort().join('');
    const b = std.split('').filter((ch) => ch.trim()).sort().join('');
    correct = a !== '' && a === b;
  } else {
    correct = mine === std;
  }
  return { flag: correct ? '1' : '0', score: correct ? Number(q.score) || 0 : 0, correct }
}
async function doSubmit(auto) {
  if (submitting.value) return
  submitting.value = true;
  submitCk.open = false;
  try {
    await flushAll();
    let objective = 0;
    let hasShort = false;
    const nos = [];
    for (let i = 0; i < allQuestions.value.length; i += 1) {
      const q = allQuestions.value[i];
      if (q.type === '简答') hasShort = true;
      if (safe(q.answer).trim() === '') nos.push('第 ' + q.seq + ' 题');
      const g = judgeOne(q);
      if (q.type !== '简答') objective += g.score;
      const id = await persistDetail(q, g);
      q.m14_id = id;
      q.savedAnswer = safe(q.answer);
      q.flag = g.flag;
      q.got = g.score;
    }
    const total = Math.round(objective * 10) / 10;
    const startMs = head.start_time ? new Date(String(head.start_time).replace('T', ' ')).getTime() : 0;
    const useMinutes = startMs ? Math.max(1, Math.round((serverNowMs() - startMs) / 60000)) : Math.max(1, Math.round((Number(head.duration_min) || 0) - clockLeft.value / 60));
    const body = {
      title: head.title,
      answer_no: head.answer_no,
      shijuan_id: safe(head.paper_id),
      biz_state: hasShort ? safe(head.submitted_state_id) : safe(head.graded_state_id),
      start_time: head.start_time || nowText(),
      submit_time: nowText(),
      use_minutes: String(Math.min(useMinutes, Number(head.duration_min) || useMinutes)),
      objective_score: total,
      total_score: total
    };
    const res = await request({ url: '/lowCode/data/' + TBL.dajuan + '/' + head.dajuan_id, method: 'put', data: body });
    if (!res || res.code !== 200) throw new Error(msgOf(res))
    const itemIds = allQuestions.value.map((q) => q.m14_id).filter(Boolean);
    for (const mid of itemIds) {
      await bindRelation(TBL.dajuan, head.dajuan_id, 'items', TBL.mingxi, mid);
    }
    const unanswered = nos.length;
    await loadAll();
    receipt.unanswered = unanswered;
    receipt.pass = Number(head.total_score) >= Number(head.pass_score);
    viewMode.value = 'receipt';
    if (auto) ElMessage.warning('时间到，系统已自动交卷');
    else ElMessage.success('交卷成功');
  } catch (e) {
    ElMessage.error('交卷未完成，可重试：' + msgOf(e));
    await loadAll();
  } finally {
    submitting.value = false;
  }
}
async function autoSubmit() {
  if (head.state_key !== 'doing') return
  logBehavior('超时未答', '严重', 0);
  try {
    await doSubmit(true);
  } catch (e) {
    ElMessage.error('自动交卷失败：' + msgOf(e));
  }
}

/* ---------------- 行为留痕（不打扰作答） ---------------- */
function logNo(category) {
  const tail = safe(head.dajuan_id).slice(-6);
  const d = new Date();
  return ('GZ' + tail + pad2(d.getMonth() + 1) + pad2(d.getDate()) + pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds())).slice(0, 30)
}
async function logBehavior(category, urgency, duration) {
  if (!head.dajuan_id || dict.category[category] === undefined) return
  try {
    const body = {
      title: '【作答】' + category + ' ' + fmtMinute(nowText()),
      log_no: logNo(category),
      category_id: dict.category[category],
      occur_time: nowText(),
      duration_sec: String(Math.max(0, Math.round(duration))),
      urgency_level: urgency,
      dajuan_id: safe(head.dajuan_id)
    };
    const res = await request({ url: '/lowCode/data/' + TBL.log, method: 'post', data: body });
    if (!res || res.code !== 200) throw new Error(msgOf(res))
    const logId = safe(payloadOf(res));
    if (logId) await bindRelation(TBL.log, logId, 'dajuan_id', TBL.dajuan, head.dajuan_id);
    logs.value += 1;
  } catch (e) {
    console.warn('[答题页] 过程记录写入失败（不影响作答）', msgOf(e));
  }
}
function onVisibility() {
  if (document.visibilityState === 'hidden') {
    if (canEdit()) logBehavior('切屏', '关注', 0);
  }
}
function onBlur() {
  const now = Date.now();
  if (now - lastBlurLog < 3000) return
  lastBlurLog = now;
  if (canEdit() && document.visibilityState === 'visible') logBehavior('离开页面', '一般', 0);
}
function onOffline() {
  offlineAt = Date.now();
  if (canEdit()) logBehavior('断线重连', '关注', 0);
}
function onOnline() {
  if (!offlineAt) return
  offlineAt = 0;
  reload(false);
}
function onKeydown(ev) {
  if (viewMode.value !== 'answer' || !curQuestion.value) return
  const tag = (ev.target && ev.target.tagName) || '';
  if (tag === 'TEXTAREA' || tag === 'INPUT') return
  if (ev.ctrlKey && ev.key === 'Enter') {
    ev.preventDefault();
    openSubmit();
    return
  }
  if (ev.key === 'ArrowLeft') {
    ev.preventDefault();
    prevQ();
  } else if (ev.key === 'ArrowRight' || ev.key === 'Enter') {
    ev.preventDefault();
    nextQ();
  } else if (['1', '2', '3', '4'].indexOf(ev.key) >= 0) {
    const q = curQuestion.value;
    const opt = q.options[Number(ev.key) - 1];
    if (opt) choose(q, opt.label);
  }
}

/* ---------------- 出口 ---------------- */
function goDesk() {
  location.href = '/app/' + appId + ROUTE_DESK;
}
function goSheet() {
  location.href = '/app/' + appId + ROUTE_SHEET + '?dajuanId=' + encodeURIComponent(head.dajuan_id);
}

onMounted(async () => {
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('blur', onBlur);
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('offline', onOffline);
  window.addEventListener('online', onOnline);
  await loadMe();
  loadDict();
  await loadAll();
});
onBeforeUnmount(() => {
  if (tickTimer) clearInterval(tickTimer);
  if (progressTimer) clearTimeout(progressTimer);
  if (saveTimer.value) clearTimeout(saveTimer.value);
  document.removeEventListener('visibilitychange', onVisibility);
  window.removeEventListener('blur', onBlur);
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('offline', onOffline);
  window.removeEventListener('online', onOnline);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[16] || (_cache[16] = createElementVNode("span", {
          class: "ddp-stamp",
          "aria-hidden": "true"
        }, "答题", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[15] || (_cache[15] = createElementVNode("h1", { class: "ddp-title" }, "答题页", -1)),
          createElementVNode("p", _hoisted_5, [
            createElementVNode("span", _hoisted_6, toDisplayString(head.paper_title || '未取到试卷'), 1),
            _cache[13] || (_cache[13] = createElementVNode("span", { class: "ddp-dot" }, "·", -1)),
            createElementVNode("span", null, toDisplayString(head.answer_no || '—'), 1),
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "ddp-dot" }, "·", -1)),
            createElementVNode("span", {
              class: normalizeClass(["ddp-tag", 'is-' + stateTone.value])
            }, toDisplayString(head.state_name || '加载中'), 3),
            (head.part_cnt)
              ? (openBlock(), createElementBlock("span", _hoisted_7, "·"))
              : createCommentVNode("", true),
            (head.part_cnt)
              ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(head.part_cnt) + " 大题 / " + toDisplayString(head.item_total) + " 题", 1))
              : createCommentVNode("", true)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("div", {
          class: normalizeClass(["ddp-clock", clockTone.value]),
          role: "timer",
          "aria-live": "polite",
          title: "倒计时以服务端时间为准"
        }, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "ddp-clock-label" }, "倒计时", -1)),
          createElementVNode("b", _hoisted_10, toDisplayString(clockText.value), 1),
          createElementVNode("span", _hoisted_11, toDisplayString(clockNote.value), 1)
        ], 2),
        createElementVNode("span", {
          class: normalizeClass(["ddp-save", 'is-' + saveState.value]),
          title: saveTitle.value
        }, [
          _cache[18] || (_cache[18] = createElementVNode("span", {
            class: "ddp-save-dot",
            "aria-hidden": "true"
          }, null, -1)),
          createElementVNode("span", null, toDisplayString(saveText.value), 1)
        ], 10, _hoisted_12),
        (saveState.value === 'error')
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "ddp-btn is-mini is-ghost",
              type: "button",
              onClick: retrySave
            }, "重试"))
          : createCommentVNode("", true),
        createElementVNode("button", {
          class: "ddp-btn is-ghost",
          type: "button",
          onClick: _cache[0] || (_cache[0] = $event => (noticeOpen.value = true))
        }, "考试须知"),
        (viewMode.value === 'answer')
          ? (openBlock(), createElementBlock("button", {
              key: 1,
              class: "ddp-btn is-primary",
              type: "button",
              disabled: submitting.value || !totalQ.value,
              onClick: _cache[1] || (_cache[1] = $event => (openSubmit()))
            }, toDisplayString(submitting.value ? '交卷中…' : '交卷'), 9, _hoisted_13))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("div", _hoisted_14, [
      createElementVNode("div", _hoisted_15, [
        createElementVNode("span", _hoisted_16, "已答 " + toDisplayString(answeredQ.value) + " / " + toDisplayString(totalQ.value) + " 题", 1),
        createElementVNode("span", _hoisted_17, [
          createElementVNode("i", {
            style: normalizeStyle({ width: progressPct.value + '%' })
          }, null, 4)
        ]),
        createElementVNode("span", _hoisted_18, toDisplayString(progressPct.value) + "%", 1)
      ]),
      createElementVNode("div", _hoisted_19, [
        (head.submit_deadline)
          ? (openBlock(), createElementBlock("span", _hoisted_20, "截止 " + toDisplayString(fmtMinute(head.submit_deadline)), 1))
          : createCommentVNode("", true),
        (logs.value)
          ? (openBlock(), createElementBlock("span", _hoisted_21, "本场行为已记录 " + toDisplayString(logs.value) + " 条", 1))
          : createCommentVNode("", true),
        createElementVNode("button", {
          class: "ddp-link",
          type: "button",
          disabled: busy.value,
          onClick: _cache[2] || (_cache[2] = $event => (reload(true)))
        }, toDisplayString(busy.value ? '刷新中' : '刷新'), 9, _hoisted_22)
      ])
    ]),
    (pageState.value === 'loading')
      ? (openBlock(), createElementBlock("main", _hoisted_23, [
          _cache[20] || (_cache[20] = createElementVNode("div", { class: "ddp-skel is-head" }, null, -1)),
          (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
            return createElementVNode("div", {
              key: 'sk' + n,
              class: "ddp-skel is-card"
            }, [...(_cache[19] || (_cache[19] = [
              createElementVNode("span", { class: "ddp-skel-line is-w30" }, null, -1),
              createElementVNode("span", { class: "ddp-skel-line is-w80" }, null, -1),
              createElementVNode("span", { class: "ddp-skel-line is-w60" }, null, -1)
            ]))])
          }), 64))
        ]))
      : (pageState.value === 'error')
        ? (openBlock(), createElementBlock("main", _hoisted_24, [
            createElementVNode("div", _hoisted_25, [
              _cache[21] || (_cache[21] = createElementVNode("span", {
                class: "ddp-state-glyph",
                "aria-hidden": "true"
              }, "!", -1)),
              _cache[22] || (_cache[22] = createElementVNode("p", { class: "ddp-state-t" }, "答题数据没取到", -1)),
              createElementVNode("p", _hoisted_26, toDisplayString(pageError.value), 1),
              createElementVNode("button", {
                class: "ddp-btn is-primary",
                type: "button",
                onClick: _cache[3] || (_cache[3] = $event => (reload(false)))
              }, "重试"),
              createElementVNode("button", {
                class: "ddp-btn is-ghost",
                type: "button",
                onClick: goDesk
              }, "回考生工作台")
            ])
          ]))
        : (pageState.value === 'empty')
          ? (openBlock(), createElementBlock("main", _hoisted_27, [
              createElementVNode("div", _hoisted_28, [
                _cache[23] || (_cache[23] = createElementVNode("span", {
                  class: "ddp-state-glyph",
                  "aria-hidden": "true"
                }, "?", -1)),
                createElementVNode("p", _hoisted_29, toDisplayString(emptyTitle.value), 1),
                createElementVNode("p", _hoisted_30, toDisplayString(emptyDesc.value), 1),
                createElementVNode("button", {
                  class: "ddp-btn is-primary",
                  type: "button",
                  onClick: goDesk
                }, "回考生工作台")
              ])
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
              (viewMode.value === 'answer')
                ? (openBlock(), createElementBlock("nav", _hoisted_31, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(partStats.value, (p, idx) => {
                      return (openBlock(), createElementBlock("button", {
                        key: p.id,
                        class: normalizeClass(["ddp-step", { 'is-active': idx === curPart.value, 'is-done': p.answered === p.total && p.total > 0, 'is-part': p.answered > 0 && p.answered < p.total }]),
                        type: "button",
                        "aria-current": idx === curPart.value ? 'step' : 'false',
                        onClick: $event => (switchPart(idx))
                      }, [
                        createElementVNode("span", _hoisted_33, toDisplayString(p.no), 1),
                        createElementVNode("span", _hoisted_34, [
                          createElementVNode("b", _hoisted_35, toDisplayString(p.type || '大题'), 1),
                          createElementVNode("span", _hoisted_36, "已答 " + toDisplayString(p.answered) + " / 共 " + toDisplayString(p.total) + " 题", 1)
                        ])
                      ], 10, _hoisted_32))
                    }), 128))
                  ]))
                : createCommentVNode("", true),
              (viewMode.value === 'answer')
                ? (openBlock(), createElementBlock("main", _hoisted_37, [
                    createElementVNode("section", _hoisted_38, [
                      createElementVNode("div", _hoisted_39, [
                        createElementVNode("h2", _hoisted_40, toDisplayString(curPartObj.value.title), 1),
                        createElementVNode("p", _hoisted_41, [
                          createElementVNode("span", null, "第 " + toDisplayString(curPartObj.value.no) + " 大题", 1),
                          _cache[24] || (_cache[24] = createElementVNode("span", null, "·", -1)),
                          createElementVNode("span", null, "本题型 " + toDisplayString(curPartObj.value.type || '—') + " · 大题 " + toDisplayString(numText(curPartObj.value.score)) + " 分", 1),
                          (curPartObj.value.answered !== undefined)
                            ? (openBlock(), createElementBlock("span", _hoisted_42, "·"))
                            : createCommentVNode("", true),
                          createElementVNode("span", null, "已答 " + toDisplayString(partAnswered.value) + " / " + toDisplayString(curPartObj.value.questions.length) + " 题", 1)
                        ]),
                        (curPartObj.value.guide)
                          ? (openBlock(), createElementBlock("p", _hoisted_43, toDisplayString(curPartObj.value.guide), 1))
                          : createCommentVNode("", true)
                      ]),
                      createElementVNode("div", _hoisted_44, [
                        _cache[25] || (_cache[25] = createStaticVNode("<div class=\"ddp-qnav-head\" data-v-d3332ac7><span class=\"ddp-qnav-title\" data-v-d3332ac7>题号</span><span class=\"ddp-qnav-legend\" data-v-d3332ac7><i class=\"ddp-lg is-done\" data-v-d3332ac7></i>已答 <i class=\"ddp-lg is-todo\" data-v-d3332ac7></i>未答 <i class=\"ddp-lg is-mark\" data-v-d3332ac7></i>标记 </span></div>", 1)),
                        createElementVNode("div", _hoisted_45, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(navSlice.value, (q) => {
                            return (openBlock(), createElementBlock("button", {
                              key: q.shiti_id,
                              class: normalizeClass(["ddp-chip", chipClass(q)]),
                              type: "button",
                              title: chipTitle(q),
                              onClick: $event => (jumpTo(q))
                            }, [
                              createTextVNode(toDisplayString(q.seq) + " ", 1),
                              (q.marked)
                                ? (openBlock(), createElementBlock("i", _hoisted_47))
                                : createCommentVNode("", true)
                            ], 10, _hoisted_46))
                          }), 128))
                        ]),
                        (navQuestions.value.length > PAGE_Q)
                          ? (openBlock(), createBlock(_component_el_pagination, {
                              key: 0,
                              class: "ddp-pager",
                              "current-page": navPage.value,
                              "page-size": PAGE_Q,
                              total: navQuestions.value.length,
                              layout: "prev, pager, next",
                              small: "",
                              background: "",
                              onCurrentChange: onNavPage
                            }, null, 8, ["current-page", "total"]))
                          : createCommentVNode("", true)
                      ]),
                      (curQuestion.value)
                        ? (openBlock(), createElementBlock("article", {
                            class: "ddp-q",
                            key: curQuestion.value.shiti_id
                          }, [
                            createElementVNode("div", _hoisted_48, [
                              createElementVNode("span", _hoisted_49, "第 " + toDisplayString(curQuestion.value.seq) + " 题", 1),
                              createElementVNode("span", _hoisted_50, toDisplayString(curQuestion.value.type), 1),
                              createElementVNode("span", _hoisted_51, toDisplayString(numText(curQuestion.value.score)) + " 分", 1),
                              createElementVNode("button", {
                                class: normalizeClass(["ddp-mark", { 'is-on': curQuestion.value.marked }]),
                                type: "button",
                                onClick: _cache[4] || (_cache[4] = $event => (toggleMark(curQuestion.value)))
                              }, toDisplayString(curQuestion.value.marked ? '已标记' : '标记'), 3)
                            ]),
                            createElementVNode("p", _hoisted_52, toDisplayString(curQuestion.value.title || '题干为空'), 1),
                            (curQuestion.value.type === '单选' || curQuestion.value.type === '多选')
                              ? (openBlock(), createElementBlock("div", _hoisted_53, [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(curQuestion.value.options, (o) => {
                                    return (openBlock(), createElementBlock("button", {
                                      key: o.label,
                                      class: normalizeClass(["ddp-opt", optClass(curQuestion.value, o)]),
                                      type: "button",
                                      onClick: $event => (choose(curQuestion.value, o.label))
                                    }, [
                                      createElementVNode("span", _hoisted_55, toDisplayString(o.label), 1),
                                      createElementVNode("span", _hoisted_56, toDisplayString(o.title), 1),
                                      createElementVNode("span", _hoisted_57, toDisplayString(selected(curQuestion.value, o.label) ? '✓' : ''), 1)
                                    ], 10, _hoisted_54))
                                  }), 128)),
                                  (!curQuestion.value.options.length)
                                    ? (openBlock(), createElementBlock("p", _hoisted_58, "本题没有配置选项（请联系管理员补选项）"))
                                    : createCommentVNode("", true),
                                  createElementVNode("p", _hoisted_59, toDisplayString(curQuestion.value.type === '多选' ? '多选题：选全才得分，可多选' : '单选题：只能选一项'), 1)
                                ]))
                              : (curQuestion.value.type === '判断')
                                ? (openBlock(), createElementBlock("div", _hoisted_60, [
                                    (openBlock(), createElementBlock(Fragment, null, renderList(['正确', '错误'], (v) => {
                                      return createElementVNode("button", {
                                        key: v,
                                        class: normalizeClass(["ddp-judge-btn", { 'is-on': curQuestion.value.answer === v }]),
                                        type: "button",
                                        onClick: $event => (chooseJudge(curQuestion.value, v))
                                      }, [
                                        createElementVNode("span", _hoisted_62, toDisplayString(v === '正确' ? '✓' : '×'), 1),
                                        createTextVNode(" " + toDisplayString(v), 1)
                                      ], 10, _hoisted_61)
                                    }), 64)),
                                    _cache[26] || (_cache[26] = createElementVNode("p", { class: "ddp-hint" }, "判断题：对 / 错二选一", -1))
                                  ]))
                                : (openBlock(), createElementBlock("div", _hoisted_63, [
                                    createElementVNode("textarea", {
                                      class: "ddp-textarea",
                                      rows: "6",
                                      maxlength: "2000",
                                      value: curQuestion.value.answer,
                                      placeholder: "请在这里作答，失焦后自动保存草稿",
                                      onInput: _cache[5] || (_cache[5] = $event => (onShortInput(curQuestion.value, $event))),
                                      onBlur: _cache[6] || (_cache[6] = $event => (onShortBlur(curQuestion.value)))
                                    }, null, 40, _hoisted_64),
                                    createElementVNode("p", _hoisted_65, [
                                      _cache[27] || (_cache[27] = createElementVNode("span", null, "简答题不自动判分，交卷后由管理员判分", -1)),
                                      createElementVNode("span", null, toDisplayString(String(curQuestion.value.answer || '').length) + " / 2000", 1)
                                    ])
                                  ])),
                            createElementVNode("div", _hoisted_66, [
                              createElementVNode("button", {
                                class: "ddp-btn is-ghost",
                                type: "button",
                                onClick: prevQ
                              }, "上一题"),
                              createElementVNode("span", _hoisted_67, toDisplayString(curQ.value + 1) + " / " + toDisplayString(navQuestions.value.length), 1),
                              createElementVNode("button", {
                                class: "ddp-btn is-primary",
                                type: "button",
                                onClick: nextQ
                              }, "下一题")
                            ])
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_68, [
                            _cache[28] || (_cache[28] = createElementVNode("p", { class: "ddp-state-t" }, "这道题没取到", -1)),
                            _cache[29] || (_cache[29] = createElementVNode("p", { class: "ddp-state-d" }, "换一题或点刷新重试。", -1)),
                            createElementVNode("button", {
                              class: "ddp-btn is-primary",
                              type: "button",
                              onClick: _cache[7] || (_cache[7] = $event => (reload(true)))
                            }, "刷新")
                          ]))
                    ])
                  ]))
                : (viewMode.value === 'receipt')
                  ? (openBlock(), createElementBlock("main", _hoisted_69, [
                      createElementVNode("section", _hoisted_70, [
                        createElementVNode("div", _hoisted_71, [
                          _cache[31] || (_cache[31] = createElementVNode("span", { class: "ddp-receipt-stamp" }, "已交卷", -1)),
                          createElementVNode("div", null, [
                            _cache[30] || (_cache[30] = createElementVNode("h2", { class: "ddp-receipt-title" }, "交卷回执", -1)),
                            createElementVNode("p", _hoisted_72, toDisplayString(head.paper_title) + " · " + toDisplayString(head.answer_no) + " · 交卷于 " + toDisplayString(fmtMinute(head.submit_time) || '刚刚'), 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_73, [
                          createElementVNode("div", _hoisted_74, [
                            _cache[32] || (_cache[32] = createElementVNode("span", { class: "ddp-kpi-label" }, "得分", -1)),
                            createElementVNode("b", _hoisted_75, toDisplayString(numText(head.total_score)), 1),
                            createElementVNode("span", _hoisted_76, "卷面 " + toDisplayString(numText(head.paper_total)) + " 分", 1)
                          ]),
                          createElementVNode("div", _hoisted_77, [
                            _cache[34] || (_cache[34] = createElementVNode("span", { class: "ddp-kpi-label" }, "用时", -1)),
                            createElementVNode("b", _hoisted_78, [
                              createTextVNode(toDisplayString(head.use_minutes), 1),
                              _cache[33] || (_cache[33] = createElementVNode("small", null, " 分", -1))
                            ]),
                            createElementVNode("span", _hoisted_79, "限时 " + toDisplayString(head.duration_min) + " 分", 1)
                          ]),
                          createElementVNode("div", _hoisted_80, [
                            _cache[35] || (_cache[35] = createElementVNode("span", { class: "ddp-kpi-label" }, "客观分", -1)),
                            createElementVNode("b", _hoisted_81, toDisplayString(numText(head.objective_score)), 1),
                            _cache[36] || (_cache[36] = createElementVNode("span", { class: "ddp-kpi-note" }, "单选/多选/判断", -1))
                          ]),
                          createElementVNode("div", {
                            class: normalizeClass(["ddp-kpi", receipt.pass ? 'is-pass' : 'is-fail'])
                          }, [
                            _cache[37] || (_cache[37] = createElementVNode("span", { class: "ddp-kpi-label" }, "及格判定", -1)),
                            createElementVNode("b", _hoisted_82, toDisplayString(receipt.pass ? '及格' : '不及格'), 1),
                            createElementVNode("span", _hoisted_83, "及格线 " + toDisplayString(numText(head.pass_score)) + " 分", 1)
                          ], 2)
                        ]),
                        createElementVNode("div", _hoisted_84, [
                          createElementVNode("div", _hoisted_85, [
                            _cache[38] || (_cache[38] = createElementVNode("span", null, "答卷状态", -1)),
                            createElementVNode("b", null, toDisplayString(head.state_name), 1)
                          ]),
                          createElementVNode("div", _hoisted_86, [
                            _cache[39] || (_cache[39] = createElementVNode("span", null, "未答题数", -1)),
                            createElementVNode("b", {
                              class: normalizeClass({ 'is-warn': receipt.unanswered > 0 })
                            }, toDisplayString(receipt.unanswered) + " 题", 3)
                          ]),
                          createElementVNode("div", _hoisted_87, [
                            _cache[40] || (_cache[40] = createElementVNode("span", null, "已答题数", -1)),
                            createElementVNode("b", null, toDisplayString(answeredQ.value) + " 题", 1)
                          ]),
                          createElementVNode("div", _hoisted_88, [
                            _cache[41] || (_cache[41] = createElementVNode("span", null, "判分口径", -1)),
                            createElementVNode("b", null, toDisplayString(head.short_cnt ? '含简答题，客观分已出、主观题待判' : '全部客观题，已判分'), 1)
                          ])
                        ]),
                        _cache[42] || (_cache[42] = createElementVNode("p", { class: "ddp-receipt-tip" }, "交卷后不可再修改答案；得分与明细合计一致（本题库逐题判分）。", -1)),
                        createElementVNode("div", { class: "ddp-receipt-actions" }, [
                          createElementVNode("button", {
                            class: "ddp-btn is-primary",
                            type: "button",
                            onClick: goSheet
                          }, "查看答卷"),
                          createElementVNode("button", {
                            class: "ddp-btn is-ghost",
                            type: "button",
                            onClick: goDesk
                          }, "返回工作台")
                        ])
                      ])
                    ]))
                  : (openBlock(), createElementBlock("main", _hoisted_89, [
                      createElementVNode("section", _hoisted_90, [
                        createElementVNode("div", _hoisted_91, [
                          createElementVNode("div", null, [
                            createElementVNode("h2", _hoisted_92, toDisplayString(head.state_name) + " · 只读回看", 1),
                            createElementVNode("p", _hoisted_93, toDisplayString(head.paper_title) + " · " + toDisplayString(head.answer_no) + " · 交卷于 " + toDisplayString(fmtMinute(head.submit_time) || '—'), 1)
                          ]),
                          createElementVNode("div", {
                            class: normalizeClass(["ddp-review-score", reviewPass.value ? 'is-pass' : 'is-fail'])
                          }, [
                            createElementVNode("b", null, toDisplayString(numText(head.total_score)), 1),
                            createElementVNode("span", null, "/ " + toDisplayString(numText(head.paper_total)), 1)
                          ], 2)
                        ]),
                        createElementVNode("div", _hoisted_94, [
                          createElementVNode("div", _hoisted_95, [
                            _cache[43] || (_cache[43] = createElementVNode("span", null, "客观分", -1)),
                            createElementVNode("b", null, toDisplayString(numText(head.objective_score)), 1)
                          ]),
                          createElementVNode("div", _hoisted_96, [
                            _cache[44] || (_cache[44] = createElementVNode("span", null, "用时", -1)),
                            createElementVNode("b", null, toDisplayString(head.use_minutes) + " 分", 1)
                          ]),
                          createElementVNode("div", _hoisted_97, [
                            _cache[45] || (_cache[45] = createElementVNode("span", null, "未答", -1)),
                            createElementVNode("b", null, toDisplayString(reviewUnanswered.value) + " 题", 1)
                          ]),
                          createElementVNode("div", _hoisted_98, [
                            _cache[46] || (_cache[46] = createElementVNode("span", null, "及格线", -1)),
                            createElementVNode("b", null, toDisplayString(numText(head.pass_score)) + " 分", 1)
                          ])
                        ]),
                        (head.void_reason)
                          ? (openBlock(), createElementBlock("p", _hoisted_99, "作废原因：" + toDisplayString(head.void_reason), 1))
                          : createCommentVNode("", true),
                        createElementVNode("div", { class: "ddp-receipt-actions" }, [
                          createElementVNode("button", {
                            class: "ddp-btn is-primary",
                            type: "button",
                            onClick: goSheet
                          }, "查看答卷"),
                          createElementVNode("button", {
                            class: "ddp-btn is-ghost",
                            type: "button",
                            onClick: goDesk
                          }, "返回工作台")
                        ]),
                        _cache[50] || (_cache[50] = createElementVNode("h3", { class: "ddp-review-h" }, "逐题作答", -1)),
                        createElementVNode("div", _hoisted_100, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(allQuestions.value, (q) => {
                            return (openBlock(), createElementBlock("article", {
                              key: q.shiti_id,
                              class: "ddp-rq"
                            }, [
                              createElementVNode("div", _hoisted_101, [
                                createElementVNode("span", _hoisted_102, "第 " + toDisplayString(q.seq) + " 题 · " + toDisplayString(q.type), 1),
                                createElementVNode("span", {
                                  class: normalizeClass(["ddp-rq-flag", flagClass(q)])
                                }, toDisplayString(flagText(q)), 3)
                              ]),
                              createElementVNode("p", _hoisted_103, toDisplayString(q.title), 1),
                              createElementVNode("div", _hoisted_104, [
                                createElementVNode("span", null, [
                                  _cache[47] || (_cache[47] = createTextVNode("我的答案：", -1)),
                                  createElementVNode("b", null, toDisplayString(q.answer || '未作答'), 1)
                                ]),
                                createElementVNode("span", null, [
                                  _cache[48] || (_cache[48] = createTextVNode("标准答案：", -1)),
                                  createElementVNode("b", null, toDisplayString(q.std || '—'), 1)
                                ]),
                                createElementVNode("span", null, [
                                  _cache[49] || (_cache[49] = createTextVNode("得分：", -1)),
                                  createElementVNode("b", null, toDisplayString(numText(q.got)), 1)
                                ])
                              ])
                            ]))
                          }), 128))
                        ])
                      ])
                    ]))
            ], 64)),
    createVNode(_component_el_dialog, {
      modelValue: submitCk.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((submitCk.open) = $event)),
      title: "确认交卷",
      width: "640px",
      top: "12vh",
      "append-to-body": "",
      class: "ddp-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "ddp-btn is-ghost",
          type: "button",
          disabled: submitting.value,
          onClick: _cache[8] || (_cache[8] = $event => (submitCk.open = false))
        }, "继续作答", 8, _hoisted_112),
        createElementVNode("button", {
          class: "ddp-btn is-primary",
          type: "button",
          disabled: submitting.value,
          onClick: _cache[9] || (_cache[9] = $event => (doSubmit(false)))
        }, toDisplayString(submitting.value ? '交卷中…' : '确认交卷'), 9, _hoisted_113)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_105, [
          createElementVNode("div", _hoisted_106, [
            _cache[51] || (_cache[51] = createElementVNode("span", null, "答卷", -1)),
            createElementVNode("b", null, toDisplayString(head.paper_title), 1)
          ]),
          createElementVNode("div", _hoisted_107, [
            _cache[52] || (_cache[52] = createElementVNode("span", null, "已答", -1)),
            createElementVNode("b", null, toDisplayString(submitCk.answered) + " / " + toDisplayString(submitCk.total) + " 题", 1)
          ]),
          createElementVNode("div", _hoisted_108, [
            _cache[53] || (_cache[53] = createElementVNode("span", null, "剩余时间", -1)),
            createElementVNode("b", {
              class: normalizeClass({ 'is-warn': submitCk.seconds <= 300 })
            }, toDisplayString(leftText(submitCk.seconds)), 3)
          ]),
          createElementVNode("div", _hoisted_109, [
            _cache[54] || (_cache[54] = createElementVNode("span", null, "未答题号", -1)),
            (submitCk.unanswered.length)
              ? (openBlock(), createElementBlock("b", _hoisted_110, toDisplayString(submitCk.unanswered.join('、')), 1))
              : (openBlock(), createElementBlock("b", _hoisted_111, "全部已答"))
          ]),
          _cache[55] || (_cache[55] = createElementVNode("p", { class: "ddp-ck-warn" }, "交卷后不可修改答案，系统将按平台标准答案逐题判分并写入答卷。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: noticeOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((noticeOpen).value = $event)),
      title: "考试须知",
      width: "560px",
      top: "14vh",
      "append-to-body": "",
      class: "ddp-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "ddp-btn is-primary",
          type: "button",
          onClick: _cache[11] || (_cache[11] = $event => (noticeOpen.value = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("dl", _hoisted_114, [
          createElementVNode("div", _hoisted_115, [
            _cache[56] || (_cache[56] = createElementVNode("dt", null, "试卷", -1)),
            createElementVNode("dd", null, toDisplayString(head.paper_title), 1)
          ]),
          createElementVNode("div", _hoisted_116, [
            _cache[57] || (_cache[57] = createElementVNode("dt", null, "限时", -1)),
            createElementVNode("dd", null, toDisplayString(head.duration_min) + " 分钟（倒计时不暂停）", 1)
          ]),
          createElementVNode("div", _hoisted_117, [
            _cache[58] || (_cache[58] = createElementVNode("dt", null, "总分 / 及格线", -1)),
            createElementVNode("dd", null, toDisplayString(numText(head.paper_total)) + " 分 / " + toDisplayString(numText(head.pass_score)) + " 分", 1)
          ])
        ]),
        _cache[59] || (_cache[59] = createElementVNode("ul", { class: "ddp-notice-list" }, [
          createElementVNode("li", null, "切题、失焦、切步都会自动保存草稿，刷新或断线重连后答案仍在。"),
          createElementVNode("li", null, "切屏、离开页面、断线会各记 1 条考试过程记录，供监考核验。"),
          createElementVNode("li", null, "倒计时到 0 系统自动交卷；交卷后不可再修改答案。")
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d3332ac7"]]);

export { Page, Page as default };
