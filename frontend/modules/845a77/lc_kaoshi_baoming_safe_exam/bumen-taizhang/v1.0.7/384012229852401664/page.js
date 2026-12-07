const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeClass, unref, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "tz-page",
  "data-page-archetype": "A10"
};
const _hoisted_2 = { class: "tz-head" };
const _hoisted_3 = { class: "tz-head-row" };
const _hoisted_4 = { class: "tz-head-id" };
const _hoisted_5 = { class: "tz-head-sub" };
const _hoisted_6 = { class: "tz-head-ops" };
const _hoisted_7 = { class: "tz-snap" };
const _hoisted_8 = {
  class: "tz-kpis",
  role: "group",
  "aria-label": "全公司参考概览"
};
const _hoisted_9 = ["title", "onClick"];
const _hoisted_10 = { class: "tz-kpi-name" };
const _hoisted_11 = { class: "tz-kpi-num" };
const _hoisted_12 = { class: "tz-kpi-hint" };
const _hoisted_13 = { class: "tz-filter" };
const _hoisted_14 = { class: "tz-filter-left" };
const _hoisted_15 = {
  class: "tz-legend",
  role: "group",
  "aria-label": "参考率色档"
};
const _hoisted_16 = ["title", "onMouseenter", "onFocus"];
const _hoisted_17 = { class: "tz-main" };
const _hoisted_18 = {
  class: "tz-canvas-wrap",
  "aria-label": "厂区单位参考率拓扑"
};
const _hoisted_19 = { class: "tz-canvas-head" };
const _hoisted_20 = { class: "tz-canvas-badge" };
const _hoisted_21 = {
  key: 0,
  class: "tz-skeleton",
  "aria-label": "拓扑加载中"
};
const _hoisted_22 = {
  key: 1,
  class: "tz-error"
};
const _hoisted_23 = { class: "tz-error-sub" };
const _hoisted_24 = {
  key: 2,
  class: "tz-empty"
};
const _hoisted_25 = {
  class: "tz-edges",
  viewBox: "0 0 1000 600",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
};
const _hoisted_26 = ["d"];
const _hoisted_27 = ["id", "aria-pressed", "title", "onClick", "onKeydown"];
const _hoisted_28 = { class: "tz-node-plan" };
const _hoisted_29 = { class: "tz-node-name" };
const _hoisted_30 = { class: "tz-node-rate" };
const _hoisted_31 = { class: "tz-node-nums" };
const _hoisted_32 = {
  key: 0,
  class: "tz-lowest"
};
const _hoisted_33 = { class: "tz-lowest-name" };
const _hoisted_34 = { class: "tz-lowest-rate" };
const _hoisted_35 = ["title"];
const _hoisted_36 = {
  class: "tz-side",
  "aria-label": "选中单位台账"
};
const _hoisted_37 = {
  key: 0,
  class: "tz-side-skeleton"
};
const _hoisted_38 = {
  key: 1,
  class: "tz-side-guide"
};
const _hoisted_39 = { class: "tz-side-head" };
const _hoisted_40 = { class: "tz-side-id" };
const _hoisted_41 = { class: "tz-side-name" };
const _hoisted_42 = ["title"];
const _hoisted_43 = { class: "tz-side-nums" };
const _hoisted_44 = { class: "tz-num" };
const _hoisted_45 = { class: "tz-num-value" };
const _hoisted_46 = { class: "tz-num" };
const _hoisted_47 = { class: "tz-num-value is-ok" };
const _hoisted_48 = ["disabled", "title"];
const _hoisted_49 = { class: "tz-num-value is-warn" };
const _hoisted_50 = { class: "tz-ledger" };
const _hoisted_51 = { class: "tz-ledger-head" };
const _hoisted_52 = {
  key: 0,
  class: "tz-loading"
};
const _hoisted_53 = {
  key: 1,
  class: "tz-ledger-badge"
};
const _hoisted_54 = {
  key: 0,
  class: "tz-error tz-error--sm"
};
const _hoisted_55 = { class: "tz-error-sub" };
const _hoisted_56 = {
  key: 1,
  class: "tz-empty tz-empty--sm"
};
const _hoisted_57 = {
  key: 2,
  class: "tz-ledger-body"
};
const _hoisted_58 = { class: "tz-table" };
const _hoisted_59 = ["title"];
const _hoisted_60 = ["title"];
const _hoisted_61 = ["title"];
const _hoisted_62 = { class: "is-num" };
const _hoisted_63 = { class: "is-num" };
const _hoisted_64 = { class: "is-num" };
const _hoisted_65 = ["title", "onClick"];
const _hoisted_66 = {
  key: 1,
  class: "tz-ok"
};
const _hoisted_67 = ["title"];
const _hoisted_68 = {
  key: 3,
  class: "tz-pager"
};
const _hoisted_69 = { class: "tz-foot" };
const _hoisted_70 = {
  key: 0,
  class: "tz-rule-detail"
};
const _hoisted_71 = { class: "tz-drawer-body" };
const _hoisted_72 = { class: "tz-drawer-tip" };
const _hoisted_73 = {
  key: 0,
  class: "tz-skeleton"
};
const _hoisted_74 = {
  key: 1,
  class: "tz-error"
};
const _hoisted_75 = { class: "tz-error-sub" };
const _hoisted_76 = {
  key: 2,
  class: "tz-empty"
};
const _hoisted_77 = { class: "tz-table tz-table--drawer" };
const _hoisted_78 = { class: "tz-td-code" };
const _hoisted_79 = ["title"];
const _hoisted_80 = ["title"];
const _hoisted_81 = { class: "tz-pager" };
const PAGE_SIZE = 6;
const ABSENT_PAGE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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


const COL_X = { 1: 16, 2: 47, 3: 78 };
const SERVICE = {
  overview: 'bumen_taizhang_overview',
  topology: 'bumen_taizhang_topology',
  ledger: 'bumen_taizhang_unit_ledger',
  absent: 'bumen_taizhang_absent_list'
};
const TIERS = [
  { key: 'a', min: 50, label: '≥50% 达标', short: '≥50' },
  { key: 'b', min: 45, label: '45–50% 正常', short: '45–50' },
  { key: 'c', min: 40, label: '40–45% 关注', short: '40–45' },
  { key: 'd', min: -1, label: '<40% 预警', short: '<40' }
];
const tierLegend = TIERS;
const STATE_TONE = { 已发布: 'info', 进行中: 'warn', 已结束: 'ok', 草稿: 'mute', 已终止: 'danger', 待审: 'warn', 已通过: 'ok', 已驳回: 'danger', 已取消: 'mute' };

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const firstOf = (res) => rowsOf(res)[0] || null;
const msgOf = (e, fallback) => (e && (e.message || (e.response && e.response.data && e.response.data.msg))) || fallback;
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const round1 = (v) => Math.round(num(v) * 10) / 10;

const planState = ref('all');
const topo = ref([]);
const ov = ref({});
const ledger = ref([]);
const absentRows = ref([]);
const selDept = ref('');
const page = ref(1);
const drawerPage = ref(1);
const drawerOpen = ref(false);
const drawerPlan = ref(null);
const showRule = ref(false);
const hoverTier = ref('');
const refreshing = ref(false);
const notice = ref('');
const noticeTone = ref('info');
const stateTopo = ref('loading');
const stateOv = ref('loading');
const stateLedger = ref('idle');
const stateAbsent = ref('idle');
const errorTopo = ref('');
const errorOv = ref('');
const errorLedger = ref('');
const errorAbsent = ref('');
const canvasRef = ref(null);
let seq = 0;
let seqLedger = 0;
let seqAbsent = 0;
let noticeTimer = null;
let queryTimer = null;

const tierOf = (rate) => {
  if (rate === null || rate === undefined || rate === '') return 'e'
  const v = num(rate);
  const hit = TIERS.find((t) => v >= t.min);
  return hit ? hit.key : 'd'
};
const rateText = (rate) => (rate === null || rate === undefined || rate === '' ? '—' : num(rate).toFixed(1) + '%');
const fmtDate = (v) => {
  if (!v) return '—'
  const s = String(v).replace('T', ' ');
  return s.slice(0, 16)
};
const planStateLabel = computed(() => {
  const m = { all: '全部计划', open: '已发布', ongoing: '进行中', ended: '已结束' };
  return m[planState.value] || '全部计划'
});

function normalizeNode(r) {
  const m = {
    dept_id: String(r.dept_id || ''),
    dept_name: r.dept_name || '（未命名单位）',
    parent_id: String(r.parent_id === null || r.parent_id === undefined ? '0' : r.parent_id),
    path_name: r.path_name || r.dept_name || '',
    node_level: num(r.node_level) || 3,
    plan_cnt: num(r.plan_cnt),
    signup_cnt: num(r.signup_cnt),
    exam_cnt: num(r.exam_cnt),
    absent_cnt: num(r.absent_cnt),
    ref_rate: r.ref_rate === null || r.ref_rate === undefined || r.ref_rate === '' ? null : num(r.ref_rate)
  };
  m.tier = tierOf(m.ref_rate);
  m.rateText = rateText(m.ref_rate);
  m.tip = m.dept_name + '：应考 ' + m.signup_cnt + '、实考 ' + m.exam_cnt + '、缺考 ' + m.absent_cnt + '、参考率 ' + m.rateText;
  return m
}
function normalizePlan(r) {
  const m = {
    plan_id: String(r.plan_id || ''),
    plan_no: r.plan_no || '—',
    plan_title: r.plan_title || '',
    work_type: r.work_type || '—',
    plan_state: r.plan_state || '—',
    signup_cnt: num(r.signup_cnt),
    exam_cnt: num(r.exam_cnt),
    absent_cnt: num(r.absent_cnt),
    ref_rate: r.ref_rate === null || r.ref_rate === undefined || r.ref_rate === '' ? null : num(r.ref_rate),
    not_started: num(r.not_started)
  };
  m.tier = tierOf(m.ref_rate);
  m.rateText = m.not_started === 1 ? '未开考' : rateText(m.ref_rate);
  m.stateTone = STATE_TONE[m.plan_state] || 'mute';
  return m
}
function normalizeAbsent(r) {
  return {
    apply_no: r.apply_no || '—',
    apply_title: r.apply_title || '',
    team_name: r.team_name || '—',
    work_type: r.work_type || '—',
    state_name: r.state_name || '—',
    stateTone: STATE_TONE[r.state_name] || 'mute',
    session_name: r.session_name || '',
    start_time: r.start_time || '',
    room_name: r.room_name || '',
    plan_no: r.plan_no || '—'
  }
}

const laidOut = computed(() => {
  const rows = topo.value;
  if (!rows.length) return []
  const ids = new Set(rows.map((r) => r.dept_id));
  const groups = {};
  rows.forEach((r) => {
    let lv = r.node_level;
    if (lv > 1 && !ids.has(r.parent_id)) lv = 1;
    if (!groups[lv]) groups[lv] = [];
    groups[lv].push(Object.assign({}, r, { node_level: lv }));
  });
  const out = [];
  Object.keys(groups)
    .sort((a, b) => Number(a) - Number(b))
    .forEach((k) => {
      const arr = groups[k].sort((a, b) => {
        const ra = a.ref_rate === null ? 999 : a.ref_rate;
        const rb = b.ref_rate === null ? 999 : b.ref_rate;
        if (ra !== rb) return ra - rb
        return a.dept_id.localeCompare(b.dept_id)
      });
      arr.forEach((r, i) => {
        const y = arr.length === 1 ? 42 : 10 + (i * 64) / (arr.length - 1);
        out.push(Object.assign({}, r, { x: COL_X[Number(k)] || 78, y }));
      });
    });
  return out.sort((a, b) => a.node_level - b.node_level || a.y - b.y)
});

const edges = computed(() => {
  const map = {};
  laidOut.value.forEach((n) => {
    map[n.dept_id] = n;
  });
  const list = [];
  laidOut.value.forEach((n) => {
    const p = map[n.parent_id];
    if (!p) return
    const x1 = p.x * 10;
    const y1 = p.y * 6;
    const x2 = n.x * 10;
    const y2 = n.y * 6;
    const mx = (x1 + x2) / 2;
    list.push({
      key: n.parent_id + '-' + n.dept_id,
      d: 'M ' + x1 + ' ' + y1 + ' L ' + mx + ' ' + y1 + ' L ' + mx + ' ' + y2 + ' L ' + x2 + ' ' + y2,
      on: n.dept_id === selDept.value || p.dept_id === selDept.value,
      dim: !!hoverTier.value && hoverTier.value !== n.tier
    });
  });
  return list
});

const selectedNode = computed(() => laidOut.value.find((n) => n.dept_id === selDept.value) || null);

const rateSorted = computed(() =>
  laidOut.value.filter((n) => n.ref_rate !== null).slice().sort((a, b) => a.ref_rate - b.ref_rate || b.plan_cnt - a.plan_cnt)
);
const lowest = computed(() => rateSorted.value[0] || null);
const secondRate = computed(() => {
  const first = lowest.value;
  if (!first) return null
  const hit = rateSorted.value.find((n) => n.ref_rate > first.ref_rate);
  return hit ? hit.ref_rate : null
});
const gapText = computed(() => {
  if (!lowest.value) return ''
  if (secondRate.value === null) return '唯一单位'
  return '次低 ' + num(secondRate.value).toFixed(1) + '%，差 ' + round1(secondRate.value - lowest.value.ref_rate).toFixed(1) + ' 点'
});

const subText = computed(() => {
  const u = stateOv.value === 'ok' ? num(ov.value.unit_cnt) : 0;
  const p = stateOv.value === 'ok' ? num(ov.value.plan_cnt) : 0;
  return planStateLabel.value + ' · ' + u + ' 个单位 · ' + p + ' 个计划 · 节点色＝参考率'
});
const snapshotText = computed(() => {
  if (stateOv.value !== 'ok' || !ov.value.snapshot_time) return stateOv.value === 'error' ? '数据未取到' : '—'
  return fmtDate(ov.value.snapshot_time)
});

const kpis = computed(() => {
  const ok = stateOv.value === 'ok';
  const unit = ok ? num(ov.value.unit_cnt) : 0;
  const plan = ok ? num(ov.value.plan_cnt) : 0;
  const signup = ok ? num(ov.value.signup_cnt) : 0;
  const exam = ok ? num(ov.value.exam_cnt) : 0;
  const absent = ok ? num(ov.value.absent_cnt) : 0;
  const rate = ok ? ov.value.ref_rate : null;
  return [
    { key: 'signup', label: '应考', value: ok ? signup : '—', hint: unit + ' 个单位 · ' + plan + ' 个计划', tone: 'info' },
    {
      key: 'exam',
      label: '实考',
      value: ok ? exam : '—',
      hint: '已开考场次 ' + (ok ? num(ov.value.started_session_cnt) : 0) + '/' + (ok ? num(ov.value.session_cnt) : 0),
      tone: 'ok'
    },
    { key: 'absent', label: '缺考', value: ok ? absent : '—', hint: '点开看缺考名单', tone: 'warn', on: absent > 0 },
    {
      key: 'rate',
      label: '参考率',
      value: ok ? rateText(rate) : '—',
      hint: lowest.value ? '最低 ' + lowest.value.dept_name + ' ' + lowest.value.rateText : '点定位最低单位',
      tone: 'danger'
    }
  ]
});

const maxPage = computed(() => Math.max(1, Math.ceil(ledger.value.length / PAGE_SIZE)));
const pagedLedger = computed(() => {
  const start = (Math.min(page.value, maxPage.value) - 1) * PAGE_SIZE;
  return ledger.value.slice(start, start + PAGE_SIZE)
});

const drawerTitle = computed(() => {
  if (drawerPlan.value) return '缺考名单 · ' + drawerPlan.value.plan_no
  return '缺考名单 · ' + (selectedNode.value ? selectedNode.value.dept_name : '本单位')
});
const scopeLabel = computed(() => (drawerPlan.value ? '本计划' : '本单位'));
const absentTotal = computed(() => {
  if (drawerPlan.value) return num(drawerPlan.value.absent_cnt)
  return selectedNode.value ? num(selectedNode.value.absent_cnt) : 0
});
const pagedAbsent = computed(() => {
  const start = (drawerPage.value - 1) * ABSENT_PAGE;
  return absentRows.value.slice(start, start + ABSENT_PAGE)
});

function autoNotice(tone, text) {
  noticeTone.value = tone;
  notice.value = text;
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.value = '';
  }, 4200);
}

function readQuery() {
  let q = {};
  try {
    const url = new URL(window.location.href);
    url.searchParams.forEach((v, k) => {
      q[k] = v;
    });
    const hash = String(window.location.hash || '');
    const hi = hash.indexOf('?');
    if (hi >= 0) {
      const hp = new URLSearchParams(hash.slice(hi + 1));
      hp.forEach((v, k) => {
        q[k] = v;
      });
    }
  } catch (e) {
    q = {};
  }
  return q
}
function writeQuery() {
  if (queryTimer) clearTimeout(queryTimer);
  queryTimer = setTimeout(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('sel', selDept.value || '');
      url.searchParams.set('win', planState.value);
      url.searchParams.set('pg', String(page.value));
      window.history.replaceState(null, '', url.toString());
    } catch (e) {
      /* query 写失败不影响页面 */
    }
  }, 120);
}

async function loadOverview(my) {
  stateOv.value = 'loading';
  errorOv.value = '';
  try {
    const res = await callService(SERVICE.overview, { planState: planState.value });
    if (my !== seq) return
    ov.value = firstOf(res) || {};
    stateOv.value = 'ok';
  } catch (e) {
    if (my !== seq) return
    stateOv.value = 'error';
    errorOv.value = msgOf(e, '页头指标没有取到');
  }
}

async function loadTopology(my) {
  stateTopo.value = 'loading';
  errorTopo.value = '';
  try {
    const res = await callService(SERVICE.topology, { planState: planState.value });
    if (my !== seq) return
    const rows = rowsOf(res).map(normalizeNode);
    const prev = selDept.value;
    topo.value = rows;
    if (!rows.length) {
      stateTopo.value = 'empty';
      ledger.value = [];
      stateLedger.value = 'empty';
      selDept.value = '';
      return
    }
    stateTopo.value = 'ok';
    const exists = rows.some((r) => r.dept_id === selDept.value);
    if (!exists) {
      const pick = lowest.value || laidOut.value[0];
      if (pick) {
        selDept.value = pick.dept_id;
        page.value = 1;
        if (prev) autoNotice('info', '原单位不在「' + planStateLabel.value + '」内，已切到 ' + pick.dept_name);
      }
    }
    await loadLedger(my);
    writeQuery();
  } catch (e) {
    if (my !== seq) return
    stateTopo.value = 'error';
    errorTopo.value = msgOf(e, '拓扑没有取到');
  }
}

async function loadLedger(my) {
  if (!selDept.value) {
    ledger.value = [];
    stateLedger.value = 'empty';
    return
  }
  const s = ++seqLedger;
  stateLedger.value = 'loading';
  errorLedger.value = '';
  try {
    const res = await callService(SERVICE.ledger, { deptId: selDept.value, planState: planState.value });
    if (s !== seqLedger || (my !== undefined && my !== seq)) return
    ledger.value = rowsOf(res).map(normalizePlan);
    stateLedger.value = ledger.value.length ? 'ok' : 'empty';
    if (page.value > maxPage.value) page.value = maxPage.value;
  } catch (e) {
    if (s !== seqLedger) return
    stateLedger.value = 'error';
    errorLedger.value = msgOf(e, '台账没有取到');
  }
}

async function reloadAll() {
  const my = ++seq;
  refreshing.value = true;
  await Promise.allSettled([loadOverview(my), loadTopology(my)]);
  if (my === seq) refreshing.value = false;
}

function selectNode(n) {
  if (!n) return
  selDept.value = n.dept_id;
  page.value = 1;
  writeQuery();
  loadLedger();
}

function onNodeKey(ev, n) {
  const list = laidOut.value;
  const i = list.findIndex((x) => x.dept_id === n.dept_id);
  if (i < 0) return
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') {
    ev.preventDefault();
    selectNode(list[(i + 1) % list.length]);
  } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') {
    ev.preventDefault();
    selectNode(list[(i - 1 + list.length) % list.length]);
  } else if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    selectNode(n);
  }
}

function locateLowest() {
  if (!lowest.value) {
    autoNotice('info', '当前视图没有可定位的单位');
    return
  }
  selectNode(lowest.value);
  const el = document.getElementById('tz-node-' + lowest.value.dept_id);
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' });
}

function onKpi(key) {
  if (key === 'absent') {
    if (!selectedNode.value || selectedNode.value.absent_cnt <= 0) {
      autoNotice('info', '当前单位没有缺考人员，换一个单位试试');
      return
    }
    openAbsent(null);
    return
  }
  if (key === 'rate') {
    locateLowest();
    return
  }
  autoNotice('info', '应考/实考为全公司合计：按单位看左侧节点，按计划看右侧台账');
}

function onWindowChange() {
  page.value = 1;
  writeQuery();
  reloadAll();
}

function clearFilter() {
  planState.value = 'all';
  page.value = 1;
  writeQuery();
  reloadAll();
}

function onPageChange(p) {
  page.value = p;
  writeQuery();
}

function onDrawerPage(p) {
  drawerPage.value = p;
}

async function openAbsent(plan) {
  if (!selDept.value) {
    autoNotice('info', '先在左侧选一个单位');
    return
  }
  drawerPlan.value = plan || null;
  drawerPage.value = 1;
  drawerOpen.value = true;
  await loadAbsent();
}

async function loadAbsent() {
  const s = ++seqAbsent;
  stateAbsent.value = 'loading';
  errorAbsent.value = '';
  try {
    const res = await callService(SERVICE.absent, {
      deptId: selDept.value,
      planId: drawerPlan.value ? drawerPlan.value.plan_id : '',
      planState: planState.value
    });
    if (s !== seqAbsent) return
    absentRows.value = rowsOf(res).map(normalizeAbsent);
    stateAbsent.value = absentRows.value.length ? 'ok' : 'empty';
  } catch (e) {
    if (s !== seqAbsent) return
    stateAbsent.value = 'error';
    errorAbsent.value = msgOf(e, '名单没有取到');
  }
}

onMounted(() => {
  const q = readQuery();
  if (q.win && ['all', 'open', 'ongoing', 'ended'].indexOf(q.win) >= 0) planState.value = q.win;
  if (q.sel) selDept.value = String(q.sel);
  const pg = Number(q.pg);
  if (Number.isFinite(pg) && pg >= 1) page.value = pg;
  reloadAll();
});

onBeforeUnmount(() => {
  if (noticeTimer) clearTimeout(noticeTimer);
  if (queryTimer) clearTimeout(queryTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[14] || (_cache[14] = createElementVNode("h2", { class: "tz-head-title" }, "部门考试台账", -1)),
          createElementVNode("p", _hoisted_5, toDisplayString(subText.value), 1)
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(snapshotText.value), 1),
          createVNode(_component_el_button, {
            class: "tz-refresh",
            size: "small",
            loading: refreshing.value,
            disabled: refreshing.value,
            onClick: _cache[0] || (_cache[0] = $event => (reloadAll()))
          }, {
            default: withCtx(() => [...(_cache[15] || (_cache[15] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading", "disabled"])
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (kpi) => {
          return (openBlock(), createElementBlock("button", {
            key: 'kpi-' + kpi.key,
            class: normalizeClass(["tz-kpi", ['tz-kpi--' + kpi.tone, { 'is-on': kpi.on }]]),
            title: kpi.hint,
            onClick: $event => (onKpi(kpi.key))
          }, [
            createElementVNode("span", _hoisted_10, toDisplayString(kpi.label), 1),
            createElementVNode("strong", _hoisted_11, toDisplayString(kpi.value), 1),
            createElementVNode("span", _hoisted_12, toDisplayString(kpi.hint), 1)
          ], 10, _hoisted_9))
        }), 128))
      ])
    ]),
    createElementVNode("div", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "tz-filter-label" }, "计划状态", -1)),
        createVNode(_component_el_select, {
          modelValue: planState.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((planState).value = $event)),
          class: "tz-pick",
          size: "small",
          onChange: onWindowChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部计划",
              value: "all"
            }),
            createVNode(_component_el_option, {
              label: "已发布",
              value: "open"
            }),
            createVNode(_component_el_option, {
              label: "进行中",
              value: "ongoing"
            }),
            createVNode(_component_el_option, {
              label: "已结束",
              value: "ended"
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_15, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "tz-legend-title" }, "参考率色档", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(tierLegend), (t) => {
          return (openBlock(), createElementBlock("button", {
            key: 'lg-' + t.key,
            class: normalizeClass(["tz-legend-item", 'is-' + t.key]),
            title: t.label,
            onMouseenter: $event => (hoverTier.value = t.key),
            onMouseleave: _cache[2] || (_cache[2] = $event => (hoverTier.value = '')),
            onFocus: $event => (hoverTier.value = t.key),
            onBlur: _cache[3] || (_cache[3] = $event => (hoverTier.value = ''))
          }, [
            _cache[17] || (_cache[17] = createElementVNode("i", { class: "tz-legend-dot" }, null, -1)),
            createTextVNode(toDisplayString(t.label), 1)
          ], 42, _hoisted_16))
        }), 128))
      ]),
      (notice.value)
        ? (openBlock(), createElementBlock("p", {
            key: 0,
            class: normalizeClass(["tz-notice", 'is-' + noticeTone.value]),
            role: "status"
          }, toDisplayString(notice.value), 3))
        : createCommentVNode("", true)
    ]),
    createElementVNode("main", _hoisted_17, [
      createElementVNode("section", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "tz-canvas-title" }, "厂区 / 单位参考率拓扑", -1)),
          createElementVNode("span", _hoisted_20, toDisplayString(laidOut.value.length) + " 个单位 · 节点大小＝计划数", 1)
        ]),
        createElementVNode("div", {
          ref_key: "canvasRef",
          ref: canvasRef,
          class: "tz-canvas"
        }, [
          (stateTopo.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'skt-' + n,
                    class: "tz-skeleton-card"
                  })
                }), 64))
              ]))
            : (stateTopo.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  _cache[20] || (_cache[20] = createElementVNode("span", { class: "tz-error-icon" }, "!", -1)),
                  _cache[21] || (_cache[21] = createElementVNode("p", { class: "tz-error-title" }, "拓扑没有取到", -1)),
                  createElementVNode("p", _hoisted_23, toDisplayString(errorTopo.value || '可重试拓扑，侧栏内容保留'), 1),
                  createElementVNode("button", {
                    class: "tz-btn tz-btn--ghost",
                    onClick: _cache[4] || (_cache[4] = $event => (reloadAll()))
                  }, "重试")
                ]))
              : (stateTopo.value === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[22] || (_cache[22] = createElementVNode("span", { class: "tz-empty-icon" }, "◇", -1)),
                    _cache[23] || (_cache[23] = createElementVNode("p", { class: "tz-empty-title" }, "该计划状态下没有有计划单位", -1)),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "tz-empty-sub" }, "换一个计划状态，或清除筛选看全部计划。", -1)),
                    createElementVNode("button", {
                      class: "tz-btn tz-btn--primary",
                      onClick: _cache[5] || (_cache[5] = $event => (clearFilter()))
                    }, "清除筛选")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    (openBlock(), createElementBlock("svg", _hoisted_25, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(edges.value, (e) => {
                        return (openBlock(), createElementBlock("path", {
                          key: e.key,
                          d: e.d,
                          class: normalizeClass(["tz-edge", { 'is-on': e.on, 'is-dim': e.dim }])
                        }, null, 10, _hoisted_26))
                      }), 128))
                    ])),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(laidOut.value, (n) => {
                      return (openBlock(), createElementBlock("button", {
                        id: 'tz-node-' + n.dept_id,
                        key: 'node-' + n.dept_id,
                        class: normalizeClass(["tz-node", ['tz-node--' + n.tier, { 'is-on': n.dept_id === selDept.value, 'is-dim': hoverTier.value && hoverTier.value !== n.tier }]]),
                        style: normalizeStyle({ left: n.x + '%', top: n.y + '%' }),
                        "aria-pressed": n.dept_id === selDept.value,
                        title: n.tip,
                        onClick: $event => (selectNode(n)),
                        onKeydown: $event => (onNodeKey($event, n))
                      }, [
                        createElementVNode("span", _hoisted_28, toDisplayString(n.plan_cnt) + " 个计划", 1),
                        createElementVNode("span", _hoisted_29, toDisplayString(n.dept_name), 1),
                        createElementVNode("span", _hoisted_30, [
                          createTextVNode(toDisplayString(n.rateText), 1),
                          createElementVNode("em", _hoisted_31, "应 " + toDisplayString(n.signup_cnt) + " / 实 " + toDisplayString(n.exam_cnt), 1)
                        ])
                      ], 46, _hoisted_27))
                    }), 128)),
                    (lowest.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_32, [
                          _cache[25] || (_cache[25] = createElementVNode("span", { class: "tz-lowest-tag" }, "参考率最低", -1)),
                          createElementVNode("strong", _hoisted_33, toDisplayString(lowest.value.dept_name), 1),
                          createElementVNode("span", _hoisted_34, toDisplayString(lowest.value.rateText), 1),
                          createElementVNode("button", {
                            class: "tz-btn tz-btn--mini",
                            title: gapText.value,
                            onClick: _cache[6] || (_cache[6] = $event => (locateLowest()))
                          }, "定位", 8, _hoisted_35)
                        ]))
                      : createCommentVNode("", true)
                  ], 64))
        ], 512)
      ]),
      createElementVNode("aside", _hoisted_36, [
        (stateLedger.value === 'loading' && !selectedNode.value)
          ? (openBlock(), createElementBlock("div", _hoisted_37, [
              (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                return createElementVNode("span", {
                  key: 'sks-' + n,
                  class: "tz-skeleton-row"
                })
              }), 64))
            ]))
          : (!selectedNode.value)
            ? (openBlock(), createElementBlock("div", _hoisted_38, [...(_cache[26] || (_cache[26] = [
                createElementVNode("p", { class: "tz-empty-title" }, "点左侧任一单位", -1),
                createElementVNode("p", { class: "tz-empty-sub" }, "选中后这里显示该单位的应考、实考、缺考与计划台账。", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("div", _hoisted_39, [
                  createElementVNode("div", _hoisted_40, [
                    createElementVNode("span", _hoisted_41, toDisplayString(selectedNode.value.dept_name), 1),
                    createElementVNode("span", {
                      class: "tz-side-path",
                      title: selectedNode.value.path_name
                    }, toDisplayString(selectedNode.value.path_name), 9, _hoisted_42)
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["tz-side-badge", 'is-' + selectedNode.value.tier])
                  }, [
                    createElementVNode("strong", null, toDisplayString(selectedNode.value.rateText), 1),
                    _cache[27] || (_cache[27] = createElementVNode("span", null, "参考率", -1))
                  ], 2)
                ]),
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("div", _hoisted_44, [
                    _cache[28] || (_cache[28] = createElementVNode("span", { class: "tz-num-label" }, "应考", -1)),
                    createElementVNode("strong", _hoisted_45, toDisplayString(selectedNode.value.signup_cnt), 1)
                  ]),
                  createElementVNode("div", _hoisted_46, [
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "tz-num-label" }, "实考", -1)),
                    createElementVNode("strong", _hoisted_47, toDisplayString(selectedNode.value.exam_cnt), 1)
                  ]),
                  createElementVNode("button", {
                    class: normalizeClass(["tz-num tz-num-btn", { 'is-disabled': selectedNode.value.absent_cnt <= 0 }]),
                    disabled: selectedNode.value.absent_cnt <= 0,
                    title: selectedNode.value.absent_cnt > 0 ? '点开看本单位缺考名单' : '本单位无缺考人员',
                    onClick: _cache[7] || (_cache[7] = $event => (openAbsent(null)))
                  }, [
                    _cache[30] || (_cache[30] = createElementVNode("span", { class: "tz-num-label" }, "缺考", -1)),
                    createElementVNode("strong", _hoisted_49, toDisplayString(selectedNode.value.absent_cnt), 1)
                  ], 10, _hoisted_48),
                  createElementVNode("button", {
                    class: "tz-btn tz-btn--ghost tz-side-all",
                    onClick: _cache[8] || (_cache[8] = $event => (openAbsent(null)))
                  }, "看本单位缺考名单")
                ]),
                createElementVNode("div", _hoisted_50, [
                  createElementVNode("div", _hoisted_51, [
                    _cache[31] || (_cache[31] = createElementVNode("span", { class: "tz-ledger-title" }, "单位计划台账", -1)),
                    (stateLedger.value === 'loading')
                      ? (openBlock(), createElementBlock("span", _hoisted_52, "加载中…"))
                      : (openBlock(), createElementBlock("span", _hoisted_53, "共 " + toDisplayString(ledger.value.length) + " 个计划", 1))
                  ]),
                  (stateLedger.value === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_54, [
                        _cache[32] || (_cache[32] = createElementVNode("span", { class: "tz-error-icon" }, "!", -1)),
                        _cache[33] || (_cache[33] = createElementVNode("p", { class: "tz-error-title" }, "台账没有取到", -1)),
                        createElementVNode("p", _hoisted_55, toDisplayString(errorLedger.value || '可重试台账，拓扑与页头保留'), 1),
                        createElementVNode("button", {
                          class: "tz-btn tz-btn--ghost",
                          onClick: _cache[9] || (_cache[9] = $event => (loadLedger()))
                        }, "重试")
                      ]))
                    : (stateLedger.value === 'empty')
                      ? (openBlock(), createElementBlock("div", _hoisted_56, [...(_cache[34] || (_cache[34] = [
                          createElementVNode("span", { class: "tz-empty-icon" }, "◇", -1),
                          createElementVNode("p", { class: "tz-empty-title" }, "该单位在该计划状态下没有计划", -1),
                          createElementVNode("p", { class: "tz-empty-sub" }, "换计划状态或改选其它单位。", -1)
                        ]))]))
                      : (openBlock(), createElementBlock("div", _hoisted_57, [
                          createElementVNode("table", _hoisted_58, [
                            _cache[36] || (_cache[36] = createElementVNode("colgroup", null, [
                              createElementVNode("col", { style: {"width":"32%"} }),
                              createElementVNode("col", { style: {"width":"12%"} }),
                              createElementVNode("col", { style: {"width":"10%"} }),
                              createElementVNode("col", { style: {"width":"10%"} }),
                              createElementVNode("col", { style: {"width":"10%"} }),
                              createElementVNode("col", { style: {"width":"14%"} }),
                              createElementVNode("col", { style: {"width":"12%"} })
                            ], -1)),
                            _cache[37] || (_cache[37] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", null, "计划"),
                                createElementVNode("th", null, "工种"),
                                createElementVNode("th", { class: "is-num" }, "应考"),
                                createElementVNode("th", { class: "is-num" }, "实考"),
                                createElementVNode("th", { class: "is-num" }, "缺考"),
                                createElementVNode("th", { class: "is-num" }, "参考率"),
                                createElementVNode("th", { class: "is-num" }, "合格率")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(pagedLedger.value, (row) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: 'pl-' + row.plan_id,
                                  class: normalizeClass(["tz-row", { 'is-idle': row.not_started === 1 }])
                                }, [
                                  createElementVNode("td", {
                                    class: "tz-td-code",
                                    title: row.plan_no + ' · ' + row.plan_title + ' · ' + row.plan_state
                                  }, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["tz-dot", 'is-' + row.stateTone]),
                                      title: '计划状态：' + row.plan_state
                                    }, null, 10, _hoisted_60),
                                    createTextVNode(toDisplayString(row.plan_no), 1)
                                  ], 8, _hoisted_59),
                                  createElementVNode("td", {
                                    title: row.work_type
                                  }, toDisplayString(row.work_type), 9, _hoisted_61),
                                  createElementVNode("td", _hoisted_62, toDisplayString(row.signup_cnt), 1),
                                  createElementVNode("td", _hoisted_63, toDisplayString(row.exam_cnt), 1),
                                  createElementVNode("td", _hoisted_64, [
                                    (row.absent_cnt > 0)
                                      ? (openBlock(), createElementBlock("button", {
                                          key: 0,
                                          class: "tz-link",
                                          title: '缺考 ' + row.absent_cnt + ' 人，点开名单',
                                          onClick: $event => (openAbsent(row))
                                        }, toDisplayString(row.absent_cnt), 9, _hoisted_65))
                                      : (openBlock(), createElementBlock("span", _hoisted_66, "0"))
                                  ]),
                                  createElementVNode("td", {
                                    class: normalizeClass(["is-num", 'tz-rate--' + row.tier]),
                                    title: row.not_started === 1 ? '该计划尚无场次开考' : '实考 ÷ 应考'
                                  }, toDisplayString(row.rateText), 11, _hoisted_67),
                                  _cache[35] || (_cache[35] = createElementVNode("td", {
                                    class: "is-num tz-pass",
                                    title: "无成绩数据源（答卷/成绩表未建模）"
                                  }, "—", -1))
                                ], 2))
                              }), 128))
                            ])
                          ])
                        ])),
                  (stateLedger.value === 'ok')
                    ? (openBlock(), createElementBlock("div", _hoisted_68, [
                        createElementVNode("span", { class: "tz-pager-tip" }, "每页 " + toDisplayString(PAGE_SIZE) + " 条 · 按参考率升序"),
                        createVNode(_component_el_pagination, {
                          small: "",
                          background: "",
                          layout: "prev, pager, next",
                          total: ledger.value.length,
                          "page-size": PAGE_SIZE,
                          "current-page": page.value,
                          onCurrentChange: onPageChange
                        }, null, 8, ["total", "current-page"])
                      ]))
                    : createCommentVNode("", true)
                ])
              ], 64))
      ])
    ]),
    createElementVNode("footer", _hoisted_69, [
      _cache[38] || (_cache[38] = createElementVNode("p", { class: "tz-rule" }, " 口径：应考＝报名行数（行即人）；实考＝报名已通过且所属场次已开考；缺考＝应考－实考；参考率＝实考÷应考。 ", -1)),
      createElementVNode("button", {
        class: "tz-rule-toggle",
        onClick: _cache[10] || (_cache[10] = $event => (showRule.value = !showRule.value))
      }, toDisplayString(showRule.value ? '收起口径说明' : '口径说明'), 1),
      (showRule.value)
        ? (openBlock(), createElementBlock("p", _hoisted_70, " 本页零写库、只读 M10 计划 / M11 场次 / M12 报名（+关系表与字典）。平台无答卷与成绩表，实考按「审核通过＋场次已开考」推定， 合格率无数据源故显示「—」；名单无姓名与证件列，按报名编号与班组定位，不可辨人。 "))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((drawerOpen).value = $event)),
      class: "tz-dialog",
      width: "90%",
      top: "5vh",
      title: drawerTitle.value,
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "tz-btn tz-btn--ghost",
          onClick: _cache[12] || (_cache[12] = $event => (drawerOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_71, [
          createElementVNode("p", _hoisted_72, " 只读名单 · 条数 " + toDisplayString(absentRows.value.length) + " 条 ＝ " + toDisplayString(scopeLabel.value) + "缺考 " + toDisplayString(absentTotal.value) + " 人。 平台无证件列与姓名列，本名单按报名编号、班组与计划定位，不可辨人。 ", 1),
          (stateAbsent.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_73, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: 'ska-' + n,
                    class: "tz-skeleton-row"
                  })
                }), 64))
              ]))
            : (stateAbsent.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_74, [
                  _cache[39] || (_cache[39] = createElementVNode("span", { class: "tz-error-icon" }, "!", -1)),
                  _cache[40] || (_cache[40] = createElementVNode("p", { class: "tz-error-title" }, "名单没有取到", -1)),
                  createElementVNode("p", _hoisted_75, toDisplayString(errorAbsent.value || '可重试本名单，不影响台账数据'), 1),
                  createElementVNode("button", {
                    class: "tz-btn tz-btn--ghost",
                    onClick: _cache[11] || (_cache[11] = $event => (loadAbsent()))
                  }, "重试")
                ]))
              : (!absentRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_76, [...(_cache[41] || (_cache[41] = [
                    createElementVNode("span", { class: "tz-empty-icon" }, "◇", -1),
                    createElementVNode("p", { class: "tz-empty-title" }, "该范围没有缺考人员", -1),
                    createElementVNode("p", { class: "tz-empty-sub" }, "该范围全部报名已通过且场次已开考。", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("table", _hoisted_77, [
                      _cache[42] || (_cache[42] = createElementVNode("colgroup", null, [
                        createElementVNode("col", { style: {"width":"12%"} }),
                        createElementVNode("col", { style: {"width":"26%"} }),
                        createElementVNode("col", { style: {"width":"6%"} }),
                        createElementVNode("col", { style: {"width":"7%"} }),
                        createElementVNode("col", { style: {"width":"9%"} }),
                        createElementVNode("col", { style: {"width":"20%"} }),
                        createElementVNode("col", { style: {"width":"12%"} }),
                        createElementVNode("col", { style: {"width":"8%"} })
                      ], -1)),
                      _cache[43] || (_cache[43] = createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", null, "报名编号"),
                          createElementVNode("th", null, "报名标题"),
                          createElementVNode("th", null, "班组"),
                          createElementVNode("th", null, "工种"),
                          createElementVNode("th", null, "报名状态"),
                          createElementVNode("th", null, "场次"),
                          createElementVNode("th", null, "开考时间"),
                          createElementVNode("th", null, "考场")
                        ])
                      ], -1)),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(pagedAbsent.value, (a, i) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: 'ab-' + a.apply_no + '-' + i
                          }, [
                            createElementVNode("td", _hoisted_78, toDisplayString(a.apply_no), 1),
                            createElementVNode("td", {
                              class: "tz-td-title",
                              title: a.apply_title
                            }, toDisplayString(a.apply_title), 9, _hoisted_79),
                            createElementVNode("td", null, toDisplayString(a.team_name), 1),
                            createElementVNode("td", null, toDisplayString(a.work_type), 1),
                            createElementVNode("td", null, [
                              createElementVNode("span", {
                                class: normalizeClass(["tz-state-tag", 'is-' + a.stateTone])
                              }, toDisplayString(a.state_name), 3)
                            ]),
                            createElementVNode("td", {
                              class: "tz-td-title",
                              title: a.session_name
                            }, toDisplayString(a.session_name || '未排场次'), 9, _hoisted_80),
                            createElementVNode("td", null, toDisplayString(fmtDate(a.start_time)), 1),
                            createElementVNode("td", null, toDisplayString(a.room_name || '—'), 1)
                          ]))
                        }), 128))
                      ])
                    ]),
                    createElementVNode("div", _hoisted_81, [
                      createElementVNode("span", { class: "tz-pager-tip" }, "每页 " + toDisplayString(ABSENT_PAGE) + " 条"),
                      createVNode(_component_el_pagination, {
                        small: "",
                        background: "",
                        layout: "prev, pager, next",
                        total: absentRows.value.length,
                        "page-size": ABSENT_PAGE,
                        "current-page": drawerPage.value,
                        onCurrentChange: onDrawerPage
                      }, null, 8, ["total", "current-page"])
                    ])
                  ], 64))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b70ed326"]]);

export { Page, Page as default };
