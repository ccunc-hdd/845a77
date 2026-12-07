const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createCommentVNode, withDirectives, withKeys, vModelText, normalizeStyle, createVNode, unref, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "fxg-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "fxg-head" };
const _hoisted_3 = {
  class: "fxg-kpis",
  role: "group",
  "aria-label": "本期考试分析基本面"
};
const _hoisted_4 = ["title", "onClick"];
const _hoisted_5 = {
  class: "fxg-kpi-ico",
  "aria-hidden": "true"
};
const _hoisted_6 = { class: "fxg-kpi-num" };
const _hoisted_7 = { class: "fxg-kpi-label" };
const _hoisted_8 = { class: "fxg-head-side" };
const _hoisted_9 = {
  class: "fxg-stamp-time",
  title: "指标刷新时刻"
};
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "fxg-band-line" };
const _hoisted_12 = { class: "fxg-band-more" };
const _hoisted_13 = {
  key: 0,
  class: "fxg-band-notes"
};
const _hoisted_14 = { class: "fxg-desk" };
const _hoisted_15 = {
  class: "fxg-pane fxg-pane-queue",
  "aria-label": "第1栏 待审批次队列"
};
const _hoisted_16 = { class: "fxg-pane-head" };
const _hoisted_17 = { class: "fxg-pane-title" };
const _hoisted_18 = { class: "fxg-search" };
const _hoisted_19 = {
  class: "fxg-groups",
  role: "group",
  "aria-label": "按状态分组"
};
const _hoisted_20 = ["aria-pressed", "onClick"];
const _hoisted_21 = {
  key: 0,
  class: "fxg-chipbar"
};
const _hoisted_22 = { class: "fxg-chip" };
const _hoisted_23 = {
  key: 0,
  class: "fxg-skeleton",
  "aria-label": "加载中"
};
const _hoisted_24 = {
  key: 1,
  class: "fxg-state is-error",
  role: "alert"
};
const _hoisted_25 = {
  key: 2,
  class: "fxg-state"
};
const _hoisted_26 = ["aria-selected", "onClick"];
const _hoisted_27 = { class: "fxg-batch-top" };
const _hoisted_28 = { class: "fxg-batch-no" };
const _hoisted_29 = ["title"];
const _hoisted_30 = { class: "fxg-batch-meta" };
const _hoisted_31 = { class: "fxg-batch-bar" };
const _hoisted_32 = {
  key: 1,
  class: "fxg-pane-foot"
};
const _hoisted_33 = {
  class: "fxg-pane fxg-pane-mid",
  "aria-label": "第2栏 指标与下钻"
};
const _hoisted_34 = { class: "fxg-pane-body" };
const _hoisted_35 = {
  class: "fxg-card fxg-brief",
  "aria-label": "批次概要"
};
const _hoisted_36 = {
  key: 0,
  class: "fxg-skeleton is-tight"
};
const _hoisted_37 = {
  key: 1,
  class: "fxg-state is-error",
  role: "alert"
};
const _hoisted_38 = {
  key: 2,
  class: "fxg-state"
};
const _hoisted_39 = {
  key: 0,
  class: "fxg-notice",
  role: "status"
};
const _hoisted_40 = { class: "fxg-brief-head" };
const _hoisted_41 = ["title"];
const _hoisted_42 = { class: "fxg-brief-side" };
const _hoisted_43 = { class: "fxg-dl" };
const _hoisted_44 = { class: "is-key" };
const _hoisted_45 = { class: "fxg-gap-cell" };
const _hoisted_46 = { class: "fxg-gap-cell" };
const _hoisted_47 = { class: "fxg-gap-cell" };
const _hoisted_48 = ["title"];
const _hoisted_49 = { class: "fxg-gap-note" };
const _hoisted_50 = { class: "fxg-split" };
const _hoisted_51 = {
  class: "fxg-tree",
  "aria-label": "工种树"
};
const _hoisted_52 = { class: "fxg-block-head" };
const _hoisted_53 = {
  key: 0,
  class: "fxg-skeleton is-tight"
};
const _hoisted_54 = {
  key: 1,
  class: "fxg-state is-error",
  role: "alert"
};
const _hoisted_55 = ["aria-pressed"];
const _hoisted_56 = { class: "fxg-tree-num" };
const _hoisted_57 = ["aria-pressed", "onClick"];
const _hoisted_58 = { class: "fxg-tree-label" };
const _hoisted_59 = { class: "fxg-tree-num" };
const _hoisted_60 = {
  class: "fxg-rank",
  "aria-label": "单位合格率排名"
};
const _hoisted_61 = { class: "fxg-block-head" };
const _hoisted_62 = {
  key: 0,
  class: "fxg-skeleton is-tight"
};
const _hoisted_63 = {
  key: 1,
  class: "fxg-state is-error",
  role: "alert"
};
const _hoisted_64 = {
  key: 2,
  class: "fxg-state"
};
const _hoisted_65 = ["aria-pressed", "onClick"];
const _hoisted_66 = { class: "fxg-bar-rank" };
const _hoisted_67 = ["title"];
const _hoisted_68 = { class: "fxg-bar-track" };
const _hoisted_69 = { class: "fxg-bar-val" };
const _hoisted_70 = {
  key: 0,
  class: "fxg-card fxg-drill",
  "aria-label": "单位下钻"
};
const _hoisted_71 = { class: "fxg-drill-head" };
const _hoisted_72 = { class: "fxg-drill-side" };
const _hoisted_73 = ["title"];
const _hoisted_74 = {
  key: 0,
  class: "fxg-skeleton is-tight"
};
const _hoisted_75 = {
  key: 1,
  class: "fxg-state is-error",
  role: "alert"
};
const _hoisted_76 = {
  key: 2,
  class: "fxg-table"
};
const _hoisted_77 = { class: "is-key" };
const _hoisted_78 = {
  class: "fxg-pane fxg-pane-act",
  "aria-label": "第3栏 归档与导出"
};
const _hoisted_79 = { class: "fxg-pane-body" };
const _hoisted_80 = {
  key: 0,
  class: "fxg-state"
};
const _hoisted_81 = {
  class: "fxg-steps",
  "aria-label": "批次状态时间线"
};
const _hoisted_82 = { class: "fxg-step-text" };
const _hoisted_83 = { class: "fxg-act-block" };
const _hoisted_84 = {
  key: 0,
  class: "fxg-hint",
  role: "status"
};
const _hoisted_85 = ["disabled", "title"];
const _hoisted_86 = { class: "fxg-act-block" };
const _hoisted_87 = {
  class: "fxg-scope",
  role: "group",
  "aria-label": "导出范围"
};
const _hoisted_88 = ["aria-pressed", "onClick"];
const _hoisted_89 = { class: "fxg-field" };
const _hoisted_90 = { class: "fxg-count" };
const _hoisted_91 = ["disabled", "title"];
const _hoisted_92 = {
  key: 0,
  class: "fxg-hint",
  role: "status"
};
const _hoisted_93 = { class: "fxg-dlg-body" };
const _hoisted_94 = { class: "fxg-dlg-dl" };
const _hoisted_95 = ["disabled"];
const _hoisted_96 = ["disabled"];
const _hoisted_97 = { class: "fxg-dlg-body" };
const _hoisted_98 = { class: "fxg-dlg-dl" };
const _hoisted_99 = ["disabled"];
const _hoisted_100 = ["disabled"];
const _hoisted_101 = { class: "fxg-form-body" };
const TABLE = 'lc_chengji_fenxi_safe_exam';
const TABLE_PAPER = 'lc_shijuan_safe_exam';
const PAGE_SIZE = 20;
const STATE_ARCHIVED = '已归档';
const STATE_GENERATED = '已生成';
const SYNC_HINT = 'M19 单位应考合计与 M21 参考情况快照差额 > 1 人，口径待统一（治理在分析口径配置台）';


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
  metrics: 'fenxi_gzt_metrics',
  queue: 'fenxi_gzt_queue',
  brief: 'fenxi_gzt_snapshot',
  tree: 'fenxi_gzt_worktype_tree',
  rank: 'fenxi_gzt_dept_rank',
  drill: 'fenxi_gzt_dept_snapshot',
  exportRows: 'fenxi_gzt_export_rows'
};
const GROUPS = [
  { key: '待审', label: '待审' },
  { key: '已归档', label: '已归档' },
  { key: '生成中', label: '生成中' },
  { key: '', label: '全部' }
];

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
  if (d && typeof d.total === 'number') return d.total
  if (d && d.data && typeof d.data.total === 'number') return d.data.total
  return rowsOf(res).length
};
const firstOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d[0] || null
  if (d && Array.isArray(d.rows)) return d.rows[0] || null
  return d && typeof d === 'object' ? d : null
};
const errText = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const num = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v));
const barPercent = (v) => Math.max(2, Math.min(100, num(v))) + '%';
const dateTime = (v) => (v ? String(v).replace('T', ' ').slice(0, 16) : '—');
const shortTime = (v) => (v ? String(v).replace('T', ' ').slice(11, 19) : '—');
const toneOf = (name) => {
  if (name === STATE_ARCHIVED) return 'ok'
  if (name === STATE_GENERATED) return 'info'
  if (name === '生成中') return 'warn'
  return 'muted'
};

/* ---------- 页头指标与分组角标 ---------- */
const metrics = reactive({
  pending_cnt: 0,
  archived_cnt: 0,
  generating_cnt: 0,
  base_cnt: 0,
  all_cnt: 0,
  exam_total: 0,
  pass_total: 0,
  pass_rate: '—',
  attend_rate: '—',
  avg_score: '—',
  server_now: ''
});
const booting = ref(false);
const bandOpen = ref(false);

const kpiCards = computed(() => [
  {
    key: 'pending',
    label: '待审批次',
    value: metrics.base_cnt ? metrics.pending_cnt : '—',
    glyph: '审',
    tone: 'info',
    hint: '已生成状态的批次条数，点数字把左栏切到待审组'
  },
  {
    key: 'exam',
    label: '参考人数',
    value: metrics.exam_total || '—',
    glyph: '人',
    tone: 'plain',
    hint: '已生成＋已归档批次的参考人数合计'
  },
  {
    key: 'pass',
    label: '合格率',
    value: metrics.pass_rate === '—' ? '—' : metrics.pass_rate + '%',
    glyph: '率',
    tone: 'ok',
    hint: 'Σ合格人数 / Σ参考人数，非单条合格率均值'
  },
  {
    key: 'attend',
    label: '参考率',
    value: metrics.attend_rate === '—' ? '—' : metrics.attend_rate + '%',
    glyph: '考',
    tone: 'warn',
    hint: '按参考人数加权的参考率'
  }
]);

function hitKpi(card) {
  if (card.key === 'pending') {
    switchGroup('待审');
    return
  }
  bandOpen.value = true;
  ElMessage.info(card.hint);
}

/* ---------- 第1栏 批次队列 ---------- */
const queue = reactive({
  group: '待审',
  keyword: '',
  page: 1,
  perPage: PAGE_SIZE,
  total: 0,
  rows: [],
  state: 'loading',
  err: '',
  activeId: ''
});
let queueSeq = 0;

const groupTabs = computed(() =>
  GROUPS.map((g) => ({
    ...g,
    count: g.key === '待审'
      ? num(metrics.pending_cnt)
      : g.key === '已归档'
        ? num(metrics.archived_cnt)
        : g.key === '生成中'
          ? num(metrics.generating_cnt)
          : num(metrics.all_cnt)
  }))
);

async function loadQueue(page) {
  const seq = ++queueSeq;
  queue.page = page || 1;
  queue.state = 'loading';
  queue.err = '';
  try {
    const res = await callService(SVC.queue, {
      pGroup: queue.group,
      pKeyword: queue.keyword,
      page: queue.page,
      perPage: queue.perPage
    });
    if (seq !== queueSeq) return
    const rows = rowsOf(res);
    queue.rows = rows;
    queue.total = totalOf(res);
    if (!rows.length) {
      queue.activeId = '';
      resetDownstream();
      queue.state = 'ready';
      return
    }
    const keep = rows.find((r) => r.id === queue.activeId);
    queue.state = 'ready';
    loadExportRows();
    await selectRow(keep || rows[0], true);
  } catch (err) {
    if (seq !== queueSeq) return
    queue.state = 'error';
    queue.err = errText(err);
  }
}

function reloadQueue(page) {
  return loadQueue(page || queue.page || 1)
}

function switchGroup(key) {
  if (queue.group === key) return
  queue.group = key;
  queue.page = 1;
  queue.activeId = '';
  resetDownstream();
  loadQueue(1);
}

function clearKeyword() {
  queue.keyword = '';
  loadQueue(1);
}

function resetDownstream() {
  brief.row = null;
  brief.state = 'ready';
  pickedDept.value = null;
  drill.rows = [];
  drill.state = 'ready';
}

function selectRow(row, silent) {
  if (!row) return
  if (queue.activeId !== row.id) archivedNotice.value = '';
  queue.activeId = row.id;
  return loadBrief(row.id, silent)
}

function onQueueKey(ev) {
  const keys = ['ArrowDown', 'ArrowUp'];
  if (!keys.includes(ev.key) || !queue.rows.length) return
  ev.preventDefault();
  const idx = queue.rows.findIndex((r) => r.id === queue.activeId);
  const next = ev.key === 'ArrowDown' ? Math.min(queue.rows.length - 1, idx + 1) : Math.max(0, idx - 1);
  const target = queue.rows[next];
  if (!target || target.id === queue.activeId) return
  selectRow(target);
  const el = ev.currentTarget && ev.currentTarget.querySelector('.fxg-batch.is-active');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}

/* ---------- 第2栏 批次概要 ---------- */
const brief = reactive({ row: null, state: 'ready', err: '' });
const archivedNotice = ref('');
let briefSeq = 0;

async function loadBrief(id, silent) {
  if (!id) return
  const seq = ++briefSeq;
  if (!silent) brief.state = 'loading';
  brief.err = '';
  try {
    const res = await callService(SVC.brief, { pId: id });
    if (seq !== briefSeq) return
    brief.row = firstOf(res);
    brief.state = 'ready';
  } catch (err) {
    if (seq !== briefSeq) return
    brief.state = 'error';
    brief.err = errText(err);
  }
}

const gapValue = computed(() => {
  const row = brief.row;
  if (!row || row.gap === null || row.gap === undefined) return null
  return num(row.gap)
});
const syncHint = SYNC_HINT;

/* ---------- 第2栏 工种树 ---------- */
const tree = ref([]);
const treeState = ref('loading');
const treeErr = ref('');
const workType = ref('');

async function loadTree() {
  treeState.value = 'loading';
  treeErr.value = '';
  try {
    const res = await callService(SVC.tree, {});
    tree.value = rowsOf(res);
    treeState.value = 'ready';
  } catch (err) {
    treeState.value = 'error';
    treeErr.value = errText(err);
  }
}

const treeTotal = computed(() => {
  const acc = tree.value.reduce(
    (out, node) => {
      out.exam_count += num(node.exam_count);
      out.pass_count += num(node.pass_count);
      return out
    },
    { exam_count: 0, pass_count: 0 }
  );
  const rate = acc.exam_count ? ((acc.pass_count / acc.exam_count) * 100).toFixed(2) : '—';
  return { exam_count: acc.exam_count, pass_rate: rate }
});

/* ---------- 第2栏 单位排名 ---------- */
const rank = reactive({ rows: [], state: 'loading', err: '' });
let rankSeq = 0;

const rankLabel = computed(() => {
  if (!workType.value) return '全部工种'
  const node = tree.value.find((n) => n.work_type_id === workType.value);
  return node ? node.work_type : '全部工种'
});

async function loadRank() {
  const seq = ++rankSeq;
  rank.state = 'loading';
  rank.err = '';
  try {
    const res = await callService(SVC.rank, { pWorkType: workType.value });
    if (seq !== rankSeq) return
    rank.rows = rowsOf(res);
    rank.state = 'ready';
  } catch (err) {
    if (seq !== rankSeq) return
    rank.state = 'error';
    rank.err = errText(err);
  }
}

function pickWorkType(id) {
  if (workType.value === id) return
  workType.value = id;
  pickedDept.value = null;
  drill.rows = [];
  loadRank();
}

/* ---------- 第2栏 单位下钻 ---------- */
const pickedDept = ref(null);
const drill = reactive({ rows: [], state: 'ready', err: '' });
let drillSeq = 0;

function pickDept(item) {
  if (pickedDept.value && pickedDept.value.dept_id === item.dept_id) {
    closeDrill();
    return
  }
  pickedDept.value = item;
  loadDrill(item.dept_id);
}

async function loadDrill(deptId) {
  const seq = ++drillSeq;
  drill.state = 'loading';
  drill.err = '';
  try {
    const res = await callService(SVC.drill, { pDeptId: String(deptId) });
    if (seq !== drillSeq) return
    drill.rows = rowsOf(res);
    drill.state = 'ready';
  } catch (err) {
    if (seq !== drillSeq) return
    drill.state = 'error';
    drill.err = errText(err);
  }
}

function closeDrill() {
  pickedDept.value = null;
  drill.rows = [];
  drill.state = 'ready';
}

function lockToQueue() {
  if (!pickedDept.value) return
  queue.keyword = pickedDept.value.dept_name;
  loadQueue(1);
  ElMessage.success('左栏已按「' + pickedDept.value.dept_name + '」筛选');
}

/* ---------- 第3栏 归档与导出 ---------- */
const archiving = ref(false);
const archiveDlg = reactive({ open: false });
const exportDlg = reactive({ open: false });
const exporting = ref(false);
const exportHint = ref('');
const exportRows = ref([]);
const exportForm = reactive({ scope: 'filter', note: '' });

const scopeOptions = [
  { key: 'filter', label: '当前筛选（含关键字）' },
  { key: 'group', label: '当前分组（忽略关键字）' }
];

const scopeLabel = computed(() =>
  exportForm.scope === 'filter'
    ? '当前筛选：' + (queue.group || '全部') + (queue.keyword ? ' / 关键字「' + queue.keyword + '」' : '')
    : '当前分组：' + (queue.group || '全部')
);

const stepList = computed(() => {
  const row = brief.row;
  const state = row ? row.state_name : '';
  const done = {
    generated: state === STATE_GENERATED || state === STATE_ARCHIVED,
    archived: state === STATE_ARCHIVED
  };
  return [
    { key: 'generating', label: '生成中', done: state !== '生成中' && !!state, now: state === '生成中', time: state === '生成中' ? '尚无生成时刻' : '已生成' },
    { key: 'generated', label: '已生成（待审）', done: done.generated, now: state === STATE_GENERATED, time: row ? dateTime(row.gen_time) : '—' },
    { key: 'archived', label: '已归档', done: done.archived, now: state === STATE_ARCHIVED, time: state === STATE_ARCHIVED && row ? dateTime(row.gen_time) : '未归档' }
  ]
});

const canArchive = computed(() => !!brief.row && brief.row.state_name === STATE_GENERATED);
const archiveBlocked = computed(() => {
  if (!brief.row) return ''
  if (brief.row.state_name === STATE_ARCHIVED) return '该批次已归档，重复提交不会重写状态'
  if (brief.row.state_name === '生成中') return '生成中批次不可归档，等生成完成后再审'
  return ''
});
const exportRowsCount = computed(() => exportRows.value.length);

let exportSeq = 0;
let exportKeyDone = '';

async function loadExportRows() {
  const key = queue.group + '|' + (exportForm.scope === 'filter' ? queue.keyword : '');
  if (key === exportKeyDone) return
  const seq = ++exportSeq;
  try {
    const res = await callService(SVC.exportRows, {
      pGroup: queue.group,
      pKeyword: exportForm.scope === 'filter' ? queue.keyword : '',
      pDeptId: '',
      pWorkType: ''
    });
    if (seq !== exportSeq) return
    exportRows.value = rowsOf(res);
    exportKeyDone = key;
    exportHint.value = '';
  } catch (err) {
    if (seq !== exportSeq) return
    exportRows.value = [];
    exportKeyDone = '';
    exportHint.value = '导出数据取数失败：' + errText(err);
  }
}

function openArchive() {
  if (!canArchive.value) {
    ElMessage.warning(archiveBlocked.value || '当前状态不可归档');
    return
  }
  archiveDlg.open = true;
}

async function fetchRow(id) {
  const res = await request({ url: '/lowCode/data/' + TABLE + '/' + id, method: 'get' });
  return payloadOf(res) || {}
}

function buildBody(src, extra) {
  const body = {
    id: src.id,
    title: src.title,
    stat_no: src.stat_no,
    summary: src.summary,
    dept_id: src.dept_id,
    category_id: src.category_id,
    work_type: src.work_type,
    attachment: src.attachment,
    shijuan_id: src.shijuan_id,
    user_id: src.user_id,
    start_date: src.start_date,
    end_date: src.end_date,
    unit_id: src.unit_id,
    exam_count: src.exam_count,
    pass_count: src.pass_count,
    attend_rate: src.attend_rate,
    pass_rate: src.pass_rate,
    avg_score: src.avg_score,
    audit_status: src.audit_status,
    biz_state: src.biz_state,
    gen_time: src.gen_time,
    create_time: src.create_time,
    update_time: src.update_time
  };
  return Object.assign(body, extra || {})
}

function archivedStateId() {
  const row = brief.row;
  return row && row.archived_state_id ? row.archived_state_id : ''
}

async function confirmArchive() {
  const row = brief.row;
  if (!row) return
  if (row.state_name === STATE_ARCHIVED) {
    archiveDlg.open = false;
    ElMessage.warning('已归档，未重复写入');
    return
  }
  if (row.state_name !== STATE_GENERATED) {
    archiveDlg.open = false;
    ElMessage.warning(archiveBlocked.value || '当前状态不可归档');
    return
  }
  archiving.value = true;
  try {
    const src = await fetchRow(row.id);
    if (src.state_name && src.state_name !== STATE_GENERATED) {
      archiveDlg.open = false;
      ElMessage.warning('状态已被他人变更，已重取最新数据');
      await loadBrief(row.id);
      await loadQueue(queue.page);
      return
    }
    const body = buildBody(src, {
      biz_state: archivedStateId(),
      gen_time: metrics.server_now || src.gen_time
    });
    await request({ url: '/lowCode/data/' + TABLE + '/' + row.id, method: 'put', data: body });
    const back = await fetchRow(row.id);
    if (String(back.biz_state) !== String(body.biz_state)) {
      ElMessage.error('归档已提交但回读状态不符，请核对');
      return
    }
    archiveDlg.open = false;
    ElMessage.success('已归档：' + row.stat_no);
    await Promise.all([loadMetrics(), loadQueue(queue.page), loadRank()]);
    if (!brief.row || brief.row.id !== row.id) await loadBrief(row.id);
    archivedNotice.value = '已归档，该批次移入「已归档」组';
  } catch (err) {
    ElMessage.error('归档失败：' + errText(err));
  } finally {
    archiving.value = false;
  }
}

function openExport() {
  if (!exportRowsCount.value) {
    ElMessage.warning('当前筛选无数据，导出已禁用');
    return
  }
  exportDlg.open = true;
}

const STATUS_TEXT = {
  [STATE_GENERATED]: '待审',
  [STATE_ARCHIVED]: '已归档',
  生成中: '生成中'
};

function csvCell(v) {
  const text = v === null || v === undefined ? '' : String(v);
  return '"' + text.replace(/"/g, '""') + '"'
}

function todayText() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate())
}

async function confirmExport() {
  exporting.value = true;
  exportHint.value = '';
  try {
    const rows = exportRows.value;
    if (!rows.length) {
      ElMessage.warning('当前筛选无数据');
      return
    }
    const header = ['单位', '工种', '参考人数', '合格率(%)', '参考率(%)', '缺口', '周期', '状态', '分析编号', '审阅意见'];
    const lines = [header.map(csvCell).join(',')];
    rows.forEach((r) => {
      lines.push(
        [
          r.dept_name,
          r.work_type,
          r.exam_count,
          r.pass_rate,
          r.attend_rate,
          r.gap === null ? '' : r.gap,
          r.period,
          STATUS_TEXT[r.state_name] || r.state_name,
          r.stat_no,
          exportForm.note
        ]
          .map(csvCell)
          .join(',')
      );
    });
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '考试分析_培训计划依据_' + todayText() + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    exportDlg.open = false;
    exportHint.value = '已导出 ' + rows.length + ' 行（审阅意见随文件带走，不写库）';
    ElMessage.success('已导出 ' + rows.length + ' 行');
  } catch (err) {
    ElMessage.error('导出失败：' + errText(err));
  } finally {
    exporting.value = false;
  }
}

/* ---------- 只读模态 ---------- */
const formDlg = reactive({ open: false, title: '', path: '', id: '' });

function openBatchForm() {
  if (!brief.row) return
  formDlg.title = '批次明细（只读）';
  formDlg.path = '/app/' + appId + '/dynamic/' + TABLE + '/form';
  formDlg.id = brief.row.id;
  formDlg.open = true;
}

function openPaperForm() {
  if (!brief.row || !brief.row.shijuan_id) return
  formDlg.title = '试卷只读详情';
  formDlg.path = '/app/' + appId + '/dynamic/' + TABLE_PAPER + '/form';
  formDlg.id = brief.row.shijuan_id;
  formDlg.open = true;
}

/* ---------- 编排 ---------- */
async function loadMetrics() {
  try {
    const res = await callService(SVC.metrics, {});
    const row = firstOf(res);
    if (row) Object.keys(metrics).forEach((k) => { if (row[k] !== undefined) metrics[k] = row[k]; });
  } catch (err) {
    ElMessage.error('指标加载失败：' + errText(err));
  }
}

async function reloadAll() {
  booting.value = true;
  try {
    await loadMetrics();
    await Promise.all([loadQueue(1), loadTree(), loadRank()]);
  } finally {
    booting.value = false;
  }
}

onMounted(async () => {
  await loadMetrics();
  await Promise.all([loadQueue(1), loadTree(), loadRank()]);
});

onBeforeUnmount(() => {
  queueSeq += 1;
  briefSeq += 1;
  rankSeq += 1;
  drillSeq += 1;
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[17] || (_cache[17] = createStaticVNode("<div class=\"fxg-brand\" data-v-97810953><span class=\"fxg-seal\" aria-hidden=\"true\" data-v-97810953>析</span><div class=\"fxg-brand-text\" data-v-97810953><h1 class=\"fxg-title\" data-v-97810953>安全总监考试分析工作台</h1><p class=\"fxg-sub\" data-v-97810953>待审批次 → 单位工种指标与下钻 → 归档与导出 · 工种树联动排名 · 归档幂等</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("button", {
            key: card.key,
            type: "button",
            class: normalizeClass(["fxg-kpi", 'is-' + card.tone]),
            title: card.hint,
            onClick: $event => (hitKpi(card))
          }, [
            createElementVNode("span", _hoisted_5, toDisplayString(card.glyph), 1),
            createElementVNode("b", _hoisted_6, toDisplayString(card.value), 1),
            createElementVNode("span", _hoisted_7, toDisplayString(card.label), 1)
          ], 10, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "更新 " + toDisplayString(shortTime(metrics.server_now)), 1),
        createElementVNode("button", {
          class: "fxg-btn is-line",
          type: "button",
          disabled: booting.value,
          onClick: reloadAll
        }, [
          _cache[16] || (_cache[16] = createElementVNode("span", { "aria-hidden": "true" }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(booting.value ? '刷新中…' : '刷新'), 1)
        ], 8, _hoisted_10)
      ])
    ]),
    createElementVNode("div", {
      class: normalizeClass(["fxg-band", { 'is-open': bandOpen.value }]),
      role: "note"
    }, [
      createElementVNode("button", {
        class: "fxg-band-toggle",
        type: "button",
        onClick: _cache[0] || (_cache[0] = $event => (bandOpen.value = !bandOpen.value))
      }, [
        createElementVNode("span", _hoisted_11, [
          _cache[18] || (_cache[18] = createTextVNode(" 合格率 ", -1)),
          createElementVNode("b", null, toDisplayString(metrics.pass_rate) + "%", 1),
          createTextVNode("（" + toDisplayString(metrics.pass_total) + " / " + toDisplayString(metrics.exam_total) + "，分母＝已生成＋已归档 " + toDisplayString(metrics.base_cnt) + " 条） · 参考率 ", 1),
          createElementVNode("b", null, toDisplayString(metrics.attend_rate) + "%", 1),
          createTextVNode(" 按参考人数加权 · 平均分 " + toDisplayString(metrics.avg_score), 1)
        ]),
        createElementVNode("span", _hoisted_12, toDisplayString(bandOpen.value ? '收起口径' : '看口径说明'), 1)
      ]),
      (bandOpen.value)
        ? (openBlock(), createElementBlock("ul", _hoisted_13, [
            createElementVNode("li", null, "1. 合格率＝Σ合格人数 / Σ参考人数（本页 " + toDisplayString(metrics.pass_total) + " / " + toDisplayString(metrics.exam_total) + " ＝ " + toDisplayString(metrics.pass_rate) + "%），不取单条 `pass_rate` 均值。", 1),
            _cache[19] || (_cache[19] = createElementVNode("li", null, "2. 参考率＝Σ(参考人数 × 单条参考率) / Σ参考人数，避免单位规模差异把均值拉偏。", -1)),
            _cache[20] || (_cache[20] = createElementVNode("li", null, "3. 应考反算＝ROUND(参考人数 ÷ 单条参考率 × 100)，缺口＝应考 − 参考人数；参考率为 0 或空时不给反算值。", -1)),
            _cache[21] || (_cache[21] = createElementVNode("li", null, "4. 口径校验按单位合计比对 M21 参考情况快照，差额 > 1 人标「待同步」，只提示、不阻断归档。", -1))
          ]))
        : createCommentVNode("", true)
    ], 2),
    createElementVNode("main", _hoisted_14, [
      createElementVNode("section", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("h2", _hoisted_17, [
            _cache[22] || (_cache[22] = createTextVNode("待审批次 ", -1)),
            createElementVNode("em", null, toDisplayString(queue.total), 1)
          ]),
          createElementVNode("div", _hoisted_18, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((queue.keyword) = $event)),
              class: "fxg-search-input",
              type: "search",
              placeholder: "搜编号 / 主题 / 单位",
              "aria-label": "按编号、主题或单位搜索批次",
              onKeyup: _cache[2] || (_cache[2] = withKeys($event => (reloadQueue(1)), ["enter"]))
            }, null, 544), [
              [vModelText, queue.keyword]
            ]),
            (queue.keyword)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "fxg-search-clear",
                  type: "button",
                  title: "清除关键字",
                  onClick: clearKeyword
                }, "×"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(groupTabs.value, (tab) => {
            return (openBlock(), createElementBlock("button", {
              key: tab.key,
              type: "button",
              class: normalizeClass(["fxg-group", { 'is-active': queue.group === tab.key }]),
              "aria-pressed": queue.group === tab.key,
              onClick: $event => (switchGroup(tab.key))
            }, [
              createTextVNode(toDisplayString(tab.label), 1),
              createElementVNode("b", null, toDisplayString(tab.count), 1)
            ], 10, _hoisted_20))
          }), 128))
        ]),
        (queue.keyword)
          ? (openBlock(), createElementBlock("div", _hoisted_21, [
              createElementVNode("span", _hoisted_22, "按「" + toDisplayString(queue.keyword) + "」筛选", 1),
              createElementVNode("button", {
                class: "fxg-chip-x",
                type: "button",
                onClick: clearKeyword
              }, "清除")
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", {
          class: "fxg-pane-body",
          role: "listbox",
          "aria-label": "批次卡片",
          onKeydown: onQueueKey
        }, [
          (queue.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "fxg-skeleton-row"
                  })
                }), 64))
              ]))
            : (queue.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  _cache[23] || (_cache[23] = createElementVNode("span", {
                    class: "fxg-state-ico",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(queue.err || '批次队列加载失败'), 1),
                  createElementVNode("button", {
                    class: "fxg-btn is-line",
                    type: "button",
                    onClick: _cache[3] || (_cache[3] = $event => (reloadQueue(queue.page)))
                  }, "重试")
                ]))
              : (!queue.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_25, [
                    _cache[24] || (_cache[24] = createElementVNode("span", {
                      class: "fxg-state-ico",
                      "aria-hidden": "true"
                    }, "∅", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("p", null, "该分组暂无分析批次", -1)),
                    _cache[26] || (_cache[26] = createElementVNode("span", { class: "fxg-state-sub" }, "换关键字或切到「全部」再看看", -1)),
                    createElementVNode("button", {
                      class: "fxg-btn is-line",
                      type: "button",
                      onClick: _cache[4] || (_cache[4] = $event => (switchGroup('')))
                    }, "切到全部")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(queue.rows, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      role: "option",
                      class: normalizeClass(["fxg-batch", { 'is-active': queue.activeId === row.id }]),
                      "aria-selected": queue.activeId === row.id,
                      tabindex: "0",
                      onClick: $event => (selectRow(row))
                    }, [
                      createElementVNode("span", _hoisted_27, [
                        createElementVNode("b", _hoisted_28, toDisplayString(row.stat_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["fxg-tag", 'tone-' + toneOf(row.state_name)])
                        }, toDisplayString(row.state_name), 3)
                      ]),
                      createElementVNode("span", {
                        class: "fxg-batch-title",
                        title: row.title
                      }, toDisplayString(row.title), 9, _hoisted_29),
                      createElementVNode("span", _hoisted_30, [
                        createElementVNode("span", null, toDisplayString(row.dept_name) + " · " + toDisplayString(row.work_type), 1),
                        createElementVNode("span", null, "参考 " + toDisplayString(row.exam_count), 1)
                      ]),
                      createElementVNode("span", _hoisted_31, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: barPercent(row.pass_rate) })
                        }, null, 4),
                        createElementVNode("b", null, toDisplayString(row.pass_rate) + "%", 1),
                        createElementVNode("em", null, toDisplayString(row.period), 1)
                      ])
                    ], 10, _hoisted_26))
                  }), 128))
        ], 32),
        (queue.total > queue.perPage)
          ? (openBlock(), createElementBlock("div", _hoisted_32, [
              createVNode(_component_el_pagination, {
                small: "",
                layout: "prev, pager, next",
                total: queue.total,
                "page-size": queue.perPage,
                "current-page": queue.page,
                onCurrentChange: reloadQueue
              }, null, 8, ["total", "page-size", "current-page"])
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_33, [
        _cache[46] || (_cache[46] = createElementVNode("div", { class: "fxg-pane-head" }, [
          createElementVNode("h2", { class: "fxg-pane-title" }, "指标与下钻"),
          createElementVNode("span", { class: "fxg-pane-note" }, "M19 成绩分析快照 · 只读 M21 单位汇总")
        ], -1)),
        createElementVNode("div", _hoisted_34, [
          createElementVNode("article", _hoisted_35, [
            (brief.state === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_36, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("span", {
                      key: n,
                      class: "fxg-skeleton-row"
                    })
                  }), 64))
                ]))
              : (brief.state === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_37, [
                    _cache[27] || (_cache[27] = createElementVNode("span", {
                      class: "fxg-state-ico",
                      "aria-hidden": "true"
                    }, "!", -1)),
                    createElementVNode("p", null, toDisplayString(brief.err || '批次概要加载失败'), 1),
                    createElementVNode("button", {
                      class: "fxg-btn is-line",
                      type: "button",
                      onClick: _cache[5] || (_cache[5] = $event => (loadBrief(queue.activeId)))
                    }, "重试")
                  ]))
                : (!brief.row)
                  ? (openBlock(), createElementBlock("div", _hoisted_38, [...(_cache[28] || (_cache[28] = [
                      createElementVNode("span", {
                        class: "fxg-state-ico",
                        "aria-hidden": "true"
                      }, "◌", -1),
                      createElementVNode("p", null, "先在左栏选中一条批次", -1),
                      createElementVNode("span", { class: "fxg-state-sub" }, "选中后这里显示周期、人数、合格率与缺口反算", -1)
                    ]))]))
                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      (archivedNotice.value)
                        ? (openBlock(), createElementBlock("p", _hoisted_39, toDisplayString(archivedNotice.value), 1))
                        : createCommentVNode("", true),
                      createElementVNode("header", _hoisted_40, [
                        createElementVNode("div", null, [
                          createElementVNode("h3", {
                            title: brief.row.title
                          }, toDisplayString(brief.row.title), 9, _hoisted_41),
                          createElementVNode("p", null, toDisplayString(brief.row.stat_no) + " · " + toDisplayString(brief.row.dept_name) + " · " + toDisplayString(brief.row.work_type), 1)
                        ]),
                        createElementVNode("div", _hoisted_42, [
                          createElementVNode("span", {
                            class: normalizeClass(["fxg-tag", 'tone-' + toneOf(brief.row.state_name)])
                          }, toDisplayString(brief.row.state_name), 3),
                          createElementVNode("button", {
                            class: "fxg-link",
                            type: "button",
                            onClick: openBatchForm
                          }, "查看批次详情"),
                          (brief.row.shijuan_id)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                class: "fxg-link",
                                type: "button",
                                onClick: openPaperForm
                              }, "看试卷"))
                            : createCommentVNode("", true)
                        ])
                      ]),
                      createElementVNode("dl", _hoisted_43, [
                        createElementVNode("div", null, [
                          _cache[29] || (_cache[29] = createElementVNode("dt", null, "统计周期", -1)),
                          createElementVNode("dd", null, toDisplayString(brief.row.start_date || '—') + " ~ " + toDisplayString(brief.row.end_date || '—'), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[30] || (_cache[30] = createElementVNode("dt", null, "参考人数", -1)),
                          createElementVNode("dd", null, toDisplayString(brief.row.exam_count), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[31] || (_cache[31] = createElementVNode("dt", null, "合格人数", -1)),
                          createElementVNode("dd", null, toDisplayString(brief.row.pass_count), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[32] || (_cache[32] = createElementVNode("dt", null, "快照合格率", -1)),
                          createElementVNode("dd", _hoisted_44, toDisplayString(brief.row.pass_rate) + "%", 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[33] || (_cache[33] = createElementVNode("dt", null, "快照参考率", -1)),
                          createElementVNode("dd", null, toDisplayString(brief.row.attend_rate) + "%", 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[34] || (_cache[34] = createElementVNode("dt", null, "平均分", -1)),
                          createElementVNode("dd", null, toDisplayString(brief.row.avg_score), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[35] || (_cache[35] = createElementVNode("dt", null, "生成时刻", -1)),
                          createElementVNode("dd", null, toDisplayString(dateTime(brief.row.gen_time)), 1)
                        ])
                      ]),
                      createElementVNode("div", {
                        class: normalizeClass(["fxg-gap", { 'is-bad': gapValue.value !== null && gapValue.value < 0 }])
                      }, [
                        createElementVNode("span", _hoisted_45, [
                          _cache[36] || (_cache[36] = createElementVNode("em", null, "应考（反算）", -1)),
                          createElementVNode("b", null, toDisplayString(brief.row.should_calc === null ? '—' : brief.row.should_calc), 1)
                        ]),
                        _cache[39] || (_cache[39] = createElementVNode("span", {
                          class: "fxg-gap-op",
                          "aria-hidden": "true"
                        }, "−", -1)),
                        createElementVNode("span", _hoisted_46, [
                          _cache[37] || (_cache[37] = createElementVNode("em", null, "参考人数", -1)),
                          createElementVNode("b", null, toDisplayString(brief.row.exam_count), 1)
                        ]),
                        _cache[40] || (_cache[40] = createElementVNode("span", {
                          class: "fxg-gap-op",
                          "aria-hidden": "true"
                        }, "=", -1)),
                        createElementVNode("span", _hoisted_47, [
                          _cache[38] || (_cache[38] = createElementVNode("em", null, "缺口", -1)),
                          createElementVNode("b", null, toDisplayString(gapValue.value === null ? '—' : gapValue.value), 1)
                        ]),
                        (brief.row.need_sync === 1 || brief.row.need_sync === '1')
                          ? (openBlock(), createElementBlock("span", {
                              key: 0,
                              class: "fxg-tag tone-sync",
                              title: unref(syncHint)
                            }, "待同步", 8, _hoisted_48))
                          : createCommentVNode("", true),
                        createElementVNode("span", _hoisted_49, toDisplayString(brief.row.should_calc === null ? '参考率为 0 或缺失，无法反算应考' : '缺口为 0 表示应考与实考一致'), 1)
                      ], 2)
                    ], 64))
          ]),
          createElementVNode("div", _hoisted_50, [
            createElementVNode("aside", _hoisted_51, [
              createElementVNode("header", _hoisted_52, [
                _cache[41] || (_cache[41] = createElementVNode("h3", null, "工种", -1)),
                createElementVNode("span", null, toDisplayString(tree.value.length) + " 类", 1)
              ]),
              (treeState.value === 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_53, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                      return createElementVNode("span", {
                        key: n,
                        class: "fxg-skeleton-row"
                      })
                    }), 64))
                  ]))
                : (treeState.value === 'error')
                  ? (openBlock(), createElementBlock("div", _hoisted_54, [
                      createElementVNode("p", null, toDisplayString(treeErr.value || '工种树加载失败'), 1),
                      createElementVNode("button", {
                        class: "fxg-btn is-line",
                        type: "button",
                        onClick: loadTree
                      }, "重试")
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                      createElementVNode("button", {
                        type: "button",
                        class: normalizeClass(["fxg-tree-node", { 'is-active': workType.value === '' }]),
                        "aria-pressed": workType.value === '',
                        onClick: _cache[6] || (_cache[6] = $event => (pickWorkType('')))
                      }, [
                        _cache[42] || (_cache[42] = createElementVNode("span", { class: "fxg-tree-label" }, "全部工种", -1)),
                        createElementVNode("span", _hoisted_56, toDisplayString(treeTotal.value.exam_count) + " 人 / " + toDisplayString(treeTotal.value.pass_rate) + "%", 1)
                      ], 10, _hoisted_55),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(tree.value, (node) => {
                        return (openBlock(), createElementBlock("button", {
                          key: node.work_type_id,
                          type: "button",
                          class: normalizeClass(["fxg-tree-node", { 'is-active': workType.value === node.work_type_id }]),
                          "aria-pressed": workType.value === node.work_type_id,
                          onClick: $event => (pickWorkType(node.work_type_id))
                        }, [
                          createElementVNode("span", _hoisted_58, toDisplayString(node.work_type), 1),
                          createElementVNode("span", _hoisted_59, toDisplayString(node.exam_count) + " 人 / " + toDisplayString(node.pass_rate) + "%", 1)
                        ], 10, _hoisted_57))
                      }), 128))
                    ], 64))
            ]),
            createElementVNode("div", _hoisted_60, [
              createElementVNode("header", _hoisted_61, [
                createElementVNode("h3", null, [
                  _cache[43] || (_cache[43] = createTextVNode("单位合格率 ", -1)),
                  createElementVNode("em", null, toDisplayString(rankLabel.value), 1)
                ]),
                createElementVNode("span", null, toDisplayString(rank.rows.length) + " 家", 1)
              ]),
              (rank.state === 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_62, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                      return createElementVNode("span", {
                        key: n,
                        class: "fxg-skeleton-row"
                      })
                    }), 64))
                  ]))
                : (rank.state === 'error')
                  ? (openBlock(), createElementBlock("div", _hoisted_63, [
                      createElementVNode("p", null, toDisplayString(rank.err || '单位排名加载失败'), 1),
                      createElementVNode("button", {
                        class: "fxg-btn is-line",
                        type: "button",
                        onClick: loadRank
                      }, "重试")
                    ]))
                  : (!rank.rows.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_64, [...(_cache[44] || (_cache[44] = [
                        createElementVNode("p", null, "该工种本期没有单位快照", -1),
                        createElementVNode("span", { class: "fxg-state-sub" }, "不补 0，换工种或切回全部", -1)
                      ]))]))
                    : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(rank.rows, (item, idx) => {
                        return (openBlock(), createElementBlock("button", {
                          key: item.dept_id,
                          type: "button",
                          class: normalizeClass(["fxg-bar", { 'is-active': pickedDept.value && pickedDept.value.dept_id === item.dept_id, 'is-last': idx === rank.rows.length - 1 }]),
                          "aria-pressed": !!pickedDept.value && pickedDept.value.dept_id === item.dept_id,
                          onClick: $event => (pickDept(item))
                        }, [
                          createElementVNode("span", _hoisted_66, toDisplayString(idx + 1), 1),
                          createElementVNode("span", {
                            class: "fxg-bar-name",
                            title: item.dept_name
                          }, toDisplayString(item.dept_name), 9, _hoisted_67),
                          createElementVNode("span", _hoisted_68, [
                            createElementVNode("i", {
                              style: normalizeStyle({ width: barPercent(item.pass_rate) })
                            }, null, 4)
                          ]),
                          createElementVNode("b", _hoisted_69, toDisplayString(item.pass_rate) + "%", 1),
                          createElementVNode("span", {
                            class: normalizeClass(["fxg-bar-gap", { 'is-bad': Number(item.gap) > 0 }])
                          }, "缺口 " + toDisplayString(item.gap), 3)
                        ], 10, _hoisted_65))
                      }), 128))
            ])
          ]),
          (pickedDept.value)
            ? (openBlock(), createElementBlock("article", _hoisted_70, [
                createElementVNode("header", _hoisted_71, [
                  createElementVNode("div", null, [
                    createElementVNode("h3", null, toDisplayString(pickedDept.value.dept_name) + " · 单位快照", 1),
                    createElementVNode("p", null, "反算应考 " + toDisplayString(pickedDept.value.dept_should_calc) + " 人 / M21 应考 " + toDisplayString(pickedDept.value.m21_should) + " 人", 1)
                  ]),
                  createElementVNode("div", _hoisted_72, [
                    (pickedDept.value.need_sync === 1 || pickedDept.value.need_sync === '1')
                      ? (openBlock(), createElementBlock("span", {
                          key: 0,
                          class: "fxg-tag tone-sync",
                          title: unref(syncHint)
                        }, "待同步", 8, _hoisted_73))
                      : createCommentVNode("", true),
                    createElementVNode("button", {
                      class: "fxg-btn is-line",
                      type: "button",
                      onClick: lockToQueue
                    }, "锁定到左队列"),
                    createElementVNode("button", {
                      class: "fxg-btn is-text",
                      type: "button",
                      onClick: closeDrill
                    }, "关闭")
                  ])
                ]),
                (drill.state === 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_74, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                        return createElementVNode("span", {
                          key: n,
                          class: "fxg-skeleton-row"
                        })
                      }), 64))
                    ]))
                  : (drill.state === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_75, [
                        createElementVNode("p", null, toDisplayString(drill.err || '单位快照加载失败'), 1),
                        createElementVNode("button", {
                          class: "fxg-btn is-line",
                          type: "button",
                          onClick: _cache[7] || (_cache[7] = $event => (loadDrill(pickedDept.value.dept_id)))
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock("table", _hoisted_76, [
                        _cache[45] || (_cache[45] = createElementVNode("thead", null, [
                          createElementVNode("tr", null, [
                            createElementVNode("th", null, "工种"),
                            createElementVNode("th", null, "参考"),
                            createElementVNode("th", null, "合格率"),
                            createElementVNode("th", null, "缺口"),
                            createElementVNode("th", null, "状态")
                          ])
                        ], -1)),
                        createElementVNode("tbody", null, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(drill.rows, (line) => {
                            return (openBlock(), createElementBlock("tr", {
                              key: line.id
                            }, [
                              createElementVNode("td", null, toDisplayString(line.work_type), 1),
                              createElementVNode("td", null, toDisplayString(line.exam_count), 1),
                              createElementVNode("td", _hoisted_77, toDisplayString(line.pass_rate) + "%", 1),
                              createElementVNode("td", {
                                class: normalizeClass({ 'is-bad': Number(line.gap) > 0 })
                              }, toDisplayString(line.gap === null ? '—' : line.gap), 3),
                              createElementVNode("td", null, [
                                createElementVNode("span", {
                                  class: normalizeClass(["fxg-tag", 'tone-' + toneOf(line.state_name)])
                                }, toDisplayString(line.state_name), 3)
                              ])
                            ]))
                          }), 128))
                        ])
                      ]))
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_78, [
        _cache[54] || (_cache[54] = createElementVNode("div", { class: "fxg-pane-head" }, [
          createElementVNode("h2", { class: "fxg-pane-title" }, "归档与导出"),
          createElementVNode("span", { class: "fxg-pane-note" }, "写 M19 状态列")
        ], -1)),
        createElementVNode("div", _hoisted_79, [
          (!brief.row)
            ? (openBlock(), createElementBlock("div", _hoisted_80, [...(_cache[47] || (_cache[47] = [
                createElementVNode("span", {
                  class: "fxg-state-ico",
                  "aria-hidden": "true"
                }, "◌", -1),
                createElementVNode("p", null, "未选批次", -1),
                createElementVNode("span", { class: "fxg-state-sub" }, "左栏选中一条待审批次后，这里显示归档与导出动作", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("ol", _hoisted_81, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(stepList.value, (step) => {
                    return (openBlock(), createElementBlock("li", {
                      key: step.key,
                      class: normalizeClass({ 'is-done': step.done, 'is-now': step.now })
                    }, [
                      _cache[48] || (_cache[48] = createElementVNode("span", {
                        class: "fxg-step-dot",
                        "aria-hidden": "true"
                      }, null, -1)),
                      createElementVNode("span", _hoisted_82, [
                        createElementVNode("b", null, toDisplayString(step.label), 1),
                        createElementVNode("em", null, toDisplayString(step.time), 1)
                      ])
                    ], 2))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_83, [
                  _cache[49] || (_cache[49] = createElementVNode("h3", { class: "fxg-act-title" }, "归档", -1)),
                  _cache[50] || (_cache[50] = createElementVNode("p", { class: "fxg-act-desc" }, [
                    createTextVNode(" 归档写入 "),
                    createElementVNode("code", null, "biz_state=已归档"),
                    createTextVNode(" 与 "),
                    createElementVNode("code", null, "gen_time"),
                    createTextVNode("（M19 无归档时间列，以最近状态时刻为准）， 归档后该批次移出待审批次、待审计数减 1。 ")
                  ], -1)),
                  (archiveBlocked.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_84, toDisplayString(archiveBlocked.value), 1))
                    : createCommentVNode("", true),
                  createElementVNode("button", {
                    class: "fxg-btn is-primary fxg-btn-wide",
                    type: "button",
                    disabled: !canArchive.value || archiving.value,
                    title: archiveBlocked.value || '把该批次置为已归档',
                    onClick: openArchive
                  }, toDisplayString(archiving.value ? '归档中…' : '归档该批次'), 9, _hoisted_85)
                ]),
                createElementVNode("div", _hoisted_86, [
                  _cache[52] || (_cache[52] = createElementVNode("h3", { class: "fxg-act-title" }, "导出培训计划依据", -1)),
                  _cache[53] || (_cache[53] = createElementVNode("p", { class: "fxg-act-desc" }, "CSV 列：单位 / 工种 / 参考人数 / 合格率 / 参考率 / 缺口 / 周期 / 审阅意见。导出不改任何字段。", -1)),
                  createElementVNode("div", _hoisted_87, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(scopeOptions, (opt) => {
                      return createElementVNode("button", {
                        key: opt.key,
                        type: "button",
                        class: normalizeClass(["fxg-scope-btn", { 'is-active': exportForm.scope === opt.key }]),
                        "aria-pressed": exportForm.scope === opt.key,
                        onClick: $event => (exportForm.scope = opt.key)
                      }, toDisplayString(opt.label), 11, _hoisted_88)
                    }), 64))
                  ]),
                  createElementVNode("label", _hoisted_89, [
                    _cache[51] || (_cache[51] = createElementVNode("span", null, "审阅意见（≤200 字，只随导出带走）", -1)),
                    withDirectives(createElementVNode("textarea", {
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((exportForm.note) = $event)),
                      class: "fxg-textarea",
                      rows: "3",
                      maxlength: "200",
                      placeholder: "写清本期审阅结论与督办建议"
                    }, null, 512), [
                      [vModelText, exportForm.note]
                    ]),
                    createElementVNode("em", _hoisted_90, toDisplayString(exportForm.note.length) + " / 200", 1)
                  ]),
                  createElementVNode("button", {
                    class: "fxg-btn is-primary fxg-btn-wide",
                    type: "button",
                    disabled: !exportRowsCount.value || exporting.value,
                    title: exportRowsCount.value ? '按当前筛选导出 CSV' : '当前筛选无数据',
                    onClick: openExport
                  }, toDisplayString(exporting.value ? '导出中…' : '导出 CSV（预计 ' + exportRowsCount.value + ' 行）'), 9, _hoisted_91),
                  (exportHint.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_92, toDisplayString(exportHint.value), 1))
                    : createCommentVNode("", true)
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: archiveDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((archiveDlg.open) = $event)),
      title: "归档确认",
      width: "480px",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "fxg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fxg-btn is-line",
          type: "button",
          disabled: archiving.value,
          onClick: _cache[9] || (_cache[9] = $event => (archiveDlg.open = false))
        }, "取消", 8, _hoisted_95),
        createElementVNode("button", {
          class: "fxg-btn is-primary",
          type: "button",
          disabled: archiving.value,
          onClick: confirmArchive
        }, toDisplayString(archiving.value ? '归档中…' : '确认归档'), 9, _hoisted_96)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_93, [
          _cache[62] || (_cache[62] = createElementVNode("p", { class: "fxg-dlg-lead" }, [
            createTextVNode("归档后该批次退出待审批次，状态不可回退；本页只写 "),
            createElementVNode("code", null, "biz_state"),
            createTextVNode(" 与 "),
            createElementVNode("code", null, "gen_time"),
            createTextVNode("。")
          ], -1)),
          createElementVNode("dl", _hoisted_94, [
            createElementVNode("div", null, [
              _cache[55] || (_cache[55] = createElementVNode("dt", null, "批次", -1)),
              createElementVNode("dd", null, toDisplayString(brief.row && brief.row.stat_no) + " · " + toDisplayString(brief.row && brief.row.title), 1)
            ]),
            createElementVNode("div", null, [
              _cache[58] || (_cache[58] = createElementVNode("dt", null, "状态流转", -1)),
              createElementVNode("dd", null, [
                createTextVNode(toDisplayString(brief.row && brief.row.state_name) + " ", 1),
                _cache[56] || (_cache[56] = createElementVNode("span", { "aria-hidden": "true" }, "→", -1)),
                _cache[57] || (_cache[57] = createTextVNode(" 已归档", -1))
              ])
            ]),
            createElementVNode("div", null, [
              _cache[60] || (_cache[60] = createElementVNode("dt", null, "待审计数", -1)),
              createElementVNode("dd", null, [
                createTextVNode(toDisplayString(metrics.pending_cnt) + " ", 1),
                _cache[59] || (_cache[59] = createElementVNode("span", { "aria-hidden": "true" }, "→", -1)),
                createTextVNode(" " + toDisplayString(Math.max(0, Number(metrics.pending_cnt) - 1)), 1)
              ])
            ]),
            createElementVNode("div", null, [
              _cache[61] || (_cache[61] = createElementVNode("dt", null, "归档时刻", -1)),
              createElementVNode("dd", null, "取服务器时间 " + toDisplayString(shortTime(metrics.server_now)), 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((exportDlg.open) = $event)),
      title: "导出确认",
      width: "520px",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "fxg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fxg-btn is-line",
          type: "button",
          disabled: exporting.value,
          onClick: _cache[11] || (_cache[11] = $event => (exportDlg.open = false))
        }, "取消", 8, _hoisted_99),
        createElementVNode("button", {
          class: "fxg-btn is-primary",
          type: "button",
          disabled: exporting.value,
          onClick: confirmExport
        }, toDisplayString(exporting.value ? '导出中…' : '确认导出'), 9, _hoisted_100)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_97, [
          createElementVNode("dl", _hoisted_98, [
            createElementVNode("div", null, [
              _cache[63] || (_cache[63] = createElementVNode("dt", null, "导出范围", -1)),
              createElementVNode("dd", null, toDisplayString(scopeLabel.value), 1)
            ]),
            createElementVNode("div", null, [
              _cache[64] || (_cache[64] = createElementVNode("dt", null, "预计行数", -1)),
              createElementVNode("dd", null, toDisplayString(exportRowsCount.value) + " 行（上限 5000）", 1)
            ]),
            createElementVNode("div", null, [
              _cache[65] || (_cache[65] = createElementVNode("dt", null, "审阅意见", -1)),
              createElementVNode("dd", null, toDisplayString(exportForm.note || '（未填写，导出该列为空）'), 1)
            ])
          ]),
          _cache[66] || (_cache[66] = createElementVNode("p", { class: "fxg-dlg-lead" }, "意见只写进 CSV，不回写 M19（该表无审阅意见列）。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "fxg-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_101, [
          (formDlg.open && formDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formDlg.path,
                mode: "view",
                id: formDlg.id,
                onSuccess: _cache[13] || (_cache[13] = $event => (formDlg.open = false)),
                onSwitchMode: _cache[14] || (_cache[14] = $event => (formDlg.open = false))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-97810953"]]);

export { Page, Page as default };
