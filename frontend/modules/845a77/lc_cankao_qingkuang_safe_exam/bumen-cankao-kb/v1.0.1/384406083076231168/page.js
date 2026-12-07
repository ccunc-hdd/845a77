const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, Fragment, renderList, withKeys, withModifiers, createCommentVNode, normalizeStyle, createTextVNode, createVNode, createStaticVNode, withCtx, createBlock, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "bc-head" };
const _hoisted_2 = { class: "bc-brand" };
const _hoisted_3 = { class: "bc-brand-text" };
const _hoisted_4 = { class: "bc-sub" };
const _hoisted_5 = { class: "bc-head-side" };
const _hoisted_6 = {
  class: "bc-stamp",
  title: "本轮数据刷新时刻"
};
const _hoisted_7 = ["disabled"];
const _hoisted_8 = ["aria-pressed"];
const _hoisted_9 = {
  class: "bc-period",
  role: "group",
  "aria-label": "统计周期窗"
};
const _hoisted_10 = { class: "bc-rail" };
const _hoisted_11 = ["title", "onMousedown", "onMouseenter", "onKeydown"];
const _hoisted_12 = { class: "bc-month-label" };
const _hoisted_13 = { class: "bc-month-rows" };
const _hoisted_14 = {
  key: 0,
  class: "bc-empty-inline"
};
const _hoisted_15 = { class: "bc-period-side" };
const _hoisted_16 = {
  class: "bc-presets",
  role: "group",
  "aria-label": "周期预设"
};
const _hoisted_17 = { class: "bc-plan" };
const _hoisted_18 = ["value"];
const _hoisted_19 = { value: "" };
const _hoisted_20 = ["value"];
const _hoisted_21 = { class: "bc-grid" };
const _hoisted_22 = {
  class: "bc-card bc-funnel",
  "aria-label": "四段参考漏斗"
};
const _hoisted_23 = { class: "bc-card-head" };
const _hoisted_24 = { class: "bc-card-note" };
const _hoisted_25 = {
  key: 0,
  class: "bc-error"
};
const _hoisted_26 = {
  key: 1,
  class: "bc-funnel-body"
};
const _hoisted_27 = ["title", "onClick"];
const _hoisted_28 = { class: "bc-funnel-track" };
const _hoisted_29 = { class: "bc-funnel-num" };
const _hoisted_30 = { class: "bc-funnel-drop" };
const _hoisted_31 = {
  class: "bc-card bc-rank",
  "aria-label": "单位完成率排名"
};
const _hoisted_32 = { class: "bc-rank-wrap" };
const _hoisted_33 = {
  key: 0,
  class: "bc-spark",
  viewBox: "0 0 120 32",
  role: "img",
  "aria-label": "月度完成率走势"
};
const _hoisted_34 = ["points"];
const _hoisted_35 = ["cx", "cy", "fill", "onClick"];
const _hoisted_36 = {
  key: 1,
  class: "bc-spark-empty"
};
const _hoisted_37 = {
  key: 0,
  class: "bc-error"
};
const _hoisted_38 = {
  key: 1,
  class: "bc-rank-list"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = ["title"];
const _hoisted_41 = { class: "bc-rank-track" };
const _hoisted_42 = { class: "bc-rank-absent" };
const _hoisted_43 = {
  key: 2,
  class: "bc-empty"
};
const _hoisted_44 = { class: "bc-grid" };
const _hoisted_45 = {
  class: "bc-card bc-matrix",
  "aria-label": "单位班组完成率状态矩阵"
};
const _hoisted_46 = { class: "bc-card-head" };
const _hoisted_47 = { class: "bc-card-note" };
const _hoisted_48 = {
  key: 0,
  class: "bc-sel-note"
};
const _hoisted_49 = {
  key: 0,
  class: "bc-error"
};
const _hoisted_50 = {
  key: 1,
  class: "bc-matrix-scroll"
};
const _hoisted_51 = { class: "bc-matrix-table" };
const _hoisted_52 = ["title"];
const _hoisted_53 = ["aria-selected", "title", "onClick"];
const _hoisted_54 = {
  key: 1,
  type: "button",
  class: "bc-mx-cell is-empty",
  disabled: "",
  title: "该单位×班组在本周期窗内没有快照"
};
const _hoisted_55 = { class: "bc-mx-foot" };
const _hoisted_56 = { class: "bc-mx-total" };
const _hoisted_57 = {
  key: 0,
  class: "bc-empty"
};
const _hoisted_58 = {
  class: "bc-card bc-alerts",
  "aria-label": "缺考告警"
};
const _hoisted_59 = { class: "bc-card-head" };
const _hoisted_60 = { class: "bc-card-note" };
const _hoisted_61 = { class: "bc-alert-tools" };
const _hoisted_62 = { class: "bc-alert-count" };
const _hoisted_63 = { class: "bc-switch" };
const _hoisted_64 = ["checked"];
const _hoisted_65 = {
  key: 0,
  class: "bc-error"
};
const _hoisted_66 = {
  key: 1,
  class: "bc-skeleton"
};
const _hoisted_67 = {
  key: 2,
  class: "bc-alert-list"
};
const _hoisted_68 = ["onClick"];
const _hoisted_69 = { class: "bc-alert-main" };
const _hoisted_70 = { class: "bc-alert-num" };
const _hoisted_71 = ["onClick"];
const _hoisted_72 = {
  key: 3,
  class: "bc-empty"
};
const _hoisted_73 = {
  class: "bc-card bc-detail",
  "aria-label": "参考情况明细"
};
const _hoisted_74 = { class: "bc-card-head" };
const _hoisted_75 = { class: "bc-card-note" };
const _hoisted_76 = { class: "bc-detail-tools" };
const _hoisted_77 = ["disabled"];
const _hoisted_78 = ["disabled"];
const _hoisted_79 = {
  key: 0,
  class: "bc-error"
};
const _hoisted_80 = {
  key: 1,
  class: "bc-table-scroll"
};
const _hoisted_81 = { class: "bc-table" };
const _hoisted_82 = ["onClick"];
const _hoisted_83 = ["title"];
const _hoisted_84 = { class: "bc-num" };
const _hoisted_85 = { class: "bc-num" };
const _hoisted_86 = { class: "bc-num" };
const _hoisted_87 = ["title"];
const _hoisted_88 = ["disabled", "title", "onClick"];
const _hoisted_89 = { key: 0 };
const _hoisted_90 = { colspan: "11" };
const _hoisted_91 = { class: "bc-empty" };
const _hoisted_92 = { class: "bc-pager" };
const _hoisted_93 = { class: "bc-pager-note" };
const _hoisted_94 = { class: "bc-foot-lead" };
const _hoisted_95 = { class: "bc-foot-more" };
const _hoisted_96 = {
  key: 0,
  class: "bc-foot-body"
};
const _hoisted_97 = { class: "bc-dl" };
const _hoisted_98 = { class: "bc-dl" };
const _hoisted_99 = ["disabled"];
const _hoisted_100 = ["disabled"];
const _hoisted_101 = { class: "bc-dl" };
const _hoisted_102 = { class: "bc-dl" };
const _hoisted_103 = { class: "bc-form-body" };
const TABLE = 'lc_cankao_qingkuang_safe_exam';
/**
 * 本页 7 个专属数据服务（端点清单，调用统一走 callService）：
 * /api/lc/data-service/bumen_cankao_kb_metrics
 * /api/lc/data-service/bumen_cankao_kb_periods
 * /api/lc/data-service/bumen_cankao_kb_plans
 * /api/lc/data-service/bumen_cankao_kb_matrix
 * /api/lc/data-service/bumen_cankao_kb_alerts
 * /api/lc/data-service/bumen_cankao_kb_detail
 * /api/lc/data-service/bumen_cankao_kb_export
 */
const PER_PAGE = 20;
const EXPORT_CAP = 5000;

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
const SVC = {
  metrics: 'bumen_cankao_kb_metrics',
  periods: 'bumen_cankao_kb_periods',
  plans: 'bumen_cankao_kb_plans',
  matrix: 'bumen_cankao_kb_matrix',
  alerts: 'bumen_cankao_kb_alerts',
  detail: 'bumen_cankao_kb_detail',
  exportRows: 'bumen_cankao_kb_export'
};
const SUPERVISE_ROUTE = '/app/' + appId + '/dynamic/' + TABLE + '/banzu-quekao-cz';
const router = useRouter();

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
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
  if (d && d.total !== undefined) return Number(d.total) || 0
  if (d && d.data && d.data.total !== undefined) return Number(d.data.total) || 0
  return rowsOf(res).length
};
const oneOf = (res) => rowsOf(res)[0] || {};
const errText = (err) => {
  const msg = (err && (err.msg || err.message || (err.response && err.response.data && err.response.data.msg))) || '';
  return String(msg || '请求失败').slice(0, 120)
};

/* ---------------- 状态 ---------------- */
const booting = ref(false);
const focusMode = ref(false);
const footOpen = ref(false);
const caliberDlg = ref(false);
const exportDlg = ref(false);
const exporting = ref(false);
const alertDlg = reactive({ open: false, row: {} });
const superviseDlg = reactive({ open: false, row: {} });
const formDlg = reactive({ open: false, title: '', path: '', id: '' });

const absMin = ref(5);
const rateMax = ref(85);
const onlyUndone = ref(false);
const sortKey = ref('absent');
const planId = ref('');
const preset = ref('near3');
const sel = reactive({ deptId: '', team: '' });
const period = reactive({ from: '', to: '' });
const dragIdx = ref(-1);

const metrics = reactive({
  row_cnt: '', should_total: '', actual_total: '', absent_total: '', retake_total: '',
  finish_rate: '', balance_diff: '', unit_cnt: '', team_cnt: '', plan_cnt: '',
  all_row_cnt: '', generating_cnt: '', server_now: ''
});

const periods = ref([]);
const periodState = ref('loading');
const plans = ref([]);
const matrixRowsRaw = ref([]);
const matrixState = ref('loading');
const matrixErr = ref('');
const alerts = ref([]);
const alertsState = ref('loading');
const alertsErr = ref('');
const funnelState = ref('loading');
const funnelErr = ref('');
const rankState = ref('loading');
const rankErr = ref('');
const detail = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE, state: 'loading', err: '' });

let mSeq = 0;
let aSeq = 0;
let dSeq = 0;
let listSeq = 0;

/* ---------------- 工具函数 ---------------- */
function fmtInt(v) {
  if (v === '' || v === null || v === undefined) return '—'
  const n = Number(v);
  if (!Number.isFinite(n)) return '—'
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
function rateText(v) {
  if (v === '' || v === null || v === undefined) return '—'
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(2) : '—'
}
function pctWidth(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return '0%'
  return Math.max(0, Math.min(100, n)) + '%'
}
function shortTime(v) {
  if (!v) return '—'
  return String(v).slice(11, 19) || String(v)
}
function shortPlan(v) {
  const s = String(v || '');
  return s ? 'PL-' + s.slice(-6) : '未绑定计划'
}
function bandOf(v) {
  if (v === '' || v === null || v === undefined) return 'none'
  const n = Number(v);
  if (!Number.isFinite(n)) return 'none'
  if (n >= 95) return 'ok'
  if (n >= 90) return 'good'
  if (n >= 85) return 'watch'
  return 'alert'
}
function superviseKey(v) {
  const s = String(v || '');
  if (s === '已补考') return 'done'
  if (s === '已督办') return 'doing'
  return 'undone'
}
function monthLabel(month) {
  const s = String(month || '');
  if (/^\d{4}-\d{2}$/.test(s)) return s.slice(5) + ' 月'
  return s || '未标注'
}

/* ---------------- 派生 ---------------- */
const periodLabel = computed(() => {
  if (!period.from && !period.to) return '全部周期'
  if (period.from === period.to) return period.from + ' 单月'
  return period.from + ' ~ ' + period.to
});
const selLabel = computed(() => {
  if (sel.deptId && sel.team) return sel.deptId + ' · ' + sel.team
  if (sel.team) return sel.team
  if (sel.deptId) return unitName(sel.deptId)
  return ''
});
const coverText = computed(() => {
  const u = metrics.unit_cnt === '' ? '—' : fmtInt(metrics.unit_cnt);
  const t = metrics.team_cnt === '' ? '—' : fmtInt(metrics.team_cnt);
  return u + ' 单位／' + t + ' 班组／' + fmtInt(metrics.row_cnt) + ' 行'
});
const sortLabel = computed(() => {
  const map = { absent: '缺考降序', should: '应考降序', actual: '实考降序', retake: '补考降序' };
  return map[sortKey.value] || '缺考降序'
});
const totalPages = computed(() => Math.max(1, Math.ceil(detail.total / detail.perPage)));

const periodCells = computed(() => {
  const list = periods.value.map((p) => {
    const month = String(p.period_month || '');
    const inWindow = month >= period.from && month <= period.to && month !== '';
    return {
      month,
      label: monthLabel(month),
      rows: Number(p.row_cnt) || 0,
      rate: p.finish_rate === null || p.finish_rate === undefined ? '' : p.finish_rate,
      rateText: rateText(p.finish_rate) === '—' ? '无数据' : rateText(p.finish_rate) + '%',
      inWindow,
      isEdge: inWindow && (month === period.from || month === period.to),
      tip: monthLabel(month) + '：' + (Number(p.row_cnt) || 0) + ' 行，完成率 ' + rateText(p.finish_rate) + '%（拖拽可选中连续周期窗）'
    }
  });
  return list
});

const funnelStages = computed(() => {
  const should = Number(metrics.should_total) || 0;
  const stages = [
    { key: 'should', label: '应考', value: metrics.should_total, tone: 'plain' },
    { key: 'actual', label: '实考', value: metrics.actual_total, tone: 'ok' },
    { key: 'absent', label: '缺考', value: metrics.absent_total, tone: 'alert' },
    { key: 'retake', label: '补考', value: metrics.retake_total, tone: 'watch' }
  ];
  let prev = null;
  return stages.map((s) => {
    const n = Number(s.value) || 0;
    const width = should > 0 ? pctWidth((n / should) * 100) : '0%';
    const drop = prev === null ? '基准 100%' : '占应考 ' + (n / (should || 1) * 100).toFixed(2) + '%';
    prev = n;
    return { ...s, value: s.value, width, drop }
  })
});

const balanceDiff = computed(() => {
  const d = metrics.balance_diff;
  return d === '' || d === null || d === undefined ? null : Number(d)
});
const balanceTone = computed(() => (balanceDiff.value === 0 ? 'is-ok' : 'is-bad'));
const balanceText = computed(() => {
  if (balanceDiff.value === null) return '口径平衡：校验中…'
  if (balanceDiff.value === 0) return '实考＋缺考＝应考 ✓（差额 0，口径平）'
  return '口径不平：应考−实考−Σ缺考＝' + balanceDiff.value + '，请核对快照'
});

const matrixRows = computed(() => {
  const map = new Map();
  matrixRowsRaw.value.forEach((c) => {
    if (!map.has(c.dept_id)) {
      map.set(c.dept_id, { dept_id: c.dept_id, label: c.dept_name + '·' + c.dept_id, should: 0, actual: 0, absent: 0, rate: '' });
    }
    const row = map.get(c.dept_id);
    if (Number(c.has_data)) {
      row.should += Number(c.should_count) || 0;
      row.actual += Number(c.actual_count) || 0;
      row.absent += Number(c.absent_count) || 0;
    }
  });
  const out = Array.from(map.values()).map((row) => ({
    ...row,
    rate: row.should ? Math.round((row.actual / row.should) * 10000) / 100 : ''
  }));
  out.sort((a, b) => (a.dept_id > b.dept_id ? 1 : -1));
  return out
});
const teams = computed(() => {
  const set = [];
  matrixRowsRaw.value.forEach((c) => {
    if (c.team_name && set.indexOf(c.team_name) < 0) set.push(c.team_name);
  });
  return set.sort()
});
const filledCells = computed(() => matrixRowsRaw.value.filter((c) => Number(c.has_data)).length);
const teamTotals = computed(() => teams.value.map((tm) => {
  let should = 0;
  let actual = 0;
  matrixRowsRaw.value.forEach((c) => {
    if (c.team_name === tm && Number(c.has_data)) {
      should += Number(c.should_count) || 0;
      actual += Number(c.actual_count) || 0;
    }
  });
  return { team: tm, rate: should ? Math.round((actual / should) * 10000) / 100 : '' }
}));

function unitName(deptId) {
  const hit = matrixRows.value.find((r) => String(r.dept_id) === String(deptId));
  return hit ? hit.label : String(deptId || '')
}
function cellOf(deptId, teamName) {
  const hit = matrixRowsRaw.value.find((c) => String(c.dept_id) === String(deptId) && c.team_name === teamName);
  if (!hit) return { has_data: 0, finish_rate: '', band: 'none', tip: '无快照' }
  return {
    has_data: Number(hit.has_data) || 0,
    finish_rate: hit.finish_rate,
    band: hit.band || bandOf(hit.finish_rate),
    should: hit.should_count,
    actual: hit.actual_count,
    absent: hit.absent_count,
    tip: hit.dept_name + ' · ' + hit.team_name + '：应考 ' + hit.should_count + '／实考 ' + hit.actual_count + '／缺考 ' + hit.absent_count + '／完成率 ' + rateText(hit.finish_rate) + '%'
  }
}

const rankRows = computed(() => {
  const list = matrixRows.value.map((r) => ({ ...r }));
  list.sort((a, b) => (Number(a.rate || 0) - Number(b.rate || 0)) || (a.dept_id > b.dept_id ? 1 : -1));
  return list.slice(0, 10)
});

const sparkDots = computed(() => {
  const list = periods.value
    .map((p) => ({ month: String(p.period_month || ''), rate: p.finish_rate, label: monthLabel(p.period_month) }))
    .filter((p) => p.month && p.rate !== null && p.rate !== undefined);
  if (!list.length) return []
  const max = 100;
  const min = Math.min.apply(null, list.map((p) => Number(p.rate) || 0)) - 6;
  const span = Math.max(1, max - min);
  const step = list.length > 1 ? 116 / (list.length - 1) : 0;
  return list.map((p, i) => {
    const rate = Number(p.rate) || 0;
    const y = 30 - ((rate - min) / span) * 26;
    return {
      month: p.month,
      label: p.label,
      rate: rateText(rate),
      x: 2 + step * i,
      y: Math.max(2, Math.min(30, y)),
      fill: rate < rateMax.value ? '#C24B4B' : '#1B5FA8'
    }
  })
});
const sparkPoints = computed(() => (sparkDots.value.length > 1 ? sparkDots.value.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ') : ''));

/* ---------------- 查询 ---------------- */
function monthParams() {
  return { pFromMonth: period.from || '', pToMonth: period.to || '' }
}
function cellParams() {
  return { pDeptId: sel.deptId || '', pTeam: sel.team || '' }
}
function filterParams() {
  return Object.assign({}, monthParams(), { pPlanId: planId.value || '' }, cellParams())
}

async function loadPeriods() {
  periodState.value = 'loading';
  listSeq += 1;
  const seq = listSeq;
  try {
    const res = await callService(SVC.periods, { pPlanId: planId.value || '' });
    if (seq !== listSeq) return
    periods.value = rowsOf(res);
    periodState.value = 'ready';
    if (!period.from) setWindow('near3');
  } catch (err) {
    if (seq !== listSeq) return
    periodState.value = 'error';
    periods.value = [];
    ElMessage.error('周期加载失败：' + errText(err));
  }
}

async function loadPlans() {
  try {
    const res = await callService(SVC.plans, monthParams());
    plans.value = rowsOf(res);
    if (planId.value && !plans.value.some((p) => String(p.plan_id) === String(planId.value))) {
      planId.value = '';
      ElMessage.warning('该计划不在当前周期，已切回全部计划');
    }
  } catch (err) {
    plans.value = [];
  }
}

async function loadMetrics() {
  mSeq += 1;
  const seq = mSeq;
  funnelState.value = funnelState.value === 'ready' ? 'ready' : 'loading';
  try {
    const res = await callService(SVC.metrics, filterParams());
    if (seq !== mSeq) return
    const row = oneOf(res);
    Object.keys(metrics).forEach((k) => {
      metrics[k] = row[k] === undefined || row[k] === null ? '' : row[k];
    });
    funnelState.value = 'ready';
  } catch (err) {
    if (seq !== mSeq) return
    funnelState.value = 'error';
    funnelErr.value = errText(err);
  }
}

async function loadMatrix() {
  matrixState.value = matrixRowsRaw.value.length ? 'ready' : 'loading';
  try {
    const res = await callService(SVC.matrix, Object.assign({}, monthParams(), { pPlanId: planId.value || '' }));
    matrixRowsRaw.value = rowsOf(res);
    matrixState.value = 'ready';
    rankState.value = 'ready';
  } catch (err) {
    matrixState.value = 'error';
    matrixErr.value = errText(err);
    rankState.value = 'error';
    rankErr.value = errText(err);
  }
}

async function loadAlerts() {
  aSeq += 1;
  const seq = aSeq;
  alertsState.value = alerts.value.length ? 'ready' : 'loading';
  try {
    const res = await callService(SVC.alerts, Object.assign({}, filterParams(), {
      pAbsMin: String(absMin.value),
      pRateMax: String(rateMax.value),
      pOnlyUndone: onlyUndone.value ? '1' : ''
    }));
    if (seq !== aSeq) return
    alerts.value = rowsOf(res);
    alertsState.value = 'ready';
  } catch (err) {
    if (seq !== aSeq) return
    alertsState.value = 'error';
    alertsErr.value = errText(err);
  }
}

async function loadDetail(page) {
  dSeq += 1;
  const seq = dSeq;
  detail.page = Math.max(1, Number(page) || 1);
  detail.state = 'loading';
  try {
    const res = await callService(SVC.detail, Object.assign({}, filterParams(), {
      pOnlyUndone: onlyUndone.value ? '1' : '',
      pKeyword: '',
      page: String(detail.page),
      perPage: String(detail.perPage),
      pOrder: sortKey.value
    }));
    if (seq !== dSeq) return
    detail.rows = rowsOf(res);
    detail.total = totalOf(res);
    detail.state = 'ready';
  } catch (err) {
    if (seq !== dSeq) return
    detail.state = 'error';
    detail.err = errText(err);
  }
}

async function reloadAll() {
  if (booting.value) return
  booting.value = true;
  try {
    await loadMetrics();
    await Promise.all([loadMatrix(), loadAlerts()]);
    await loadDetail(detail.page);
    await loadPlans();
  } finally {
    booting.value = false;
  }
}

async function onWindowChange() {
  await Promise.all([loadMetrics(), loadMatrix(), loadAlerts()]);
  await loadDetail(1);
  await loadPlans();
}

/* ---------------- 周期窗拖拽 ---------------- */
function startDrag(idx) {
  if (!periodCells.value[idx] || !periodCells.value[idx].rows) return
  dragIdx.value = idx;
  period.from = periodCells.value[idx].month;
  period.to = periodCells.value[idx].month;
  preset.value = 'custom';
}
function hoverDrag(idx) {
  if (dragIdx.value < 0 || !periodCells.value[idx]) return
  const a = Math.min(dragIdx.value, idx);
  const b = Math.max(dragIdx.value, idx);
  const from = periodCells.value[a];
  const to = periodCells.value[b];
  if (!from || !to) return
  period.from = from.month;
  period.to = to.month;
}
function endDrag() {
  commitDrag();
}
function commitDrag() {
  if (dragIdx.value < 0) return
  dragIdx.value = -1;
  if (!period.from || !period.to) return
  onWindowChange();
}
function focusMonth(idx) {
  const cell = periodCells.value[idx];
  if (!cell) return
  period.from = cell.month;
  period.to = cell.month;
  preset.value = 'custom';
  onWindowChange();
}
function extendMonth(idx) {
  const cell = periodCells.value[idx];
  if (!cell) return
  if (cell.month < period.from) period.from = cell.month;
  if (cell.month > period.to) period.to = cell.month;
  preset.value = 'custom';
  onWindowChange();
}
function monthList() {
  return periods.value.map((p) => String(p.period_month || '')).filter((m) => /^\d{4}-\d{2}$/.test(m))
}
function setWindow(kind) {
  const months = monthList();
  if (!months.length) return false
  preset.value = kind;
  if (kind === 'all') {
    period.from = months[0];
    period.to = months[months.length - 1];
  } else if (kind === 'latest') {
    period.from = months[months.length - 1];
    period.to = months[months.length - 1];
  } else {
    period.from = months[Math.max(0, months.length - 3)];
    period.to = months[months.length - 1];
  }
  return true
}
function jumpMonth(month) {
  if (!month) return
  period.from = month;
  period.to = month;
  preset.value = 'custom';
  onWindowChange();
}
function applyPreset(kind) {
  if (!setWindow(kind)) return
  onWindowChange();
}

/* ---------------- 选格 / 告警聚焦 ---------------- */
function isSelected(deptId, teamName) {
  return String(sel.deptId) === String(deptId) && String(sel.team) === String(teamName)
}
async function pickCell(deptId, teamName) {
  if (isSelected(deptId, teamName)) {
    clearSelection();
    return
  }
  sel.deptId = String(deptId);
  sel.team = teamName;
  await Promise.all([loadMetrics(), loadAlerts()]);
  await loadDetail(1);
}
function pickDept(deptId) {
  if (String(sel.deptId) === String(deptId) && !sel.team) {
    clearSelection();
    return
  }
  sel.deptId = String(deptId);
  sel.team = '';
  Promise.all([loadMetrics(), loadAlerts()]).then(() => loadDetail(1));
}
async function focusAlert(a) {
  sel.deptId = String(a.dept_id);
  sel.team = a.team_name;
  await Promise.all([loadMetrics(), loadAlerts()]);
  await nextTick();
  const cell = document.querySelector('.bc-mx-cell.is-on');
  if (cell && cell.scrollIntoView) cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  await loadDetail(1);
}
function clearSelection() {
  sel.deptId = '';
  sel.team = '';
  Promise.all([loadMetrics(), loadAlerts()]).then(() => loadDetail(1));
}
function onUndoneChange(ev) {
  onlyUndone.value = !!(ev && ev.target && ev.target.checked);
  Promise.all([loadAlerts()]).then(() => loadDetail(1));
}
function onPlanChange(ev) {
  planId.value = (ev && ev.target && ev.target.value) || '';
  Promise.all([loadAlerts()]).then(async () => {
    await loadMetrics();
    await loadMatrix();
    await loadDetail(1);
    await loadPlans();
  });
}

/* ---------------- 明细 / 导出 / 督办 ---------------- */
function sortBy(key) {
  sortKey.value = ['should', 'actual', 'absent', 'retake'].indexOf(key) >= 0 ? key : 'absent';
  loadDetail(1);
}
function openRow(row) {
  formDlg.title = '参考情况快照 · ' + row.stat_no;
  formDlg.path = '/app/' + appId + '/dynamic/' + TABLE + '/form';
  formDlg.id = row.id;
  formDlg.open = true;
}
function openAlert(a) {
  alertDlg.row = a;
  alertDlg.open = true;
}
function askSupervise(row) {
  if (!row.plan_id) {
    ElMessage.warning('该行未绑定计划，无法督办');
    return
  }
  superviseDlg.row = row;
  superviseDlg.open = true;
}
function goSupervise() {
  const row = superviseDlg.row || {};
  superviseDlg.open = false;
  const query = '?planId=' + encodeURIComponent(row.plan_id || '') + '&teamName=' + encodeURIComponent(row.team_name || '');
  router.push(SUPERVISE_ROUTE + query);
}

function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
}
function downloadCsv(rows) {
  const head = ['编号', '单位', '班组', '应考', '实考', '缺考', '补考', '完成率(%)', '督办状态', '周期', '计划'];
  const lines = [head.map(csvCell).join(',')];
  rows.forEach((r) => {
    lines.push([r.stat_no, r.dept_name, r.team_name, r.should_count, r.actual_count, r.absent_count,
      r.retake_count, rateText(r.finish_rate), r.supervise_state, r.period, r.plan_id].map(csvCell).join(','));
  });
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '部门参考情况看板_' + (period.from || 'all') + '_' + (period.to || 'all') + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function confirmExport() {
  if (exporting.value) return
  exporting.value = true;
  try {
    const res = await callService(SVC.exportRows, Object.assign({}, filterParams(), {
      pOnlyUndone: onlyUndone.value ? '1' : '',
      pKeyword: '',
      pOrder: sortKey.value
    }));
    const rows = rowsOf(res);
    const cut = rows.slice(0, EXPORT_CAP);
    if (!cut.length) {
      ElMessage.warning('当前筛选没有可导出的行');
      return
    }
    downloadCsv(cut);
    exportDlg.value = false;
    ElMessage.success('已导出 ' + cut.length + ' 行' + (rows.length > EXPORT_CAP ? '（已截断至 ' + EXPORT_CAP + ' 行）' : ''));
  } catch (err) {
    ElMessage.error('导出失败：' + errText(err));
  } finally {
    exporting.value = false;
  }
}

/* ---------------- 键盘 ---------------- */
function onWindowKey(ev) {
  if (ev.key !== 'Escape') return
  if (caliberDlg.value || exportDlg.value || alertDlg.open || superviseDlg.open || formDlg.open) return
  const tag = ev.target && ev.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (sel.deptId || sel.team) clearSelection();
}

onMounted(async () => {
  window.addEventListener('keydown', onWindowKey);
  window.addEventListener('mouseup', commitDrag);
  await loadPeriods();
  if (!period.from) setWindow('near3');
  await Promise.all([loadMetrics(), loadMatrix(), loadAlerts()]);
  await loadDetail(1);
  await loadPlans();
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKey);
  window.removeEventListener('mouseup', commitDrag);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["bc-page", { 'is-focus': focusMode.value }]),
    "data-page-archetype": "A1"
  }, [
    createElementVNode("header", _hoisted_1, [
      createElementVNode("div", _hoisted_2, [
        _cache[26] || (_cache[26] = createElementVNode("span", {
          class: "bc-seal",
          "aria-hidden": "true"
        }, "参", -1)),
        createElementVNode("div", _hoisted_3, [
          _cache[25] || (_cache[25] = createElementVNode("h1", { class: "bc-title" }, "部门参考情况看板", -1)),
          createElementVNode("p", _hoisted_4, toDisplayString(periodLabel.value) + " · 覆盖 " + toDisplayString(coverText.value) + " · 只读盯屏", 1)
        ])
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, "更新 " + toDisplayString(shortTime(metrics.server_now)), 1),
        createElementVNode("button", {
          class: "bc-btn is-line",
          type: "button",
          disabled: booting.value,
          onClick: reloadAll
        }, [
          _cache[27] || (_cache[27] = createElementVNode("span", { "aria-hidden": "true" }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(booting.value ? '刷新中…' : '刷新'), 1)
        ], 8, _hoisted_7),
        createElementVNode("button", {
          class: "bc-btn is-line",
          type: "button",
          "aria-pressed": focusMode.value,
          onClick: _cache[0] || (_cache[0] = $event => (focusMode.value = !focusMode.value))
        }, [
          _cache[28] || (_cache[28] = createElementVNode("span", { "aria-hidden": "true" }, "⛶", -1)),
          createElementVNode("span", null, toDisplayString(focusMode.value ? '退出专注' : '专注视图'), 1)
        ], 8, _hoisted_8)
      ])
    ]),
    createElementVNode("section", _hoisted_9, [
      createElementVNode("div", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(periodCells.value, (cell, idx) => {
          return (openBlock(), createElementBlock("button", {
            key: cell.month,
            type: "button",
            class: normalizeClass(["bc-month", { 'is-in': cell.inWindow, 'is-edge': cell.isEdge, 'is-hover': dragIdx.value === idx, 'is-zero': !cell.rows }]),
            tabindex: 0,
            title: cell.tip,
            onMousedown: $event => (startDrag(idx)),
            onMouseenter: $event => (hoverDrag(idx)),
            onMouseup: endDrag,
            onKeydown: [
              withKeys(withModifiers($event => (focusMonth(idx - 1)), ["prevent"]), ["left"]),
              withKeys(withModifiers($event => (focusMonth(idx + 1)), ["prevent"]), ["right"]),
              withKeys(withModifiers($event => (extendMonth(idx - 1)), ["shift","prevent"]), ["left"]),
              withKeys(withModifiers($event => (extendMonth(idx + 1)), ["shift","prevent"]), ["right"])
            ]
          }, [
            createElementVNode("b", _hoisted_12, toDisplayString(cell.label), 1),
            createElementVNode("span", _hoisted_13, toDisplayString(cell.rows) + " 行", 1),
            createElementVNode("i", {
              class: normalizeClass(["bc-month-rate", 'tone-' + bandOf(cell.rate)])
            }, toDisplayString(cell.rateText), 3)
          ], 42, _hoisted_11))
        }), 128)),
        (!periodCells.value.length)
          ? (openBlock(), createElementBlock("p", _hoisted_14, "暂无周期数据（" + toDisplayString(periodState.value === 'error' ? '加载失败，可重试' : '加载中…') + "）", 1))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["bc-chip", { 'is-on': preset.value === 'near3' }]),
            onClick: _cache[1] || (_cache[1] = $event => (applyPreset('near3')))
          }, "近三期", 2),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["bc-chip", { 'is-on': preset.value === 'latest' }]),
            onClick: _cache[2] || (_cache[2] = $event => (applyPreset('latest')))
          }, "最新月", 2),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["bc-chip", { 'is-on': preset.value === 'all' }]),
            onClick: _cache[3] || (_cache[3] = $event => (applyPreset('all')))
          }, "全部", 2)
        ]),
        createElementVNode("label", _hoisted_17, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "bc-plan-label" }, "计划", -1)),
          createElementVNode("select", {
            class: "bc-select",
            value: planId.value,
            onChange: onPlanChange
          }, [
            createElementVNode("option", _hoisted_19, "全部计划（" + toDisplayString(plans.value.length) + "）", 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (p) => {
              return (openBlock(), createElementBlock("option", {
                key: p.plan_id,
                value: p.plan_id
              }, toDisplayString(shortPlan(p.plan_id)) + " · " + toDisplayString(p.row_cnt) + " 行 · " + toDisplayString(rateText(p.finish_rate)) + "% ", 9, _hoisted_20))
            }), 128))
          ], 40, _hoisted_18)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "bc-cover",
          title: "点击查看统计口径",
          onClick: _cache[4] || (_cache[4] = $event => (caliberDlg.value = true))
        }, " 覆盖 " + toDisplayString(coverText.value), 1)
      ])
    ]),
    createElementVNode("section", _hoisted_21, [
      createElementVNode("div", _hoisted_22, [
        createElementVNode("div", _hoisted_23, [
          _cache[30] || (_cache[30] = createElementVNode("h2", { class: "bc-card-title" }, "四段参考漏斗", -1)),
          createElementVNode("span", _hoisted_24, toDisplayString(periodLabel.value) + " · 应考＝Σshould_count", 1)
        ]),
        (funnelState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_25, [
              _cache[31] || (_cache[31] = createElementVNode("span", {
                class: "bc-error-ico",
                "aria-hidden": "true"
              }, "!", -1)),
              createElementVNode("p", null, "漏斗加载失败：" + toDisplayString(funnelErr.value), 1),
              createElementVNode("button", {
                type: "button",
                class: "bc-btn is-line",
                onClick: _cache[5] || (_cache[5] = $event => (loadMetrics()))
              }, "重试")
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_26, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(funnelStages.value, (stage) => {
                return (openBlock(), createElementBlock("div", {
                  key: stage.key,
                  class: normalizeClass(["bc-funnel-row", 'tone-' + stage.tone])
                }, [
                  createElementVNode("button", {
                    type: "button",
                    class: "bc-funnel-label",
                    title: '按' + stage.label + '排序明细',
                    onClick: $event => (sortBy(stage.key))
                  }, toDisplayString(stage.label), 9, _hoisted_27),
                  createElementVNode("div", _hoisted_28, [
                    createElementVNode("div", {
                      class: "bc-funnel-bar",
                      style: normalizeStyle({ width: stage.width })
                    }, [
                      createElementVNode("span", _hoisted_29, toDisplayString(fmtInt(stage.value)), 1)
                    ], 4)
                  ]),
                  createElementVNode("span", _hoisted_30, toDisplayString(stage.drop), 1)
                ], 2))
              }), 128)),
              createElementVNode("button", {
                type: "button",
                class: normalizeClass(["bc-balance", balanceTone.value]),
                onClick: _cache[6] || (_cache[6] = $event => (caliberDlg.value = true))
              }, toDisplayString(balanceText.value), 3)
            ]))
      ]),
      createElementVNode("div", _hoisted_31, [
        _cache[32] || (_cache[32] = createElementVNode("div", { class: "bc-card-head" }, [
          createElementVNode("h2", { class: "bc-card-title" }, "单位完成率排名"),
          createElementVNode("span", { class: "bc-card-note" }, "按完成率升序 · 最差在上")
        ], -1)),
        createElementVNode("div", _hoisted_32, [
          (sparkPoints.value)
            ? (openBlock(), createElementBlock("svg", _hoisted_33, [
                createElementVNode("polyline", {
                  points: sparkPoints.value,
                  fill: "none",
                  stroke: "#1B5FA8",
                  "stroke-width": "1.6"
                }, null, 8, _hoisted_34),
                (openBlock(true), createElementBlock(Fragment, null, renderList(sparkDots.value, (pt) => {
                  return (openBlock(), createElementBlock("circle", {
                    key: pt.month,
                    cx: pt.x,
                    cy: pt.y,
                    r: "2.6",
                    fill: pt.fill,
                    class: "bc-spark-dot",
                    onClick: $event => (jumpMonth(pt.month))
                  }, [
                    createElementVNode("title", null, "点此切到" + toDisplayString(pt.label) + "（完成率 " + toDisplayString(pt.rate) + "%）", 1)
                  ], 8, _hoisted_35))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("span", _hoisted_36, "走势加载中"))
        ]),
        (rankState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_37, [
              createElementVNode("p", null, "排名加载失败：" + toDisplayString(rankErr.value), 1),
              createElementVNode("button", {
                type: "button",
                class: "bc-btn is-line",
                onClick: _cache[7] || (_cache[7] = $event => (loadMatrix()))
              }, "重试")
            ]))
          : (rankRows.value.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_38, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(rankRows.value, (u, i) => {
                  return (openBlock(), createElementBlock("li", {
                    key: u.dept_id
                  }, [
                    createElementVNode("button", {
                      type: "button",
                      class: normalizeClass(["bc-rank-row", { 'is-on': sel.deptId === u.dept_id && !sel.team }]),
                      onClick: $event => (pickDept(u.dept_id))
                    }, [
                      createElementVNode("span", {
                        class: normalizeClass(["bc-rank-no", 'tone-' + bandOf(u.rate)])
                      }, toDisplayString(i + 1), 3),
                      createElementVNode("span", {
                        class: "bc-rank-name",
                        title: u.label
                      }, toDisplayString(u.label), 9, _hoisted_40),
                      createElementVNode("span", _hoisted_41, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: pctWidth(u.rate) }),
                          class: normalizeClass('tone-' + bandOf(u.rate))
                        }, null, 6)
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["bc-rank-rate", 'tone-' + bandOf(u.rate)])
                      }, toDisplayString(rateText(u.rate)) + "%", 3),
                      createElementVNode("span", _hoisted_42, "缺 " + toDisplayString(fmtInt(u.absent)), 1)
                    ], 10, _hoisted_39)
                  ]))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_43, "该周期窗内还没有单位快照"))
      ])
    ]),
    createElementVNode("section", _hoisted_44, [
      createElementVNode("div", _hoisted_45, [
        createElementVNode("div", _hoisted_46, [
          _cache[33] || (_cache[33] = createElementVNode("h2", { class: "bc-card-title" }, "单位 × 班组完成率矩阵", -1)),
          createElementVNode("span", _hoisted_47, [
            createTextVNode(toDisplayString(matrixRows.value.length) + " 单位 × " + toDisplayString(teams.value.length) + " 班组 · 有值 " + toDisplayString(filledCells.value) + " 格 · ", 1),
            (sel.deptId || sel.team)
              ? (openBlock(), createElementBlock("em", _hoisted_48, "已选 " + toDisplayString(selLabel.value), 1))
              : createCommentVNode("", true),
            (sel.deptId || sel.team)
              ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  type: "button",
                  class: "bc-link",
                  onClick: clearSelection
                }, "清除选格"))
              : createCommentVNode("", true)
          ])
        ]),
        (matrixState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_49, [
              createElementVNode("p", null, "矩阵加载失败：" + toDisplayString(matrixErr.value), 1),
              createElementVNode("button", {
                type: "button",
                class: "bc-btn is-line",
                onClick: _cache[8] || (_cache[8] = $event => (loadMatrix()))
              }, "重试")
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_50, [
              createElementVNode("table", _hoisted_51, [
                createElementVNode("thead", null, [
                  createElementVNode("tr", null, [
                    _cache[34] || (_cache[34] = createElementVNode("th", { class: "bc-mx-sticky" }, "单位", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (tm) => {
                      return (openBlock(), createElementBlock("th", {
                        key: tm,
                        scope: "col"
                      }, toDisplayString(tm), 1))
                    }), 128)),
                    _cache[35] || (_cache[35] = createElementVNode("th", {
                      class: "bc-mx-total",
                      scope: "col"
                    }, "单位合计", -1))
                  ])
                ]),
                createElementVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(matrixRows.value, (row) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: row.dept_id
                    }, [
                      createElementVNode("th", {
                        class: "bc-mx-sticky",
                        scope: "row",
                        title: row.label
                      }, toDisplayString(row.label), 9, _hoisted_52),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (tm) => {
                        return (openBlock(), createElementBlock("td", {
                          key: tm,
                          class: "bc-mx-td"
                        }, [
                          (cellOf(row.dept_id, tm).has_data)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: normalizeClass(["bc-mx-cell", ['tone-' + cellOf(row.dept_id, tm).band, { 'is-on': isSelected(row.dept_id, tm) }]]),
                                "aria-selected": isSelected(row.dept_id, tm) ? 'true' : 'false',
                                title: cellOf(row.dept_id, tm).tip,
                                onClick: $event => (pickCell(row.dept_id, tm))
                              }, toDisplayString(rateText(cellOf(row.dept_id, tm).finish_rate)), 11, _hoisted_53))
                            : (openBlock(), createElementBlock("button", _hoisted_54, "—"))
                        ]))
                      }), 128)),
                      createElementVNode("td", {
                        class: normalizeClass(["bc-mx-total", 'tone-' + bandOf(row.rate)])
                      }, toDisplayString(rateText(row.rate)) + "%", 3)
                    ]))
                  }), 128)),
                  createElementVNode("tr", _hoisted_55, [
                    _cache[36] || (_cache[36] = createElementVNode("th", { class: "bc-mx-sticky" }, "班组合计", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(teamTotals.value, (col) => {
                      return (openBlock(), createElementBlock("td", {
                        key: col.team,
                        class: normalizeClass('tone-' + bandOf(col.rate))
                      }, toDisplayString(rateText(col.rate)) + "% ", 3))
                    }), 128)),
                    createElementVNode("td", _hoisted_56, toDisplayString(rateText(metrics.finish_rate)) + "%", 1)
                  ])
                ])
              ]),
              (!matrixRows.value.length)
                ? (openBlock(), createElementBlock("p", _hoisted_57, "该周期窗内还没有单位班组快照"))
                : createCommentVNode("", true)
            ]))
      ]),
      createElementVNode("div", _hoisted_58, [
        createElementVNode("div", _hoisted_59, [
          _cache[37] || (_cache[37] = createElementVNode("h2", { class: "bc-card-title" }, "缺考告警", -1)),
          createElementVNode("span", _hoisted_60, "缺考≥" + toDisplayString(absMin.value) + " 或 完成率<" + toDisplayString(rateMax.value) + "% · 缺考降序", 1)
        ]),
        createElementVNode("div", _hoisted_61, [
          createElementVNode("span", _hoisted_62, "命中 " + toDisplayString(alerts.value.length) + " 条", 1),
          createElementVNode("label", _hoisted_63, [
            createElementVNode("input", {
              type: "checkbox",
              checked: onlyUndone.value,
              onChange: onUndoneChange
            }, null, 40, _hoisted_64),
            _cache[38] || (_cache[38] = createElementVNode("span", null, "只看未督办", -1))
          ])
        ]),
        (alertsState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_65, [
              createElementVNode("p", null, "告警加载失败：" + toDisplayString(alertsErr.value), 1),
              createElementVNode("button", {
                type: "button",
                class: "bc-btn is-line",
                onClick: _cache[9] || (_cache[9] = $event => (loadAlerts()))
              }, "重试")
            ]))
          : (alertsState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_66, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "bc-skeleton-row"
                  })
                }), 64))
              ]))
            : (alerts.value.length)
              ? (openBlock(), createElementBlock("ul", _hoisted_67, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (a) => {
                    return (openBlock(), createElementBlock("li", {
                      key: a.id
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: normalizeClass(["bc-alert", { 'is-on': isSelected(a.dept_id, a.team_name) }]),
                        onClick: $event => (focusAlert(a))
                      }, [
                        createElementVNode("span", {
                          class: normalizeClass(["bc-alert-bar", 'tone-' + (a.hit_absent ? 'alert' : 'watch')])
                        }, null, 2),
                        createElementVNode("span", _hoisted_69, [
                          createElementVNode("b", null, toDisplayString(a.dept_name) + " · " + toDisplayString(a.team_name), 1),
                          createElementVNode("em", null, toDisplayString(a.period) + " · 补考 " + toDisplayString(a.retake_count), 1)
                        ]),
                        createElementVNode("span", _hoisted_70, "缺 " + toDisplayString(a.absent_count), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["bc-alert-rate", 'tone-' + bandOf(a.finish_rate)])
                        }, toDisplayString(rateText(a.finish_rate)) + "%", 3),
                        createElementVNode("span", {
                          class: normalizeClass(["bc-tag", 'is-' + superviseKey(a.supervise_state)])
                        }, toDisplayString(a.supervise_state), 3),
                        createElementVNode("span", {
                          class: "bc-alert-more",
                          title: "查看该条详情",
                          onClick: withModifiers($event => (openAlert(a)), ["stop"])
                        }, "›", 8, _hoisted_71)
                      ], 10, _hoisted_68)
                    ]))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_72, [
                  createElementVNode("p", null, "按当前阈值（缺考≥" + toDisplayString(absMin.value) + " 或 完成率<" + toDisplayString(rateMax.value) + "%）本期无缺考告警", 1),
                  (sel.deptId || sel.team)
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "bc-btn is-line",
                        onClick: clearSelection
                      }, "清除选格"))
                    : createCommentVNode("", true)
                ]))
      ])
    ]),
    createElementVNode("section", _hoisted_73, [
      createElementVNode("div", _hoisted_74, [
        _cache[39] || (_cache[39] = createElementVNode("h2", { class: "bc-card-title" }, "参考情况明细", -1)),
        createElementVNode("span", _hoisted_75, " 共 " + toDisplayString(detail.total) + " 条 · 每页 " + toDisplayString(detail.perPage) + " 条 · 排序 " + toDisplayString(sortLabel.value), 1),
        createElementVNode("div", _hoisted_76, [
          createElementVNode("button", {
            type: "button",
            class: "bc-btn is-line",
            disabled: detail.state === 'loading',
            onClick: _cache[10] || (_cache[10] = $event => (loadDetail(detail.page)))
          }, toDisplayString(detail.state === 'loading' ? '查询中…' : '查询'), 9, _hoisted_77),
          createElementVNode("button", {
            type: "button",
            class: "bc-btn is-primary",
            disabled: !detail.total,
            onClick: _cache[11] || (_cache[11] = $event => (exportDlg.value = true))
          }, " 导出当前筛选 ", 8, _hoisted_78)
        ])
      ]),
      (detail.state === 'error')
        ? (openBlock(), createElementBlock("div", _hoisted_79, [
            createElementVNode("p", null, "明细加载失败：" + toDisplayString(detail.err), 1),
            createElementVNode("button", {
              type: "button",
              class: "bc-btn is-line",
              onClick: _cache[12] || (_cache[12] = $event => (loadDetail(detail.page)))
            }, "重试")
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_80, [
            createElementVNode("table", _hoisted_81, [
              _cache[41] || (_cache[41] = createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  createElementVNode("th", null, "编号"),
                  createElementVNode("th", null, "单位"),
                  createElementVNode("th", null, "班组"),
                  createElementVNode("th", null, "应考"),
                  createElementVNode("th", null, "实考"),
                  createElementVNode("th", null, "缺考"),
                  createElementVNode("th", null, "补考"),
                  createElementVNode("th", null, "完成率"),
                  createElementVNode("th", null, "督办状态"),
                  createElementVNode("th", null, "周期"),
                  createElementVNode("th", null, "动作")
                ])
              ], -1)),
              createElementVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(detail.rows, (row) => {
                  return (openBlock(), createElementBlock("tr", {
                    key: row.id
                  }, [
                    createElementVNode("td", null, [
                      createElementVNode("button", {
                        type: "button",
                        class: "bc-link",
                        onClick: $event => (openRow(row))
                      }, toDisplayString(row.stat_no), 9, _hoisted_82)
                    ]),
                    createElementVNode("td", {
                      title: row.dept_name
                    }, toDisplayString(row.dept_name), 9, _hoisted_83),
                    createElementVNode("td", null, toDisplayString(row.team_name), 1),
                    createElementVNode("td", _hoisted_84, toDisplayString(fmtInt(row.should_count)), 1),
                    createElementVNode("td", _hoisted_85, toDisplayString(fmtInt(row.actual_count)), 1),
                    createElementVNode("td", {
                      class: normalizeClass(["bc-num", { 'is-alert': Number(row.absent_count) >= absMin.value }])
                    }, toDisplayString(fmtInt(row.absent_count)), 3),
                    createElementVNode("td", _hoisted_86, toDisplayString(fmtInt(row.retake_count)), 1),
                    createElementVNode("td", {
                      class: normalizeClass(["bc-num", 'tone-' + bandOf(row.finish_rate)])
                    }, toDisplayString(rateText(row.finish_rate)) + "%", 3),
                    createElementVNode("td", null, [
                      createElementVNode("span", {
                        class: normalizeClass(["bc-tag", 'is-' + superviseKey(row.supervise_state)])
                      }, toDisplayString(row.supervise_state), 3)
                    ]),
                    createElementVNode("td", {
                      class: "bc-period-cell",
                      title: row.start_date + ' ~ ' + row.end_date
                    }, toDisplayString(row.period), 9, _hoisted_87),
                    createElementVNode("td", null, [
                      createElementVNode("button", {
                        type: "button",
                        class: "bc-link",
                        disabled: !row.plan_id,
                        title: row.plan_id ? '带计划与班组进入班组缺考督办台' : '该行未绑定计划，无法督办',
                        onClick: $event => (askSupervise(row))
                      }, "去督办", 8, _hoisted_88)
                    ])
                  ]))
                }), 128)),
                (!detail.rows.length)
                  ? (openBlock(), createElementBlock("tr", _hoisted_89, [
                      createElementVNode("td", _hoisted_90, [
                        createElementVNode("div", _hoisted_91, [
                          _cache[40] || (_cache[40] = createElementVNode("p", null, "当前周期与选格下没有明细", -1)),
                          (sel.deptId || sel.team)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "bc-btn is-line",
                                onClick: clearSelection
                              }, "清除选格"))
                            : createCommentVNode("", true)
                        ])
                      ])
                    ]))
                  : createCommentVNode("", true)
              ])
            ])
          ])),
      createElementVNode("div", _hoisted_92, [
        createElementVNode("span", _hoisted_93, "第 " + toDisplayString(detail.page) + " / " + toDisplayString(totalPages.value) + " 页", 1),
        createVNode(_component_el_pagination, {
          layout: "prev, pager, next",
          "current-page": detail.page,
          "page-size": detail.perPage,
          total: detail.total,
          onCurrentChange: loadDetail
        }, null, 8, ["current-page", "page-size", "total"])
      ])
    ]),
    createElementVNode("footer", {
      class: normalizeClass(["bc-foot", { 'is-open': footOpen.value }])
    }, [
      createElementVNode("button", {
        type: "button",
        class: "bc-foot-head",
        onClick: _cache[13] || (_cache[13] = $event => (footOpen.value = !footOpen.value))
      }, [
        _cache[42] || (_cache[42] = createElementVNode("span", {
          class: "bc-foot-dot",
          "aria-hidden": "true"
        }, null, -1)),
        createElementVNode("span", _hoisted_94, "口径：有效 " + toDisplayString(fmtInt(metrics.row_cnt)) + " 行／全部 " + toDisplayString(fmtInt(metrics.all_row_cnt)) + " 行，生成中 " + toDisplayString(fmtInt(metrics.generating_cnt)) + " 行不计入；完成率＝Σ实考／Σ应考", 1),
        createElementVNode("span", _hoisted_95, toDisplayString(footOpen.value ? '收起' : '展开口径说明'), 1)
      ]),
      (footOpen.value)
        ? (openBlock(), createElementBlock("div", _hoisted_96, [
            _cache[49] || (_cache[49] = createStaticVNode("<p data-v-c36f31ee>① 聚合：应考＝Σ<code data-v-c36f31ee>should_count</code>、实考＝Σ<code data-v-c36f31ee>actual_count</code>、缺考＝Σ<code data-v-c36f31ee>absent_count</code>、补考＝Σ<code data-v-c36f31ee>retake_count</code>，完成率＝Σ实考／Σ应考×100（两位小数），不取单行均值。</p><p data-v-c36f31ee>② 排除：<code data-v-c36f31ee>biz_state</code> 为字典 id，服务按 <code data-v-c36f31ee>node_name</code> 排除「生成中」；本页不写 <code data-v-c36f31ee>biz_state</code>，也不写任何 M21 列。</p>", 2)),
            createElementVNode("p", null, [
              _cache[43] || (_cache[43] = createTextVNode("③ 周期：月桶取 ", -1)),
              _cache[44] || (_cache[44] = createElementVNode("code", null, "start_date", -1)),
              _cache[45] || (_cache[45] = createTextVNode(" 起始月，每行只落一桶；", -1)),
              _cache[46] || (_cache[46] = createElementVNode("code", null, "plan_id", -1)),
              createTextVNode(" 覆盖率 " + toDisplayString(fmtInt(metrics.plan_cnt)) + "／" + toDisplayString(fmtInt(metrics.row_cnt)) + "，", 1),
              _cache[47] || (_cache[47] = createElementVNode("code", null, "plan_id", -1)),
              _cache[48] || (_cache[48] = createTextVNode(" 为空的行「去督办」置灰。", -1))
            ])
          ]))
        : createCommentVNode("", true)
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: caliberDlg.value,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((caliberDlg).value = $event)),
      title: "统计口径说明",
      width: "560px",
      "append-to-body": "",
      class: "bc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bc-btn is-line",
          type: "button",
          onClick: _cache[14] || (_cache[14] = $event => (caliberDlg.value = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("dl", _hoisted_97, [
          _cache[50] || (_cache[50] = createElementVNode("dt", null, "有效口径", -1)),
          createElementVNode("dd", null, toDisplayString(fmtInt(metrics.row_cnt)) + " 行（全部 " + toDisplayString(fmtInt(metrics.all_row_cnt)) + " 行 − 生成中 " + toDisplayString(fmtInt(metrics.generating_cnt)) + " 行）", 1),
          _cache[51] || (_cache[51] = createElementVNode("dt", null, "四口径", -1)),
          createElementVNode("dd", null, "应考 " + toDisplayString(fmtInt(metrics.should_total)) + "／实考 " + toDisplayString(fmtInt(metrics.actual_total)) + "／缺考 " + toDisplayString(fmtInt(metrics.absent_total)) + "／补考 " + toDisplayString(fmtInt(metrics.retake_total)), 1),
          _cache[52] || (_cache[52] = createElementVNode("dt", null, "完成率", -1)),
          createElementVNode("dd", null, toDisplayString(rateText(metrics.finish_rate)) + "%（Σ实考／Σ应考）", 1),
          _cache[53] || (_cache[53] = createElementVNode("dt", null, "口径平衡", -1)),
          createElementVNode("dd", null, toDisplayString(balanceText.value), 1),
          _cache[54] || (_cache[54] = createElementVNode("dt", null, "周期窗", -1)),
          createElementVNode("dd", null, toDisplayString(periodLabel.value) + "（月桶按 start_date 起始月归档）", 1),
          _cache[55] || (_cache[55] = createElementVNode("dt", null, "计划", -1)),
          createElementVNode("dd", null, toDisplayString(planId.value ? shortPlan(planId.value) : '全部计划') + "，共 " + toDisplayString(fmtInt(metrics.plan_cnt)) + " 个不同 plan_id", 1),
          _cache[56] || (_cache[56] = createElementVNode("dt", null, "不写库", -1)),
          _cache[57] || (_cache[57] = createElementVNode("dd", null, "本页无写服务，不改 M21 任何列与 sys_lc_data_relation", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((exportDlg).value = $event)),
      title: "导出当前筛选",
      width: "520px",
      "append-to-body": "",
      class: "bc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bc-btn is-line",
          type: "button",
          disabled: exporting.value,
          onClick: _cache[16] || (_cache[16] = $event => (exportDlg.value = false))
        }, "取消", 8, _hoisted_99),
        createElementVNode("button", {
          class: "bc-btn is-primary",
          type: "button",
          disabled: exporting.value || !detail.total,
          onClick: confirmExport
        }, toDisplayString(exporting.value ? '导出中…' : '确认导出'), 9, _hoisted_100)
      ]),
      default: withCtx(() => [
        createElementVNode("dl", _hoisted_98, [
          _cache[58] || (_cache[58] = createElementVNode("dt", null, "周期窗", -1)),
          createElementVNode("dd", null, toDisplayString(periodLabel.value), 1),
          _cache[59] || (_cache[59] = createElementVNode("dt", null, "计划", -1)),
          createElementVNode("dd", null, toDisplayString(planId.value ? shortPlan(planId.value) : '全部计划'), 1),
          _cache[60] || (_cache[60] = createElementVNode("dt", null, "选格", -1)),
          createElementVNode("dd", null, toDisplayString(sel.deptId || sel.team ? selLabel.value : '未选格（全量）'), 1),
          _cache[61] || (_cache[61] = createElementVNode("dt", null, "预计行数", -1)),
          createElementVNode("dd", null, toDisplayString(fmtInt(detail.total)) + " 行（上限 5000 行）", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: superviseDlg.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((superviseDlg.open) = $event)),
      title: "去督办",
      width: "520px",
      "append-to-body": "",
      class: "bc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bc-btn is-line",
          type: "button",
          onClick: _cache[18] || (_cache[18] = $event => (superviseDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "bc-btn is-primary",
          type: "button",
          onClick: goSupervise
        }, "确认进入")
      ]),
      default: withCtx(() => [
        createElementVNode("dl", _hoisted_101, [
          _cache[62] || (_cache[62] = createElementVNode("dt", null, "单位 / 班组", -1)),
          createElementVNode("dd", null, toDisplayString(superviseDlg.row.dept_name) + " · " + toDisplayString(superviseDlg.row.team_name), 1),
          _cache[63] || (_cache[63] = createElementVNode("dt", null, "计划", -1)),
          createElementVNode("dd", null, toDisplayString(shortPlan(superviseDlg.row.plan_id)), 1),
          _cache[64] || (_cache[64] = createElementVNode("dt", null, "应考 / 缺考", -1)),
          createElementVNode("dd", null, toDisplayString(fmtInt(superviseDlg.row.should_count)) + " / " + toDisplayString(fmtInt(superviseDlg.row.absent_count)), 1)
        ]),
        _cache[65] || (_cache[65] = createElementVNode("p", { class: "bc-dialog-lead" }, [
          createTextVNode("督办由班组缺考督办台承接：带 "),
          createElementVNode("code", null, "planId"),
          createTextVNode(" 与 "),
          createElementVNode("code", null, "teamName"),
          createTextVNode(" 进入，本页不改 M21 任何列。")
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: alertDlg.open,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((alertDlg.open) = $event)),
      title: "缺考告警详情",
      width: "520px",
      "append-to-body": "",
      class: "bc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bc-btn is-line",
          type: "button",
          onClick: _cache[20] || (_cache[20] = $event => (alertDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("dl", _hoisted_102, [
          _cache[66] || (_cache[66] = createElementVNode("dt", null, "单位 / 班组", -1)),
          createElementVNode("dd", null, toDisplayString(alertDlg.row.dept_name) + " · " + toDisplayString(alertDlg.row.team_name), 1),
          _cache[67] || (_cache[67] = createElementVNode("dt", null, "周期", -1)),
          createElementVNode("dd", null, toDisplayString(alertDlg.row.period), 1),
          _cache[68] || (_cache[68] = createElementVNode("dt", null, "四人数", -1)),
          createElementVNode("dd", null, "应考 " + toDisplayString(fmtInt(alertDlg.row.should_count)) + "／实考 " + toDisplayString(fmtInt(alertDlg.row.actual_count)) + "／缺考 " + toDisplayString(fmtInt(alertDlg.row.absent_count)) + "／补考 " + toDisplayString(fmtInt(alertDlg.row.retake_count)), 1),
          _cache[69] || (_cache[69] = createElementVNode("dt", null, "完成率", -1)),
          createElementVNode("dd", null, toDisplayString(rateText(alertDlg.row.finish_rate)) + "%", 1),
          _cache[70] || (_cache[70] = createElementVNode("dt", null, "督办状态", -1)),
          createElementVNode("dd", null, toDisplayString(alertDlg.row.supervise_state), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bc-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_103, [
          (formDlg.open && formDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formDlg.path,
                mode: "view",
                id: formDlg.id,
                onSuccess: _cache[22] || (_cache[22] = $event => (formDlg.open = false)),
                onSwitchMode: _cache[23] || (_cache[23] = $event => (formDlg.open = false))
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c36f31ee"]]);

export { Page, Page as default };
