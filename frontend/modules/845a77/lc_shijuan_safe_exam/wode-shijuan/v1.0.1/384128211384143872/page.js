const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, createTextVNode, createCommentVNode, Fragment, renderList, withDirectives, vModelText, unref, withKeys, withModifiers, vShow, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wsj-page",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "wsj-top" };
const _hoisted_3 = { class: "wsj-id" };
const _hoisted_4 = { class: "wsj-sub" };
const _hoisted_5 = { class: "wsj-metrics" };
const _hoisted_6 = { class: "wsj-metric is-live" };
const _hoisted_7 = { class: "wsj-metric-num" };
const _hoisted_8 = { class: "wsj-metric-hint" };
const _hoisted_9 = { class: "wsj-metric is-wait" };
const _hoisted_10 = { class: "wsj-metric-num" };
const _hoisted_11 = { class: "wsj-metric-hint" };
const _hoisted_12 = { class: "wsj-metric is-done" };
const _hoisted_13 = { class: "wsj-metric-num" };
const _hoisted_14 = { class: "wsj-metric-hint" };
const _hoisted_15 = { class: "wsj-metric is-notready" };
const _hoisted_16 = { class: "wsj-metric-num" };
const _hoisted_17 = { class: "wsj-top-ops" };
const _hoisted_18 = ["title"];
const _hoisted_19 = { class: "wsj-auto-num" };
const _hoisted_20 = {
  class: "wsj-filter",
  "aria-label": "筛选"
};
const _hoisted_21 = {
  class: "wsj-chips",
  role: "group",
  "aria-label": "四态筛选"
};
const _hoisted_22 = ["onClick"];
const _hoisted_23 = { class: "wsj-chip-cnt" };
const _hoisted_24 = { class: "wsj-filter-right" };
const _hoisted_25 = ["title"];
const _hoisted_26 = {
  class: "wsj-timeline",
  "aria-label": "试卷时间轴"
};
const _hoisted_27 = {
  key: 0,
  class: "wsj-skeleton-wrap"
};
const _hoisted_28 = {
  key: 1,
  class: "wsj-state"
};
const _hoisted_29 = { class: "wsj-state-sub" };
const _hoisted_30 = {
  key: 2,
  class: "wsj-state"
};
const _hoisted_31 = { class: "wsj-state-main" };
const _hoisted_32 = { class: "wsj-state-sub" };
const _hoisted_33 = ["href"];
const _hoisted_34 = {
  key: 3,
  class: "wsj-body"
};
const _hoisted_35 = {
  class: "wsj-axis",
  "aria-label": "日期刻度"
};
const _hoisted_36 = {
  key: 0,
  class: "wsj-axis-err"
};
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "wsj-axis-md" };
const _hoisted_39 = { class: "wsj-axis-wk" };
const _hoisted_40 = { class: "wsj-axis-cnt" };
const _hoisted_41 = { class: "wsj-nodes" };
const _hoisted_42 = ["data-day"];
const _hoisted_43 = ["onClick"];
const _hoisted_44 = { class: "wsj-group-day" };
const _hoisted_45 = { class: "wsj-group-week" };
const _hoisted_46 = { class: "wsj-group-cnt" };
const _hoisted_47 = { class: "wsj-group-fold" };
const _hoisted_48 = ["data-plan", "onClick", "onKeydown"];
const _hoisted_49 = { class: "wsj-node-main" };
const _hoisted_50 = { class: "wsj-node-line1" };
const _hoisted_51 = { class: "wsj-node-paper" };
const _hoisted_52 = { class: "wsj-node-line2" };
const _hoisted_53 = { class: "wsj-node-line3" };
const _hoisted_54 = { class: "wsj-node-win" };
const _hoisted_55 = { class: "wsj-node-line4" };
const _hoisted_56 = { key: 0 };
const _hoisted_57 = { key: 1 };
const _hoisted_58 = {
  key: 2,
  class: "wsj-node-bind"
};
const _hoisted_59 = ["disabled", "title", "onClick"];
const _hoisted_60 = { class: "wsj-reason" };
const _hoisted_61 = { class: "wsj-node-links" };
const _hoisted_62 = ["onClick"];
const _hoisted_63 = ["disabled", "onClick"];
const _hoisted_64 = ["onClick"];
const _hoisted_65 = {
  key: 0,
  class: "wsj-detail-loading"
};
const _hoisted_66 = {
  key: 1,
  class: "wsj-detail-error"
};
const _hoisted_67 = ["onClick"];
const _hoisted_68 = { class: "wsj-dgroup-head" };
const _hoisted_69 = { class: "wsj-dgroup-cnt" };
const _hoisted_70 = { class: "wsj-dlist" };
const _hoisted_71 = { class: "wsj-dlabel" };
const _hoisted_72 = { class: "wsj-dvalue" };
const _hoisted_73 = {
  key: 0,
  class: "wsj-detail-empty"
};
const _hoisted_74 = { class: "wsj-foot" };
const _hoisted_75 = { class: "wsj-foot-total" };
const _hoisted_76 = {
  key: 0,
  class: "wsj-confirm"
};
const _hoisted_77 = { class: "wsj-confirm-paper" };
const _hoisted_78 = { class: "wsj-confirm-row" };
const _hoisted_79 = { class: "wsj-confirm-row" };
const PER_PAGE = 8;
const BASE_MODEL = 'lc_shijuan_safe_exam';
const ANSWER_ROUTE = '/dynamic/lc_dajuan_safe_exam/dajuan-dati';
const PROGRESS_ROUTE = '/dynamic/lc_shijuan_safe_exam/zyfp-sygk';
const PLAN_ROUTE = '/dynamic/lc_kaoshi_jihua_safe_exam/wode-jihua';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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

const PAPER_FORM_PATH = '/app/' + appId + '/dynamic/' + BASE_MODEL + '/form';
const APPLY_FORM_PATH = '/app/' + appId + '/dynamic/lc_kaoshi_baoming_safe_exam/form';
const PLAN_PATH = '/app' + PLAN_ROUTE;

const stateChips = ref([
  { key: 'all', label: '全部', count: 0 },
  { key: 'wait', label: '待开考', count: 0 },
  { key: 'live', label: '可开考', count: 0 },
  { key: 'done', label: '已结束', count: 0 },
  { key: 'notready', label: '未就绪', count: 0 }
]);

const nodes = reactive({ state: 'loading', items: [], error: '' });
const metrics = reactive({ node_cnt: 0, wait_cnt: 0, live_cnt: 0, done_cnt: 0, notready_cnt: 0, paper_cnt: 0, next_exam_at: '', live_left_minutes: null });
const scale = reactive({ state: '', items: [] });
const detailMap = reactive({});
const folded = reactive({});

const stateKey = ref('all');
const keyword = ref('');
const sortAsc = ref(true);
const page = ref(1);
const openId = ref('');
const focusId = ref('');
const activeDay = ref('');
const refreshing = ref(false);
const autoPaused = ref(false);
const ringLeft = ref(60);
const notice = ref('');
const noticeTone = ref('info');
const userId = ref('');
const userName = ref('');
const deptName = ref('');
const workName = ref('');
const nowTick = ref(Date.now());
const loadedAt = ref(Date.now());
const scrollRef = ref(null);

const paperOpen = ref(false);
const paperFormId = ref('');
const paperTitle = ref('');
const applyOpen = ref(false);
const applyFormId = ref('');
const applyTitle = ref('');
const confirmOpen = ref(false);
const confirmNode = ref(null);
const starting = ref(false);

let secondTimer = null;
let minuteTimer = null;
let kwTimer = null;
let nodeSeq = 0;
let metricSeq = 0;
let scaleSeq = 0;
let noticeTimer = null;

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};

const fmt = (text) => {
  if (!text) return '—'
  const s = String(text).replace('T', ' ');
  return s.slice(0, 16)
};
const dayOf = (text) => {
  if (!text) return ''
  return String(text).replace('T', ' ').slice(0, 10)
};
const weekdayOf = (text) => {
  const day = dayOf(text);
  if (!day) return ''
  const d = new Date(day + 'T00:00:00');
  return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()]
};

const headSub = computed(() => {
  const who = userName.value || '本人';
  const parts = [who, deptName.value, workName.value].filter(Boolean);
  return parts.join(' · ') + ' · 共 ' + (metrics.node_cnt || 0) + ' 个可考节点'
});
const liveHint = computed(() => {
  if (metrics.live_cnt && metrics.live_left_minutes !== null && metrics.live_left_minutes !== undefined) {
    return '剩余 ' + remainOf() + ' 分钟'
  }
  return '当前无窗内考试'
});
const nextExamText = computed(() => {
  if (!metrics.next_exam_at) return '—'
  return fmt(metrics.next_exam_at)
});
const emptyMain = computed(() => {
  if (stateKey.value !== 'all' && !keyword.value) return '「' + chipLabel(stateKey.value) + '」没有节点'
  if (keyword.value) return '没有匹配「' + keyword.value + '」的试卷'
  return '还没有你可考的试卷'
});
const emptySub = computed(() => {
  if (stateKey.value !== 'all' || keyword.value) return '换个筛选条件，或清除筛选看全部节点'
  return '报名审核通过后，这里会出现按开考时间排列的节点'
});
const planPath = PLAN_PATH;

const chipLabel = (key) => {
  const hit = stateChips.value.find((c) => c.key === key);
  return hit ? hit.label : ''
};

const elapsedMin = () => Math.max(0, Math.floor((nowTick.value - loadedAt.value) / 60000));
const remainOf = (kind) => {
  const base = metrics.live_left_minutes ;
  if (base === null || base === undefined || base === '') return 0
  return Math.max(0, Math.round(Number(base)) - elapsedMin())
};

const leftText = (node) => {
  if (node.node_state === 'done') return '考试时间已结束'
  if (node.node_state === 'notready') return node.paper_id ? '计划未发布或已终止' : '试卷未绑定'
  const useMinute = node.node_state === 'live' ? 'minutes_left' : 'minutes_to_start';
  const base = node[useMinute];
  if (base === null || base === undefined || base === '') return '时间未定'
  const left = Math.max(0, Math.round(Number(base)) - elapsedMin());
  if (node.node_state === 'live') return '距结束 剩余 ' + left + ' 分钟'
  return '距开考 ' + left + ' 分钟'
};
const leftTone = (node) => {
  if (node.node_state === 'live') {
    const left = Math.max(0, Math.round(Number(node.minutes_left || 0)) - elapsedMin());
    if (left <= 5) return 'is-danger'
    if (left <= 15) return 'is-warn'
    return 'is-live'
  }
  if (node.node_state === 'done') return 'is-done'
  if (node.node_state === 'notready') return 'is-warn'
  return 'is-wait'
};
const reasonOf = (node) => {
  if (node.node_state === 'live') return '窗内可开考，进入前需确认'
  if (node.node_state === 'wait') return '未到开考时间，按钮禁用'
  if (node.node_state === 'done') return '考试时间已结束，可查看进度'
  if (!node.paper_id) return '试卷未绑定，请联系考试管理员'
  return '计划未发布或已终止，暂不可开考'
};

const sortedNodes = computed(() => {
  const list = nodes.items.slice();
  list.sort((a, b) => {
    const ta = String(a.exam_start || '');
    const tb = String(b.exam_start || '');
    if (ta === tb) return String(a.plan_id).localeCompare(String(b.plan_id))
    return sortAsc.value ? (ta < tb ? -1 : 1) : (ta > tb ? -1 : 1)
  });
  return list
});
const filteredNodes = computed(() => sortedNodes.value);
const pageNodes = computed(() => {
  const start = (page.value - 1) * PER_PAGE;
  return filteredNodes.value.slice(start, start + PER_PAGE)
});
const pageGroups = computed(() => {
  const out = [];
  const map = {};
  pageNodes.value.forEach((node) => {
    const day = dayOf(node.exam_start);
    if (!map[day]) {
      map[day] = { day, md: day.slice(5), full: day, week: weekdayOf(node.exam_start), nodes: [] };
      out.push(map[day]);
    }
    map[day].nodes.push(node);
  });
  return out
});

const axisItems = computed(() => {
  if (scale.items.length) {
    return scale.items.map((row) => ({
      day: String(row.exam_date || '').slice(0, 10),
      md: String(row.day_label || '').slice(0, 5),
      week: String(row.day_label || '').slice(6),
      cnt: Number(row.node_cnt || 0)
    }))
  }
  return pageGroups.value.map((g) => ({ day: g.day, md: g.md, week: g.week, cnt: g.nodes.length }))
});

const syncChipCounts = () => {
  const all = metrics.node_cnt || 0;
  const cnt = { all, wait: metrics.wait_cnt || 0, live: metrics.live_cnt || 0, done: metrics.done_cnt || 0, notready: metrics.notready_cnt || 0 };
  stateChips.value = stateChips.value.map((c) => ({ ...c, count: cnt[c.key] || 0 }));
};

const markNotice = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'info';
  if (noticeTimer) window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => { notice.value = ''; }, 5200);
};

const backendParams = () => ({ userId: userId.value, st: stateKey.value, kw: keyword.value });

const loadNodes = async () => {
  const seq = ++nodeSeq;
  nodes.state = nodes.items.length ? 'refreshing' : 'loading';
  try {
    const res = await callService('wode_shijuan_nodes', backendParams());
    if (seq !== nodeSeq) return
    nodes.items = rowsOf(res);
    nodes.state = nodes.items.length ? 'ready' : 'empty';
    nodes.error = '';
    loadedAt.value = Date.now();
    if (page.value > 1 && pageNodes.value.length === 0) page.value = 1;
  } catch (e) {
    if (seq !== nodeSeq) return
    nodes.state = 'error';
    nodes.error = msgOf(e);
    markNotice('时间轴加载失败：' + msgOf(e), 'danger');
  }
};

const loadMetrics = async () => {
  const seq = ++metricSeq;
  try {
    const res = await callService('wode_shijuan_metrics', { userId: userId.value });
    if (seq !== metricSeq) return
    const row = rowsOf(res)[0] || {};
    Object.keys(metrics).forEach((k) => { metrics[k] = row[k] !== undefined ? row[k] : metrics[k]; });
    syncChipCounts();
  } catch (e) {
    markNotice('指标加载失败，数值可能过期', 'warn');
  }
};

const loadScale = async () => {
  const seq = ++scaleSeq;
  try {
    const res = await callService('wode_shijuan_scale', { userId: userId.value, st: stateKey.value });
    if (seq !== scaleSeq) return
    scale.items = rowsOf(res);
    scale.state = scale.items.length ? 'ready' : 'empty';
  } catch (e) {
    scale.state = 'error';
  }
};

const loadDetail = async (node, force) => {
  const key = String(node.plan_id);
  const cached = detailMap[key];
  if (cached && cached.state === 'ready' && !force) return
  detailMap[key] = { state: 'loading', rows: (cached && cached.rows) || [] };
  try {
    const res = await callService('wode_shijuan_node_detail', { planId: key, userId: userId.value });
    detailMap[key] = { state: 'ready', rows: rowsOf(res) };
  } catch (e) {
    detailMap[key] = { state: 'error', rows: (cached && cached.rows) || [], error: msgOf(e) };
  }
};

const detailState = (planId) => {
  const hit = detailMap[String(planId)];
  return hit ? hit.state : 'loading'
};
const detailGroups = (planId) => {
  const hit = detailMap[String(planId)];
  if (!hit || !hit.rows) return []
  const order = ['paper', 'session', 'apply'];
  const out = [];
  order.forEach((key) => {
    const rows = hit.rows.filter((r) => String(r.group_key) === key);
    if (rows.length) {
      out.push({ key, name: rows[0].group_name || key, rows: rows.slice().sort((a, b) => Number(a.seq) - Number(b.seq)) });
    }
  });
  return out
};

const reloadAll = async (manual) => {
  if (refreshing.value) return
  refreshing.value = true;
  try {
    await Promise.all([loadMetrics(), loadNodes(), loadScale()]);
    if (openId.value) {
      const node = nodes.items.find((n) => String(n.plan_id) === openId.value);
      if (node) await loadDetail(node, true);
    }
    ringLeft.value = 60;
    if (manual) markNotice('已刷新 ' + fmt(new Date().toISOString()) + ' 的数据', 'info');
  } finally {
    refreshing.value = false;
  }
};

const toggleNode = (node) => {
  const key = String(node.plan_id);
  if (openId.value === key) {
    openId.value = '';
    syncQuery();
    return
  }
  openId.value = key;
  activeDay.value = dayOf(node.exam_start);
  loadDetail(node, false);
  syncQuery();
};

const toggleGroup = (day) => {
  folded[day] = !folded[day];
};

const applyState = (key) => {
  if (stateKey.value === key) return
  stateKey.value = key;
  page.value = 1;
  openId.value = '';
  syncQuery();
  loadNodes();
  loadScale();
};

const onKeyword = () => {
  if (kwTimer) window.clearTimeout(kwTimer);
  kwTimer = window.setTimeout(() => {
    page.value = 1;
    openId.value = '';
    syncQuery();
    loadNodes();
  }, 300);
};

const toggleSort = () => {
  sortAsc.value = !sortAsc.value;
  page.value = 1;
  syncQuery();
};

const clearFilter = () => {
  stateKey.value = 'all';
  keyword.value = '';
  page.value = 1;
  openId.value = '';
  syncQuery();
  loadNodes();
  loadScale();
};

const turnPage = (next) => {
  const max = Math.max(1, Math.ceil(filteredNodes.value.length / PER_PAGE));
  page.value = Math.min(Math.max(1, Number(next) || 1), max);
  openId.value = '';
  syncQuery();
  if (scrollRef.value) scrollRef.value.scrollTop = 0;
};

const jumpToDay = (item) => {
  activeDay.value = item.day;
  const hit = sortedNodes.value.findIndex((n) => dayOf(n.exam_start) === item.day);
  if (hit >= 0) {
    const nextPage = Math.floor(hit / PER_PAGE) + 1;
    if (nextPage !== page.value) {
      page.value = nextPage;
      openId.value = '';
      syncQuery();
    }
    const node = sortedNodes.value[hit];
    focusId.value = String(node.plan_id);
    window.setTimeout(() => {
      const el = scrollRef.value ? scrollRef.value.querySelector('[data-plan="' + focusId.value + '"]') : null;
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    window.setTimeout(() => { focusId.value = ''; }, 1800);
    return
  }
  const el = scrollRef.value ? scrollRef.value.querySelector('[data-day="' + item.day + '"]') : null;
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const focusStep = (delta) => {
  const list = pageNodes.value;
  if (!list.length) return
  const current = list.findIndex((n) => String(n.plan_id) === focusId.value);
  const next = Math.min(list.length - 1, Math.max(0, (current < 0 ? 0 : current) + delta));
  focusId.value = String(list[next].plan_id);
  const el = scrollRef.value ? scrollRef.value.querySelector('[data-plan="' + focusId.value + '"]') : null;
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

const onKeydown = (ev) => {
  if (ev.key === 'ArrowDown') {
    ev.preventDefault();
    focusStep(1);
  } else if (ev.key === 'ArrowUp') {
    ev.preventDefault();
    focusStep(-1);
  } else if (ev.key === ' ') {
    const hit = pageNodes.value.find((n) => String(n.plan_id) === focusId.value);
    if (hit) {
      ev.preventDefault();
      askExam(hit);
    }
  }
};

const registryHas = async (route) => {
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route } });
    const d = payloadOf(res);
    const row = Array.isArray(d) ? d[0] : d;
    return !!(row && (row.currentVersion || row.current_version || row.version))
  } catch (e) {
    return false
  }
};

const askExam = async (node) => {
  if (!node) return
  if (node.node_state !== 'live') {
    markNotice(reasonOf(node), 'warn');
    return
  }
  const ok = await registryHas(ANSWER_ROUTE);
  if (!ok) {
    markNotice('答题页（dajuan-dati）还没上线，先在本页盯时间窗', 'warn');
    return
  }
  confirmNode.value = node;
  confirmOpen.value = true;
};

const startExam = async () => {
  const node = confirmNode.value;
  if (!node) return
  starting.value = true;
  const query = new URLSearchParams();
  query.set('allocId', String(node.apply_id || ''));
  query.set('allocSource', 'apply');
  query.set('planId', String(node.plan_id));
  query.set('paperId', String(node.paper_id || ''));
  if (node.session_id) query.set('sessionId', String(node.session_id));
  query.set('from', 'wsj');
  query.set('st', stateKey.value);
  window.setTimeout(() => { starting.value = false; }, 4000);
  window.location.href = '/app/' + appId + ANSWER_ROUTE + '?' + query.toString();
};

const goProgress = async (node) => {
  const ok = await registryHas(PROGRESS_ROUTE);
  if (!ok) {
    markNotice('资源使用概况（zyfp-sygk）还没上线，先在本页看试卷结构', 'warn');
    return
  }
  window.location.href = '/app/' + appId + PROGRESS_ROUTE + '?planId=' + encodeURIComponent(String(node.plan_id));
};

const openPaper = (node) => {
  if (!node.paper_id) {
    markNotice('该节点还没有绑定试卷', 'warn');
    return
  }
  paperFormId.value = String(node.paper_id);
  paperTitle.value = '试卷 · ' + (node.paper_no || node.paper_title || '');
  paperOpen.value = true;
};

const openApply = (node) => {
  if (!node.apply_id) {
    markNotice('该节点没有可查看的报名记录', 'warn');
    return
  }
  applyFormId.value = String(node.apply_id);
  applyTitle.value = '我的报名 · ' + (node.apply_no || node.plan_no || '');
  applyOpen.value = true;
};

const toggleAuto = () => {
  autoPaused.value = !autoPaused.value;
  ringLeft.value = 60;
};

const syncQuery = () => {
  const url = new URL(window.location.href);
  const setOrDrop = (key, value) => {
    if (value === null || value === undefined || value === '' || value === 'all' && key === 'st' || value === 'asc' && key === 'sort' || value === 1 && key === 'pg') {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, String(value));
    }
  };
  setOrDrop('st', stateKey.value);
  setOrDrop('kw', keyword.value);
  setOrDrop('sort', sortAsc.value ? 'asc' : 'desc');
  setOrDrop('pg', page.value);
  setOrDrop('open', openId.value);
  window.history.replaceState({}, '', url.toString());
};

const readQuery = () => {
  const params = new URLSearchParams(window.location.search);
  const st = params.get('st');
  if (st && stateChips.value.some((c) => c.key === st)) stateKey.value = st;
  keyword.value = params.get('kw') || '';
  sortAsc.value = (params.get('sort') || 'asc') !== 'desc';
  page.value = Math.max(1, Number(params.get('pg') || 1));
  openId.value = params.get('open') || '';
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    userId.value = String(user.userId || user.id || '1');
    userName.value = String(user.nickName || user.nick_name || user.userName || '');
    deptName.value = String(user.deptName || (user.dept && user.dept.deptName) || '');
    workName.value = String(user.workType || user.work_type || '');
  } catch (e) {
    userId.value = '1';
  }
};

onMounted(async () => {
  readQuery();
  await loadUser();
  await reloadAll(false);
  if (openId.value) {
    const node = nodes.items.find((n) => String(n.plan_id) === openId.value);
    if (node) loadDetail(node, false);
  }
  secondTimer = window.setInterval(() => {
    nowTick.value = Date.now();
    if (autoPaused.value) return
    ringLeft.value = ringLeft.value > 1 ? ringLeft.value - 1 : 60;
  }, 1000);
  minuteTimer = window.setInterval(() => {
    if (autoPaused.value || refreshing.value) return
    if (document.visibilityState !== 'visible') return
    reloadAll(false);
  }, 60000);
});

onBeforeUnmount(() => {
  if (secondTimer) window.clearInterval(secondTimer);
  if (minuteTimer) window.clearInterval(minuteTimer);
  if (kwTimer) window.clearTimeout(kwTimer);
  if (noticeTimer) window.clearTimeout(noticeTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[10] || (_cache[10] = createElementVNode("h2", { class: "wsj-title" }, "我的试卷", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(headSub.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("div", _hoisted_6, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "wsj-metric-label" }, "可开考", -1)),
          createElementVNode("strong", _hoisted_7, toDisplayString(metrics.live_cnt), 1),
          createElementVNode("span", _hoisted_8, toDisplayString(liveHint.value), 1)
        ]),
        createElementVNode("div", _hoisted_9, [
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "wsj-metric-label" }, "待开考", -1)),
          createElementVNode("strong", _hoisted_10, toDisplayString(metrics.wait_cnt), 1),
          createElementVNode("span", _hoisted_11, "最近 " + toDisplayString(nextExamText.value), 1)
        ]),
        createElementVNode("div", _hoisted_12, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "wsj-metric-label" }, "已结束", -1)),
          createElementVNode("strong", _hoisted_13, toDisplayString(metrics.done_cnt), 1),
          createElementVNode("span", _hoisted_14, "共 " + toDisplayString(metrics.paper_cnt) + " 张卷", 1)
        ]),
        createElementVNode("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "wsj-metric-label" }, "未就绪", -1)),
          createElementVNode("strong", _hoisted_16, toDisplayString(metrics.notready_cnt), 1),
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "wsj-metric-hint" }, "等计划/试卷就绪", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("button", {
          class: normalizeClass(["wsj-auto", { 'is-off': autoPaused.value }]),
          title: autoPaused.value ? '已暂停自动刷新，点击恢复' : '自动刷新中，点击暂停',
          onClick: toggleAuto
        }, [
          createElementVNode("span", _hoisted_19, toDisplayString(autoPaused.value ? '暂停' : ringLeft.value + 's'), 1),
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "wsj-auto-sub" }, "60s 自刷", -1))
        ], 10, _hoisted_18),
        createVNode(_component_el_button, {
          class: "wsj-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[0] || (_cache[0] = $event => (reloadAll(true)))
        }, {
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["wsj-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(stateChips.value, (chip) => {
          return (openBlock(), createElementBlock("button", {
            key: chip.key,
            class: normalizeClass(["wsj-chip", { 'is-on': stateKey.value === chip.key }]),
            onClick: $event => (applyState(chip.key))
          }, [
            createTextVNode(toDisplayString(chip.label), 1),
            createElementVNode("i", _hoisted_23, toDisplayString(chip.count), 1)
          ], 10, _hoisted_22))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_24, [
        withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
          class: "wsj-kw",
          type: "search",
          placeholder: "搜计划名 / 试卷名 / 编号",
          "aria-label": "关键词",
          onInput: onKeyword
        }, null, 544), [
          [vModelText, keyword.value]
        ]),
        createElementVNode("button", {
          class: "wsj-sort",
          title: sortAsc.value ? '当前按开考时间升序，点击改降序' : '当前按开考时间降序，点击改升序',
          onClick: toggleSort
        }, toDisplayString(sortAsc.value ? '开考时间 ↑' : '开考时间 ↓'), 9, _hoisted_25),
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "wsj-owner-tag" }, "按报名归属", -1))
      ])
    ]),
    createElementVNode("section", _hoisted_26, [
      createElementVNode("div", {
        class: "wsj-scroll",
        ref_key: "scrollRef",
        ref: scrollRef,
        tabindex: "0",
        onKeydown: onKeydown
      }, [
        (nodes.state === 'loading' && !nodes.items.length)
          ? (openBlock(), createElementBlock("div", _hoisted_27, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("div", {
                  key: 'sk-' + i,
                  class: "wsj-skeleton"
                }, [...(_cache[19] || (_cache[19] = [
                  createElementVNode("span", { class: "wsj-skeleton-dot" }, null, -1),
                  createElementVNode("span", { class: "wsj-skeleton-lines" }, [
                    createElementVNode("i"),
                    createElementVNode("i"),
                    createElementVNode("i")
                  ], -1)
                ]))])
              }), 64))
            ]))
          : (nodes.state === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_28, [
                _cache[20] || (_cache[20] = createElementVNode("p", { class: "wsj-state-main" }, "时间轴加载失败", -1)),
                createElementVNode("p", _hoisted_29, toDisplayString(nodes.error || '数据服务没有返回节点'), 1),
                createElementVNode("button", {
                  class: "wsj-btn-ghost",
                  onClick: loadNodes
                }, "重试")
              ]))
            : (!pageNodes.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_30, [
                  createElementVNode("p", _hoisted_31, toDisplayString(emptyMain.value), 1),
                  createElementVNode("p", _hoisted_32, toDisplayString(emptySub.value), 1),
                  (stateKey.value !== 'all' || keyword.value)
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "wsj-btn-ghost",
                        onClick: clearFilter
                      }, "清除筛选"))
                    : (openBlock(), createElementBlock("a", {
                        key: 1,
                        class: "wsj-btn-ghost",
                        href: unref(planPath)
                      }, "去我的考试计划", 8, _hoisted_33))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_34, [
                  createElementVNode("aside", _hoisted_35, [
                    (scale.state === 'error')
                      ? (openBlock(), createElementBlock("div", _hoisted_36, [
                          _cache[21] || (_cache[21] = createElementVNode("span", null, "刻度加载失败", -1)),
                          createElementVNode("button", {
                            class: "wsj-link",
                            onClick: loadScale
                          }, "重试")
                        ]))
                      : createCommentVNode("", true),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(axisItems.value, (item) => {
                      return (openBlock(), createElementBlock("div", {
                        key: 'ax-' + item.day,
                        class: normalizeClass(["wsj-axis-item", { 'is-on': item.day === activeDay.value }]),
                        onClick: $event => (jumpToDay(item))
                      }, [
                        createElementVNode("span", _hoisted_38, toDisplayString(item.md), 1),
                        createElementVNode("span", _hoisted_39, toDisplayString(item.week), 1),
                        createElementVNode("span", _hoisted_40, toDisplayString(item.cnt), 1)
                      ], 10, _hoisted_37))
                    }), 128))
                  ]),
                  createElementVNode("div", _hoisted_41, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pageGroups.value, (group) => {
                      return (openBlock(), createElementBlock("div", {
                        key: 'gp-' + group.day,
                        class: "wsj-group",
                        "data-day": group.day
                      }, [
                        createElementVNode("div", {
                          class: "wsj-group-head",
                          onClick: $event => (toggleGroup(group.day))
                        }, [
                          createElementVNode("span", _hoisted_44, toDisplayString(group.full), 1),
                          createElementVNode("span", _hoisted_45, toDisplayString(group.week), 1),
                          createElementVNode("span", _hoisted_46, "当日 " + toDisplayString(group.nodes.length) + " 个节点", 1),
                          createElementVNode("span", _hoisted_47, toDisplayString(folded[group.day] ? '展开' : '收起'), 1)
                        ], 8, _hoisted_43),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(group.nodes, (node) => {
                          return withDirectives((openBlock(), createElementBlock("article", {
                            key: node.plan_id,
                            "data-plan": node.plan_id,
                            class: normalizeClass(["wsj-node", ['is-' + node.node_state, { 'is-open': openId.value === String(node.plan_id), 'is-focus': focusId.value === String(node.plan_id) }]]),
                            tabindex: "0",
                            onClick: $event => (toggleNode(node)),
                            onKeydown: withKeys(withModifiers($event => (toggleNode(node)), ["prevent"]), ["enter"])
                          }, [
                            _cache[23] || (_cache[23] = createElementVNode("span", {
                              class: "wsj-node-dot",
                              "aria-hidden": "true"
                            }, null, -1)),
                            createElementVNode("div", _hoisted_49, [
                              createElementVNode("p", _hoisted_50, [
                                createElementVNode("strong", _hoisted_51, toDisplayString(node.paper_title || '试卷未绑定'), 1),
                                createElementVNode("span", {
                                  class: normalizeClass(["wsj-node-tag", 'is-' + node.node_state])
                                }, toDisplayString(node.state_name), 3)
                              ]),
                              createElementVNode("p", _hoisted_52, toDisplayString(node.plan_title) + " · " + toDisplayString(node.plan_no) + " · " + toDisplayString(node.paper_no || '—'), 1),
                              createElementVNode("p", _hoisted_53, [
                                createElementVNode("span", _hoisted_54, "考试窗 " + toDisplayString(fmt(node.exam_start)) + " ~ " + toDisplayString(fmt(node.exam_end)), 1),
                                createElementVNode("span", {
                                  class: normalizeClass(["wsj-node-left", leftTone(node)])
                                }, toDisplayString(leftText(node)), 3)
                              ]),
                              createElementVNode("p", _hoisted_55, [
                                createElementVNode("span", null, toDisplayString(node.session_cnt ? '场次 ' + node.session_cnt + ' 场' : '未排场次'), 1),
                                (node.room_name)
                                  ? (openBlock(), createElementBlock("span", _hoisted_56, "· " + toDisplayString(node.room_name), 1))
                                  : createCommentVNode("", true),
                                (node.work_name)
                                  ? (openBlock(), createElementBlock("span", _hoisted_57, "· 工种 " + toDisplayString(node.work_name), 1))
                                  : createCommentVNode("", true),
                                (node.bind_source === 'col')
                                  ? (openBlock(), createElementBlock("span", _hoisted_58, "· 按计划列绑定"))
                                  : createCommentVNode("", true)
                              ])
                            ]),
                            createElementVNode("div", {
                              class: "wsj-node-act",
                              onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createElementVNode("button", {
                                class: "wsj-start",
                                disabled: node.node_state !== 'live',
                                title: node.node_state === 'live' ? '校验通过后进入作答' : leftText(node),
                                onClick: $event => (askExam(node))
                              }, toDisplayString(node.node_state === 'live' ? '开始作答' : '开始作答'), 9, _hoisted_59),
                              createElementVNode("p", _hoisted_60, toDisplayString(reasonOf(node)), 1),
                              createElementVNode("div", _hoisted_61, [
                                createElementVNode("button", {
                                  class: "wsj-link",
                                  onClick: $event => (openPaper(node))
                                }, "看整卷", 8, _hoisted_62),
                                createElementVNode("button", {
                                  class: "wsj-link",
                                  disabled: !node.apply_id,
                                  onClick: $event => (openApply(node))
                                }, "看报名单", 8, _hoisted_63),
                                createElementVNode("button", {
                                  class: "wsj-link",
                                  onClick: $event => (goProgress(node))
                                }, "查看进度", 8, _hoisted_64)
                              ])
                            ]),
                            (openId.value === String(node.plan_id))
                              ? (openBlock(), createElementBlock("div", {
                                  key: 0,
                                  class: "wsj-detail",
                                  onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                                }, [
                                  (detailState(node.plan_id) === 'loading')
                                    ? (openBlock(), createElementBlock("div", _hoisted_65, "明细加载中…"))
                                    : (detailState(node.plan_id) === 'error')
                                      ? (openBlock(), createElementBlock("div", _hoisted_66, [
                                          _cache[22] || (_cache[22] = createElementVNode("span", null, "明细加载失败", -1)),
                                          createElementVNode("button", {
                                            class: "wsj-link",
                                            onClick: $event => (loadDetail(node, true))
                                          }, "重试", 8, _hoisted_67)
                                        ]))
                                      : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                                          (openBlock(true), createElementBlock(Fragment, null, renderList(detailGroups(node.plan_id), (grp) => {
                                            return (openBlock(), createElementBlock("div", {
                                              key: grp.key,
                                              class: "wsj-dgroup"
                                            }, [
                                              createElementVNode("p", _hoisted_68, [
                                                createTextVNode(toDisplayString(grp.name), 1),
                                                createElementVNode("span", _hoisted_69, toDisplayString(grp.rows.length) + " 项", 1)
                                              ]),
                                              createElementVNode("ul", _hoisted_70, [
                                                (openBlock(true), createElementBlock(Fragment, null, renderList(grp.rows, (row) => {
                                                  return (openBlock(), createElementBlock("li", {
                                                    key: grp.key + '-' + row.seq,
                                                    class: "wsj-drow"
                                                  }, [
                                                    createElementVNode("span", _hoisted_71, toDisplayString(row.label), 1),
                                                    createElementVNode("span", _hoisted_72, toDisplayString(row.value), 1)
                                                  ]))
                                                }), 128))
                                              ])
                                            ]))
                                          }), 128)),
                                          (!detailGroups(node.plan_id).length)
                                            ? (openBlock(), createElementBlock("p", _hoisted_73, "该节点暂无可展开明细"))
                                            : createCommentVNode("", true)
                                        ], 64))
                                ]))
                              : createCommentVNode("", true)
                          ], 42, _hoisted_48)), [
                            [vShow, !folded[group.day]]
                          ])
                        }), 128))
                      ], 8, _hoisted_42))
                    }), 128))
                  ])
                ]))
      ], 544),
      createElementVNode("footer", _hoisted_74, [
        createElementVNode("span", _hoisted_75, [
          _cache[24] || (_cache[24] = createTextVNode("共 ", -1)),
          createElementVNode("strong", null, toDisplayString(filteredNodes.value.length), 1),
          createTextVNode(" 个节点 · 每页 8 条 · 按开考时间" + toDisplayString(sortAsc.value ? '升序' : '降序'), 1)
        ]),
        createVNode(_component_el_pagination, {
          class: "wsj-pager",
          layout: "prev, pager, next",
          "current-page": page.value,
          "page-size": PER_PAGE,
          total: filteredNodes.value.length,
          background: "",
          small: "",
          onCurrentChange: turnPage
        }, null, 8, ["current-page", "total"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: paperOpen.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((paperOpen).value = $event)),
      title: paperTitle.value,
      width: "80%",
      class: "wsj-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (paperOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: PAPER_FORM_PATH,
              mode: "view",
              id: paperFormId.value,
              onSuccess: _cache[4] || (_cache[4] = $event => (paperOpen.value = false))
            }, null, 8, ["id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: applyOpen.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((applyOpen).value = $event)),
      title: applyTitle.value,
      width: "80%",
      class: "wsj-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (applyOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: APPLY_FORM_PATH,
              mode: "view",
              id: applyFormId.value,
              onSuccess: _cache[6] || (_cache[6] = $event => (applyOpen.value = false))
            }, null, 8, ["id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((confirmOpen).value = $event)),
      title: "进入作答前请确认",
      width: "480px",
      class: "wsj-dialog wsj-dialog--confirm",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[8] || (_cache[8] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("再等等", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: starting.value,
          onClick: startExam
        }, {
          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
            createTextVNode("确认进入", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        (confirmNode.value)
          ? (openBlock(), createElementBlock("div", _hoisted_76, [
              createElementVNode("p", _hoisted_77, toDisplayString(confirmNode.value.paper_title), 1),
              createElementVNode("p", _hoisted_78, [
                _cache[25] || (_cache[25] = createTextVNode("时长 ", -1)),
                createElementVNode("strong", null, toDisplayString(confirmNode.value.duration_min || '—'), 1),
                createTextVNode(" 分钟 · 总分 " + toDisplayString(confirmNode.value.total_score || '—') + " · 及格线 " + toDisplayString(confirmNode.value.pass_score || '—'), 1)
              ]),
              createElementVNode("p", _hoisted_79, "场次 " + toDisplayString(fmt(confirmNode.value.session_start)) + " ~ " + toDisplayString(fmt(confirmNode.value.session_end)), 1),
              _cache[26] || (_cache[26] = createElementVNode("p", { class: "wsj-confirm-warn" }, "进入后开始计时且不可暂停；作答过程自动保存，交卷后不可修改。", -1))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8fbbb978"]]);

export { Page, Page as default };
