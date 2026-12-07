const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, createTextVNode, createCommentVNode, Fragment, renderList, normalizeStyle, createStaticVNode, withKeys, withModifiers, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wjh-wall",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "wjh-top" };
const _hoisted_3 = { class: "wjh-id" };
const _hoisted_4 = { class: "wjh-sub" };
const _hoisted_5 = { class: "wjh-top-mid" };
const _hoisted_6 = { class: "wjh-win-badge" };
const _hoisted_7 = { class: "wjh-win-count" };
const _hoisted_8 = { class: "wjh-top-ops" };
const _hoisted_9 = ["title"];
const _hoisted_10 = { class: "wjh-ring-num" };
const _hoisted_11 = { class: "wjh-grid" };
const _hoisted_12 = {
  class: "wjh-panel wjh-window",
  "aria-label": "时间窗"
};
const _hoisted_13 = { class: "wjh-panel-head" };
const _hoisted_14 = { class: "wjh-panel-extra" };
const _hoisted_15 = {
  class: "wjh-chips",
  role: "group",
  "aria-label": "时间窗预设"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "wjh-slider-track" };
const _hoisted_18 = ["value", "disabled"];
const _hoisted_19 = ["value", "disabled"];
const _hoisted_20 = { class: "wjh-date-row" };
const _hoisted_21 = { class: "wjh-date-span" };
const _hoisted_22 = {
  key: 0,
  class: "wjh-skeleton wjh-skeleton--bars"
};
const _hoisted_23 = {
  key: 1,
  class: "wjh-state wjh-state--mini"
};
const _hoisted_24 = {
  key: 2,
  class: "wjh-state wjh-state--mini"
};
const _hoisted_25 = {
  key: 3,
  class: "wjh-bar-canvas"
};
const _hoisted_26 = ["title", "onClick"];
const _hoisted_27 = { class: "wjh-bar-stack" };
const _hoisted_28 = {
  key: 0,
  class: "wjh-bar-label"
};
const _hoisted_29 = { class: "wjh-legend" };
const _hoisted_30 = { class: "wjh-legend-hint" };
const _hoisted_31 = {
  class: "wjh-panel wjh-alerts",
  "aria-label": "临期告警"
};
const _hoisted_32 = { class: "wjh-panel-head" };
const _hoisted_33 = { class: "wjh-panel-extra" };
const _hoisted_34 = { class: "wjh-alert-body" };
const _hoisted_35 = {
  key: 0,
  class: "wjh-skeleton"
};
const _hoisted_36 = {
  key: 1,
  class: "wjh-state wjh-state--mini"
};
const _hoisted_37 = {
  key: 2,
  class: "wjh-state wjh-state--mini"
};
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "wjh-alert-tag" };
const _hoisted_40 = ["title"];
const _hoisted_41 = {
  class: "wjh-panel wjh-matrix",
  "aria-label": "计划状态矩阵"
};
const _hoisted_42 = { class: "wjh-panel-head" };
const _hoisted_43 = { class: "wjh-panel-extra" };
const _hoisted_44 = ["onClick"];
const _hoisted_45 = { class: "wjh-matrix-filter" };
const _hoisted_46 = ["title"];
const _hoisted_47 = ["onKeydown"];
const _hoisted_48 = {
  key: 0,
  class: "wjh-skeleton"
};
const _hoisted_49 = {
  key: 1,
  class: "wjh-state"
};
const _hoisted_50 = { class: "wjh-state-sub" };
const _hoisted_51 = {
  key: 2,
  class: "wjh-state"
};
const _hoisted_52 = { class: "wjh-state-sub" };
const _hoisted_53 = {
  key: 3,
  class: "wjh-table"
};
const _hoisted_54 = ["onClick"];
const _hoisted_55 = { class: "wjh-td-plan" };
const _hoisted_56 = ["title"];
const _hoisted_57 = { class: "wjh-plan-meta" };
const _hoisted_58 = { class: "wjh-td-win" };
const _hoisted_59 = { class: "wjh-win-line" };
const _hoisted_60 = ["title"];
const _hoisted_61 = { class: "wjh-td-stage" };
const _hoisted_62 = ["title"];
const _hoisted_63 = { class: "wjh-td-stage" };
const _hoisted_64 = ["title"];
const _hoisted_65 = { class: "wjh-td-stage" };
const _hoisted_66 = ["title"];
const _hoisted_67 = { class: "wjh-td-stage" };
const _hoisted_68 = ["title"];
const _hoisted_69 = { class: "wjh-td-apply" };
const _hoisted_70 = { class: "wjh-td-act" };
const _hoisted_71 = ["onClick"];
const _hoisted_72 = ["title"];
const _hoisted_73 = { class: "wjh-matrix-foot" };
const _hoisted_74 = { class: "wjh-foot-text" };
const _hoisted_75 = {
  class: "wjh-panel wjh-queue",
  "aria-label": "处置队列"
};
const _hoisted_76 = { class: "wjh-panel-head" };
const _hoisted_77 = { class: "wjh-panel-extra" };
const _hoisted_78 = { class: "wjh-queue-body" };
const _hoisted_79 = {
  key: 0,
  class: "wjh-skeleton"
};
const _hoisted_80 = {
  key: 1,
  class: "wjh-state wjh-state--mini"
};
const _hoisted_81 = {
  key: 2,
  class: "wjh-state wjh-state--mini"
};
const _hoisted_82 = { class: "wjh-state-sub" };
const _hoisted_83 = {
  key: 3,
  class: "wjh-queue-list"
};
const _hoisted_84 = ["onClick"];
const _hoisted_85 = { class: "wjh-q-line1" };
const _hoisted_86 = ["title"];
const _hoisted_87 = { class: "wjh-q-line2" };
const _hoisted_88 = { class: "wjh-q-line3" };
const _hoisted_89 = ["onClick"];
const _hoisted_90 = ["onClick"];
const PER_PAGE = 8;
const SLIDER_MIN = -30;
const SLIDER_MAX = 120;
const EXAM_ROUTE = '/dynamic/lc_shijuan_safe_exam/zyfp-sygzt';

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

const APPLY_PATH = '/app/' + appId + '/dynamic/lc_kaoshi_baoming_safe_exam/form';
const STAGE_ICON = { done: '✓', doing: '·', wait: '○', reject: '!', cancel: '–', miss: '×' };

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const totalOf = (res, fallback) => {
  const d = payloadOf(res);
  if (d && typeof d.total === 'number') return d.total
  if (d && typeof d.total === 'string') return Number(d.total) || 0
  return typeof fallback === 'number' ? fallback : rowsOf(res).length
};
const firstOf = (res) => rowsOf(res)[0] || {};
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const pad2 = (n) => String(n).padStart(2, '0');
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d
};
const T0 = startOfToday();
const dayStamp = (offset) => {
  const d = new Date(T0.getTime());
  d.setDate(d.getDate() + offset);
  return d
};
const dateText = (offset) => dayStamp(offset).getFullYear() + '-' + pad2(dayStamp(offset).getMonth() + 1) + '-' + pad2(dayStamp(offset).getDate());
const offToMd = (offset) => dateText(offset).slice(5);
const parseTime = (text) => {
  if (!text) return 0
  const ms = Date.parse(String(text).replace(/-/g, '/').replace('T', ' '));
  return Number.isNaN(ms) ? 0 : ms
};
const mdhm = (text) => {
  if (!text) return '—'
  const s = String(text).replace('T', ' ');
  return s.slice(5, 16)
};
const msText = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return h + ' 小时 ' + pad2(m) + ' 分 ' + pad2(s) + ' 秒'
  return pad2(m) + ' 分 ' + pad2(s) + ' 秒'
};

const userId = ref('');
const userName = ref('');
const deptName = ref('');
const nowTick = ref(Date.now());
const autoPaused = ref(false);
const ringLeft = ref(60);
const refreshing = ref(false);
const notice = ref('');
const noticeTone = ref('ok');

const winMode = ref('30d');
const fromOff = ref(0);
const toOff = ref(30);
const zoomStack = ref([]);
const zoomedBucket = ref('');

const stateFilter = ref('');
const keyword = ref('');
const planPage = ref(1);
const selectedId = ref('');
const applyOpen = ref(false);
const applyFormId = ref('');
const applyTitleText = ref('我的报名');

const metrics = ref({ plan_total: 0, todo_cnt: 0, wait_cnt: 0, upcoming_cnt: 0, next_exam_at: '', apply_total: 0 });
const bars = ref({ state: 'loading', items: [], grainLabel: '天' });
const plans = ref({ state: 'loading', rows: [], total: 0, error: '' });
const alerts = ref({ state: 'loading', items: [] });
const actions = ref({ state: 'loading', items: [] });
const alertBase = ref(Date.now());

const seqMetrics = ref(0);
const seqTimeline = ref(0);
const seqPlans = ref(0);
const seqAlerts = ref(0);
const seqActions = ref(0);

const presets = [
  { key: '7d', label: '未来 7 天', from: 0, to: 7 },
  { key: '30d', label: '未来 30 天', from: 0, to: 30 },
  { key: 'near30d', label: '近 30 天', from: -30, to: 0 },
  { key: 'all', label: '全部', from: SLIDER_MIN, to: SLIDER_MAX }
];
const stateChips = [
  { key: '', label: '全部' },
  { key: 'todo', label: '待办' },
  { key: 'wait', label: '待考' },
  { key: 'done', label: '已结束' }
];

const spanDays = computed(() => Math.max(0, toOff.value - fromOff.value));
const windowText = computed(() => {
  if (winMode.value === 'all') return '全部时间'
  return offToMd(fromOff.value) + ' → ' + offToMd(toOff.value)
});
const windowBadge = computed(() => (winMode.value === 'all' ? '全部时间' : windowText.value));
const headSub = computed(() => {
  const who = userName.value ? userName.value : '本人';
  const unit = deptName.value ? ' · ' + deptName.value : '';
  const next = metrics.value.next_exam_at ? ' · 最近开考 ' + mdhm(metrics.value.next_exam_at) : '';
  return who + unit + ' · 拖时间窗 → 盯临期 → 推进下一步' + next
});
const fillStyle = computed(() => {
  const span = SLIDER_MAX - SLIDER_MIN;
  const left = ((fromOff.value - SLIDER_MIN) / span) * 100;
  const right = ((toOff.value - SLIDER_MIN) / span) * 100;
  return { left: left + '%', width: Math.max(0, right - left) + '%' }
});
const selectedRow = computed(() => {
  const hit = plans.value.rows.find((row) => String(row.id) === String(selectedId.value));
  return hit || null
});
const selectedTitle = computed(() => {
  if (!selectedRow.value) return '未选中计划'
  const r = selectedRow.value;
  return '选中：' + r.plan_no + ' · ' + (r.state_name || '') + ' · ' + winText(r)
});
const alertRenderRows = computed(() => (alerts.value.items.length > 3 ? alerts.value.items.concat(alerts.value.items) : alerts.value.items));
const queueEmptyReason = computed(() => {
  if (plans.value.state === 'empty') return '时间窗内没有我的计划，先放宽时间窗'
  if (stateFilter.value) return '当前筛选「' + (stateChips.find((c) => c.key === stateFilter.value) || {}).label + '」下没有可推进计划'
  return '窗口内计划均在等待审核或考试已结束'
});

const params = () => {
  if (winMode.value === 'all') return { userId: userId.value, ws: '2000-01-01 00:00:00', we: '2099-12-31 23:59:59' }
  return { userId: userId.value, ws: dateText(fromOff.value) + ' 00:00:00', we: dateText(toOff.value) + ' 23:59:59' }
};

const markNotice = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'ok';
  if (tone === 'ok') window.setTimeout(() => { if (notice.value === text) notice.value = ''; }, 2600);
};

const loadMetrics = async () => {
  const seq = ++seqMetrics.value;
  try {
    const res = await callService('wode_jihua_metrics', params());
    if (seq !== seqMetrics.value) return
    metrics.value = Object.assign({}, metrics.value, firstOf(res));
  } catch (e) {
    if (seq === seqMetrics.value) notice.value = '';
  }
};

const grainOf = () => {
  if (winMode.value === 'all') return 'month'
  if (spanDays.value <= 60) return 'day'
  if (spanDays.value <= 180) return 'week'
  return 'month'
};

const buildBars = (rawRows) => {
  const grain = grainOf();
  const bucketKey = (dateStr) => {
    if (!dateStr) return ''
    if (grain === 'day') return String(dateStr).slice(0, 10)
    if (grain === 'month') return String(dateStr).slice(0, 7)
    const d = new Date(String(dateStr).replace(/-/g, '/') + ' 00:00:00');
    const dow = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - dow);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
  };
  const map = new Map();
  const ensure = (key) => {
    if (!map.has(key)) map.set(key, { key, signup: 0, exam: 0, todo: 0 });
    return map.get(key)
  };
  rawRows.forEach((row) => {
    const key = bucketKey(row.bucket_date);
    if (!key) return
    const slot = ensure(key);
    slot.signup += Number(row.signup_cnt) || 0;
    slot.exam += Number(row.exam_cnt) || 0;
    slot.todo += Number(row.todo_cnt) || 0;
  });
  if (grain === 'day' && winMode.value !== 'all') {
    for (let off = fromOff.value; off <= toOff.value; off += 1) ensure(dateText(off));
  }
  const items = Array.from(map.values()).sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const peak = Math.max(1, ...items.map((it) => Math.max(it.signup, it.exam, it.todo)));
  const labelStep = items.length > 12 ? Math.ceil(items.length / 12) : 1;
  return {
    grainLabel: grain === 'day' ? '天' : grain === 'week' ? '周' : '月',
    items: items.map((it, idx) => ({
      showLabel: idx % labelStep === 0,
      key: it.key,
      label: it.key,
      short: grain === 'day' ? it.key.slice(8) : grain === 'week' ? it.key.slice(5) : it.key.slice(2),
      signup: it.signup,
      exam: it.exam,
      todo: it.todo,
      hSignup: Math.round((it.signup / peak) * 100) + '%',
      hExam: Math.round((it.exam / peak) * 100) + '%',
      hTodo: Math.round((it.todo / peak) * 100) + '%'
    }))
  }
};

const loadTimeline = async () => {
  const seq = ++seqTimeline.value;
  if (!bars.value.items.length) bars.value = { state: 'loading', items: [], grainLabel: '天' };
  try {
    const res = await callService('wode_jihua_timeline', params());
    if (seq !== seqTimeline.value) return
    const built = buildBars(rowsOf(res));
    bars.value = { state: built.items.length ? 'ready' : 'empty', items: built.items, grainLabel: built.grainLabel };
  } catch (e) {
    if (seq !== seqTimeline.value) return
    bars.value = { state: 'error', items: [], grainLabel: '天' };
  }
};

const loadPlans = async () => {
  const seq = ++seqPlans.value;
  if (!plans.value.rows.length) plans.value = { state: 'loading', rows: [], total: plans.value.total, error: '' };
  try {
    const body = Object.assign(params(), { st: stateFilter.value, kw: keyword.value.trim(), page: String(planPage.value), perPage: String(PER_PAGE) });
    const res = await callService('wode_jihua_plan_list', body);
    if (seq !== seqPlans.value) return
    const rows = rowsOf(res);
    const total = totalOf(res, rows.length);
    plans.value = { state: rows.length ? 'ready' : 'empty', rows, total, error: '' };
    if (!rows.length) {
      selectedId.value = '';
    } else if (!rows.some((row) => String(row.id) === String(selectedId.value))) {
      selectedId.value = String(rows[0].id);
    }
    syncQuery();
  } catch (e) {
    if (seq !== seqPlans.value) return
    plans.value = { state: 'error', rows: [], total: 0, error: msgOf(e) };
  }
};

const loadAlerts = async () => {
  const seq = ++seqAlerts.value;
  if (!alerts.value.items.length) alerts.value = { state: 'loading', items: [] };
  try {
    const res = await callService('wode_jihua_alert_list', { userId: userId.value });
    if (seq !== seqAlerts.value) return
    const rows = rowsOf(res);
    alertBase.value = Date.now();
    alerts.value = { state: rows.length ? 'ready' : 'empty', items: rows };
  } catch (e) {
    if (seq !== seqAlerts.value) return
    alerts.value = { state: 'error', items: [] };
  }
};

const loadActions = async () => {
  const seq = ++seqActions.value;
  if (!actions.value.items.length) actions.value = { state: 'loading', items: [] };
  try {
    const res = await callService('wode_jihua_action_list', params());
    if (seq !== seqActions.value) return
    const rows = rowsOf(res);
    actions.value = { state: rows.length ? 'ready' : 'empty', items: rows };
  } catch (e) {
    if (seq !== seqActions.value) return
    actions.value = { state: 'error', items: [] };
  }
};

const reloadAll = async (manual) => {
  if (refreshing.value) return
  refreshing.value = true;
  const tasks = [loadMetrics(), loadTimeline(), loadPlans(), loadAlerts(), loadActions()];
  await Promise.all(tasks);
  refreshing.value = false;
  ringLeft.value = 60;
  if (manual) markNotice('已刷新 · ' + new Date().toLocaleTimeString('zh-CN', { hour12: false }), 'ok');
};

const syncQuery = () => {
  try {
    const q = new URLSearchParams();
    q.set('win', winMode.value);
    q.set('from', dateText(fromOff.value));
    q.set('to', dateText(toOff.value));
    if (selectedId.value) q.set('sel', String(selectedId.value));
    history.replaceState(null, '', location.pathname + '?' + q.toString());
  } catch (e) { /* query 同步失败不影响页面 */ }
};

const applyPreset = (key) => {
  const hit = presets.find((p) => p.key === key);
  if (!hit) return
  winMode.value = key;
  fromOff.value = hit.from;
  toOff.value = hit.to;
  zoomStack.value = [];
  zoomedBucket.value = '';
  planPage.value = 1;
  syncQuery();
  loadMetrics(); loadTimeline(); loadPlans(); loadActions();
};

const afterSlider = () => {
  const matched = presets.find((p) => p.key !== 'all' && p.from === fromOff.value && p.to === toOff.value);
  winMode.value = matched ? matched.key : 'custom';
  planPage.value = 1;
  zoomedBucket.value = winMode.value === 'day' ? zoomedBucket.value : '';
  syncQuery();
  loadMetrics(); loadTimeline(); loadPlans(); loadActions();
};

const onFromInput = (ev) => {
  const next = Number(ev.target.value);
  fromOff.value = Math.min(next, toOff.value - 1);
  afterSlider();
};
const onToInput = (ev) => {
  const next = Number(ev.target.value);
  toOff.value = Math.max(next, fromOff.value + 1);
  afterSlider();
};

const zoomToDay = (offset) => {
  pushZoom();
  fromOff.value = offset;
  toOff.value = Math.max(offset + 1, offset);
  winMode.value = 'custom';
  zoomedBucket.value = '';
  planPage.value = 1;
  syncQuery();
  loadMetrics(); loadTimeline(); loadPlans(); loadActions();
};

const pushZoom = () => {
  zoomStack.value = zoomStack.value.concat([{ from: fromOff.value, to: toOff.value, mode: winMode.value }]).slice(-3);
};

const zoomToBucket = (bucket) => {
  if (zoomedBucket.value === bucket.key) {
    undoZoom();
    return
  }
  pushZoom();
  const d = new Date(bucket.key.replace(/-/g, '/') + ' 00:00:00');
  const base = startOfToday();
  const off = Math.round((d.getTime() - base.getTime()) / 86400000);
  fromOff.value = Math.max(SLIDER_MIN, Math.min(SLIDER_MAX - 1, off));
  toOff.value = Math.min(SLIDER_MAX, fromOff.value + 1);
  winMode.value = 'custom';
  zoomedBucket.value = bucket.key;
  planPage.value = 1;
  syncQuery();
  loadMetrics(); loadTimeline(); loadPlans(); loadActions();
};

const undoZoom = () => {
  const stack = zoomStack.value.slice(0, -1);
  const prev = zoomStack.value[zoomStack.value.length - 1];
  zoomStack.value = stack;
  if (!prev) return
  fromOff.value = prev.from;
  toOff.value = prev.to;
  winMode.value = prev.mode;
  zoomedBucket.value = '';
  planPage.value = 1;
  syncQuery();
  loadMetrics(); loadTimeline(); loadPlans(); loadActions();
};

const setState = (key) => {
  stateFilter.value = key;
  planPage.value = 1;
  loadPlans();
};

let kwTimer = null;
const onKeyword = () => {
  if (kwTimer) window.clearTimeout(kwTimer);
  kwTimer = window.setTimeout(() => {
    planPage.value = 1;
    loadPlans();
  }, 300);
};
const clearKeyword = () => {
  keyword.value = '';
  planPage.value = 1;
  loadPlans();
};
const onPage = (page) => {
  planPage.value = page;
  loadPlans();
};

const selectPlan = (row) => {
  selectedId.value = String(row.id);
  syncQuery();
};
const moveRow = (delta) => {
  const rows = plans.value.rows;
  if (!rows.length) return
  const idx = rows.findIndex((row) => String(row.id) === String(selectedId.value));
  const next = Math.max(0, Math.min(rows.length - 1, (idx < 0 ? 0 : idx) + delta));
  selectedId.value = String(rows[next].id);
  syncQuery();
};
const openSelectedApply = () => {
  if (selectedRow.value) openApply(selectedRow.value);
};
const stepPreset = (delta) => {
  const list = ['7d', '30d', 'near30d', 'all'];
  const idx = Math.max(0, list.indexOf(winMode.value));
  const next = Math.max(0, Math.min(list.length - 1, idx + delta));
  applyPreset(list[next]);
};
const openApply = (row) => {
  if (!row) return
  const applyId = String(row.apply_id || row.last_apply_id || '');
  if (!applyId) {
    markNotice('该计划没有可查看的报名记录', 'warn');
    return
  }
  applyFormId.value = applyId;
  applyTitleText.value = '我的报名 · ' + (row.plan_no || row.title);
  applyOpen.value = true;
};

const actionLabel = (action) => {
  if (action === 'go_confirm') return '去确认'
  if (action === 'go_exam') return '去开考'
  if (action === 'go_signup') return '去报名'
  return '—'
};

const checkTargetPublished = async (route) => {
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route } });
    const d = payloadOf(res);
    const row = Array.isArray(d) ? d[0] : d;
    return !!(row && (row.currentVersion || row.current_version || row.version))
  } catch (e) {
    return false
  }
};

const runAction = async (row) => {
  if (!row || row.next_action === 'none') return
  const query = new URLSearchParams();
  query.set('win', winMode.value);
  query.set('from', dateText(fromOff.value));
  query.set('to', dateText(toOff.value));
  query.set('sel', String(row.id));
  if (row.next_action === 'go_exam') {
    const ok = await checkTargetPublished(EXAM_ROUTE);
    if (!ok) {
      markNotice('开考台（zyfp-sygzt）还没上线，先在本页盯时间', 'warn');
      return
    }
    const url = '/app/' + appId + EXAM_ROUTE + '?planId=' + encodeURIComponent(String(row.id)) + '&' + query.toString();
    location.href = url;
    return
  }
  if (row.next_action === 'go_confirm') {
    openApply(row);
    return
  }
  const url = APPLY_PATH + '?mode=add&plan_id=' + encodeURIComponent(String(row.id)) + '&' + query.toString();
  location.href = url;
};

const focusAlert = (alert) => {
  const text = String(alert.due_time || '').replace('T', ' ');
  const day = text.slice(0, 10);
  if (day) {
    const d = new Date(day.replace(/-/g, '/') + ' 00:00:00');
    const off = Math.round((d.getTime() - startOfToday().getTime()) / 86400000);
    pushZoom();
    fromOff.value = Math.max(SLIDER_MIN, Math.min(SLIDER_MAX - 1, off));
    toOff.value = Math.min(SLIDER_MAX, fromOff.value + 1);
    winMode.value = 'custom';
  }
  planPage.value = 1;
  selectedId.value = String(alert.plan_id);
  zoomedBucket.value = datesBucketKey(day);
  syncQuery();
  loadMetrics(); loadTimeline(); loadPlans(); loadActions();
};

const datesBucketKey = (day) => (grainOf() === 'day' ? day : '');

const alertLeftText = (row) => {
  const base = alertBase.value;
  const passed = nowTick.value - base;
  const leftMs = Number(row.left_minutes || 0) * 60000 - passed;
  if (leftMs <= 0) return '已到点'
  return msText(leftMs)
};

const winStart = (row) => {
  const a = mdhm(row.exam_start);
  return a === '—' ? '未定考试时间' : a
};
const winEnd = (row) => {
  const b = mdhm(row.exam_end);
  return b === '—' ? '未定' : b
};
const winText = (row) => winStart(row) + ' → ' + winEnd(row);
const dueText = (row) => {
  const left = Number(row.exam_left_minutes);
  if (Number.isNaN(left)) return '考试时间未定'
  if (left > 0) return '距开考 ' + Math.floor(left / 60) + ' 小时 ' + (left % 60) + ' 分'
  if (left > -180) return '开考中 · 还剩 ' + Math.max(0, Math.floor((left + 120) / 60)) + ' 小时'
  return '考试时间已过'
};
const applyClass = (row) => {
  if (row.apply_state === '已通过') return 'is-ok'
  if (row.apply_state === '待审') return 'is-run'
  if (row.apply_state === '已驳回') return 'is-bad'
  if (row.apply_state === '已取消') return 'is-idle'
  return 'is-wait'
};
const stageGlyph = (state) => STAGE_ICON[state] || '○';
const applyTitle = (row) => '报名阶段：' + (row.apply_state === '未报名' ? (row.stage_signup === 'miss' ? '报名窗已过且未报名' : '报名窗内未报名') : '已提交报名');
const auditTitle = (row) => {
  if (row.stage_audit === 'done') return '审核已通过'
  if (row.stage_audit === 'doing') return '审核待处理'
  if (row.stage_audit === 'reject') return '审核已驳回'
  if (row.stage_audit === 'cancel') return '报名已取消'
  return '还没有报名记录'
};
const examTitle = (row) => {
  if (row.stage_exam === 'doing') return '现在可进入开考台'
  if (row.stage_exam === 'done') return '考试时间已结束'
  return '未到开考时间'
};

const toggleAuto = () => {
  autoPaused.value = !autoPaused.value;
  if (!autoPaused.value) ringLeft.value = 60;
};

let secondTimer = null;
let minuteTimer = null;
const readQuery = () => {
  const q = new URLSearchParams(location.search || '');
  const win = q.get('win') || '';
  const from = q.get('from') || '';
  const to = q.get('to') || '';
  const sel = q.get('sel') || '';
  if (win === 'all') {
    winMode.value = 'all';
    fromOff.value = SLIDER_MIN;
    toOff.value = SLIDER_MAX;
  } else if (from && to) {
    const base = startOfToday().getTime();
    const fa = parseTime(from + ' 00:00:00');
    const ta = parseTime(to + ' 00:00:00');
    if (fa && ta) {
      fromOff.value = Math.max(SLIDER_MIN, Math.min(SLIDER_MAX - 1, Math.round((fa - base) / 86400000)));
      toOff.value = Math.max(fromOff.value + 1, Math.min(SLIDER_MAX, Math.round((ta - base) / 86400000)));
      winMode.value = 'custom';
    }
  }
  if (win === '7d' || win === '30d' || win === 'near30d') {
    const hit = presets.find((p) => p.key === win);
    if (hit) {
      winMode.value = win;
      fromOff.value = hit.from;
      toOff.value = hit.to;
    }
  }
  if (sel) selectedId.value = String(sel);
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    userId.value = String(user.userId || user.id || '1');
    userName.value = String(user.nickName || user.nick_name || user.userName || '');
    deptName.value = String(user.deptName || (user.dept && user.dept.deptName) || '');
  } catch (e) {
    userId.value = '1';
  }
};

onMounted(async () => {
  readQuery();
  await loadUser();
  reloadAll(false);
  secondTimer = window.setInterval(() => {
    nowTick.value = Date.now();
    if (autoPaused.value) return
    ringLeft.value = ringLeft.value > 1 ? ringLeft.value - 1 : 60;
  }, 1000);
  minuteTimer = window.setInterval(() => {
    if (autoPaused.value || refreshing.value) return
    if (document.visibilityState !== 'visible') return
    loadMetrics(); loadTimeline(); loadPlans(); loadAlerts(); loadActions();
    ringLeft.value = 60;
  }, 60000);
});

onBeforeUnmount(() => {
  if (secondTimer) window.clearInterval(secondTimer);
  if (minuteTimer) window.clearInterval(minuteTimer);
  if (kwTimer) window.clearTimeout(kwTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[13] || (_cache[13] = createElementVNode("h2", { class: "wjh-title" }, "我的考试计划", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(headSub.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, toDisplayString(windowBadge.value), 1),
        createElementVNode("strong", _hoisted_7, toDisplayString(plans.value.total), 1),
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "wjh-win-unit" }, "场计划", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("button", {
          class: normalizeClass(["wjh-ring", { 'is-paused': autoPaused.value }]),
          title: autoPaused.value ? '已暂停自动刷新，点击恢复' : '自动刷新中，点击暂停',
          onClick: toggleAuto
        }, [
          createElementVNode("span", _hoisted_10, toDisplayString(autoPaused.value ? '暂停' : ringLeft.value + 's'), 1),
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "wjh-ring-sub" }, "60s 自刷", -1))
        ], 10, _hoisted_9),
        createVNode(_component_el_button, {
          class: "wjh-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[0] || (_cache[0] = $event => (reloadAll(true)))
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["wjh-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "wjh-panel-title" }, "时间窗", -1)),
          createElementVNode("span", _hoisted_14, toDisplayString(windowText.value) + " · 按报名归属", 1)
        ]),
        createElementVNode("div", _hoisted_15, [
          (openBlock(), createElementBlock(Fragment, null, renderList(presets, (chip) => {
            return createElementVNode("button", {
              key: chip.key,
              class: normalizeClass(["wjh-chip", { 'is-on': winMode.value === chip.key }]),
              onClick: $event => (applyPreset(chip.key))
            }, toDisplayString(chip.label), 11, _hoisted_16)
          }), 64))
        ]),
        createElementVNode("div", {
          class: normalizeClass(["wjh-slider", { 'is-all': winMode.value === 'all' }])
        }, [
          createElementVNode("div", _hoisted_17, [
            createElementVNode("span", {
              class: "wjh-slider-fill",
              style: normalizeStyle(fillStyle.value)
            }, null, 4)
          ]),
          createElementVNode("input", {
            class: "wjh-range wjh-range--from",
            type: "range",
            min: SLIDER_MIN,
            max: SLIDER_MAX,
            value: fromOff.value,
            disabled: winMode.value === 'all',
            "aria-label": "窗口起点",
            onInput: onFromInput
          }, null, 40, _hoisted_18),
          createElementVNode("input", {
            class: "wjh-range wjh-range--to",
            type: "range",
            min: SLIDER_MIN,
            max: SLIDER_MAX,
            value: toOff.value,
            disabled: winMode.value === 'all',
            "aria-label": "窗口终点",
            onInput: onToInput
          }, null, 40, _hoisted_19)
        ], 2),
        createElementVNode("div", _hoisted_20, [
          createElementVNode("button", {
            class: "wjh-date",
            title: "把窗口收窄到起点当天",
            onClick: _cache[1] || (_cache[1] = $event => (zoomToDay(fromOff.value)))
          }, toDisplayString(offToMd(fromOff.value)), 1),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "wjh-date-arrow" }, "→", -1)),
          createElementVNode("button", {
            class: "wjh-date",
            title: "把窗口收窄到终点当天",
            onClick: _cache[2] || (_cache[2] = $event => (zoomToDay(toOff.value)))
          }, toDisplayString(offToMd(toOff.value)), 1),
          createElementVNode("span", _hoisted_21, "共 " + toDisplayString(spanDays.value + 1) + " 天", 1),
          (zoomStack.value.length)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "wjh-link",
                onClick: undoZoom
              }, "回退上一窗口"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", {
          class: normalizeClass(["wjh-bars", { 'is-loading': bars.value.state === 'loading' }])
        }, [
          (bars.value.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                (openBlock(), createElementBlock(Fragment, null, renderList(7, (i) => {
                  return createElementVNode("span", {
                    key: 'bsk-' + i
                  })
                }), 64))
              ]))
            : (bars.value.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  _cache[19] || (_cache[19] = createElementVNode("p", null, "时间分布加载失败", -1)),
                  createElementVNode("button", {
                    class: "wjh-link",
                    onClick: loadTimeline
                  }, "重试")
                ]))
              : (bars.value.state === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[20] || (_cache[20] = createElementVNode("p", null, "这个时间窗内没有我的考试", -1)),
                    createElementVNode("button", {
                      class: "wjh-link",
                      onClick: _cache[3] || (_cache[3] = $event => (applyPreset('30d')))
                    }, "放宽到未来 30 天")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(bars.value.items, (bucket) => {
                      return (openBlock(), createElementBlock("button", {
                        key: 'bk-' + bucket.key,
                        class: normalizeClass(["wjh-bar", { 'is-on': bucket.key === zoomedBucket.value }]),
                        title: bucket.label + '：报名截止 ' + bucket.signup + ' · 开考 ' + bucket.exam + ' · 待办 ' + bucket.todo,
                        onClick: $event => (zoomToBucket(bucket))
                      }, [
                        createElementVNode("span", _hoisted_27, [
                          createElementVNode("i", {
                            class: "wjh-seg wjh-seg--signup",
                            style: normalizeStyle({ height: bucket.hSignup })
                          }, null, 4),
                          createElementVNode("i", {
                            class: "wjh-seg wjh-seg--exam",
                            style: normalizeStyle({ height: bucket.hExam })
                          }, null, 4),
                          createElementVNode("i", {
                            class: "wjh-seg wjh-seg--todo",
                            style: normalizeStyle({ height: bucket.hTodo })
                          }, null, 4)
                        ]),
                        (bucket.showLabel)
                          ? (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(bucket.short), 1))
                          : createCommentVNode("", true)
                      ], 10, _hoisted_26))
                    }), 128))
                  ]))
        ], 2),
        createElementVNode("div", _hoisted_29, [
          _cache[21] || (_cache[21] = createStaticVNode("<span class=\"wjh-legend-item\" data-v-7b4f5eda><i class=\"wjh-dot wjh-dot--signup\" data-v-7b4f5eda></i>报名截止</span><span class=\"wjh-legend-item\" data-v-7b4f5eda><i class=\"wjh-dot wjh-dot--exam\" data-v-7b4f5eda></i>开考</span><span class=\"wjh-legend-item\" data-v-7b4f5eda><i class=\"wjh-dot wjh-dot--todo\" data-v-7b4f5eda></i>待办</span>", 3)),
          createElementVNode("span", _hoisted_30, "点柱收窄到该" + toDisplayString(bars.value.grainLabel), 1)
        ])
      ]),
      createElementVNode("section", _hoisted_31, [
        createElementVNode("div", _hoisted_32, [
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "wjh-panel-title" }, "临期告警", -1)),
          createElementVNode("span", _hoisted_33, toDisplayString(alerts.value.items.length) + " 条命中", 1)
        ]),
        createElementVNode("div", _hoisted_34, [
          (alerts.value.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("span", {
                    key: 'ask-' + i
                  })
                }), 64))
              ]))
            : (alerts.value.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_36, [
                  _cache[23] || (_cache[23] = createElementVNode("p", null, "告警加载失败", -1)),
                  createElementVNode("button", {
                    class: "wjh-link",
                    onClick: loadAlerts
                  }, "重试")
                ]))
              : (alerts.value.state === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_37, [...(_cache[24] || (_cache[24] = [
                    createElementVNode("p", null, "近 48h 无报名截止、24h 内无开考", -1),
                    createElementVNode("span", { class: "wjh-state-sub" }, "有临期计划时这里会自动滚动", -1)
                  ]))]))
                : (openBlock(), createElementBlock("ul", {
                    key: 3,
                    class: normalizeClass(["wjh-alert-list", { 'is-scroll': alerts.value.items.length > 3 }])
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(alertRenderRows.value, (row, ai) => {
                      return (openBlock(), createElementBlock("li", {
                        key: 'al-' + ai + '-' + row.alert_type + '-' + row.plan_id,
                        class: normalizeClass(["wjh-alert", 'is-' + row.alert_type]),
                        onClick: $event => (focusAlert(row))
                      }, [
                        createElementVNode("span", _hoisted_39, toDisplayString(row.alert_type === 'exam' ? '开考' : '报名止'), 1),
                        createElementVNode("span", {
                          class: "wjh-alert-name",
                          title: row.title
                        }, toDisplayString(row.plan_no), 9, _hoisted_40),
                        createElementVNode("span", {
                          class: normalizeClass(["wjh-alert-left", { 'is-high': row.level === 'high' }])
                        }, toDisplayString(alertLeftText(row)), 3)
                      ], 10, _hoisted_38))
                    }), 128))
                  ], 2))
        ])
      ]),
      createElementVNode("section", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "wjh-panel-title" }, "我的计划 · 阶段矩阵", -1)),
          createElementVNode("span", _hoisted_43, [
            (openBlock(), createElementBlock(Fragment, null, renderList(stateChips, (chip) => {
              return createElementVNode("button", {
                key: 'sc-' + chip.key,
                class: normalizeClass(["wjh-chip wjh-chip--sm", { 'is-on': stateFilter.value === chip.key }]),
                onClick: $event => (setState(chip.key))
              }, toDisplayString(chip.label), 11, _hoisted_44)
            }), 64))
          ])
        ]),
        createElementVNode("div", _hoisted_45, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((keyword).value = $event)),
            class: "wjh-search",
            size: "small",
            placeholder: "搜计划名 / 编号",
            clearable: "",
            onInput: onKeyword,
            onClear: onKeyword
          }, null, 8, ["modelValue"]),
          createElementVNode("span", {
            class: "wjh-selected",
            title: selectedTitle.value
          }, toDisplayString(selectedTitle.value), 9, _hoisted_46)
        ]),
        createElementVNode("div", {
          class: "wjh-matrix-body",
          tabindex: "0",
          onKeydown: [
            _cache[6] || (_cache[6] = withKeys(withModifiers($event => (moveRow(-1)), ["prevent"]), ["up"])),
            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (moveRow(1)), ["prevent"]), ["down"])),
            withKeys(withModifiers(openSelectedApply, ["prevent"]), ["enter"]),
            _cache[8] || (_cache[8] = withKeys(withModifiers($event => (stepPreset(-1)), ["prevent"]), ["["])),
            _cache[9] || (_cache[9] = withKeys(withModifiers($event => (stepPreset(1)), ["prevent"]), ["]"]))
          ]
        }, [
          (plans.value.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_48, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
                  return createElementVNode("span", {
                    key: 'psk-' + i
                  })
                }), 64))
              ]))
            : (plans.value.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_49, [
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "wjh-state-icon" }, "!", -1)),
                  _cache[27] || (_cache[27] = createElementVNode("p", null, "计划矩阵加载失败", -1)),
                  createElementVNode("span", _hoisted_50, toDisplayString(plans.value.error), 1),
                  createElementVNode("button", {
                    class: "wjh-link",
                    onClick: loadPlans
                  }, "重试")
                ]))
              : (plans.value.state === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_51, [
                    _cache[28] || (_cache[28] = createElementVNode("span", { class: "wjh-state-icon" }, "∅", -1)),
                    createElementVNode("p", null, toDisplayString(keyword.value ? '没有命中的计划' : '这个时间窗内没有我的考试'), 1),
                    createElementVNode("span", _hoisted_52, toDisplayString(keyword.value ? '换个关键词或清除筛选' : '放宽时间窗，或等管理员发布新计划'), 1),
                    (keyword.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "wjh-link",
                          onClick: clearKeyword
                        }, "清除关键词"))
                      : (openBlock(), createElementBlock("button", {
                          key: 1,
                          class: "wjh-link",
                          onClick: _cache[5] || (_cache[5] = $event => (applyPreset('30d')))
                        }, "放宽到未来 30 天"))
                  ]))
                : (openBlock(), createElementBlock("table", _hoisted_53, [
                    _cache[29] || (_cache[29] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "wjh-th-plan" }, "计划"),
                        createElementVNode("th", { class: "wjh-th-win" }, "考试时间窗"),
                        createElementVNode("th", { class: "wjh-th-stage" }, "报名"),
                        createElementVNode("th", { class: "wjh-th-stage" }, "审核"),
                        createElementVNode("th", { class: "wjh-th-stage" }, "场次"),
                        createElementVNode("th", { class: "wjh-th-stage" }, "开考"),
                        createElementVNode("th", { class: "wjh-th-apply" }, "我的报名"),
                        createElementVNode("th", { class: "wjh-th-act" }, "下一步")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value.rows, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: 'pl-' + row.id,
                          class: normalizeClass(["wjh-row", { 'is-active': String(row.id) === String(selectedId.value), 'is-past': row.stage_exam === 'done' }]),
                          onClick: $event => (selectPlan(row))
                        }, [
                          createElementVNode("td", _hoisted_55, [
                            createElementVNode("span", {
                              class: "wjh-plan-title",
                              title: row.title
                            }, toDisplayString(row.title), 9, _hoisted_56),
                            createElementVNode("span", _hoisted_57, toDisplayString(row.plan_no) + " · " + toDisplayString(row.work_name || '未设工种') + " · " + toDisplayString(row.dept_name || '未设单位'), 1)
                          ]),
                          createElementVNode("td", _hoisted_58, [
                            createElementVNode("span", _hoisted_59, toDisplayString(winStart(row)), 1),
                            createElementVNode("span", {
                              class: "wjh-win-line",
                              title: winText(row)
                            }, "→ " + toDisplayString(winEnd(row)), 9, _hoisted_60)
                          ]),
                          createElementVNode("td", _hoisted_61, [
                            createElementVNode("span", {
                              class: normalizeClass(["wjh-cell", 'is-' + row.stage_signup]),
                              title: applyTitle(row)
                            }, toDisplayString(stageGlyph(row.stage_signup)), 11, _hoisted_62)
                          ]),
                          createElementVNode("td", _hoisted_63, [
                            createElementVNode("span", {
                              class: normalizeClass(["wjh-cell", 'is-' + row.stage_audit]),
                              title: auditTitle(row)
                            }, toDisplayString(stageGlyph(row.stage_audit)), 11, _hoisted_64)
                          ]),
                          createElementVNode("td", _hoisted_65, [
                            createElementVNode("span", {
                              class: normalizeClass(["wjh-cell", 'is-' + row.stage_session]),
                              title: row.stage_session === 'done' ? '已排 ' + row.session_cnt + ' 场' : '场次未排'
                            }, toDisplayString(stageGlyph(row.stage_session)), 11, _hoisted_66)
                          ]),
                          createElementVNode("td", _hoisted_67, [
                            createElementVNode("span", {
                              class: normalizeClass(["wjh-cell", 'is-' + row.stage_exam]),
                              title: examTitle(row)
                            }, toDisplayString(stageGlyph(row.stage_exam)), 11, _hoisted_68)
                          ]),
                          createElementVNode("td", _hoisted_69, [
                            createElementVNode("span", {
                              class: normalizeClass(["wjh-tag", applyClass(row)])
                            }, toDisplayString(row.apply_state), 3)
                          ]),
                          createElementVNode("td", _hoisted_70, [
                            (row.next_action !== 'none')
                              ? (openBlock(), createElementBlock("button", {
                                  key: 0,
                                  class: normalizeClass(["wjh-act", 'is-' + row.next_action]),
                                  onClick: withModifiers($event => (runAction(row)), ["stop"])
                                }, toDisplayString(actionLabel(row.next_action)), 11, _hoisted_71))
                              : (openBlock(), createElementBlock("span", {
                                  key: 1,
                                  class: "wjh-reason",
                                  title: row.action_reason
                                }, toDisplayString(row.action_reason), 9, _hoisted_72))
                          ])
                        ], 10, _hoisted_54))
                      }), 128))
                    ])
                  ]))
        ], 40, _hoisted_47),
        createElementVNode("div", _hoisted_73, [
          createElementVNode("span", _hoisted_74, "共 " + toDisplayString(plans.value.total) + " 条 · 每页 8 条 · 按开考时间升序", 1),
          (plans.value.total > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": planPage.value,
                "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((planPage).value = $event)),
                small: "",
                background: "",
                layout: "prev, pager, next",
                total: plans.value.total,
                "page-size": PER_PAGE,
                onCurrentChange: onPage
              }, null, 8, ["current-page", "total"]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_75, [
        createElementVNode("div", _hoisted_76, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "wjh-panel-title" }, "处置队列", -1)),
          createElementVNode("span", _hoisted_77, toDisplayString(actions.value.items.length) + " 场可推进", 1)
        ]),
        createElementVNode("div", _hoisted_78, [
          (actions.value.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_79, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("span", {
                    key: 'qsk-' + i
                  })
                }), 64))
              ]))
            : (actions.value.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_80, [
                  _cache[31] || (_cache[31] = createElementVNode("p", null, "处置队列加载失败", -1)),
                  createElementVNode("button", {
                    class: "wjh-link",
                    onClick: loadActions
                  }, "重试")
                ]))
              : (actions.value.state === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_81, [
                    _cache[32] || (_cache[32] = createElementVNode("p", null, "窗口内没有可推进的计划", -1)),
                    createElementVNode("span", _hoisted_82, toDisplayString(queueEmptyReason.value), 1)
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_83, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(actions.value.items, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: 'q-' + row.id,
                        class: normalizeClass(["wjh-queue-item", { 'is-active': String(row.id) === String(selectedId.value) }]),
                        onClick: $event => (selectPlan(row))
                      }, [
                        createElementVNode("div", _hoisted_85, [
                          createElementVNode("span", {
                            class: "wjh-q-name",
                            title: row.title
                          }, toDisplayString(row.plan_no), 9, _hoisted_86),
                          createElementVNode("span", {
                            class: normalizeClass(["wjh-tag wjh-tag--sm", applyClass(row)])
                          }, toDisplayString(row.apply_state), 3)
                        ]),
                        createElementVNode("div", _hoisted_87, toDisplayString(dueText(row)), 1),
                        createElementVNode("div", _hoisted_88, [
                          createElementVNode("button", {
                            class: normalizeClass(["wjh-act wjh-act--sm", 'is-' + row.next_action]),
                            onClick: withModifiers($event => (runAction(row)), ["stop"])
                          }, toDisplayString(actionLabel(row.next_action)), 11, _hoisted_89),
                          createElementVNode("button", {
                            class: "wjh-link",
                            onClick: withModifiers($event => (openApply(row)), ["stop"])
                          }, "报名信息", 8, _hoisted_90)
                        ])
                      ], 10, _hoisted_84))
                    }), 128))
                  ]))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: applyOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((applyOpen).value = $event)),
      title: applyTitleText.value,
      width: "80%",
      class: "wjh-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (applyOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: APPLY_PATH,
              mode: "view",
              id: applyFormId.value,
              onSuccess: _cache[11] || (_cache[11] = $event => (applyOpen.value = false))
            }, null, 8, ["id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7b4f5eda"]]);

export { Page, Page as default };
