const { reactive, computed, ref, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, createStaticVNode, toDisplayString, Fragment, renderList, createTextVNode, createCommentVNode, withModifiers, normalizeStyle, withKeys, withDirectives, vModelText, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "qk-head" };
const _hoisted_2 = { class: "qk-head-side" };
const _hoisted_3 = {
  class: "qk-stamp",
  title: "指标刷新时刻"
};
const _hoisted_4 = ["disabled"];
const _hoisted_5 = ["aria-pressed"];
const _hoisted_6 = {
  class: "qk-kpis",
  role: "group",
  "aria-label": "全公司考试分析基本面"
};
const _hoisted_7 = ["title", "onClick"];
const _hoisted_8 = {
  class: "qk-kpi-ico",
  "aria-hidden": "true"
};
const _hoisted_9 = { class: "qk-kpi-num" };
const _hoisted_10 = {
  key: 0,
  class: "qk-kpi-unit"
};
const _hoisted_11 = { class: "qk-kpi-label" };
const _hoisted_12 = { class: "qk-kpi-hint" };
const _hoisted_13 = {
  key: 0,
  class: "qk-chips",
  role: "group",
  "aria-label": "当前筛选"
};
const _hoisted_14 = ["title", "onClick"];
const _hoisted_15 = ["title", "onClick"];
const _hoisted_16 = {
  key: 0,
  class: "qk-chip is-week"
};
const _hoisted_17 = { class: "qk-chips-note" };
const _hoisted_18 = { class: "qk-grid" };
const _hoisted_19 = {
  class: "qk-zone qk-rank",
  "aria-label": "单位工种合格率排名"
};
const _hoisted_20 = { class: "qk-zone-head" };
const _hoisted_21 = { class: "qk-zone-title" };
const _hoisted_22 = { class: "qk-zone-body qk-rank-body" };
const _hoisted_23 = {
  key: 0,
  class: "qk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_24 = {
  key: 1,
  class: "qk-state is-error",
  role: "alert"
};
const _hoisted_25 = {
  key: 2,
  class: "qk-state"
};
const _hoisted_26 = ["title", "onClick"];
const _hoisted_27 = ["aria-label"];
const _hoisted_28 = ["title", "onClick"];
const _hoisted_29 = { class: "qk-seg-name" };
const _hoisted_30 = { class: "qk-seg-rate" };
const _hoisted_31 = ["title"];
const _hoisted_32 = {
  class: "qk-zone qk-trend",
  "aria-label": "合格率周趋势"
};
const _hoisted_33 = { class: "qk-zone-body qk-trend-body" };
const _hoisted_34 = {
  key: 0,
  class: "qk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_35 = {
  key: 1,
  class: "qk-state is-error",
  role: "alert"
};
const _hoisted_36 = {
  key: 2,
  class: "qk-state"
};
const _hoisted_37 = ["aria-label"];
const _hoisted_38 = { class: "qk-grid-lines" };
const _hoisted_39 = ["y1", "y2"];
const _hoisted_40 = ["y"];
const _hoisted_41 = ["d"];
const _hoisted_42 = ["d"];
const _hoisted_43 = { class: "qk-dots" };
const _hoisted_44 = ["cx", "cy"];
const _hoisted_45 = ["cx", "cy", "r", "aria-label", "onClick", "onKeydown"];
const _hoisted_46 = { class: "qk-x-labels" };
const _hoisted_47 = ["x"];
const _hoisted_48 = {
  class: "qk-zone qk-matrix",
  "aria-label": "单位工种热力矩阵"
};
const _hoisted_49 = { class: "qk-zone-head" };
const _hoisted_50 = { class: "qk-zone-title" };
const _hoisted_51 = { class: "qk-zone-legend" };
const _hoisted_52 = { class: "qk-zone-body qk-matrix-body" };
const _hoisted_53 = {
  key: 0,
  class: "qk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_54 = {
  key: 1,
  class: "qk-state is-error",
  role: "alert"
};
const _hoisted_55 = {
  key: 2,
  class: "qk-state"
};
const _hoisted_56 = {
  key: 3,
  class: "qk-matrix-scroll"
};
const _hoisted_57 = ["title"];
const _hoisted_58 = ["title"];
const _hoisted_59 = ["data-cell", "aria-disabled", "title", "onMousedown", "onMouseenter", "onMouseup", "onKeydown"];
const _hoisted_60 = { class: "qk-cell-val" };
const _hoisted_61 = {
  key: 0,
  class: "qk-cell-sub"
};
const _hoisted_62 = { class: "qk-mx-tail is-foot" };
const _hoisted_63 = {
  class: "qk-zone qk-detail",
  "aria-label": "分析快照明细"
};
const _hoisted_64 = { class: "qk-zone-head" };
const _hoisted_65 = { class: "qk-zone-title" };
const _hoisted_66 = { class: "qk-detail-tools" };
const _hoisted_67 = ["disabled"];
const _hoisted_68 = ["disabled", "title"];
const _hoisted_69 = { class: "qk-zone-body qk-detail-body" };
const _hoisted_70 = {
  key: 0,
  class: "qk-skeleton",
  "aria-label": "加载中"
};
const _hoisted_71 = {
  key: 1,
  class: "qk-state is-error",
  role: "alert"
};
const _hoisted_72 = {
  key: 2,
  class: "qk-state"
};
const _hoisted_73 = { class: "qk-state-sub" };
const _hoisted_74 = {
  key: 3,
  class: "qk-table"
};
const _hoisted_75 = { class: "qk-col-no" };
const _hoisted_76 = ["title", "onClick"];
const _hoisted_77 = ["title"];
const _hoisted_78 = { class: "qk-td-sub" };
const _hoisted_79 = { class: "qk-td-main" };
const _hoisted_80 = { class: "qk-td-sub" };
const _hoisted_81 = { class: "qk-col-num" };
const _hoisted_82 = { class: "qk-col-rate" };
const _hoisted_83 = { class: "qk-rate-bar" };
const _hoisted_84 = { class: "qk-col-state" };
const _hoisted_85 = { class: "qk-zone-foot" };
const _hoisted_86 = { class: "qk-foot-hint" };
const _hoisted_87 = { class: "qk-band-line" };
const _hoisted_88 = { class: "qk-band-more" };
const _hoisted_89 = {
  key: 0,
  class: "qk-band-notes"
};
const _hoisted_90 = { class: "qk-dlg-body" };
const _hoisted_91 = { class: "qk-dlg-dl" };
const _hoisted_92 = { class: "qk-dlg-body" };
const _hoisted_93 = { class: "qk-dlg-dl" };
const _hoisted_94 = { class: "qk-dlg-body" };
const _hoisted_95 = { class: "qk-dlg-dl" };
const _hoisted_96 = ["disabled"];
const _hoisted_97 = ["disabled"];
const _hoisted_98 = { class: "qk-form-body" };
const _hoisted_99 = { class: "qk-form-body" };
const TABLE = 'lc_chengji_fenxi_safe_exam';
/**
 * 本页 6 个专属数据服务（端点清单，供门禁与排障核对；调用统一走 callService）：
 * /api/lc/data-service/quangongsi_kb_metrics
 * /api/lc/data-service/quangongsi_kb_rank
 * /api/lc/data-service/quangongsi_kb_trend
 * /api/lc/data-service/quangongsi_kb_heatmap
 * /api/lc/data-service/quangongsi_kb_detail
 * /api/lc/data-service/quangongsi_kb_export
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
  metrics: 'quangongsi_kb_metrics',
  rank: 'quangongsi_kb_rank',
  trend: 'quangongsi_kb_trend',
  heat: 'quangongsi_kb_heatmap',
  detail: 'quangongsi_kb_detail',
  exportRows: 'quangongsi_kb_export'
};
const TONE_HEX = {
  ok: '#2E9E5B',
  good: '#1B5FA8',
  watch: '#D98A1F',
  alert: '#C24B4B',
  bad: '#C24B4B',
  none: '#B9C4D4'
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
const totalOf = (res) => {
  const d = payloadOf(res);
  if (d && d.total !== undefined) return Number(d.total) || 0
  if (d && d.data && d.data.total !== undefined) return Number(d.data.total) || 0
  return rowsOf(res).length
};
const errText = (err) => {
  if (!err) return ''
  const msg = err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '';
  return String(msg || '请求失败').slice(0, 120)
};

const emptyMetrics = () => ({
  batch_cnt: '', exam_total: '', pass_total: '', pass_rate: '', avg_score: '', attend_rate: '',
  unit_cnt: '', cell_cnt: '', base_batch: '', base_exam: '',
  all_cnt: '', m21_plan_cnt: '', m21_should: '', m21_actual: '', m21_finish_rate: '', server_now: ''
});
const metrics = reactive(emptyMetrics());
const generatingCnt = computed(() => {
  const all = Number(metrics.all_cnt) || 0;
  const base = Number(metrics.base_batch) || 0;
  return all > base ? all - base : 0
});

const sel = reactive({ depts: [], wts: [], week: '', weekLabel: '' });
const hasFilter = computed(() => !!(sel.depts.length || sel.wts.length || sel.week));

const booting = ref(false);
const focusMode = ref(false);
const bandOpen = ref(false);
const caliberDlg = ref(false);
const selInfoDlg = ref(false);
const exportDlg = ref(false);
const exporting = ref(false);
const listDlg = ref(false);
const listPreset = ref({});
const listPath = computed(() => '/app/' + appId + '/dynamic/' + TABLE + '/list');
const formDlg = reactive({ open: false, title: '', path: '', id: '' });

const rankRows = ref([]);
const rankState = ref('loading');
const rankErr = ref('');
const trendRows = ref([]);
const trendState = ref('loading');
const trendErr = ref('');
const heatRows = ref([]);
const heatState = ref('loading');
const heatErr = ref('');
const detail = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE, keyword: '', state: 'loading', err: '' });

let mSeq = 0;
let rSeq = 0;
let tSeq = 0;
let dSeq = 0;

function fmtInt(v) {
  if (v === '' || v === null || v === undefined) return '—'
  const n = Number(v);
  if (!Number.isFinite(n)) return '—'
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
function fmtDec(v) {
  if (v === '' || v === null || v === undefined) return '—'
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(2) : '—'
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
function bandTone(v) {
  if (v === '' || v === null || v === undefined) return 'none'
  const n = Number(v);
  if (!Number.isFinite(n)) return 'none'
  if (n >= 90) return 'ok'
  if (n >= 80) return 'good'
  if (n >= 70) return 'watch'
  if (n >= 60) return 'alert'
  return 'bad'
}
function deptLabel(u) {
  return (u.dept_name || u.name || '未分配单位') + '·' + (u.dept_id || u.id || '')
}
function hexToRgba(hex, alpha) {
  const h = String(hex).replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')'
}

const filterSummary = computed(() => {
  const parts = [];
  parts.push(sel.depts.length ? '单位 ' + selDeptChips.value.map((d) => d.label).join('、') : '全部单位');
  parts.push(sel.wts.length ? '工种 ' + selWtChips.value.map((w) => w.label).join('、') : '全部工种');
  if (sel.week) parts.push('周 ' + (sel.weekLabel || sel.week));
  if (detail.keyword) parts.push('关键字「' + detail.keyword + '」');
  return parts.join(' · ')
});

const paramsOf = (withWeek = true) => {
  const p = {
    pDeptIds: sel.depts.join(','),
    pWorkTypes: sel.wts.join(',')
  };
  if (withWeek) p.pWeekStart = sel.week || '';
  return p
};

const kpiCards = computed(() => {
  const base = Number(metrics.batch_cnt) || 0;
  const empty = !base;
  return [
    {
      key: 'batch',
      label: '快照批次',
      value: empty ? '—' : fmtInt(metrics.batch_cnt),
      unit: empty ? '' : '条',
      tone: 'good',
      glyph: '▦',
      act: 'list',
      hint: '口径基数 ' + fmtInt(metrics.base_batch) + ' 条（已生成＋已归档）；生成中 ' + generatingCnt.value + ' 条不计'
    },
    {
      key: 'exam',
      label: '参考人数',
      value: empty ? '—' : fmtInt(metrics.exam_total),
      unit: empty ? '' : '人',
      tone: 'plain',
      glyph: '◉',
      act: 'caliber',
      hint: 'Σ 参考人数，覆盖 ' + fmtInt(metrics.unit_cnt) + ' 个单位 / ' + fmtInt(metrics.cell_cnt) + ' 个工种组合'
    },
    {
      key: 'pass',
      label: '合格率',
      value: empty ? '—' : rateText(metrics.pass_rate),
      unit: empty ? '' : '%',
      tone: 'ok',
      glyph: '◎',
      act: 'caliber',
      hint: 'Σ 合格 ' + fmtInt(metrics.pass_total) + ' ÷ Σ 参考 ' + fmtInt(metrics.exam_total) + '，不取单条均值'
    },
    {
      key: 'score',
      label: '平均分',
      value: empty ? '—' : fmtDec(metrics.avg_score),
      unit: empty ? '' : '分',
      tone: 'watch',
      glyph: '✎',
      act: 'caliber',
      hint: '单条 avg_score 算术平均；参考率 ' + rateText(metrics.attend_rate) + '% 按人数加权'
    }
  ]
});

const selDeptChips = computed(() => {
  const map = {};
  matrixView.value.units.forEach((u) => { map[u.id] = u; });
  return sel.depts.map((id) => {
    const u = map[id];
    return { id, label: u ? deptLabel(u) : id }
  })
});
const selWtChips = computed(() => {
  const map = {};
  matrixView.value.cols.forEach((c) => { map[c.id] = c; });
  return sel.wts.map((id) => {
    const c = map[id];
    return { id, label: c ? c.name : id }
  })
});
const selCellsFilled = computed(() => {
  let n = 0;
  matrixView.value.units.forEach((u) => {
    if (sel.depts.includes(u.id)) {
      matrixView.value.cols.forEach((c) => {
        if (sel.wts.includes(c.id) && hasCell(u.id, c.id)) n += 1;
      });
    }
  });
  return n
});
const exportable = computed(() => !!Number(detail.total));

const rankGroups = computed(() => {
  const out = [];
  const idx = {};
  rankRows.value.forEach((r) => {
    const key = r.dept_id;
    if (idx[key] === undefined) {
      idx[key] = out.length;
      out.push({
        dept_id: r.dept_id,
        dept_name: r.dept_name,
        dept_rate: r.dept_rate,
        dept_exam: r.dept_exam,
        segs: []
      });
    }
    out[idx[key]].segs.push({
      wt_id: r.wt_id,
      wt_name: r.wt_name,
      wt_rate: r.wt_rate,
      wt_exam: r.wt_exam,
      wt_share: r.wt_share
    });
  });
  return out
});

const trendView = computed(() => {
  const cur = [];
  const prev = [];
  trendRows.value.forEach((r) => {
    const k = Number(r.wk_rank);
    if (!Number.isFinite(k)) return
    if (k >= 0 && k < 8) cur[7 - k] = r;
    else if (k >= 8 && k < 16) prev[15 - k] = r;
  });
  const vals = [];
  cur.concat(prev).forEach((r) => { if (r) vals.push(Number(r.pass_rate)); });
  let lo = 60;
  let hi = 90;
  if (vals.length) {
    const mn = Math.min.apply(null, vals);
    const mx = Math.max.apply(null, vals);
    lo = Math.max(0, Math.floor((mn - 3) / 5) * 5);
    hi = Math.min(100, Math.ceil((mx + 3) / 5) * 5);
    if (hi - lo < 10) hi = Math.min(100, lo + 10);
  }
  const X0 = 56;
  const X1 = 736;
  const Y0 = 24;
  const Y1 = 176;
  const x = (i) => X0 + ((X1 - X0) * i) / 7;
  const y = (v) => Y1 - ((Number(v) - lo) / (hi - lo)) * (Y1 - Y0);
  const pack = (arr) => arr.map((r, i) => (r ? { x: +x(i).toFixed(1), y: +y(r.pass_rate).toFixed(1), row: r } : null));
  const curPts = pack(cur).filter(Boolean);
  const prevPts = pack(prev).filter(Boolean);
  const pathOf = (pts) => pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.x + ',' + p.y).join(' ');
  const ticks = [];
  for (let i = 0; i <= 4; i += 1) {
    const v = Math.round(lo + ((hi - lo) * i) / 4);
    ticks.push({ v, y: +y(v).toFixed(1) });
  }
  return { cur, prev, curPts, prevPts, curPath: pathOf(curPts), prevPath: pathOf(prevPts), lo, hi, ticks }
});

const matrixView = computed(() => {
  const units = [];
  const cols = [];
  const cells = {};
  heatRows.value.forEach((r) => {
    if (!units.some((u) => u.id === r.dept_id)) {
      units.push({ id: r.dept_id, name: r.dept_name, rate: r.dept_rate });
    }
    if (!cols.some((c) => c.id === r.wt_id)) {
      cols.push({ id: r.wt_id, name: r.wt_name });
    }
    cells[r.dept_id + '|' + r.wt_id] = r;
  });
  return { units, cols, cells }
});

function cellOf(deptId, wtId) {
  return matrixView.value.cells[deptId + '|' + wtId] || {}
}
function hasCell(deptId, wtId) {
  const c = cellOf(deptId, wtId);
  return !!(c && Number(c.has_data) === 1)
}
function cellTitle(u, c) {
  if (!hasCell(u.id, c.id)) return deptLabel(u) + ' · ' + c.name + ' 无快照'
  const cell = cellOf(u.id, c.id);
  return deptLabel(u) + ' · ' + c.name + ' 合格率 ' + rateText(cell.pass_rate) + '%（合格 ' + cell.pass_count + ' / 参考 ' + cell.exam_count + '）'
}
function cellStyle(cell) {
  if (!cell || !Number(cell.has_data)) return {}
  const tone = bandTone(cell.pass_rate);
  const hex = TONE_HEX[tone] || TONE_HEX.none;
  const v = Number(cell.pass_rate);
  const bounds = { ok: [90, 100], good: [80, 90], watch: [70, 80], alert: [60, 70], bad: [0, 60] }[tone] || [0, 100];
  const k = Math.max(0, Math.min(1, (v - bounds[0]) / (bounds[1] - bounds[0] || 1)));
  return {
    background: hexToRgba(hex, (0.16 + k * 0.44).toFixed(2)),
    borderColor: hexToRgba(hex, 0.55)
  }
}
function colRate(wtId) {
  let exam = 0;
  let pass = 0;
  matrixView.value.units.forEach((u) => {
    if (!hasCell(u.id, wtId)) return
    const c = cellOf(u.id, wtId);
    exam += Number(c.exam_count) || 0;
    pass += Number(c.pass_count) || 0;
  });
  return exam ? (pass / exam) * 100 : null
}

// —— 矩阵框选 ——
const dragOn = ref(false);
const dragMoved = ref(false);
const dragA = reactive({ r: 0, c: 0 });
const dragB = reactive({ r: 0, c: 0 });
function range(a, b) {
  const out = [];
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  for (let i = lo; i <= hi; i += 1) out.push(i);
  return out
}
function inPreview(ri, ci) {
  if (!dragOn.value) return false
  return range(dragA.r, dragB.r).includes(ri) && range(dragA.c, dragB.c).includes(ci)
}
function inSel(deptId, wtId) {
  return sel.depts.includes(deptId) && sel.wts.includes(wtId)
}
function cellDown(ri, ci) {
  dragOn.value = true;
  dragMoved.value = false;
  dragA.r = ri;
  dragA.c = ci;
  dragB.r = ri;
  dragB.c = ci;
}
function cellEnter(ri, ci) {
  if (!dragOn.value) return
  if (ri !== dragA.r || ci !== dragA.c) dragMoved.value = true;
  dragB.r = ri;
  dragB.c = ci;
}
function cellUp() {
  finishDrag(true);
}
function finishDrag(onCell) {
  if (!dragOn.value) return
  const moved = dragMoved.value || dragB.r !== dragA.r || dragB.c !== dragA.c;
  dragOn.value = false;
  const units = matrixView.value.units;
  const cols = matrixView.value.cols;
  if (!moved) {
    if (!onCell) return
    const deptId = units[dragA.r] && units[dragA.r].id;
    const wtId = cols[dragA.c] && cols[dragA.c].id;
    if (!deptId || !wtId || !hasCell(deptId, wtId)) return
    const same = sel.depts.length === 1 && sel.wts.length === 1 && sel.depts[0] === deptId && sel.wts[0] === wtId;
    applyFilters(same ? { depts: [], wts: [] } : { depts: [deptId], wts: [wtId] });
    return
  }
  const depts = range(dragA.r, dragB.r).map((i) => units[i] && units[i].id).filter(Boolean);
  const wts = range(dragA.c, dragB.c).map((i) => cols[i] && cols[i].id).filter(Boolean);
  applyFilters({ depts, wts });
}
function cellKey(ev, ri, ci) {
  const units = matrixView.value.units;
  const cols = matrixView.value.cols;
  const key = ev.key;
  if (key === ' ' || key === 'Spacebar' || key === 'Enter') {
    ev.preventDefault();
    const deptId = units[ri] && units[ri].id;
    const wtId = cols[ci] && cols[ci].id;
    if (!deptId || !wtId) return
    const same = sel.depts.length === 1 && sel.wts.length === 1 && sel.depts[0] === deptId && sel.wts[0] === wtId;
    applyFilters(same ? { depts: [], wts: [] } : { depts: [deptId], wts: [wtId] });
    return
  }
  const dir = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[key];
  if (!dir) return
  ev.preventDefault();
  const nr = Math.max(0, Math.min(units.length - 1, ri + dir[0]));
  const nc = Math.max(0, Math.min(cols.length - 1, ci + dir[1]));
  const next = document.querySelector('.qk-cell[data-cell="' + nr + '-' + nc + '"]');
  if (next) next.focus();
}

function applyFilters(next) {
  if (next.depts) sel.depts = next.depts.slice();
  if (next.wts) sel.wts = next.wts.slice();
  loadMetrics();
  loadRank();
  loadTrend();
  loadDetail(1);
}
function clearFilters() {
  sel.depts = [];
  sel.wts = [];
  sel.week = '';
  sel.weekLabel = '';
  loadMetrics();
  loadRank();
  loadTrend();
  loadDetail(1);
}
function removeDept(id) {
  sel.depts = sel.depts.filter((x) => x !== id);
  loadMetrics();
  loadRank();
  loadTrend();
  loadDetail(1);
}
function removeWt(id) {
  sel.wts = sel.wts.filter((x) => x !== id);
  loadMetrics();
  loadRank();
  loadTrend();
  loadDetail(1);
}
function clearWeek() {
  sel.week = '';
  sel.weekLabel = '';
  loadMetrics();
  loadDetail(1);
}
function isSegOn(deptId, wtId) {
  return sel.depts.includes(deptId) && sel.wts.includes(wtId)
}
function pickRankSeg(group, seg) {
  const same = sel.depts.length === 1 && sel.wts.length === 1 && sel.depts[0] === group.dept_id && sel.wts[0] === seg.wt_id;
  applyFilters(same ? { depts: [], wts: [] } : { depts: [group.dept_id], wts: [seg.wt_id] });
}
function pickRankDept(group) {
  const same = sel.depts.length === 1 && sel.depts[0] === group.dept_id && !sel.wts.length;
  applyFilters({ depts: same ? [] : [group.dept_id], wts: [] });
}
function pickWeek(row) {
  if (sel.week === row.week_start) {
    clearWeek();
    return
  }
  sel.week = row.week_start;
  sel.weekLabel = row.week_label;
  loadMetrics();
  loadDetail(1);
}

function hitKpi(card) {
  if (card.act === 'list') {
    listPreset.value = {};
    listDlg.value = true;
    return
  }
  caliberDlg.value = true;
}
function openForm(row) {
  formDlg.title = '分析快照（只读）· ' + row.stat_no;
  formDlg.path = '/app/' + appId + '/dynamic/' + TABLE + '/form';
  formDlg.id = row.id;
  formDlg.open = true;
}
function openExport() {
  if (!exportable.value) {
    ElMessage.warning('当前筛选没有可导出的行');
    return
  }
  exportDlg.value = true;
}

async function loadMetrics() {
  const seq = ++mSeq;
  try {
    const res = await callService(SVC.metrics, paramsOf());
    if (seq !== mSeq) return
    const d = payloadOf(res);
    const row = Array.isArray(d) ? d[0] : (d && (d.rows ? d.rows[0] : d));
    Object.assign(metrics, Object.assign(emptyMetrics(), row || {}));
  } catch (err) {
    if (seq !== mSeq) return
    Object.assign(metrics, emptyMetrics());
    ElMessage.error('KPI 加载失败：' + errText(err));
  }
}

async function loadRank() {
  const seq = ++rSeq;
  rankState.value = 'loading';
  rankErr.value = '';
  try {
    const res = await callService(SVC.rank, paramsOf(false));
    if (seq !== rSeq) return
    rankRows.value = rowsOf(res);
    rankState.value = 'ready';
  } catch (err) {
    if (seq !== rSeq) return
    rankRows.value = [];
    rankState.value = 'error';
    rankErr.value = errText(err);
  }
}

async function loadTrend() {
  const seq = ++tSeq;
  trendState.value = 'loading';
  trendErr.value = '';
  try {
    const res = await callService(SVC.trend, paramsOf(false));
    if (seq !== tSeq) return
    trendRows.value = rowsOf(res);
    trendState.value = 'ready';
  } catch (err) {
    if (seq !== tSeq) return
    trendRows.value = [];
    trendState.value = 'error';
    trendErr.value = errText(err);
  }
}

async function loadHeat() {
  heatState.value = 'loading';
  heatErr.value = '';
  try {
    const res = await callService(SVC.heat, {});
    heatRows.value = rowsOf(res);
    heatState.value = 'ready';
  } catch (err) {
    heatRows.value = [];
    heatState.value = 'error';
    heatErr.value = errText(err);
  }
}

async function loadDetail(page) {
  const seq = ++dSeq;
  detail.page = Math.max(1, Number(page) || 1);
  detail.state = 'loading';
  detail.err = '';
  try {
    const res = await callService(SVC.detail, Object.assign(paramsOf(), {
      pKeyword: detail.keyword,
      page: detail.page,
      perPage: detail.perPage
    }));
    if (seq !== dSeq) return
    detail.rows = rowsOf(res);
    detail.total = totalOf(res);
    detail.state = 'ready';
  } catch (err) {
    if (seq !== dSeq) return
    detail.rows = [];
    detail.total = 0;
    detail.state = 'error';
    detail.err = errText(err);
  }
}

async function reloadAll() {
  booting.value = true;
  try {
    await Promise.all([loadMetrics(), loadRank(), loadTrend(), loadHeat(), loadDetail(1)]);
  } finally {
    booting.value = false;
  }
}

function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
}
function downloadCsv(rows) {
  const head = ['编号', '主题', '单位', '工种', '参考人数', '合格人数', '合格率(%)', '状态', '周期', '生成时间'];
  const lines = [head.map(csvCell).join(',')];
  rows.forEach((r) => {
    lines.push([
      r.stat_no, r.title, r.dept_name, r.work_type, r.exam_count, r.pass_count,
      rateText(r.pass_rate), r.state_name, r.period, r.gen_time
    ].map(csvCell).join(','));
  });
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '全公司考试分析看板_' + (sel.week || 'all') + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function confirmExport() {
  if (exporting.value) return
  exporting.value = true;
  try {
    const res = await callService(SVC.exportRows, Object.assign(paramsOf(), { pKeyword: detail.keyword }));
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

function onWindowDown(ev) {
  if (ev.key !== 'Escape') return
  if (caliberDlg.value || exportDlg.value || selInfoDlg.value || formDlg.open || listDlg.value) return
  const tag = ev.target && ev.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return
  if (dragOn.value) {
    dragOn.value = false;
    return
  }
  if (hasFilter.value) clearFilters();
}
function onWindowUp() {
  if (dragOn.value) finishDrag(false);
}

onMounted(() => {
  reloadAll();
  window.addEventListener('keydown', onWindowDown);
  window.addEventListener('mouseup', onWindowUp);
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowDown);
  window.removeEventListener('mouseup', onWindowUp);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["qk-page", { 'is-focus': focusMode.value }]),
    "data-page-archetype": "A2"
  }, [
    createElementVNode("header", _hoisted_1, [
      _cache[22] || (_cache[22] = createStaticVNode("<div class=\"qk-brand\" data-v-bfde92ee><span class=\"qk-seal\" aria-hidden=\"true\" data-v-bfde92ee>全</span><div class=\"qk-brand-text\" data-v-bfde92ee><h1 class=\"qk-title\" data-v-bfde92ee>全公司考试分析看板</h1><p class=\"qk-sub\" data-v-bfde92ee>KPI → 单位工种排名 → 周趋势 → 热力矩阵 → 明细导出 · 矩阵框选联动 · 只读</p></div></div>", 1)),
      createElementVNode("div", _hoisted_2, [
        createElementVNode("span", _hoisted_3, "更新 " + toDisplayString(shortTime(metrics.server_now)), 1),
        createElementVNode("button", {
          class: "qk-btn is-line",
          type: "button",
          disabled: booting.value,
          onClick: reloadAll
        }, [
          _cache[20] || (_cache[20] = createElementVNode("span", { "aria-hidden": "true" }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(booting.value ? '刷新中…' : '刷新'), 1)
        ], 8, _hoisted_4),
        createElementVNode("button", {
          class: "qk-btn is-line",
          type: "button",
          "aria-pressed": focusMode.value,
          onClick: _cache[0] || (_cache[0] = $event => (focusMode.value = !focusMode.value))
        }, [
          _cache[21] || (_cache[21] = createElementVNode("span", { "aria-hidden": "true" }, "⛶", -1)),
          createElementVNode("span", null, toDisplayString(focusMode.value ? '退出专注' : '专注视图'), 1)
        ], 8, _hoisted_5)
      ])
    ]),
    createElementVNode("section", _hoisted_6, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
        return (openBlock(), createElementBlock("button", {
          key: card.key,
          type: "button",
          class: normalizeClass(["qk-kpi", 'tone-' + card.tone]),
          title: card.hint,
          onClick: $event => (hitKpi(card))
        }, [
          createElementVNode("span", _hoisted_8, toDisplayString(card.glyph), 1),
          createElementVNode("b", _hoisted_9, [
            createTextVNode(toDisplayString(card.value), 1),
            (card.unit)
              ? (openBlock(), createElementBlock("i", _hoisted_10, toDisplayString(card.unit), 1))
              : createCommentVNode("", true)
          ]),
          createElementVNode("span", _hoisted_11, toDisplayString(card.label), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(card.hint), 1)
        ], 10, _hoisted_7))
      }), 128))
    ]),
    (hasFilter.value)
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "qk-chips-lead" }, "当前筛选", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(selDeptChips.value, (d) => {
            return (openBlock(), createElementBlock("span", {
              key: 'd-' + d.id,
              class: "qk-chip"
            }, [
              createTextVNode(toDisplayString(d.label) + " ", 1),
              createElementVNode("button", {
                class: "qk-chip-x",
                type: "button",
                title: '移除单位 ' + d.label,
                onClick: $event => (removeDept(d.id))
              }, "×", 8, _hoisted_14)
            ]))
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(selWtChips.value, (w) => {
            return (openBlock(), createElementBlock("span", {
              key: 'w-' + w.id,
              class: "qk-chip is-wt"
            }, [
              createTextVNode(toDisplayString(w.label) + " ", 1),
              createElementVNode("button", {
                class: "qk-chip-x",
                type: "button",
                title: '移除工种 ' + w.label,
                onClick: $event => (removeWt(w.id))
              }, "×", 8, _hoisted_15)
            ]))
          }), 128)),
          (sel.week)
            ? (openBlock(), createElementBlock("span", _hoisted_16, [
                createTextVNode(" 周 " + toDisplayString(sel.weekLabel || sel.week) + " ", 1),
                createElementVNode("button", {
                  class: "qk-chip-x",
                  type: "button",
                  title: "移除周筛选",
                  onClick: clearWeek
                }, "×")
              ]))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "qk-chip-clear",
            type: "button",
            onClick: clearFilters
          }, "清除筛选"),
          createElementVNode("span", _hoisted_17, "框选 " + toDisplayString(sel.depts.length) + " 单位 × " + toDisplayString(sel.wts.length) + " 工种", 1)
        ]))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_18, [
      createElementVNode("section", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          createElementVNode("h2", _hoisted_21, [
            _cache[24] || (_cache[24] = createTextVNode("单位×工种合格率排名 ", -1)),
            createElementVNode("em", null, toDisplayString(rankGroups.value.length), 1)
          ]),
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "qk-zone-note" }, "最差在上 · 段宽＝参考人数占比 · 点段筛选", -1))
        ]),
        createElementVNode("div", _hoisted_22, [
          (rankState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "qk-skeleton-row"
                  })
                }), 64))
              ]))
            : (rankState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  _cache[26] || (_cache[26] = createElementVNode("span", {
                    class: "qk-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(rankErr.value || '排名数据加载失败'), 1),
                  createElementVNode("button", {
                    class: "qk-btn is-line",
                    type: "button",
                    onClick: loadRank
                  }, "重试")
                ]))
              : (!rankGroups.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_25, [
                    _cache[27] || (_cache[27] = createElementVNode("span", {
                      class: "qk-state-ico",
                      "aria-hidden": "true"
                    }, "∅", -1)),
                    _cache[28] || (_cache[28] = createElementVNode("p", null, "所选范围暂无合格率排名", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "qk-state-sub" }, "换个单位或工种，或清除筛选看全公司", -1)),
                    createElementVNode("button", {
                      class: "qk-btn is-line",
                      type: "button",
                      onClick: clearFilters
                    }, "清除筛选")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(rankGroups.value, (g, gi) => {
                    return (openBlock(), createElementBlock("div", {
                      key: g.dept_id,
                      class: normalizeClass(["qk-rank-row", { 'is-hit': sel.depts.includes(g.dept_id) }])
                    }, [
                      createElementVNode("span", {
                        class: normalizeClass(["qk-rank-no", 'tone-' + bandTone(g.dept_rate)])
                      }, toDisplayString(gi + 1), 3),
                      createElementVNode("button", {
                        class: "qk-rank-name",
                        type: "button",
                        title: '只看 ' + deptLabel(g),
                        onClick: $event => (pickRankDept(g))
                      }, [
                        createElementVNode("b", null, toDisplayString(g.dept_name), 1),
                        createElementVNode("i", null, "·" + toDisplayString(g.dept_id), 1)
                      ], 8, _hoisted_26),
                      createElementVNode("span", {
                        class: "qk-stack",
                        role: "group",
                        "aria-label": deptLabel(g) + ' 的工种构成'
                      }, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(g.segs, (seg) => {
                          return (openBlock(), createElementBlock("button", {
                            key: seg.wt_id,
                            type: "button",
                            class: normalizeClass(["qk-seg", ['tone-' + bandTone(seg.wt_rate), { 'is-on': isSegOn(g.dept_id, seg.wt_id) }]]),
                            style: normalizeStyle({ flexGrow: Math.max(Number(seg.wt_share) || 0, 8) }),
                            title: seg.wt_name + ' · 合格率 ' + rateText(seg.wt_rate) + '% · 参考 ' + seg.wt_exam + ' 人',
                            onClick: withModifiers($event => (pickRankSeg(g, seg)), ["stop"])
                          }, [
                            createElementVNode("span", _hoisted_29, toDisplayString(seg.wt_name), 1),
                            createElementVNode("span", _hoisted_30, toDisplayString(rateText(seg.wt_rate)) + "%", 1)
                          ], 14, _hoisted_28))
                        }), 128))
                      ], 8, _hoisted_27),
                      createElementVNode("span", {
                        class: "qk-rank-total",
                        title: '单位加权合格率 ' + rateText(g.dept_rate) + '%，参考 ' + g.dept_exam + ' 人'
                      }, [
                        createElementVNode("b", null, toDisplayString(rateText(g.dept_rate)) + "%", 1),
                        createElementVNode("i", null, toDisplayString(g.dept_exam) + " 人", 1)
                      ], 8, _hoisted_31)
                    ], 2))
                  }), 128))
        ])
      ]),
      createElementVNode("section", _hoisted_32, [
        _cache[33] || (_cache[33] = createStaticVNode("<div class=\"qk-zone-head\" data-v-bfde92ee><h2 class=\"qk-zone-title\" data-v-bfde92ee>合格率周趋势 <em data-v-bfde92ee>近 8 周 / 上 8 周</em></h2><span class=\"qk-zone-legend\" data-v-bfde92ee><i class=\"qk-lg is-cur\" aria-hidden=\"true\" data-v-bfde92ee></i>近 8 周 <i class=\"qk-lg is-prev\" aria-hidden=\"true\" data-v-bfde92ee></i>上 8 周 </span></div>", 1)),
        createElementVNode("div", _hoisted_33, [
          (trendState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "qk-skeleton-row"
                  })
                }), 64))
              ]))
            : (trendState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  _cache[30] || (_cache[30] = createElementVNode("span", {
                    class: "qk-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(trendErr.value || '趋势数据加载失败'), 1),
                  createElementVNode("button", {
                    class: "qk-btn is-line",
                    type: "button",
                    onClick: loadTrend
                  }, "重试")
                ]))
              : (!trendRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    _cache[31] || (_cache[31] = createElementVNode("span", {
                      class: "qk-state-ico",
                      "aria-hidden": "true"
                    }, "∅", -1)),
                    _cache[32] || (_cache[32] = createElementVNode("p", null, "所选范围没有周期快照", -1)),
                    createElementVNode("button", {
                      class: "qk-btn is-line",
                      type: "button",
                      onClick: clearFilters
                    }, "清除筛选")
                  ]))
                : (openBlock(), createElementBlock("svg", {
                    key: 3,
                    class: "qk-chart",
                    viewBox: "0 0 760 220",
                    role: "img",
                    "aria-label": '合格率周趋势，近 8 周与上 8 周双序列，y 轴 ' + trendView.value.lo + '% 到 ' + trendView.value.hi + '%'
                  }, [
                    createElementVNode("g", _hoisted_38, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trendView.value.ticks, (t) => {
                        return (openBlock(), createElementBlock(Fragment, {
                          key: 't' + t.v
                        }, [
                          createElementVNode("line", {
                            x1: 48,
                            x2: 740,
                            y1: t.y,
                            y2: t.y
                          }, null, 8, _hoisted_39),
                          createElementVNode("text", {
                            x: 42,
                            y: t.y + 4,
                            "text-anchor": "end"
                          }, toDisplayString(t.v) + "%", 9, _hoisted_40)
                        ], 64))
                      }), 128))
                    ]),
                    createElementVNode("path", {
                      class: "qk-line is-prev",
                      d: trendView.value.prevPath
                    }, null, 8, _hoisted_41),
                    createElementVNode("path", {
                      class: "qk-line is-cur",
                      d: trendView.value.curPath
                    }, null, 8, _hoisted_42),
                    createElementVNode("g", _hoisted_43, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trendView.value.prevPts, (p, i) => {
                        return (openBlock(), createElementBlock("circle", {
                          key: 'pp' + i,
                          class: "qk-dot is-prev",
                          cx: p.x,
                          cy: p.y,
                          r: "3"
                        }, null, 8, _hoisted_44))
                      }), 128)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trendView.value.curPts, (p, i) => {
                        return (openBlock(), createElementBlock("circle", {
                          key: 'cp' + i,
                          class: normalizeClass(["qk-dot is-cur", { 'is-on': sel.week && p.row && sel.week === p.row.week_start }]),
                          cx: p.x,
                          cy: p.y,
                          r: sel.week && p.row && sel.week === p.row.week_start ? 6 : 4,
                          tabindex: "0",
                          role: "button",
                          "aria-label": '选周 ' + (p.row ? p.row.week_start : '') + ' 合格率 ' + (p.row ? rateText(p.row.pass_rate) : '') + '%',
                          onClick: $event => (p.row && pickWeek(p.row)),
                          onKeydown: withKeys(withModifiers($event => (p.row && pickWeek(p.row)), ["prevent"]), ["enter"])
                        }, [
                          createElementVNode("title", null, toDisplayString(p.row ? p.row.week_label + ' 当周合格率 ' + rateText(p.row.pass_rate) + '%（参考 ' + p.row.exam_count + ' 人）' : ''), 1)
                        ], 42, _hoisted_45))
                      }), 128))
                    ]),
                    createElementVNode("g", _hoisted_46, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trendView.value.curPts, (p, i) => {
                        return (openBlock(), createElementBlock("text", {
                          key: 'xl' + i,
                          x: p.x,
                          y: 204,
                          "text-anchor": "middle"
                        }, toDisplayString(p.row ? p.row.week_label : ''), 9, _hoisted_47))
                      }), 128))
                    ])
                  ], 8, _hoisted_37))
        ])
      ]),
      createElementVNode("section", _hoisted_48, [
        createElementVNode("div", _hoisted_49, [
          createElementVNode("h2", _hoisted_50, [
            _cache[34] || (_cache[34] = createTextVNode("单位×工种热力矩阵 ", -1)),
            createElementVNode("em", null, toDisplayString(matrixView.value.units.length) + " × " + toDisplayString(matrixView.value.cols.length), 1)
          ]),
          createElementVNode("span", _hoisted_51, [
            _cache[35] || (_cache[35] = createStaticVNode("<i class=\"qk-lg is-ok\" aria-hidden=\"true\" data-v-bfde92ee></i>≥90 <i class=\"qk-lg is-good\" aria-hidden=\"true\" data-v-bfde92ee></i>80-90 <i class=\"qk-lg is-watch\" aria-hidden=\"true\" data-v-bfde92ee></i>70-80 <i class=\"qk-lg is-alert\" aria-hidden=\"true\" data-v-bfde92ee></i>60-70 <i class=\"qk-lg is-bad\" aria-hidden=\"true\" data-v-bfde92ee></i>&lt;60 <i class=\"qk-lg is-none\" aria-hidden=\"true\" data-v-bfde92ee></i>无快照 ", 12)),
            createElementVNode("button", {
              class: "qk-linkbtn",
              type: "button",
              onClick: _cache[1] || (_cache[1] = $event => (selInfoDlg.value = true))
            }, "选区口径")
          ])
        ]),
        createElementVNode("div", _hoisted_52, [
          (heatState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_53, [
                (openBlock(), createElementBlock(Fragment, null, renderList(8, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "qk-skeleton-row"
                  })
                }), 64))
              ]))
            : (heatState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_54, [
                  _cache[36] || (_cache[36] = createElementVNode("span", {
                    class: "qk-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(heatErr.value || '热力矩阵加载失败'), 1),
                  createElementVNode("button", {
                    class: "qk-btn is-line",
                    type: "button",
                    onClick: loadHeat
                  }, "重试")
                ]))
              : (!matrixView.value.units.length)
                ? (openBlock(), createElementBlock("div", _hoisted_55, [
                    _cache[37] || (_cache[37] = createElementVNode("span", {
                      class: "qk-state-ico",
                      "aria-hidden": "true"
                    }, "∅", -1)),
                    _cache[38] || (_cache[38] = createElementVNode("p", null, "本期还没有单位工种快照", -1)),
                    createElementVNode("button", {
                      class: "qk-btn is-line",
                      type: "button",
                      onClick: reloadAll
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_56, [
                    createElementVNode("div", {
                      class: "qk-matrix-grid",
                      style: normalizeStyle({ gridTemplateColumns: '132px repeat(' + matrixView.value.cols.length + ', minmax(72px, 1fr)) 72px' })
                    }, [
                      _cache[39] || (_cache[39] = createElementVNode("span", { class: "qk-mx-corner" }, "单位 \\ 工种", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(matrixView.value.cols, (c) => {
                        return (openBlock(), createElementBlock("span", {
                          key: 'ch-' + c.id,
                          class: "qk-mx-colhead",
                          title: c.name
                        }, toDisplayString(c.name), 9, _hoisted_57))
                      }), 128)),
                      _cache[40] || (_cache[40] = createElementVNode("span", { class: "qk-mx-tail" }, "单位", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(matrixView.value.units, (u, ri) => {
                        return (openBlock(), createElementBlock(Fragment, {
                          key: 'mr-' + u.id
                        }, [
                          createElementVNode("span", {
                            class: "qk-mx-rowhead",
                            title: deptLabel(u)
                          }, [
                            createElementVNode("b", null, toDisplayString(u.name), 1),
                            createElementVNode("i", null, "·" + toDisplayString(u.id), 1)
                          ], 8, _hoisted_58),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(matrixView.value.cols, (c, ci) => {
                            return (openBlock(), createElementBlock("button", {
                              key: 'mcell-' + u.id + '-' + c.id,
                              type: "button",
                              class: normalizeClass(["qk-cell", [
                    'tone-' + bandTone(cellOf(u.id, c.id).pass_rate),
                    {
                      'is-empty': !hasCell(u.id, c.id),
                      'is-selected': inSel(u.id, c.id),
                      'is-preview': inPreview(ri, ci)
                    }
                  ]]),
                              style: normalizeStyle(cellStyle(cellOf(u.id, c.id))),
                              "data-cell": ri + '-' + ci,
                              "aria-disabled": !hasCell(u.id, c.id),
                              title: cellTitle(u, c),
                              onMousedown: withModifiers($event => (cellDown(ri, ci)), ["prevent"]),
                              onMouseenter: $event => (cellEnter(ri, ci)),
                              onMouseup: $event => (cellUp()),
                              onKeydown: $event => (cellKey($event, ri, ci))
                            }, [
                              createElementVNode("span", _hoisted_60, toDisplayString(hasCell(u.id, c.id) ? rateText(cellOf(u.id, c.id).pass_rate) : '—'), 1),
                              (hasCell(u.id, c.id))
                                ? (openBlock(), createElementBlock("span", _hoisted_61, toDisplayString(cellOf(u.id, c.id).exam_count) + " 人", 1))
                                : createCommentVNode("", true)
                            ], 46, _hoisted_59))
                          }), 128)),
                          createElementVNode("span", {
                            class: normalizeClass(["qk-mx-tail", 'tone-' + bandTone(u.rate)])
                          }, toDisplayString(rateText(u.rate)) + "%", 3)
                        ], 64))
                      }), 128)),
                      _cache[41] || (_cache[41] = createElementVNode("span", { class: "qk-mx-rowhead is-foot" }, "工种加权", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(matrixView.value.cols, (c) => {
                        return (openBlock(), createElementBlock("span", {
                          key: 'cw-' + c.id,
                          class: normalizeClass(["qk-mx-tail is-foot", 'tone-' + bandTone(colRate(c.id))])
                        }, toDisplayString(rateText(colRate(c.id))) + "%", 3))
                      }), 128)),
                      createElementVNode("span", _hoisted_62, "全公司 " + toDisplayString(rateText(metrics.pass_rate)) + "%", 1)
                    ], 4)
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_63, [
        createElementVNode("div", _hoisted_64, [
          createElementVNode("h2", _hoisted_65, [
            _cache[42] || (_cache[42] = createTextVNode("分析快照明细 ", -1)),
            createElementVNode("em", null, toDisplayString(detail.total), 1)
          ]),
          createElementVNode("div", _hoisted_66, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((detail.keyword) = $event)),
              class: "qk-input",
              type: "search",
              placeholder: "搜编号 / 主题 / 单位",
              "aria-label": "按编号、主题或单位搜索明细",
              onKeyup: _cache[3] || (_cache[3] = withKeys($event => (loadDetail(1)), ["enter"]))
            }, null, 544), [
              [vModelText, detail.keyword]
            ]),
            createElementVNode("button", {
              class: "qk-btn is-line",
              type: "button",
              disabled: detail.state === 'loading',
              onClick: _cache[4] || (_cache[4] = $event => (loadDetail(1)))
            }, "查询", 8, _hoisted_67),
            createElementVNode("button", {
              class: "qk-btn is-primary",
              type: "button",
              disabled: !exportable.value,
              title: exportable.value ? '导出当前筛选' : '当前筛选没有可导出的行',
              onClick: openExport
            }, [...(_cache[43] || (_cache[43] = [
              createElementVNode("span", { "aria-hidden": "true" }, "⭳", -1),
              createTextVNode("导出 ", -1)
            ]))], 8, _hoisted_68)
          ])
        ]),
        createElementVNode("div", _hoisted_69, [
          (detail.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_70, [
                (openBlock(), createElementBlock(Fragment, null, renderList(7, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "qk-skeleton-row"
                  })
                }), 64))
              ]))
            : (detail.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_71, [
                  _cache[44] || (_cache[44] = createElementVNode("span", {
                    class: "qk-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(detail.err || '明细加载失败'), 1),
                  createElementVNode("button", {
                    class: "qk-btn is-line",
                    type: "button",
                    onClick: _cache[5] || (_cache[5] = $event => (loadDetail(detail.page)))
                  }, "重试")
                ]))
              : (!detail.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_72, [
                    _cache[45] || (_cache[45] = createElementVNode("span", {
                      class: "qk-state-ico",
                      "aria-hidden": "true"
                    }, "∅", -1)),
                    createElementVNode("p", null, toDisplayString(hasFilter.value ? '所选范围没有分析快照' : '本期还没有分析快照'), 1),
                    createElementVNode("span", _hoisted_73, toDisplayString(hasFilter.value ? '放宽单位/工种/周后重试' : '等成绩分析批次生成后再看'), 1),
                    createElementVNode("button", {
                      class: "qk-btn is-line",
                      type: "button",
                      onClick: _cache[6] || (_cache[6] = $event => (hasFilter.value ? clearFilters() : reloadAll()))
                    }, toDisplayString(hasFilter.value ? '清除筛选' : '刷新'), 1)
                  ]))
                : (openBlock(), createElementBlock("table", _hoisted_74, [
                    _cache[46] || (_cache[46] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "qk-col-no" }, "编号"),
                        createElementVNode("th", null, "主题 / 周期"),
                        createElementVNode("th", null, "单位 · 工种"),
                        createElementVNode("th", { class: "qk-col-num" }, "参考"),
                        createElementVNode("th", { class: "qk-col-rate" }, "合格率"),
                        createElementVNode("th", { class: "qk-col-state" }, "状态")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(detail.rows, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: row.id,
                          class: normalizeClass({ 'is-hit': sel.depts.includes(row.dept_id) })
                        }, [
                          createElementVNode("td", _hoisted_75, [
                            createElementVNode("button", {
                              class: "qk-linkbtn",
                              type: "button",
                              title: '只读查看 ' + row.stat_no,
                              onClick: $event => (openForm(row))
                            }, toDisplayString(row.stat_no), 9, _hoisted_76)
                          ]),
                          createElementVNode("td", null, [
                            createElementVNode("span", {
                              class: "qk-td-main",
                              title: row.title
                            }, toDisplayString(row.title), 9, _hoisted_77),
                            createElementVNode("span", _hoisted_78, [
                              createTextVNode(toDisplayString(row.period), 1),
                              (sel.week)
                                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                    createTextVNode(" · 周 " + toDisplayString(row.week_label), 1)
                                  ], 64))
                                : createCommentVNode("", true)
                            ])
                          ]),
                          createElementVNode("td", null, [
                            createElementVNode("span", _hoisted_79, toDisplayString(row.dept_name) + " · " + toDisplayString(row.work_type), 1),
                            createElementVNode("span", _hoisted_80, "dept " + toDisplayString(row.dept_id), 1)
                          ]),
                          createElementVNode("td", _hoisted_81, toDisplayString(row.exam_count), 1),
                          createElementVNode("td", _hoisted_82, [
                            createElementVNode("span", {
                              class: normalizeClass(["qk-rate", 'tone-' + bandTone(row.pass_rate)])
                            }, [
                              createElementVNode("i", _hoisted_83, [
                                createElementVNode("b", {
                                  style: normalizeStyle({ width: pctWidth(row.pass_rate) })
                                }, null, 4)
                              ]),
                              createTextVNode(" " + toDisplayString(rateText(row.pass_rate)) + "% ", 1)
                            ], 2)
                          ]),
                          createElementVNode("td", _hoisted_84, [
                            createElementVNode("span", {
                              class: normalizeClass(["qk-tag", 'tone-' + (row.state_name === '已归档' ? 'ok' : row.state_name === '生成中' ? 'watch' : 'good')])
                            }, toDisplayString(row.state_name), 3)
                          ])
                        ], 2))
                      }), 128))
                    ])
                  ]))
        ]),
        createElementVNode("div", _hoisted_85, [
          createElementVNode("span", _hoisted_86, "共 " + toDisplayString(detail.total) + " 条 · 每页 " + toDisplayString(detail.perPage) + " 条 · 按合格率升序", 1),
          createVNode(_component_el_pagination, {
            "current-page": detail.page,
            "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((detail.page) = $event)),
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: detail.total,
            "page-size": detail.perPage,
            onCurrentChange: loadDetail
          }, null, 8, ["current-page", "total", "page-size"])
        ])
      ])
    ]),
    createElementVNode("footer", {
      class: normalizeClass(["qk-band", { 'is-open': bandOpen.value }]),
      role: "note"
    }, [
      createElementVNode("button", {
        class: "qk-band-toggle",
        type: "button",
        onClick: _cache[8] || (_cache[8] = $event => (bandOpen.value = !bandOpen.value))
      }, [
        createElementVNode("span", _hoisted_87, [
          _cache[47] || (_cache[47] = createTextVNode(" 口径：合格率 ", -1)),
          createElementVNode("b", null, toDisplayString(rateText(metrics.pass_rate)) + "%", 1),
          createTextVNode("（Σ合格 " + toDisplayString(fmtInt(metrics.pass_total)) + " / Σ参考 " + toDisplayString(fmtInt(metrics.exam_total)) + "，分母＝已生成＋已归档 " + toDisplayString(fmtInt(metrics.base_batch)) + " 条）· 参考率 ", 1),
          createElementVNode("b", null, toDisplayString(rateText(metrics.attend_rate)) + "%", 1),
          createTextVNode(" 按参考人数加权 · 平均分 " + toDisplayString(fmtDec(metrics.avg_score)), 1)
        ]),
        createElementVNode("span", _hoisted_88, toDisplayString(bandOpen.value ? '收起口径' : '看口径说明'), 1)
      ]),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("ul", _hoisted_89, [
            createElementVNode("li", null, [
              createTextVNode("1. 合格率＝Σ合格人数 ÷ Σ参考人数（本页 " + toDisplayString(fmtInt(metrics.pass_total)) + " ÷ " + toDisplayString(fmtInt(metrics.exam_total)) + " ＝ " + toDisplayString(rateText(metrics.pass_rate)) + "%），不取单条 ", 1),
              _cache[48] || (_cache[48] = createElementVNode("code", null, "pass_rate", -1)),
              _cache[49] || (_cache[49] = createTextVNode(" 均值。", -1))
            ]),
            _cache[52] || (_cache[52] = createElementVNode("li", null, "2. 参考率＝Σ(参考人数 × 单条参考率) ÷ Σ参考人数，避免单位规模把均值拉偏；单条参考率为空或 0 的行跳过加权。", -1)),
            createElementVNode("li", null, [
              _cache[50] || (_cache[50] = createTextVNode("3. 口径基数排除 ", -1)),
              _cache[51] || (_cache[51] = createElementVNode("code", null, "生成中", -1)),
              createTextVNode(" 快照（当前 " + toDisplayString(fmtInt(generatingCnt.value)) + " 条不计入），因此 KPI 与明细行数一致。", 1)
            ]),
            createElementVNode("li", null, "4. M21 参考情况对照：" + toDisplayString(fmtInt(metrics.m21_plan_cnt)) + " 条计划级快照，应考 " + toDisplayString(fmtInt(metrics.m21_should)) + "／实考 " + toDisplayString(fmtInt(metrics.m21_actual)) + "／完成率 " + toDisplayString(rateText(metrics.m21_finish_rate)) + "%（不同粒度，只作口径对照，不并入本页聚合）。", 1),
            _cache[53] || (_cache[53] = createElementVNode("li", null, "5. 矩阵四档色阶 90／80／70／60，格内深浅随合格率；无快照格显示「—」不填 0。", -1))
          ]))
        : createCommentVNode("", true)
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: caliberDlg.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((caliberDlg).value = $event)),
      title: "口径说明",
      width: "560px",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "qk-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "qk-btn is-primary",
          type: "button",
          onClick: _cache[9] || (_cache[9] = $event => (caliberDlg.value = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_90, [
          createElementVNode("dl", _hoisted_91, [
            createElementVNode("div", null, [
              _cache[54] || (_cache[54] = createElementVNode("dt", null, "合格率", -1)),
              createElementVNode("dd", null, "Σ合格人数 ÷ Σ参考人数 ＝ " + toDisplayString(fmtInt(metrics.pass_total)) + " ÷ " + toDisplayString(fmtInt(metrics.exam_total)) + " ＝ " + toDisplayString(rateText(metrics.pass_rate)) + "%", 1)
            ]),
            createElementVNode("div", null, [
              _cache[55] || (_cache[55] = createElementVNode("dt", null, "参考率", -1)),
              createElementVNode("dd", null, "按参考人数加权 ＝ " + toDisplayString(rateText(metrics.attend_rate)) + "%（单条空值/0 跳过）", 1)
            ]),
            createElementVNode("div", null, [
              _cache[58] || (_cache[58] = createElementVNode("dt", null, "平均分", -1)),
              createElementVNode("dd", null, [
                _cache[56] || (_cache[56] = createTextVNode("单条 ", -1)),
                _cache[57] || (_cache[57] = createElementVNode("code", null, "avg_score", -1)),
                createTextVNode(" 算术平均 ＝ " + toDisplayString(fmtDec(metrics.avg_score)) + " 分", 1)
              ])
            ]),
            createElementVNode("div", null, [
              _cache[59] || (_cache[59] = createElementVNode("dt", null, "口径基数", -1)),
              createElementVNode("dd", null, toDisplayString(fmtInt(metrics.batch_cnt)) + " 条（已生成＋已归档；排除生成中 " + toDisplayString(fmtInt(generatingCnt.value)) + " 条）", 1)
            ]),
            createElementVNode("div", null, [
              _cache[60] || (_cache[60] = createElementVNode("dt", null, "当前筛选", -1)),
              createElementVNode("dd", null, toDisplayString(filterSummary.value), 1)
            ]),
            createElementVNode("div", null, [
              _cache[61] || (_cache[61] = createElementVNode("dt", null, "M21 对照", -1)),
              createElementVNode("dd", null, "应考 " + toDisplayString(fmtInt(metrics.m21_should)) + "／实考 " + toDisplayString(fmtInt(metrics.m21_actual)) + "／完成率 " + toDisplayString(rateText(metrics.m21_finish_rate)) + "%（粒度不同，不并入）", 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: selInfoDlg.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((selInfoDlg).value = $event)),
      title: "矩阵选区口径",
      width: "520px",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "qk-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "qk-btn is-line",
          type: "button",
          onClick: _cache[11] || (_cache[11] = $event => (selInfoDlg.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          _cache[67] || (_cache[67] = createElementVNode("p", { class: "qk-dlg-lead" }, "框选是「单位区间 × 工种区间」的矩形选区，只改本页筛选，不写任何表。", -1)),
          createElementVNode("dl", _hoisted_93, [
            createElementVNode("div", null, [
              _cache[62] || (_cache[62] = createElementVNode("dt", null, "选中单位", -1)),
              createElementVNode("dd", null, toDisplayString(selDeptChips.value.length ? selDeptChips.value.map((d) => d.label).join('、') : '全部单位'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[63] || (_cache[63] = createElementVNode("dt", null, "选中工种", -1)),
              createElementVNode("dd", null, toDisplayString(selWtChips.value.length ? selWtChips.value.map((w) => w.label).join('、') : '全部工种'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[64] || (_cache[64] = createElementVNode("dt", null, "命中格数", -1)),
              createElementVNode("dd", null, toDisplayString(sel.depts.length * sel.wts.length) + " 格（有快照 " + toDisplayString(selCellsFilled.value) + " 格）", 1)
            ]),
            _cache[65] || (_cache[65] = createElementVNode("div", null, [
              createElementVNode("dt", null, "聚合方式"),
              createElementVNode("dd", null, "KPI／趋势／明细按选区行的 Σ 合格 ÷ Σ 参考重算；排名条只显选区内单位与工种段")
            ], -1)),
            _cache[66] || (_cache[66] = createElementVNode("div", null, [
              createElementVNode("dt", null, "矩阵不收缩"),
              createElementVNode("dd", null, "矩阵始终是 10×6 全量导航面，选区只加描边")
            ], -1))
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((exportDlg).value = $event)),
      title: "导出确认",
      width: "520px",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "qk-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "qk-btn is-line",
          type: "button",
          disabled: exporting.value,
          onClick: _cache[13] || (_cache[13] = $event => (exportDlg.value = false))
        }, "取消", 8, _hoisted_96),
        createElementVNode("button", {
          class: "qk-btn is-primary",
          type: "button",
          disabled: exporting.value,
          onClick: confirmExport
        }, toDisplayString(exporting.value ? '导出中…' : '确认导出'), 9, _hoisted_97)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_94, [
          createElementVNode("dl", _hoisted_95, [
            createElementVNode("div", null, [
              _cache[68] || (_cache[68] = createElementVNode("dt", null, "导出范围", -1)),
              createElementVNode("dd", null, toDisplayString(filterSummary.value), 1)
            ]),
            createElementVNode("div", null, [
              _cache[69] || (_cache[69] = createElementVNode("dt", null, "预计行数", -1)),
              createElementVNode("dd", null, toDisplayString(fmtInt(detail.total)) + " 行（上限 5000 行）", 1)
            ]),
            _cache[70] || (_cache[70] = createElementVNode("div", null, [
              createElementVNode("dt", null, "导出列"),
              createElementVNode("dd", null, "编号／主题／单位／工种／参考人数／合格人数／合格率／状态／周期／生成时间")
            ], -1))
          ]),
          _cache[71] || (_cache[71] = createElementVNode("p", { class: "qk-dlg-lead" }, "只导出当前筛选结果，不改任何字段；超过 5000 行自动截断并在提示里回显实际行数。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "qk-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_98, [
          (formDlg.open && formDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formDlg.path,
                mode: "view",
                id: formDlg.id,
                onSuccess: _cache[15] || (_cache[15] = $event => (formDlg.open = false)),
                onSwitchMode: _cache[16] || (_cache[16] = $event => (formDlg.open = false))
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: listDlg.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((listDlg).value = $event)),
      title: "分析快照清单（只读）",
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "qk-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          (listDlg.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: listPath.value,
                mode: "view",
                preset: listPreset.value,
                onSuccess: _cache[18] || (_cache[18] = $event => (listDlg.value = false))
              }, null, 8, ["path", "preset"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-bfde92ee"]]);

export { Page, Page as default };
