const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createCommentVNode, Fragment, renderList, createTextVNode, createBlock, unref, createVNode, withCtx  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zdd-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "zdd-head" };
const _hoisted_3 = { class: "zdd-head-id" };
const _hoisted_4 = { class: "zdd-head-text" };
const _hoisted_5 = { class: "zdd-title" };
const _hoisted_6 = { class: "zdd-sub" };
const _hoisted_7 = { class: "zdd-head-side" };
const _hoisted_8 = ["title"];
const _hoisted_9 = { class: "zdd-timer-num" };
const _hoisted_10 = { class: "zdd-timer-sub" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = {
  key: 0,
  class: "zdd-band"
};
const _hoisted_14 = {
  key: 0,
  class: "zdd-band-warn"
};
const _hoisted_15 = {
  key: 1,
  class: "zdd-steps",
  "aria-label": "大题步骤"
};
const _hoisted_16 = ["aria-current", "onClick"];
const _hoisted_17 = { class: "zdd-step-no" };
const _hoisted_18 = { class: "zdd-step-text" };
const _hoisted_19 = { class: "zdd-step-text" };
const _hoisted_20 = { class: "zdd-main" };
const _hoisted_21 = {
  key: 0,
  class: "zdd-skeleton",
  "aria-label": "加载中"
};
const _hoisted_22 = {
  key: 1,
  class: "zdd-empty"
};
const _hoisted_23 = { class: "zdd-empty-main" };
const _hoisted_24 = {
  key: 2,
  class: "zdd-empty is-error"
};
const _hoisted_25 = { class: "zdd-empty-sub" };
const _hoisted_26 = {
  key: 3,
  class: "zdd-receipt"
};
const _hoisted_27 = { class: "zdd-receipt-head" };
const _hoisted_28 = {
  key: 0,
  class: "zdd-receipt-note"
};
const _hoisted_29 = {
  key: 1,
  class: "zdd-receipt-note"
};
const _hoisted_30 = { class: "zdd-kpis" };
const _hoisted_31 = { class: "zdd-kpi is-info" };
const _hoisted_32 = { class: "zdd-kpi-num" };
const _hoisted_33 = { class: "zdd-kpi is-ok" };
const _hoisted_34 = { class: "zdd-kpi-num" };
const _hoisted_35 = { class: "zdd-kpi is-warn" };
const _hoisted_36 = { class: "zdd-kpi-num" };
const _hoisted_37 = { class: "zdd-kpi-num" };
const _hoisted_38 = {
  key: 0,
  class: "zdd-receipt-tip"
};
const _hoisted_39 = { class: "zdd-receipt-list" };
const _hoisted_40 = { class: "zdd-receipt-no" };
const _hoisted_41 = { class: "zdd-receipt-type" };
const _hoisted_42 = ["title"];
const _hoisted_43 = ["title"];
const _hoisted_44 = { class: "zdd-receipt-score" };
const _hoisted_45 = {
  key: 4,
  class: "zdd-answer"
};
const _hoisted_46 = { class: "zdd-part-head" };
const _hoisted_47 = { class: "zdd-part-meta" };
const _hoisted_48 = { class: "zdd-tag is-info" };
const _hoisted_49 = { key: 0 };
const _hoisted_50 = {
  key: 0,
  class: "zdd-guide"
};
const _hoisted_51 = {
  class: "zdd-nav",
  role: "group",
  "aria-label": "题号导航"
};
const _hoisted_52 = ["title", "onClick"];
const _hoisted_53 = {
  key: 0,
  class: "zdd-chip-mark",
  "aria-hidden": "true"
};
const _hoisted_54 = { class: "zdd-q" };
const _hoisted_55 = { class: "zdd-q-head" };
const _hoisted_56 = { class: "zdd-q-no" };
const _hoisted_57 = { class: "zdd-q-type" };
const _hoisted_58 = { class: "zdd-q-score" };
const _hoisted_59 = { class: "zdd-q-title" };
const _hoisted_60 = {
  key: 0,
  class: "zdd-opts",
  role: "radiogroup"
};
const _hoisted_61 = ["aria-checked", "onClick"];
const _hoisted_62 = { class: "zdd-opt-key" };
const _hoisted_63 = { class: "zdd-opt-text" };
const _hoisted_64 = {
  key: 1,
  class: "zdd-opts",
  role: "group"
};
const _hoisted_65 = ["aria-checked", "onClick"];
const _hoisted_66 = { class: "zdd-opt-key" };
const _hoisted_67 = { class: "zdd-opt-text" };
const _hoisted_68 = {
  key: 2,
  class: "zdd-opts is-judge",
  role: "radiogroup"
};
const _hoisted_69 = ["aria-checked", "onClick"];
const _hoisted_70 = { class: "zdd-opt-key" };
const _hoisted_71 = { class: "zdd-opt-text" };
const _hoisted_72 = {
  key: 3,
  class: "zdd-text-wrap"
};
const _hoisted_73 = ["value"];
const _hoisted_74 = { class: "zdd-counter" };
const _hoisted_75 = { class: "zdd-q-foot" };
const _hoisted_76 = ["disabled"];
const _hoisted_77 = ["disabled"];
const _hoisted_78 = {
  key: 5,
  class: "zdd-empty"
};
const _hoisted_79 = { class: "zdd-check" };
const _hoisted_80 = { class: "zdd-check-row" };
const _hoisted_81 = { class: "zdd-check-num" };
const _hoisted_82 = { class: "zdd-check-num is-warn" };
const _hoisted_83 = { class: "zdd-check-num" };
const _hoisted_84 = { class: "zdd-check-num" };
const _hoisted_85 = {
  key: 0,
  class: "zdd-check-miss"
};
const _hoisted_86 = { class: "zdd-check-miss-title" };
const _hoisted_87 = { class: "zdd-check-chips" };
const _hoisted_88 = ["onClick"];
const _hoisted_89 = {
  key: 1,
  class: "zdd-check-all"
};
const _hoisted_90 = ["disabled"];
const _hoisted_91 = ["disabled"];
const TBL_M13 = 'lc_dajuan_safe_exam';
const TBL_M14 = 'lc_dajuan_mingxi_safe_exam';
const TBL_M15 = 'lc_kaoshi_guocheng_safe_exam';
const ROUTE_SHEET = '/dynamic/lc_dajuan_safe_exam/wode-dajuan';
const ROUTE_WORKBENCH = '/dynamic/lc_dajuan_safe_exam/kaosheng-gzt';
const NAV_PAGE = 8;
const DRAFT_STATE = '384199127065563136';
const LOCK_STATE = '384199127069757440';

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
  load: 'zuoda_answer_load_q',
  paper: 'zuoda_answer_paper_q',
  progress: 'zuoda_answer_progress_q',
  draft: 'zuoda_answer_draft_q',
  submit: 'zuoda_answer_submit_q'
};
const CAT = {
  switch: '384199133906472960',
  leave: '384199133960998912',
  timeout: '384199133998747648',
  reconnect: '384199134032302080'
};
const URG = { warn: '384199222351761408', normal: '384199222343372800', severe: '384199222355955712' };
const JUDGE = ['正确', '错误'];

const route = useRoute();
const dajuanId = String((route.query && route.query.dajuanId) || '');

const me = reactive({ id: '', name: '' });
const view = reactive({ state: 'loading', error: '' });
const info = reactive({
  dajuan_id: '', answer_no: '', title: '', state_name: '', state_key: '', start_time: '', submit_time: '',
  use_minutes: 0, objective_score: 0, total_score: 0, void_reason: '', paper_id: '', paper_title: '',
  paper_no: '', paper_total: 0, pass_score: 0, duration_min: 0, draft_cnt: 0, answered_cnt: 0,
  item_total: 0, part_cnt: 0, short_cnt: 0, server_now: '', submit_deadline: '',
  submitted_state_id: '', graded_state_id: ''
});
const parts = ref([]);
const stepIndex = ref(0);
const navPage = ref(1);
const receiptOn = ref(false);
const answers = reactive({});
const m14Ids = reactive({});
const savedValues = reactive({});
const marked = reactive({});
const saveState = reactive({ state: 'idle', at: '', msg: '' });
const logCount = ref(0);
const remain = ref(0);
const clockText = ref('');
const modal = reactive({ help: false, submit: false, submitting: false });
const checks = reactive({ answered: 0, total: 0, unanswered: [] });
const autoDone = ref(false);

let tickTimer = null;
let saveTimer = null;
let deadlineTs = 0;
let awayAt = 0;
let seqLoad = 0;
let submittingLock = false;
let saveSeq = 0;

const nowText = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' +
    p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
};
const clockOf = () => nowText().slice(11);
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const numText = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && v !== null && v !== '' ? (Number.isInteger(n) ? String(n) : n.toFixed(1)) : '—'
};
const safe = (v) => String(v === null || v === undefined ? '' : v);
const parseSec = (text) => {
  const t = String(text || '').replace(/-/g, '/');
  const d = new Date(t);
  return Number.isNaN(d.getTime()) ? 0 : d.getTime()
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
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};

const totalItems = computed(() => parts.value.reduce((n, p) => n + p.items.length, 0));
const answeredCount = computed(() =>
  parts.value.reduce((n, p) => n + p.items.filter((it) => safe(answerOf(it)).trim() !== '').length, 0));
const pct = computed(() => (totalItems.value ? Math.round((answeredCount.value / totalItems.value) * 100) : 0));
const markedCount = computed(() => parts.value.reduce((n, p) => n + p.items.filter((it) => marked[it.shiti_id]).length, 0));
const currentPart = computed(() => parts.value[stepIndex.value] || null);
const partItems = computed(() => (currentPart.value ? currentPart.value.items : []));
const pagedItems = computed(() => {
  const start = (navPage.value - 1) * NAV_PAGE;
  return partItems.value.slice(start, start + NAV_PAGE)
});
const currentItem = computed(() => {
  const p = currentPart.value;
  if (!p || !p.items.length) return null
  const cursor = Math.min(Math.max(p.cursor || 0, 0), p.items.length - 1);
  return p.items[cursor]
});
const isFirst = computed(() => stepIndex.value === 0 && currentItem.value && currentItem.value.item_no === currentPart.value.items[0].item_no);
const isLast = computed(() => {
  const p = currentPart.value;
  return !!(p && currentItem.value && p.items[p.items.length - 1].shiti_id === currentItem.value.shiti_id)
});
const isLastPart = computed(() => stepIndex.value >= parts.value.length - 1);
const canEdit = computed(() => info.state_key === 'doing' && !receiptOn.value && view.state === 'ready');
const passed = computed(() => num(info.total_score) >= num(info.pass_score));
const judgeOptions = JUDGE;
const stateTone = computed(() => {
  if (info.state_key === 'doing') return 'info'
  if (info.state_key === 'submitted') return 'todo'
  if (info.state_key === 'graded') return 'ok'
  if (info.state_key === 'void') return 'danger'
  return 'todo'
});
const timerTone = computed(() => {
  if (info.state_key !== 'doing') return 'idle'
  if (remain.value <= 60) return 'danger'
  if (remain.value <= 300) return 'warn'
  return 'ok'
});
const remainText = computed(() => {
  const s = Math.max(0, num(remain.value));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const p = (n) => String(n).padStart(2, '0');
  return (h > 0 ? p(h) + ':' : '') + p(m) + ':' + p(sec)
});
const saveText = computed(() => {
  if (saveState.state === 'saving') return '保存中…'
  if (saveState.state === 'saved') return '已保存 ' + saveState.at
  if (saveState.state === 'fail') return '保存失败'
  return '自动暂存已开启'
});

function answerOf(item) {
  if (!item) return ''
  return safe(answers[item.shiti_id])
}
function scoreOf(item) {
  return item ? num(item.my_score) : 0
}
function flagText(item) {
  if (!item) return ''
  if (item.type === '简答') return '待阅卷'
  if (safe(item.correct_flag) === '1') return '答对'
  if (safe(item.correct_flag) === '0') return answerOf(item) ? '答错' : '未答'
  return '待阅卷'
}
function flagTone(item) {
  if (!item) return 'is-todo'
  if (item.type === '简答') return 'is-todo'
  if (safe(item.correct_flag) === '1') return 'is-ok'
  return safe(item.correct_flag) === '0' ? 'is-danger' : 'is-todo'
}
function partAnswered(p) {
  if (!p) return 0
  return p.items.filter((it) => safe(answerOf(it)).trim() !== '').length
}
function parseOptions(json) {
  const text = safe(json);
  if (!text) return []
  return text.split(';;').map((chunk) => {
    const seg = chunk.split('\t');
    return { label: safe(seg[0]), title: safe(seg[1]), correct: safe(seg[2]), score: num(seg[3]) }
  }).filter((o) => o.label)
}
function buildParts(rows) {
  const map = new Map();
  rows.forEach((row) => {
    const key = safe(row.part_id) || '0';
    if (!map.has(key)) {
      map.set(key, {
        part_id: key,
        part_no: num(row.part_no),
        title: safe(row.part_title),
        type: safe(row.part_type_name),
        score: num(row.part_score),
        guide: safe(row.guide_text),
        items: [],
        cursor: 0
      });
    }
    const part = map.get(key);
    const item = {
      part_id: key,
      shiti_id: safe(row.shiti_id),
      item_no: num(row.item_no),
      title: safe(row.question_title),
      type: safe(row.question_type_name),
      score: num(row.item_score),
      std: safe(row.std_answer),
      options: parseOptions(row.options_json),
      m14_id: safe(row.m14_id) === '0' ? '' : safe(row.m14_id),
      my_score: num(row.my_score),
      correct_flag: safe(row.correct_flag)
    };
    part.items.push(item);
    if (item.m14_id) m14Ids[item.shiti_id] = item.m14_id;
    const mine = safe(row.my_answer);
    if (mine) {
      answers[item.shiti_id] = mine;
      savedValues[item.shiti_id] = mine;
    }
  });
  return Array.from(map.values()).sort((a, b) => a.part_no - b.part_no)
}
function patchInfo(row) {
  Object.keys(info).forEach((key) => {
    if (row[key] !== undefined && row[key] !== null) info[key] = row[key];
  });
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const data = payloadOf(res) || {};
    const user = data.user || data.userInfo || {};
    me.id = safe(user.userId || user.id || '1');
    me.name = safe(user.nickName || user.userName);
  } catch (err) {
    me.id = '1';
  }
}

async function loadAll(keepStep) {
  const seq = ++seqLoad;
  view.state = 'loading';
  view.error = '';
  try {
    const res = await callService(SERVICE.load, { pUserId: me.id || '1', pDajuanId: dajuanId });
    if (seq !== seqLoad) return
    const row = rowsOf(res)[0];
    if (!row) {
      view.state = 'empty';
      view.error = dajuanId ? '答卷不存在或不属于你' : '你现在没有进行中的考试';
      return
    }
    patchInfo(row);
    const paperRes = await callService(SERVICE.paper, { pDajuanId: info.dajuan_id });
    if (seq !== seqLoad) return
    const built = buildParts(rowsOf(paperRes));
    parts.value = built;
    if (!keepStep) {
      stepIndex.value = 0;
      navPage.value = 1;
    }
    receiptOn.value = info.state_key !== 'doing';
    clockText.value = clockOf();
    view.state = 'ready';
    if (info.state_key === 'doing') {
      startTimer();
      await loadProgress();
    } else {
      stopTimer();
      remain.value = 0;
    }
  } catch (err) {
    if (seq !== seqLoad) return
    view.state = 'error';
    view.error = msgOf(err);
  }
}

async function loadProgress() {
  if (!info.dajuan_id) return
  try {
    const res = await callService(SERVICE.progress, { pDajuanId: info.dajuan_id });
    const rows = rowsOf(res);
    if (!rows.length) return
    rows.forEach((row) => {
      const hit = parts.value.find((p) => safe(p.part_id) === safe(row.part_id));
      if (hit) {
        hit.answered = num(row.answered_cnt);
        hit.total = num(row.total_cnt);
      }
    });
  } catch (err) {
    /* 进度失败不影响作答，计数按本地兜底 */
  }
}

function startTimer() {
  stopTimer();
  const base = parseSec(info.server_now) || Date.now();
  remain.value = num(info.seconds_left);
  deadlineTs = base + remain.value * 1000;
  tickTimer = setInterval(() => {
    remain.value = Math.max(0, Math.round((deadlineTs - Date.now()) / 1000));
    clockText.value = clockOf();
    if (remain.value <= 0) {
      stopTimer();
      if (info.state_key === 'doing' && !autoDone.value) {
        autoDone.value = true;
        doSubmit(true);
      }
    }
  }, 1000);
}
function stopTimer() {
  if (tickTimer) clearInterval(tickTimer);
  tickTimer = null;
}

async function reloadAll() {
  await flushCurrent();
  await loadAll(true);
}

function goStep(index) {
  if (index === stepIndex.value && !receiptOn.value) return
  flushCurrent();
  receiptOn.value = false;
  stepIndex.value = Math.max(0, Math.min(index, parts.value.length - 1));
  navPage.value = 1;
  const p = parts.value[stepIndex.value];
  if (p && p.cursor >= p.items.length) p.cursor = 0;
}
function goItem(item) {
  const p = currentPart.value;
  if (!p) return
  const idx = p.items.findIndex((x) => x.shiti_id === item.shiti_id);
  if (idx < 0) return
  flushCurrent();
  p.cursor = idx;
  navPage.value = Math.floor(idx / NAV_PAGE) + 1;
}
function onNavPage(page) {
  navPage.value = page;
}
function prevItem() {
  const p = currentPart.value;
  if (!p) return
  if (p.cursor > 0) {
    flushCurrent();
    p.cursor -= 1;
    navPage.value = Math.floor(p.cursor / NAV_PAGE) + 1;
    return
  }
  if (stepIndex.value > 0) {
    flushCurrent();
    stepIndex.value -= 1;
    const prev = parts.value[stepIndex.value];
    prev.cursor = prev.items.length - 1;
    navPage.value = Math.floor(prev.cursor / NAV_PAGE) + 1;
  }
}
function nextItem() {
  const p = currentPart.value;
  if (!p) return
  if (p.cursor < p.items.length - 1) {
    flushCurrent();
    p.cursor += 1;
    navPage.value = Math.floor(p.cursor / NAV_PAGE) + 1;
    return
  }
  if (stepIndex.value < parts.value.length - 1) {
    flushCurrent();
    stepIndex.value += 1;
    parts.value[stepIndex.value].cursor = 0;
    navPage.value = 1;
  }
}
function toggleMark(item) {
  if (!item) return
  if (marked[item.shiti_id]) delete marked[item.shiti_id];
  else marked[item.shiti_id] = true;
}

function setAnswer(item, value) {
  if (!canEdit.value || !item) return
  answers[item.shiti_id] = value;
  scheduleSave(item);
}
function pickSingle(item, label) {
  if (!canEdit.value) return
  setAnswer(item, label);
  saveState.state = 'saving';
  flushItem(item);
}
function isPicked(item, label) {
  return safe(answerOf(item)).split('').indexOf(label) >= 0
}
function pickMulti(item, label) {
  if (!canEdit.value) return
  const picked = new Set(safe(answerOf(item)).split('').filter(Boolean));
  if (picked.has(label)) picked.delete(label);
  else picked.add(label);
  const ordered = item.options.map((o) => o.label).filter((l) => picked.has(l)).join('');
  setAnswer(item, ordered);
  saveState.state = 'saving';
  flushItem(item);
}
function onTextInput(item, event) {
  setAnswer(item, event.target.value);
}

function scheduleSave(item) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => flushItem(item), 400);
}
function flushCurrent() {
  const item = currentItem.value;
  if (item && canEdit.value) return flushItem(item)
  return Promise.resolve(true)
}
function retrySave() {
  const item = currentItem.value;
  if (item) flushItem(item, true);
}

async function bindRel(mainTable, mainId, fieldName, relateTable, relateId) {
  try {
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: { mainTable, mainId: Number(mainId), fieldName, relateTable, relateIds: [Number(relateId)] }
    });
  } catch (err) {
    /* 关系行失败不回滚已落库的列值，服务端按 shiti_id 关系兜底匹配 */
  }
}

async function createRow(item) {
  const res = await request({
    url: '/lowCode/data/' + TBL_M14,
    method: 'post',
    data: {
      title: '作答明细 ' + (info.answer_no || '') + '-' + item.item_no,
      item_no: num(item.item_no),
      answer_content: safe(answerOf(item)),
      biz_state: DRAFT_STATE,
      shiti_id: Number(item.shiti_id),
      part_id: Number(item.part_id),
      user_id: Number(me.id || 1)
    }
  });
  if (!res || res.code !== 200) throw new Error(msgOf(res))
  const mid = safe(payloadOf(res) || '');
  if (!mid) throw new Error('明细创建未返回 id')
  m14Ids[item.shiti_id] = mid;
  item.m14_id = mid;
  await bindRel(TBL_M13, info.dajuan_id, 'items', TBL_M14, mid);
  await bindRel(TBL_M14, mid, 'shiti_id', 'lc_shiti_safe_exam', item.shiti_id);
  await bindRel(TBL_M14, mid, 'part_id', 'lc_shijuan_dati_safe_exam', item.part_id);
  return mid
}

async function flushItem(item, force) {
  if (!item || !canEdit.value) return true
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  const key = item.shiti_id;
  const value = safe(answerOf(item));
  if (!force && savedValues[key] === value) return true
  const seq = ++saveSeq;
  saveState.state = 'saving';
  const attempt = async () => {
    let mid = m14Ids[key] || item.m14_id;
    if (!mid) {
      mid = await createRow(item);
    }
    const res = await request({
      url: '/lowCode/data/' + TBL_M14 + '/' + mid,
      method: 'put',
      data: {
        title: '作答明细 ' + (info.answer_no || '') + '-' + item.item_no,
        item_no: num(item.item_no),
        answer_content: value,
        biz_state: DRAFT_STATE,
        shiti_id: Number(item.shiti_id),
        part_id: Number(item.part_id)
      }
    });
    if (!res || res.code !== 200) throw new Error(msgOf(res))
    return mid
  };
  for (let i = 0; i < 3; i += 1) {
    try {
      await attempt();
      if (seq !== saveSeq) return true
      savedValues[key] = value;
      saveState.state = 'saved';
      saveState.at = clockOf();
      loadProgress();
      return true
    } catch (err) {
      if (i === 2) {
        if (seq === saveSeq) {
          saveState.state = 'fail';
          saveState.msg = msgOf(err);
        }
        return false
      }
      await new Promise((resolve) => setTimeout(resolve, 300 * (i + 1)));
    }
  }
  return false
}

/* ---------------- 过程留痕（只增不改） ---------------- */
async function writeLog(categoryId, urgency, duration, title) {
  try {
    const res = await request({
      url: '/lowCode/data/' + TBL_M15,
      method: 'post',
      data: {
        title: (title || '作答过程记录') + ' · ' + (info.answer_no || ''),
        log_no: 'LOG-' + (info.answer_no || '') + '-' + Date.now().toString().slice(-6),
        category_id: categoryId,
        occur_time: nowText(),
        duration_sec: Math.max(0, Math.round(duration || 0)),
        urgency_level: urgency,
        dajuan_id: Number(info.dajuan_id || 0),
        user_id: Number(me.id || 1)
      }
    });
    if (res && res.code === 200) {
      const logId = safe(payloadOf(res) || '');
      logCount.value += 1;
      if (logId) await bindRel(TBL_M15, logId, 'dajuan_id', TBL_M13, info.dajuan_id);
    }
  } catch (err) {
    /* 留痕失败不打扰作答 */
  }
}
function onVisibility() {
  if (document.visibilityState === 'hidden') {
    if (!awayAt) {
      awayAt = Date.now();
    }
    return
  }
  if (awayAt) {
    const gap = (Date.now() - awayAt) / 1000;
    awayAt = 0;
    if (canEdit.value) {
      if (gap >= 60) writeLog(CAT.leave, URG.normal, gap, '离开页面');
      else writeLog(CAT.switch, URG.warn, gap, '切屏');
    }
    recalibrate();
  }
}
function onBlur() {
  if (!awayAt) {
    awayAt = Date.now();
  }
}
function onFocus() {
  if (awayAt && document.visibilityState !== 'hidden') {
    const gap = (Date.now() - awayAt) / 1000;
    awayAt = 0;
    if (canEdit.value && gap >= 3) writeLog(CAT.switch, URG.warn, gap, '切屏');
  }
}
function onOffline() {
  awayAt = Date.now();
}
function onOnline() {
  const gap = awayAt ? (Date.now() - awayAt) / 1000 : 0;
  awayAt = 0;
  if (canEdit.value) writeLog(CAT.reconnect, URG.severe, gap, '断线重连');
  recalibrate();
}
async function recalibrate() {
  if (!info.dajuan_id || info.state_key !== 'doing' || receiptOn.value) return
  try {
    const res = await callService(SERVICE.load, { pUserId: me.id || '1', pDajuanId: info.dajuan_id });
    const row = rowsOf(res)[0];
    if (!row) return
    patchInfo(row);
    if (info.state_key !== 'doing') return
    startTimer();
  } catch (err) {
    /* 校准失败继续用本地表 */
  }
}

/* ---------------- 交卷 ---------------- */
function unansweredLabels() {
  const out = [];
  parts.value.forEach((p, i) => {
    p.items.forEach((it) => {
      if (safe(answerOf(it)).trim() === '') out.push({ shiti_id: it.shiti_id, partNo: i + 1, item_no: it.item_no, partIndex: i });
    });
  });
  return out
}
async function openSubmit() {
  if (receiptOn.value) return
  if (!canEdit.value) {
    ElMessage.info('本卷已交卷，交卷校验只对作答中的卷开放');
    return
  }
  await flushCurrent();
  try {
    const res = await callService(SERVICE.submit, { pDajuanId: info.dajuan_id, pUserId: me.id || '1' });
    const row = rowsOf(res)[0] || {};
    if (num(row.already) === 1) {
      patchInfo(row);
      receiptOn.value = true;
      ElMessage.info('本卷已交卷，直接进入回执');
      return
    }
    checks.answered = num(row.answered_cnt);
    checks.total = num(row.total_cnt) || totalItems.value;
    checks.unanswered = unansweredLabels();
    modal.submit = true;
  } catch (err) {
    ElMessage.error('交卷校验失败：' + msgOf(err));
  }
}
function jumpUnanswered(u) {
  modal.submit = false;
  stepIndex.value = u.partIndex;
  navPage.value = Math.floor((u.item_no - 1) / NAV_PAGE) + 1;
  const p = parts.value[u.partIndex];
  if (p) p.cursor = p.items.findIndex((it) => it.shiti_id === u.shiti_id);
}
function gradeOf(item) {
  const ans = safe(answerOf(item)).trim();
  const std = safe(item.std).trim();
  if (item.type === '简答') return { correct: '', score: 0 }
  if (!ans) return { correct: '0', score: 0 }
  if (item.type === '多选') {
    const a = ans.split('').sort().join('');
    const b = std.split('').sort().join('');
    return a === b ? { correct: '1', score: num(item.score) } : { correct: '0', score: 0 }
  }
  return ans === std ? { correct: '1', score: num(item.score) } : { correct: '0', score: 0 }
}
async function putM14(mid, item, grade, stateId) {
  const res = await request({
    url: '/lowCode/data/' + TBL_M14 + '/' + mid,
    method: 'put',
    data: {
      title: '作答明细 ' + (info.answer_no || '') + '-' + item.item_no,
      item_no: num(item.item_no),
      answer_content: safe(answerOf(item)),
      biz_state: stateId,
      correct_flag: grade.correct,
      item_score: grade.score,
      shiti_id: Number(item.shiti_id),
      part_id: Number(item.part_id)
    }
  });
  if (!res || res.code !== 200) throw new Error(msgOf(res))
  item.correct_flag = grade.correct;
  item.my_score = grade.score;
}
async function doSubmit(auto) {
  if (submittingLock) return
  submittingLock = true;
  modal.submitting = true;
  try {
    await flushCurrent();
    const pre = await callService(SERVICE.submit, { pDajuanId: info.dajuan_id, pUserId: me.id || '1' });
    const preRow = rowsOf(pre)[0] || {};
    if (num(preRow.already) === 1) {
      patchInfo(preRow);
      receiptOn.value = true;
      modal.submit = false;
      return
    }
    let sum = 0;
    const allItems = [];
    parts.value.forEach((p) => p.items.forEach((it) => allItems.push(it)));
    for (const item of allItems) {
      const mid = m14Ids[item.shiti_id] || item.m14_id;
      const ans = safe(answerOf(item)).trim();
      if (!mid && !ans) continue
      const grade = gradeOf(item);
      if (mid) {
        await putM14(mid, item, grade, LOCK_STATE);
      }
      sum += num(grade.score);
    }
    const bizState = num(info.short_cnt) > 0 ? info.submitted_state_id : info.graded_state_id;
    const minutes = Math.max(1, Math.round((num(info.duration_min) * 60 - num(remain.value)) / 60));
    const itemIds = allItems.map((it) => m14Ids[it.shiti_id] || it.m14_id).filter(Boolean);
    const res = await request({
      url: '/lowCode/data/' + TBL_M13 + '/' + (info.dajuan_id || ''),
      method: 'put',
      data: {
        title: info.title,
        answer_no: info.answer_no,
        biz_state: bizState,
        shijuan_id: Number(info.paper_id || 0),
        start_time: info.start_time,
        submit_time: info.server_now || nowText(),
        use_minutes: minutes,
        objective_score: sum,
        total_score: sum,
        user_id: Number(me.id || 1)
      }
    });
    if (!res || res.code !== 200) throw new Error(msgOf(res))
    for (const mid of itemIds) {
      await bindRel(TBL_M13, info.dajuan_id, 'items', TBL_M14, mid);
    }
    if (auto) await writeLog(CAT.timeout, URG.severe, 0, '超时未答');
    stopTimer();
    modal.submit = false;
    await loadAll(true);
    receiptOn.value = true;
    ElMessage.success(auto ? '时间到，系统已自动交卷' : '交卷成功');
  } catch (err) {
    ElMessage.error('交卷未完成，可重试：' + msgOf(err));
  } finally {
    submittingLock = false;
    modal.submitting = false;
  }
}

/* ---------------- 出口 ---------------- */
function jumpTo(path, query) {
  location.href = '/app/' + appId + path + (query || '');
}
function goWorkbench() {
  jumpTo(ROUTE_WORKBENCH, '');
}
function goMySheet() {
  jumpTo(ROUTE_SHEET, '?dajuanId=' + encodeURIComponent(info.dajuan_id || ''));
}

function chipClass(item) {
  return {
    'is-answered': safe(answerOf(item)).trim() !== '',
    'is-current': currentItem.value && currentItem.value.shiti_id === item.shiti_id,
    'is-marked': !!marked[item.shiti_id]
  }
}

/* ---------------- 键盘 ---------------- */
function onKeydown(e) {
  if (modal.help || modal.submit || receiptOn.value) return
  const tag = (e.target && e.target.tagName) || '';
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    openSubmit();
    return
  }
  if (tag === 'TEXTAREA' || tag === 'INPUT') return
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    prevItem();
  } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
    e.preventDefault();
    nextItem();
  } else if (/^[1-9]$/.test(e.key) && currentItem.value) {
    const idx = Number(e.key) - 1;
    const opts = currentItem.value.type === '判断' ? judgeOptions : currentItem.value.options;
    if (opts && opts[idx]) {
      e.preventDefault();
      if (currentItem.value.type === '多选') pickMulti(currentItem.value, opts[idx].label);
      else if (currentItem.value.type === '判断') pickSingle(currentItem.value, opts[idx]);
      else pickSingle(currentItem.value, opts[idx].label);
    }
  }
}

onMounted(async () => {
  await loadMe();
  await loadAll(false);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('blur', onBlur);
  window.addEventListener('focus', onFocus);
  window.addEventListener('online', onOnline);
  window.addEventListener('offline', onOffline);
  window.addEventListener('keydown', onKeydown);
});
onBeforeUnmount(() => {
  stopTimer();
  if (saveTimer) clearTimeout(saveTimer);
  document.removeEventListener('visibilitychange', onVisibility);
  window.removeEventListener('blur', onBlur);
  window.removeEventListener('focus', onFocus);
  window.removeEventListener('online', onOnline);
  window.removeEventListener('offline', onOffline);
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[12] || (_cache[12] = createElementVNode("span", {
          class: "zdd-stamp",
          "aria-hidden": "true"
        }, "答题", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("h1", _hoisted_5, toDisplayString(info.title || '答题页'), 1),
          createElementVNode("p", _hoisted_6, [
            createElementVNode("span", null, toDisplayString(info.paper_no || '—'), 1),
            _cache[9] || (_cache[9] = createElementVNode("span", { class: "zdd-dot" }, "·", -1)),
            createElementVNode("span", null, toDisplayString(me.name || '考生'), 1),
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "zdd-dot" }, "·", -1)),
            createElementVNode("span", null, "答卷 " + toDisplayString(info.answer_no || '—'), 1),
            _cache[11] || (_cache[11] = createElementVNode("span", { class: "zdd-dot" }, "·", -1)),
            createElementVNode("span", {
              class: normalizeClass(["zdd-tag", 'is-' + stateTone.value])
            }, toDisplayString(info.state_name || '—'), 3)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("div", {
          class: normalizeClass(["zdd-timer", 'is-' + timerTone.value]),
          title: '截止 ' + (info.submit_deadline || '—')
        }, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "zdd-timer-label" }, "剩余", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(remainText.value), 1),
          createElementVNode("span", _hoisted_10, toDisplayString(pct.value) + "% 已答", 1)
        ], 10, _hoisted_8),
        createElementVNode("div", {
          class: normalizeClass(["zdd-save", 'is-' + saveState.state])
        }, [
          _cache[14] || (_cache[14] = createElementVNode("i", {
            class: "zdd-save-dot",
            "aria-hidden": "true"
          }, null, -1)),
          createElementVNode("span", null, toDisplayString(saveText.value), 1),
          (saveState.state === 'fail')
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "zdd-link",
                type: "button",
                onClick: retrySave
              }, "重试"))
            : createCommentVNode("", true)
        ], 2),
        createElementVNode("button", {
          class: "zdd-btn is-ghost",
          type: "button",
          onClick: _cache[0] || (_cache[0] = $event => (modal.help = true))
        }, "考试须知"),
        createElementVNode("button", {
          class: "zdd-btn is-ghost",
          type: "button",
          disabled: view.state === 'loading',
          onClick: reloadAll
        }, toDisplayString(view.state === 'loading' ? '加载中' : '刷新'), 9, _hoisted_11),
        createElementVNode("button", {
          class: "zdd-btn is-primary",
          type: "button",
          disabled: !canEdit.value || modal.submitting,
          onClick: openSubmit
        }, toDisplayString(info.state_key === 'doing' ? '交卷' : '已交卷'), 9, _hoisted_12)
      ])
    ]),
    (view.state === 'ready')
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          createElementVNode("span", null, "共 " + toDisplayString(parts.value.length) + " 大题 · " + toDisplayString(totalItems.value) + " 题 · 已答 " + toDisplayString(answeredCount.value) + " 题 · 未答 " + toDisplayString(Math.max(totalItems.value - answeredCount.value, 0)) + " 题", 1),
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "zdd-band-sep" }, "|", -1)),
          createElementVNode("span", null, "本场行为已记录 " + toDisplayString(logCount.value) + " 条", 1),
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "zdd-band-sep" }, "|", -1)),
          createElementVNode("span", null, "更新至 " + toDisplayString(clockText.value), 1),
          (saveState.state === 'fail')
            ? (openBlock(), createElementBlock("span", _hoisted_14, "保存失败，答案仍在本地"))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    (view.state === 'ready')
      ? (openBlock(), createElementBlock("nav", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(parts.value, (p, i) => {
            return (openBlock(), createElementBlock("button", {
              key: p.part_id,
              class: normalizeClass(["zdd-step", { 'is-active': stepIndex.value === i && !receiptOn.value, 'is-done': partAnswered(p) >= p.items.length }]),
              type: "button",
              "aria-current": stepIndex.value === i ? 'step' : null,
              onClick: $event => (goStep(i))
            }, [
              createElementVNode("span", _hoisted_17, toDisplayString(i + 1), 1),
              createElementVNode("span", _hoisted_18, [
                createElementVNode("b", null, toDisplayString(p.title || ('第 ' + (i + 1) + ' 大题')), 1),
                createElementVNode("em", null, "已答 " + toDisplayString(partAnswered(p)) + " / " + toDisplayString(p.items.length) + " 题", 1)
              ])
            ], 10, _hoisted_16))
          }), 128)),
          createElementVNode("button", {
            class: normalizeClass(["zdd-step is-submit", { 'is-active': receiptOn.value }]),
            type: "button",
            onClick: openSubmit
          }, [
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "zdd-step-no" }, "✓", -1)),
            createElementVNode("span", _hoisted_19, [
              _cache[17] || (_cache[17] = createElementVNode("b", null, "交卷校验", -1)),
              createElementVNode("em", null, toDisplayString(totalItems.value - answeredCount.value > 0 ? '还有 ' + (totalItems.value - answeredCount.value) + ' 题未答' : '已全部作答'), 1)
            ])
          ], 2)
        ]))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_20, [
      (view.state === 'loading')
        ? (openBlock(), createElementBlock("section", _hoisted_21, [...(_cache[19] || (_cache[19] = [
            createElementVNode("div", { class: "zdd-sk zdd-sk-head" }, null, -1),
            createElementVNode("div", { class: "zdd-sk zdd-sk-line" }, null, -1),
            createElementVNode("div", { class: "zdd-sk zdd-sk-line is-short" }, null, -1),
            createElementVNode("div", { class: "zdd-sk zdd-sk-card" }, null, -1)
          ]))]))
        : (view.state === 'empty')
          ? (openBlock(), createElementBlock("section", _hoisted_22, [
              _cache[20] || (_cache[20] = createElementVNode("span", {
                class: "zdd-empty-glyph",
                "aria-hidden": "true"
              }, "卷", -1)),
              createElementVNode("p", _hoisted_23, toDisplayString(view.error || '你现在没有进行中的考试'), 1),
              _cache[21] || (_cache[21] = createElementVNode("p", { class: "zdd-empty-sub" }, "从「考生考试工作台」点「开始/继续作答」进入，本页只承接已开的卷。", -1)),
              createElementVNode("button", {
                class: "zdd-btn is-primary",
                type: "button",
                onClick: goWorkbench
              }, "回考生工作台")
            ]))
          : (view.state === 'error')
            ? (openBlock(), createElementBlock("section", _hoisted_24, [
                _cache[22] || (_cache[22] = createElementVNode("span", {
                  class: "zdd-empty-glyph",
                  "aria-hidden": "true"
                }, "!", -1)),
                _cache[23] || (_cache[23] = createElementVNode("p", { class: "zdd-empty-main" }, "答卷载入失败", -1)),
                createElementVNode("p", _hoisted_25, toDisplayString(view.error), 1),
                createElementVNode("button", {
                  class: "zdd-btn is-primary",
                  type: "button",
                  onClick: reloadAll
                }, "重试")
              ]))
            : (receiptOn.value)
              ? (openBlock(), createElementBlock("section", _hoisted_26, [
                  createElementVNode("div", _hoisted_27, [
                    createElementVNode("h2", null, toDisplayString(info.state_key === 'void' ? '答卷已作废' : (info.state_key === 'doing' ? '交卷回执' : '答卷回看')), 1),
                    (info.state_key === 'void')
                      ? (openBlock(), createElementBlock("p", _hoisted_28, "作废原因：" + toDisplayString(info.void_reason || '—'), 1))
                      : (openBlock(), createElementBlock("p", _hoisted_29, " 交卷时间 " + toDisplayString(info.submit_time || '—') + " · 用时 " + toDisplayString(info.use_minutes || 0) + " 分钟 · 试卷满分 " + toDisplayString(numText(info.paper_total)) + " · 及格线 " + toDisplayString(numText(info.pass_score)), 1))
                  ]),
                  createElementVNode("div", _hoisted_30, [
                    createElementVNode("div", _hoisted_31, [
                      _cache[24] || (_cache[24] = createElementVNode("span", { class: "zdd-kpi-label" }, "卷面得分", -1)),
                      createElementVNode("b", _hoisted_32, toDisplayString(numText(info.total_score)), 1)
                    ]),
                    createElementVNode("div", _hoisted_33, [
                      _cache[25] || (_cache[25] = createElementVNode("span", { class: "zdd-kpi-label" }, "客观题得分", -1)),
                      createElementVNode("b", _hoisted_34, toDisplayString(numText(info.objective_score)), 1)
                    ]),
                    createElementVNode("div", _hoisted_35, [
                      _cache[26] || (_cache[26] = createElementVNode("span", { class: "zdd-kpi-label" }, "未作答", -1)),
                      createElementVNode("b", _hoisted_36, toDisplayString(Math.max(totalItems.value - answeredCount.value, 0)), 1)
                    ]),
                    createElementVNode("div", {
                      class: normalizeClass(["zdd-kpi", passed.value ? 'is-ok' : 'is-danger'])
                    }, [
                      _cache[27] || (_cache[27] = createElementVNode("span", { class: "zdd-kpi-label" }, "及格判定", -1)),
                      createElementVNode("b", _hoisted_37, toDisplayString(passed.value ? '及格' : '不及格'), 1)
                    ], 2)
                  ]),
                  (num(info.short_cnt) > 0)
                    ? (openBlock(), createElementBlock("p", _hoisted_38, " 本卷含 " + toDisplayString(info.short_cnt) + " 道简答题，简答需人工阅卷，当前得分为客观题合计。 ", 1))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_39, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(parts.value, (p) => {
                      return (openBlock(), createElementBlock("div", {
                        key: p.part_id,
                        class: "zdd-receipt-part"
                      }, [
                        createElementVNode("h3", null, [
                          createTextVNode(toDisplayString(p.title), 1),
                          createElementVNode("em", null, "（" + toDisplayString(p.items.length) + " 题）", 1)
                        ]),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(p.items, (it) => {
                          return (openBlock(), createElementBlock("div", {
                            key: it.shiti_id,
                            class: "zdd-receipt-row"
                          }, [
                            createElementVNode("span", _hoisted_40, "第 " + toDisplayString(it.item_no) + " 题", 1),
                            createElementVNode("span", _hoisted_41, toDisplayString(it.type), 1),
                            createElementVNode("span", {
                              class: "zdd-receipt-mine",
                              title: answerOf(it) || '未作答'
                            }, toDisplayString(answerOf(it) || '未作答'), 9, _hoisted_42),
                            createElementVNode("span", {
                              class: "zdd-receipt-std",
                              title: it.std || '—'
                            }, toDisplayString(it.std || '—'), 9, _hoisted_43),
                            createElementVNode("span", {
                              class: normalizeClass(["zdd-receipt-flag", flagTone(it)])
                            }, toDisplayString(flagText(it)), 3),
                            createElementVNode("span", _hoisted_44, toDisplayString(numText(scoreOf(it))), 1)
                          ]))
                        }), 128))
                      ]))
                    }), 128))
                  ]),
                  createElementVNode("div", { class: "zdd-receipt-foot" }, [
                    createElementVNode("button", {
                      class: "zdd-btn is-primary",
                      type: "button",
                      onClick: goMySheet
                    }, "查看答卷"),
                    createElementVNode("button", {
                      class: "zdd-btn is-ghost",
                      type: "button",
                      onClick: goWorkbench
                    }, "返回工作台")
                  ])
                ]))
              : (currentPart.value && currentItem.value)
                ? (openBlock(), createElementBlock("section", _hoisted_45, [
                    createElementVNode("div", _hoisted_46, [
                      createElementVNode("h2", null, toDisplayString(currentPart.value.title || ('第 ' + (stepIndex.value + 1) + ' 大题')), 1),
                      createElementVNode("p", _hoisted_47, [
                        createElementVNode("span", _hoisted_48, toDisplayString(currentPart.value.type || '综合'), 1),
                        createElementVNode("span", null, "已答 " + toDisplayString(partAnswered(currentPart.value)) + " / " + toDisplayString(currentPart.value.items.length) + " 题", 1),
                        (currentPart.value.score)
                          ? (openBlock(), createElementBlock("span", _hoisted_49, "本大题 " + toDisplayString(numText(currentPart.value.score)) + " 分", 1))
                          : createCommentVNode("", true)
                      ]),
                      (currentPart.value.guide)
                        ? (openBlock(), createElementBlock("p", _hoisted_50, toDisplayString(currentPart.value.guide), 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(pagedItems.value, (it) => {
                        return (openBlock(), createElementBlock("button", {
                          key: 'nav' + it.shiti_id,
                          class: normalizeClass(["zdd-chip", chipClass(it)]),
                          type: "button",
                          title: '第 ' + it.item_no + ' 题' + (it.type ? ' · ' + it.type : ''),
                          onClick: $event => (goItem(it))
                        }, [
                          createTextVNode(toDisplayString(it.item_no) + " ", 1),
                          (marked[it.shiti_id])
                            ? (openBlock(), createElementBlock("i", _hoisted_53))
                            : createCommentVNode("", true)
                        ], 10, _hoisted_52))
                      }), 128))
                    ]),
                    (partItems.value.length > NAV_PAGE)
                      ? (openBlock(), createBlock(_component_el_pagination, {
                          key: 0,
                          class: "zdd-pager",
                          small: "",
                          layout: "prev, pager, next",
                          "page-size": NAV_PAGE,
                          "pager-count": 5,
                          total: partItems.value.length,
                          "current-page": navPage.value,
                          onCurrentChange: onNavPage
                        }, null, 8, ["total", "current-page"]))
                      : createCommentVNode("", true),
                    createElementVNode("article", _hoisted_54, [
                      createElementVNode("div", _hoisted_55, [
                        createElementVNode("span", _hoisted_56, "第 " + toDisplayString(currentItem.value.item_no) + " 题", 1),
                        createElementVNode("span", _hoisted_57, toDisplayString(currentItem.value.type), 1),
                        createElementVNode("span", _hoisted_58, toDisplayString(numText(currentItem.value.score)) + " 分", 1),
                        createElementVNode("button", {
                          class: "zdd-link zdd-q-flag",
                          type: "button",
                          onClick: _cache[1] || (_cache[1] = $event => (toggleMark(currentItem.value)))
                        }, toDisplayString(marked[currentItem.value.shiti_id] ? '取消标记' : '标记本题'), 1)
                      ]),
                      createElementVNode("h3", _hoisted_59, toDisplayString(currentItem.value.title || '（题干缺失）'), 1),
                      (currentItem.value.type === '单选')
                        ? (openBlock(), createElementBlock("div", _hoisted_60, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(currentItem.value.options, (op) => {
                              return (openBlock(), createElementBlock("button", {
                                key: 's' + op.label,
                                class: normalizeClass(["zdd-opt", { 'is-picked': answerOf(currentItem.value) === op.label }]),
                                type: "button",
                                "aria-checked": answerOf(currentItem.value) === op.label,
                                role: "radio",
                                onClick: $event => (pickSingle(currentItem.value, op.label))
                              }, [
                                createElementVNode("span", _hoisted_62, toDisplayString(op.label), 1),
                                createElementVNode("span", _hoisted_63, toDisplayString(op.title), 1)
                              ], 10, _hoisted_61))
                            }), 128))
                          ]))
                        : (currentItem.value.type === '多选')
                          ? (openBlock(), createElementBlock("div", _hoisted_64, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(currentItem.value.options, (op) => {
                                return (openBlock(), createElementBlock("button", {
                                  key: 'm' + op.label,
                                  class: normalizeClass(["zdd-opt is-multi", { 'is-picked': isPicked(currentItem.value, op.label) }]),
                                  type: "button",
                                  "aria-checked": isPicked(currentItem.value, op.label),
                                  role: "checkbox",
                                  onClick: $event => (pickMulti(currentItem.value, op.label))
                                }, [
                                  createElementVNode("span", _hoisted_66, toDisplayString(op.label), 1),
                                  createElementVNode("span", _hoisted_67, toDisplayString(op.title), 1)
                                ], 10, _hoisted_65))
                              }), 128))
                            ]))
                          : (currentItem.value.type === '判断')
                            ? (openBlock(), createElementBlock("div", _hoisted_68, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(judgeOptions), (op) => {
                                  return (openBlock(), createElementBlock("button", {
                                    key: 'j' + op,
                                    class: normalizeClass(["zdd-opt", { 'is-picked': answerOf(currentItem.value) === op }]),
                                    type: "button",
                                    role: "radio",
                                    "aria-checked": answerOf(currentItem.value) === op,
                                    onClick: $event => (pickSingle(currentItem.value, op))
                                  }, [
                                    createElementVNode("span", _hoisted_70, toDisplayString(op === '正确' ? '√' : '×'), 1),
                                    createElementVNode("span", _hoisted_71, toDisplayString(op), 1)
                                  ], 10, _hoisted_69))
                                }), 128))
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_72, [
                                createElementVNode("textarea", {
                                  class: "zdd-textarea",
                                  value: answerOf(currentItem.value),
                                  maxlength: "2000",
                                  rows: "6",
                                  placeholder: "请输入作答内容，失焦后自动保存（最多 2000 字）",
                                  onInput: _cache[2] || (_cache[2] = $event => (onTextInput(currentItem.value, $event))),
                                  onBlur: _cache[3] || (_cache[3] = $event => (flushItem(currentItem.value)))
                                }, null, 40, _hoisted_73),
                                createElementVNode("span", _hoisted_74, toDisplayString((answerOf(currentItem.value) || '').length) + " / 2000", 1)
                              ])),
                      createElementVNode("div", _hoisted_75, [
                        createElementVNode("button", {
                          class: "zdd-btn is-ghost",
                          type: "button",
                          disabled: isFirst.value,
                          onClick: prevItem
                        }, "上一题", 8, _hoisted_76),
                        _cache[28] || (_cache[28] = createElementVNode("span", { class: "zdd-q-tip" }, "切题自动暂存 · 快捷键 ← → 切题，1~4 选项，Ctrl+Enter 交卷", -1)),
                        createElementVNode("button", {
                          class: "zdd-btn is-primary",
                          type: "button",
                          disabled: isLast.value && isLastPart.value,
                          onClick: nextItem
                        }, toDisplayString(isLast.value && isLastPart.value ? '已是最后一题' : '下一题'), 9, _hoisted_77)
                      ])
                    ])
                  ]))
                : (openBlock(), createElementBlock("section", _hoisted_78, [
                    _cache[29] || (_cache[29] = createElementVNode("span", {
                      class: "zdd-empty-glyph",
                      "aria-hidden": "true"
                    }, "题", -1)),
                    _cache[30] || (_cache[30] = createElementVNode("p", { class: "zdd-empty-main" }, "这份试卷还没有题目", -1)),
                    _cache[31] || (_cache[31] = createElementVNode("p", { class: "zdd-empty-sub" }, "请联系管理员补全试卷大题与试题后再开考。", -1)),
                    createElementVNode("button", {
                      class: "zdd-btn is-primary",
                      type: "button",
                      onClick: reloadAll
                    }, "重试")
                  ]))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: modal.help,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((modal.help) = $event)),
      title: "考试须知",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zdd-btn is-primary",
          type: "button",
          onClick: _cache[4] || (_cache[4] = $event => (modal.help = false))
        }, "我知道了")
      ]),
      default: withCtx(() => [
        _cache[32] || (_cache[32] = createElementVNode("div", { class: "zdd-help" }, [
          createElementVNode("p", null, [
            createElementVNode("b", null, "计时："),
            createTextVNode("倒计时以服务器时间为准，切屏、刷新都不会暂停；剩 5 分钟转橙、剩 1 分钟转红。")
          ]),
          createElementVNode("p", null, [
            createElementVNode("b", null, "保存："),
            createTextVNode("选择题点选即存、简答题失焦即存，右上角显示「已保存 时:分:秒」；失败可点「重试」。")
          ]),
          createElementVNode("p", null, [
            createElementVNode("b", null, "交卷："),
            createTextVNode("交卷前会列未答题号；确认后不可撤销、不可再改答案。")
          ]),
          createElementVNode("p", null, [
            createElementVNode("b", null, "留痕："),
            createTextVNode("切屏、离开页面、断线重连都会被记录，作为考务过程记录。")
          ])
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: modal.submit,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((modal.submit) = $event)),
      title: "交卷校验",
      width: "640px",
      "append-to-body": "",
      "close-on-click-modal": !modal.submitting
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zdd-btn is-ghost",
          type: "button",
          disabled: modal.submitting,
          onClick: _cache[6] || (_cache[6] = $event => (modal.submit = false))
        }, "继续作答", 8, _hoisted_90),
        createElementVNode("button", {
          class: "zdd-btn is-primary",
          type: "button",
          disabled: modal.submitting,
          onClick: _cache[7] || (_cache[7] = $event => (doSubmit(false)))
        }, toDisplayString(modal.submitting ? '交卷中…' : (checks.unanswered.length ? '仍有 ' + checks.unanswered.length + ' 题未答，确认交卷' : '确认交卷')), 9, _hoisted_91)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_79, [
          createElementVNode("div", _hoisted_80, [
            createElementVNode("span", _hoisted_81, toDisplayString(checks.answered), 1),
            _cache[33] || (_cache[33] = createElementVNode("span", { class: "zdd-check-label" }, "已答", -1)),
            createElementVNode("span", _hoisted_82, toDisplayString(Math.max(checks.total - checks.answered, 0)), 1),
            _cache[34] || (_cache[34] = createElementVNode("span", { class: "zdd-check-label" }, "未答", -1)),
            createElementVNode("span", _hoisted_83, toDisplayString(markedCount.value), 1),
            _cache[35] || (_cache[35] = createElementVNode("span", { class: "zdd-check-label" }, "标记", -1)),
            createElementVNode("span", _hoisted_84, toDisplayString(remainText.value), 1),
            _cache[36] || (_cache[36] = createElementVNode("span", { class: "zdd-check-label" }, "剩余", -1))
          ]),
          (checks.unanswered.length)
            ? (openBlock(), createElementBlock("div", _hoisted_85, [
                createElementVNode("p", _hoisted_86, "未答题号（" + toDisplayString(checks.unanswered.length) + " 题）", 1),
                createElementVNode("div", _hoisted_87, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(checks.unanswered, (u) => {
                    return (openBlock(), createElementBlock("button", {
                      key: 'u' + u.shiti_id,
                      class: "zdd-chip is-miss",
                      type: "button",
                      onClick: $event => (jumpUnanswered(u))
                    }, toDisplayString(u.partNo) + "-" + toDisplayString(u.item_no), 9, _hoisted_88))
                  }), 128))
                ])
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_89, "已全部作答。")),
          _cache[37] || (_cache[37] = createElementVNode("p", { class: "zdd-check-warn" }, "交卷后不可撤销、不可修改答案；含简答题的卷先置「已交卷」等人工阅卷。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "close-on-click-modal"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c1035c8a"]]);

export { Page, Page as default };
