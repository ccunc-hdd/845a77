const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, Fragment, renderList, createBlock, normalizeClass, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kb-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "kb-head" };
const _hoisted_3 = { class: "kb-head-side" };
const _hoisted_4 = { class: "kb-stamp" };
const _hoisted_5 = { class: "kb-filter" };
const _hoisted_6 = {
  class: "kb-window",
  role: "group",
  "aria-label": "时间窗"
};
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "kb-chips" };
const _hoisted_9 = {
  key: 0,
  class: "kb-chip"
};
const _hoisted_10 = {
  key: 1,
  class: "kb-chip"
};
const _hoisted_11 = {
  key: 2,
  class: "kb-chip"
};
const _hoisted_12 = { class: "kb-body" };
const _hoisted_13 = { class: "kb-kpi" };
const _hoisted_14 = {
  key: 0,
  class: "kb-kpi-skeleton"
};
const _hoisted_15 = {
  key: 1,
  class: "kb-state kb-state--error"
};
const _hoisted_16 = ["disabled", "onClick"];
const _hoisted_17 = { class: "kb-kpi-num" };
const _hoisted_18 = { class: "kb-kpi-label" };
const _hoisted_19 = { class: "kb-kpi-hint" };
const _hoisted_20 = { class: "kb-zone kb-zone--dist" };
const _hoisted_21 = { class: "kb-zone-head" };
const _hoisted_22 = { class: "kb-legend" };
const _hoisted_23 = { class: "kb-zone-body" };
const _hoisted_24 = {
  key: 0,
  class: "kb-skeleton"
};
const _hoisted_25 = {
  key: 1,
  class: "kb-state kb-state--error"
};
const _hoisted_26 = {
  key: 2,
  class: "kb-empty"
};
const _hoisted_27 = {
  key: 3,
  class: "kb-bars"
};
const _hoisted_28 = ["onClick", "title"];
const _hoisted_29 = { class: "kb-bar" };
const _hoisted_30 = ["disabled", "title", "onClick"];
const _hoisted_31 = { key: 0 };
const _hoisted_32 = { class: "kb-bar-total" };
const _hoisted_33 = { class: "kb-zone kb-zone--rank" };
const _hoisted_34 = { class: "kb-zone-head" };
const _hoisted_35 = { class: "kb-chips" };
const _hoisted_36 = ["disabled"];
const _hoisted_37 = { class: "kb-zone-body" };
const _hoisted_38 = {
  key: 0,
  class: "kb-skeleton"
};
const _hoisted_39 = {
  key: 1,
  class: "kb-state kb-state--error"
};
const _hoisted_40 = {
  key: 2,
  class: "kb-empty"
};
const _hoisted_41 = {
  key: 3,
  class: "kb-empty"
};
const _hoisted_42 = {
  key: 4,
  class: "kb-rank"
};
const _hoisted_43 = ["onClick"];
const _hoisted_44 = ["title"];
const _hoisted_45 = { class: "kb-rank-parent" };
const _hoisted_46 = { class: "kb-rank-track" };
const _hoisted_47 = { class: "kb-rank-ratio" };
const _hoisted_48 = { class: "kb-zone kb-zone--zero" };
const _hoisted_49 = { class: "kb-zone-head" };
const _hoisted_50 = { class: "kb-chips" };
const _hoisted_51 = { class: "kb-zone-body" };
const _hoisted_52 = {
  key: 0,
  class: "kb-skeleton"
};
const _hoisted_53 = {
  key: 1,
  class: "kb-state kb-state--error"
};
const _hoisted_54 = {
  key: 2,
  class: "kb-empty"
};
const _hoisted_55 = { key: 3 };
const _hoisted_56 = ["onClick"];
const _hoisted_57 = { class: "kb-pager" };
const _hoisted_58 = {
  key: 0,
  class: "kb-zone kb-zone--detail"
};
const _hoisted_59 = { class: "kb-zone-head" };
const _hoisted_60 = { class: "kb-zone-title" };
const _hoisted_61 = { class: "kb-zone-note" };
const _hoisted_62 = { class: "kb-zone-body" };
const _hoisted_63 = {
  key: 0,
  class: "kb-skeleton"
};
const _hoisted_64 = {
  key: 1,
  class: "kb-state kb-state--error"
};
const _hoisted_65 = {
  key: 2,
  class: "kb-empty"
};
const _hoisted_66 = { key: 3 };
const _hoisted_67 = ["onClick"];
const _hoisted_68 = ["onClick"];
const _hoisted_69 = ["onClick"];
const _hoisted_70 = { class: "kb-pager" };
const pageSize = 10;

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
  const bound = sessionStorage.getItem('App-Id');
  if (bound) return bound
  return '845a77'
})();

const typeList = ['单选', '多选', '判断', '简答'];
const diffList = ['易', '中', '难'];
const windowOptions = [
  { label: '近 7 天', value: 7 },
  { label: '近 30 天', value: 30 },
  { label: '全部', value: 0 }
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
const firstRow = (res) => rowsOf(res)[0] || {};

const filters = reactive({ cat: '', wtype: '', win: 0 });
const options = reactive({ cats: [], wtypes: [] });
const metrics = ref({});
const kpiState = ref('loading');
const kpiError = ref('');
const kpiOn = ref('');
const updatedAt = ref('--:--');
const refreshing = ref(false);

const distRows = ref([]);
const distState = ref('loading');
const distError = ref('');

const rankRows = ref([]);
const rankState = ref('loading');
const rankError = ref('');
const rankChip = ref('all');

const zeroRows = ref([]);
const zeroState = ref('loading');
const zeroError = ref('');
const zeroView = ref('启用');
const zeroPage = ref(1);

const drill = ref(null);
const detailRows = ref([]);
const detailState = ref('idle');
const detailError = ref('');
const detailPage = ref(1);

const formOpen = ref(false);
const formTable = ref('lc_shiti_safe_exam');
const formId = ref('');
const formTitle = ref('查看');
const formPath = computed(() => '/app/' + appId + '/dynamic/' + formTable.value + '/form');

let seqKpi = 0;
let seqDist = 0;
let seqRank = 0;
let seqZero = 0;
let seqDetail = 0;

const starttime = computed(() => {
  if (!filters.win) return ''
  const d = new Date(Date.now() - filters.win * 86400000);
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' 00:00:00'
});
const baseParams = computed(() => ({ cat: filters.cat || '', wtype: filters.wtype || '', starttime: starttime.value }));

const optionCats = computed(() => options.cats);
const optionWtypes = computed(() => options.wtypes);
const catName = computed(() => (options.cats.find((o) => o.id === filters.cat) || {}).name || '');
const wtypeName = computed(() => (options.wtypes.find((o) => o.id === filters.wtype) || {}).name || '');
const hasFilter = computed(() => !!(filters.cat || filters.wtype || filters.win));

const num = (v) => Number(v || 0);
const avgPerBank = computed(() => {
  const b = num(metrics.value.bank_total);
  if (!b) return '0.0'
  return (num(metrics.value.question_total) / b).toFixed(1)
});
const kpiCards = computed(() => [
  { key: 'bank_total', label: '题库总数', value: num(metrics.value.bank_total), unit: '个', tone: 'bank', hint: '点击看题库清单' },
  { key: 'bank_active', label: '启用题库', value: num(metrics.value.bank_active), unit: '个', tone: 'active', hint: '点击只看启用题库' },
  { key: 'question_total', label: '试题总数', value: num(metrics.value.question_total), unit: '道', tone: 'question', hint: '点击看试题清单' },
  { key: 'avg', label: '平均题 / 库', value: avgPerBank.value, unit: '道', tone: 'avg', hint: '按当前筛选口径平均', static: true }
]);

const distTotal = computed(() => distRows.value.reduce((sum, r) => sum + num(r.cnt), 0));
const typeRows = computed(() => {
  const map = {};
  distRows.value.forEach((r) => {
    const key = r.q_type || '未分类';
    if (!map[key]) map[key] = { type: key, segs: {}, total: 0 };
    map[key].segs[r.diff_name || '未分类'] = num(r.cnt);
    map[key].total += num(r.cnt);
  });
  const list = typeList.map((t) => map[t] || { type: t, segs: {}, total: 0 });
  const max = list.reduce((m, r) => Math.max(m, r.total), 0) || 1;
  return list.map((r) => ({
    type: r.type,
    total: r.total,
    segs: diffList.map((d) => {
      const count = num(r.segs[d]);
      return { diff: d, count, width: r.total ? (count / max) * 100 : 0 }
    })
  }))
});

const rankGapRows = computed(() => rankRows.value.filter((r) => !num(r.covered_active)));
const rankView = computed(() => (rankChip.value === 'gap' ? rankGapRows.value : rankRows.value));
const rankMax = computed(() => rankRows.value.reduce((m, r) => Math.max(m, num(r.covered_active)), 0) || 1);
const rankWidth = (row) => (num(row.covered_active) / rankMax.value) * 100;
const ratioOf = (row) => {
  const total = num(metrics.value.question_active);
  if (!total) return '0.0'
  return ((num(row.covered_active) / total) * 100).toFixed(1)
};

const zeroCounts = computed(() => ({ on: num(metrics.value.zero_used_enabled), off: num(metrics.value.zero_used_stopped) }));
const zeroPageRows = computed(() => zeroRows.value.slice((zeroPage.value - 1) * pageSize, zeroPage.value * pageSize));
const detailPageRows = computed(() => detailRows.value.slice((detailPage.value - 1) * pageSize, detailPage.value * pageSize));

const stateKey = (name) => ({ 启用: 'on', 停用: 'off', 草稿: 'draft', 待审: 'pending' }[name] || 'draft');
const diffKey = (name) => ({ 易: 'easy', 中: 'mid', 难: 'hard' }[name] || 'mid');
const drillOnType = (type) => !!(drill.value && drill.value.qtype === type);
const drillOnKp = (id) => !!(drill.value && String(drill.value.kpid) === String(id));

function setWindow(value) {
  if (filters.win === value) return
  filters.win = value;
  onFilterChange();
}

function clearFilter(key) {
  if (key === 'win') filters.win = 0;
  else filters[key] = '';
  onFilterChange();
}

function resetFilters() {
  filters.cat = '';
  filters.wtype = '';
  filters.win = 0;
  onFilterChange();
}

function onFilterChange() {
  clearDrill(false);
  loadAll();
  syncUrl();
}

async function loadOptions() {
  try {
    const res = await callService('tiku_quality_bank_detail', { state: 'all' });
    const rows = rowsOf(res);
    const cats = [];
    const wtypes = [];
    rows.forEach((r) => {
      if (r.category_id && !cats.some((o) => o.id === String(r.category_id))) cats.push({ id: String(r.category_id), name: r.category_name });
      if (r.work_type_id && !wtypes.some((o) => o.id === String(r.work_type_id))) wtypes.push({ id: String(r.work_type_id), name: r.work_type_name });
    });
    options.cats = cats;
    options.wtypes = wtypes;
  } catch (e) {
    console.error('options failed', e);
  }
}

async function loadKpi() {
  const my = ++seqKpi;
  kpiState.value = 'loading';
  kpiError.value = '';
  try {
    const res = await callService('tiku_quality_metrics', baseParams.value);
    if (my !== seqKpi) return
    metrics.value = firstRow(res);
    kpiState.value = 'ok';
    const now = new Date();
    updatedAt.value = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  } catch (e) {
    if (my !== seqKpi) return
    console.error('kpi failed', e);
    kpiError.value = '';
    kpiState.value = 'error';
  }
}

async function loadDist() {
  const my = ++seqDist;
  distState.value = 'loading';
  distError.value = '';
  try {
    const res = await callService('tiku_quality_type_dist', baseParams.value);
    if (my !== seqDist) return
    distRows.value = rowsOf(res);
    distState.value = 'ok';
  } catch (e) {
    if (my !== seqDist) return
    console.error('dist failed', e);
    distRows.value = [];
    distState.value = 'error';
    distError.value = '';
  }
}

async function loadRank() {
  const my = ++seqRank;
  rankState.value = 'loading';
  rankError.value = '';
  try {
    const res = await callService('tiku_quality_kp_rank', baseParams.value);
    if (my !== seqRank) return
    rankRows.value = rowsOf(res).sort((a, b) => num(b.covered_active) - num(a.covered_active));
    rankState.value = 'ok';
  } catch (e) {
    if (my !== seqRank) return
    console.error('rank failed', e);
    rankRows.value = [];
    rankState.value = 'error';
    rankError.value = '';
  }
}

async function loadZero() {
  const my = ++seqZero;
  zeroState.value = 'loading';
  zeroError.value = '';
  try {
    const res = await callService('tiku_quality_zero_used', { ...baseParams.value, stateview: zeroView.value });
    if (my !== seqZero) return
    zeroRows.value = rowsOf(res);
    zeroState.value = 'ok';
    zeroPage.value = 1;
  } catch (e) {
    if (my !== seqZero) return
    console.error('zero failed', e);
    zeroRows.value = [];
    zeroState.value = 'error';
    zeroError.value = '';
  }
}

async function loadDetail() {
  if (!drill.value) return
  const my = ++seqDetail;
  detailState.value = 'loading';
  detailError.value = '';
  const d = drill.value;
  try {
    let res;
    if (d.mode === 'bank') {
      res = await callService('tiku_quality_bank_detail', { ...baseParams.value, state: d.state || 'all' });
    } else {
      res = await callService('tiku_quality_detail', {
        ...baseParams.value,
        qtype: d.qtype || '',
        diff: d.diff || '',
        kpid: d.kpid || ''
      });
    }
    if (my !== seqDetail) return
    detailRows.value = rowsOf(res);
    detailState.value = 'ok';
    detailPage.value = 1;
  } catch (e) {
    if (my !== seqDetail) return
    console.error('detail failed', e);
    detailRows.value = [];
    detailState.value = 'error';
    detailError.value = '';
  }
}

async function loadAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadKpi(), loadDist(), loadRank(), loadZero()]);
    if (drill.value) await loadDetail();
  } finally {
    refreshing.value = false;
  }
}

function drillKpi(kind) {
  if (kind === 'avg') return
  if (kind === 'question_total') {
    drill.value = { mode: 'question', label: '试题总数', qtype: '', diff: '', kpid: '' };
  } else {
    drill.value = { mode: 'bank', state: kind === 'bank_active' ? 'active' : 'all', label: kind === 'bank_active' ? '启用题库' : '题库总数' };
  }
  kpiOn.value = kind;
  loadDetail();
  syncUrl();
}

function drillType(type) {
  drill.value = { mode: 'question', label: type + '题', qtype: type, diff: '', kpid: '' };
  kpiOn.value = '';
  loadDetail();
  syncUrl();
}

function drillSeg(type, diff) {
  drill.value = { mode: 'question', label: type + ' · ' + diff, qtype: type, diff, kpid: '' };
  kpiOn.value = '';
  loadDetail();
  syncUrl();
}

function drillKp(row) {
  drill.value = { mode: 'question', label: '知识点 · ' + row.title, qtype: '', diff: '', kpid: String(row.id) };
  kpiOn.value = '';
  loadDetail();
  syncUrl();
}

function clearDrill(sync = true) {
  drill.value = null;
  detailRows.value = [];
  detailState.value = 'idle';
  kpiOn.value = '';
  if (sync) syncUrl();
}

function setRankChip(kind) {
  rankChip.value = kind;
}

function setZeroView(view) {
  if (zeroView.value === view) return
  zeroView.value = view;
  loadZero();
  syncUrl();
}

function openForm(table, id) {
  formTable.value = table;
  formId.value = id;
  formTitle.value = (table === 'lc_tiku_safe_exam' ? '查看题库' : '查看试题') + '（只读）';
  formOpen.value = true;
}

function exportCsv() {
  if (!zeroRows.value.length) {
    ElMessage.warning('当前视图没有可导出的试题');
    return
  }
  const head = ['试题编号', '题干', '所属题库', '状态', '引用次数', '更新时间'];
  const lines = zeroRows.value.map((r) => [r.question_no, r.title, r.bank_title, r.state_name, r.used_count, r.updated_at]
    .map((v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(','));
  const csv = '\ufeff' + head.join(',') + '\n' + lines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const d = new Date();
  const stamp = '' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  a.href = url;
  a.download = '零引用试题-' + zeroView.value + '-' + stamp + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  ElMessage.success('已导出 ' + zeroRows.value.length + ' 条');
}

function syncUrl() {
  const params = new URLSearchParams();
  if (filters.cat) params.set('cat', filters.cat);
  if (filters.wtype) params.set('wtype', filters.wtype);
  if (filters.win) params.set('win', String(filters.win));
  if (zeroView.value !== '启用') params.set('zero', zeroView.value);
  if (drill.value) {
    params.set('scope', drill.value.mode);
    if (drill.value.state) params.set('bstate', drill.value.state);
    if (drill.value.qtype) params.set('type', drill.value.qtype);
    if (drill.value.diff) params.set('diff', drill.value.diff);
    if (drill.value.kpid) params.set('kp', drill.value.kpid);
  }
  const qs = params.toString();
  const url = window.location.pathname + (qs ? '?' + qs : '');
  try {
    window.history.replaceState(null, '', url);
  } catch (e) {
    console.error('url sync failed', e);
  }
}

function restoreFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('cat')) filters.cat = params.get('cat');
  if (params.get('wtype')) filters.wtype = params.get('wtype');
  if (params.get('win')) filters.win = Number(params.get('win')) || 0;
  if (params.get('zero') === '停用') zeroView.value = '停用';
  const scope = params.get('scope');
  if (scope === 'bank') {
    const state = params.get('bstate') === 'active' ? 'active' : 'all';
    drill.value = { mode: 'bank', state, label: state === 'active' ? '启用题库' : '题库总数' };
  } else if (scope === 'question') {
    const type = params.get('type') || '';
    const diff = params.get('diff') || '';
    const kp = params.get('kp') || '';
    const label = kp ? '知识点筛选' : (type ? type + (diff ? ' · ' + diff : '题') : '试题总数');
    drill.value = { mode: 'question', label, qtype: type, diff, kpid: kp };
    if (!type && !diff && !kp) kpiOn.value = 'question_total';
  }
}

async function reloadAll() {
  await loadAll();
  ElMessage.success('已刷新');
}

onMounted(async () => {
  restoreFromUrl();
  await loadOptions();
  await loadAll();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[16] || (_cache[16] = createElementVNode("div", { class: "kb-head-main" }, [
        createElementVNode("h2", { class: "kb-title" }, "题库质量看板"),
        createElementVNode("p", { class: "kb-sub" }, "题库规模、题型难度结构、知识点覆盖与零引用试题 · 点图表即下钻到题")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(updatedAt.value), 1),
        createVNode(_component_el_button, {
          class: "kb-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    createElementVNode("div", _hoisted_5, [
      createVNode(_component_el_select, {
        modelValue: filters.cat,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.cat) = $event)),
        class: "kb-select",
        size: "small",
        clearable: "",
        placeholder: "全部专业",
        onChange: onFilterChange
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(optionCats.value, (opt) => {
            return (openBlock(), createBlock(_component_el_option, {
              key: 'c' + opt.id,
              label: opt.name,
              value: opt.id
            }, null, 8, ["label", "value"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode(_component_el_select, {
        modelValue: filters.wtype,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.wtype) = $event)),
        class: "kb-select",
        size: "small",
        clearable: "",
        placeholder: "全部工种",
        onChange: onFilterChange
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(optionWtypes.value, (opt) => {
            return (openBlock(), createBlock(_component_el_option, {
              key: 'w' + opt.id,
              label: opt.name,
              value: opt.id
            }, null, 8, ["label", "value"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_6, [
        (openBlock(), createElementBlock(Fragment, null, renderList(windowOptions, (item) => {
          return createElementVNode("button", {
            key: 'win' + item.value,
            class: normalizeClass(["kb-window-btn", { 'is-on': filters.win === item.value }]),
            onClick: $event => (setWindow(item.value))
          }, toDisplayString(item.label), 11, _hoisted_7)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_8, [
        (catName.value)
          ? (openBlock(), createElementBlock("span", _hoisted_9, [
              createTextVNode("专业：" + toDisplayString(catName.value), 1),
              createElementVNode("i", {
                class: "kb-chip-x",
                onClick: _cache[2] || (_cache[2] = $event => (clearFilter('cat')))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (wtypeName.value)
          ? (openBlock(), createElementBlock("span", _hoisted_10, [
              createTextVNode("工种：" + toDisplayString(wtypeName.value), 1),
              createElementVNode("i", {
                class: "kb-chip-x",
                onClick: _cache[3] || (_cache[3] = $event => (clearFilter('wtype')))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (filters.win)
          ? (openBlock(), createElementBlock("span", _hoisted_11, [
              createTextVNode("时间窗：近 " + toDisplayString(filters.win) + " 天", 1),
              createElementVNode("i", {
                class: "kb-chip-x",
                onClick: _cache[4] || (_cache[4] = $event => (clearFilter('win')))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (hasFilter.value)
          ? (openBlock(), createElementBlock("button", {
              key: 3,
              class: "kb-link",
              onClick: resetFilters
            }, "重置筛选"))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("div", _hoisted_12, [
      createElementVNode("section", _hoisted_13, [
        (kpiState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_14, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                return createElementVNode("div", {
                  key: 'ks' + i,
                  class: "kb-skeleton-row"
                })
              }), 64))
            ]))
          : (kpiState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                createElementVNode("p", null, toDisplayString(kpiError.value || 'KPI 加载失败'), 1),
                createElementVNode("button", {
                  class: "kb-link",
                  onClick: loadKpi
                }, "重试")
              ]))
            : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(kpiCards.value, (card) => {
                return (openBlock(), createElementBlock("button", {
                  key: card.key,
                  class: normalizeClass(["kb-kpi-card", ['kb-kpi-card--' + card.tone, { 'is-on': kpiOn.value === card.key, 'is-static': card.static }]]),
                  disabled: card.static,
                  onClick: $event => (drillKpi(card.key))
                }, [
                  createElementVNode("span", _hoisted_17, [
                    createTextVNode(toDisplayString(card.value), 1),
                    createElementVNode("em", null, toDisplayString(card.unit), 1)
                  ]),
                  createElementVNode("span", _hoisted_18, toDisplayString(card.label), 1),
                  createElementVNode("span", _hoisted_19, toDisplayString(card.hint), 1)
                ], 10, _hoisted_16))
              }), 128))
      ]),
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          _cache[17] || (_cache[17] = createElementVNode("h3", { class: "kb-zone-title" }, "题型 × 难度结构", -1)),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "kb-zone-note" }, "点条形里的难度段下钻，点题型名下钻整题型", -1)),
          createElementVNode("div", _hoisted_22, [
            (openBlock(), createElementBlock(Fragment, null, renderList(diffList, (d) => {
              return createElementVNode("span", {
                key: 'lg' + d,
                class: normalizeClass(["kb-legend-item", 'kb-legend--' + diffKey(d)])
              }, toDisplayString(d), 3)
            }), 64))
          ])
        ]),
        createElementVNode("div", _hoisted_23, [
          (distState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'ds' + i,
                    class: "kb-skeleton-row"
                  })
                }), 64))
              ]))
            : (distState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  createElementVNode("p", null, toDisplayString(distError.value || '结构图加载失败'), 1),
                  createElementVNode("button", {
                    class: "kb-link",
                    onClick: loadDist
                  }, "重试")
                ]))
              : (!distTotal.value)
                ? (openBlock(), createElementBlock("div", _hoisted_26, [
                    _cache[19] || (_cache[19] = createElementVNode("p", null, "当前筛选下没有试题", -1)),
                    _cache[20] || (_cache[20] = createElementVNode("span", null, "换个专业、工种或时间窗再看结构", -1)),
                    createElementVNode("button", {
                      class: "kb-link",
                      onClick: resetFilters
                    }, "重置筛选")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(typeRows.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: 't' + row.type,
                        class: normalizeClass(["kb-bar-row", { 'is-on': drillOnType(row.type) }])
                      }, [
                        createElementVNode("button", {
                          class: "kb-bar-label",
                          onClick: $event => (drillType(row.type)),
                          title: '只看' + row.type + '题'
                        }, toDisplayString(row.type), 9, _hoisted_28),
                        createElementVNode("div", _hoisted_29, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(row.segs, (seg) => {
                            return (openBlock(), createElementBlock("button", {
                              key: 'sg' + row.type + seg.diff,
                              class: normalizeClass(["kb-seg", ['kb-seg--' + diffKey(seg.diff), { 'is-zero': !seg.count }]]),
                              style: normalizeStyle({ width: seg.width + '%' }),
                              disabled: !seg.count,
                              title: row.type + ' · ' + seg.diff + ' · ' + seg.count + ' 条',
                              onClick: $event => (drillSeg(row.type, seg.diff))
                            }, [
                              (seg.count)
                                ? (openBlock(), createElementBlock("span", _hoisted_31, toDisplayString(seg.count), 1))
                                : createCommentVNode("", true)
                            ], 14, _hoisted_30))
                          }), 128))
                        ]),
                        createElementVNode("span", _hoisted_32, toDisplayString(row.total) + " 条", 1)
                      ], 2))
                    }), 128))
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_33, [
        createElementVNode("div", _hoisted_34, [
          _cache[21] || (_cache[21] = createElementVNode("h3", { class: "kb-zone-title" }, "知识点覆盖排行", -1)),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "kb-zone-note" }, "覆盖数按实时挂接统计，与台账登记值有已知偏差", -1)),
          createElementVNode("div", _hoisted_35, [
            createElementVNode("button", {
              class: normalizeClass(["kb-chip-btn", { 'is-on': rankChip.value === 'all' }]),
              onClick: _cache[5] || (_cache[5] = $event => (setRankChip('all')))
            }, "全部 " + toDisplayString(rankRows.value.length), 3),
            createElementVNode("button", {
              class: normalizeClass(["kb-chip-btn", { 'is-on': rankChip.value === 'gap' }]),
              disabled: !rankGapRows.value.length,
              onClick: _cache[6] || (_cache[6] = $event => (setRankChip('gap')))
            }, "覆盖不足 " + toDisplayString(rankGapRows.value.length), 11, _hoisted_36)
          ])
        ]),
        createElementVNode("div", _hoisted_37, [
          (rankState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_38, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'rs' + i,
                    class: "kb-skeleton-row"
                  })
                }), 64))
              ]))
            : (rankState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_39, [
                  createElementVNode("p", null, toDisplayString(rankError.value || '排行加载失败'), 1),
                  createElementVNode("button", {
                    class: "kb-link",
                    onClick: loadRank
                  }, "重试")
                ]))
              : (!rankRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[23] || (_cache[23] = [
                    createElementVNode("p", null, "还没有知识点", -1),
                    createElementVNode("span", null, "先到知识点管理里补建分类与节点", -1)
                  ]))]))
                : (!rankView.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_41, [
                      _cache[24] || (_cache[24] = createElementVNode("p", null, "所有知识点的覆盖都不为 0", -1)),
                      _cache[25] || (_cache[25] = createElementVNode("span", null, "点「全部」回到完整排行", -1)),
                      createElementVNode("button", {
                        class: "kb-link",
                        onClick: _cache[7] || (_cache[7] = $event => (setRankChip('all')))
                      }, "查看全部")
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_42, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(rankView.value, (row) => {
                        return (openBlock(), createElementBlock("button", {
                          key: 'kr' + row.id,
                          class: normalizeClass(["kb-rank-row", { 'is-on': drillOnKp(row.id) }]),
                          onClick: $event => (drillKp(row))
                        }, [
                          createElementVNode("span", {
                            class: "kb-rank-name",
                            title: row.title
                          }, toDisplayString(row.title), 9, _hoisted_44),
                          createElementVNode("span", _hoisted_45, toDisplayString(row.parent_name), 1),
                          createElementVNode("span", _hoisted_46, [
                            createElementVNode("i", {
                              class: normalizeClass(["kb-rank-fill", 'kb-rank-fill--' + (Number(row.covered_active) ? 'ok' : 'gap')]),
                              style: normalizeStyle({ width: rankWidth(row) + '%' })
                            }, null, 6)
                          ]),
                          createElementVNode("span", {
                            class: normalizeClass(["kb-rank-count", { 'is-gap': !Number(row.covered_active) }])
                          }, toDisplayString(row.covered_active), 3),
                          createElementVNode("span", _hoisted_47, toDisplayString(ratioOf(row)) + "%", 1)
                        ], 10, _hoisted_43))
                      }), 128))
                    ]))
        ])
      ]),
      createElementVNode("section", _hoisted_48, [
        createElementVNode("div", _hoisted_49, [
          _cache[27] || (_cache[27] = createElementVNode("h3", { class: "kb-zone-title" }, "零引用试题", -1)),
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "kb-zone-note" }, "启用口径为 0 条时，可切到停用口径核对历史题", -1)),
          createElementVNode("div", _hoisted_50, [
            createElementVNode("button", {
              class: normalizeClass(["kb-chip-btn", { 'is-on': zeroView.value === '启用' }]),
              onClick: _cache[8] || (_cache[8] = $event => (setZeroView('启用')))
            }, "启用 " + toDisplayString(zeroCounts.value.on), 3),
            createElementVNode("button", {
              class: normalizeClass(["kb-chip-btn", { 'is-on': zeroView.value === '停用' }]),
              onClick: _cache[9] || (_cache[9] = $event => (setZeroView('停用')))
            }, "停用 " + toDisplayString(zeroCounts.value.off), 3)
          ]),
          createVNode(_component_el_button, {
            class: "kb-export",
            size: "small",
            disabled: !zeroRows.value.length,
            onClick: exportCsv
          }, {
            default: withCtx(() => [...(_cache[26] || (_cache[26] = [
              createTextVNode("导出清单", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ]),
        createElementVNode("div", _hoisted_51, [
          (zeroState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_52, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'zs' + i,
                    class: "kb-skeleton-row"
                  })
                }), 64))
              ]))
            : (zeroState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_53, [
                  createElementVNode("p", null, toDisplayString(zeroError.value || '零引用清单加载失败'), 1),
                  createElementVNode("button", {
                    class: "kb-link",
                    onClick: loadZero
                  }, "重试")
                ]))
              : (!zeroRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_54, [
                    createElementVNode("p", null, "当前启用试题均已引用；停用试题中有 " + toDisplayString(zeroCounts.value.off) + " 条零引用", 1),
                    _cache[29] || (_cache[29] = createElementVNode("span", null, "这些题长期未被组卷，建议清理或在停用口径复核", -1)),
                    (zeroCounts.value.off)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "kb-link",
                          onClick: _cache[10] || (_cache[10] = $event => (setZeroView('停用')))
                        }, "切到停用口径查看"))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_55, [
                    createVNode(_component_el_table, {
                      data: zeroPageRows.value,
                      size: "small",
                      class: "kb-table",
                      border: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          label: "试题编号",
                          width: "150"
                        }, {
                          default: withCtx((scope) => [
                            createElementVNode("button", {
                              class: "kb-link kb-code",
                              onClick: $event => (openForm('lc_shiti_safe_exam', scope.row.id))
                            }, toDisplayString(scope.row.question_no), 9, _hoisted_56)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "title",
                          label: "题干",
                          "min-width": "260",
                          "show-overflow-tooltip": ""
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "bank_title",
                          label: "所属题库",
                          "min-width": "180",
                          "show-overflow-tooltip": ""
                        }),
                        createVNode(_component_el_table_column, {
                          label: "状态",
                          width: "90"
                        }, {
                          default: withCtx((scope) => [
                            createElementVNode("span", {
                              class: normalizeClass(["kb-tag", 'kb-tag--' + stateKey(scope.row.state_name)])
                            }, toDisplayString(scope.row.state_name), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "used_count",
                          label: "引用次数",
                          width: "90",
                          align: "right"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "updated_at",
                          label: "更新时间",
                          width: "140"
                        })
                      ]),
                      _: 1
                    }, 8, ["data"]),
                    createElementVNode("div", _hoisted_57, [
                      createVNode(_component_el_pagination, {
                        "current-page": zeroPage.value,
                        "onUpdate:currentPage": _cache[11] || (_cache[11] = $event => ((zeroPage).value = $event)),
                        layout: "total, prev, pager, next",
                        total: zeroRows.value.length,
                        "page-size": pageSize,
                        small: "",
                        background: ""
                      }, null, 8, ["current-page", "total"])
                    ])
                  ]))
        ])
      ]),
      (drill.value)
        ? (openBlock(), createElementBlock("section", _hoisted_58, [
            createElementVNode("div", _hoisted_59, [
              createElementVNode("h3", _hoisted_60, "下钻明细 · " + toDisplayString(drill.value.label), 1),
              createElementVNode("span", _hoisted_61, "合计 " + toDisplayString(detailRows.value.length) + " 条，与所点指标同一口径", 1),
              createElementVNode("button", {
                class: "kb-link kb-clear",
                onClick: clearDrill
              }, "清空下钻")
            ]),
            createElementVNode("div", _hoisted_62, [
              (detailState.value === 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_63, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                      return createElementVNode("div", {
                        key: 'dd' + i,
                        class: "kb-skeleton-row"
                      })
                    }), 64))
                  ]))
                : (detailState.value === 'error')
                  ? (openBlock(), createElementBlock("div", _hoisted_64, [
                      createElementVNode("p", null, toDisplayString(detailError.value || '明细加载失败'), 1),
                      createElementVNode("button", {
                        class: "kb-link",
                        onClick: loadDetail
                      }, "重试")
                    ]))
                  : (!detailRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_65, [
                        _cache[30] || (_cache[30] = createElementVNode("p", null, "当前口径没有匹配记录", -1)),
                        _cache[31] || (_cache[31] = createElementVNode("span", null, "可能是数据已被他人改动，或筛选叠加过窄", -1)),
                        createElementVNode("button", {
                          class: "kb-link",
                          onClick: clearDrill
                        }, "清空下钻")
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_66, [
                        createVNode(_component_el_table, {
                          data: detailPageRows.value,
                          size: "small",
                          class: "kb-table",
                          border: ""
                        }, {
                          default: withCtx(() => [
                            (drill.value.mode === 'bank')
                              ? (openBlock(), createBlock(_component_el_table_column, {
                                  key: 0,
                                  label: "题库编号",
                                  width: "150"
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("button", {
                                      class: "kb-link kb-code",
                                      onClick: $event => (openForm('lc_tiku_safe_exam', scope.row.id))
                                    }, toDisplayString(scope.row.bank_no), 9, _hoisted_67)
                                  ]),
                                  _: 1
                                }))
                              : (openBlock(), createBlock(_component_el_table_column, {
                                  key: 1,
                                  label: "试题编号",
                                  width: "150"
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("button", {
                                      class: "kb-link kb-code",
                                      onClick: $event => (openForm('lc_shiti_safe_exam', scope.row.id))
                                    }, toDisplayString(scope.row.question_no), 9, _hoisted_68)
                                  ]),
                                  _: 1
                                })),
                            (drill.value.mode === 'bank')
                              ? (openBlock(), createBlock(_component_el_table_column, {
                                  key: 2,
                                  label: "题库名称",
                                  "min-width": "240"
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("button", {
                                      class: "kb-link",
                                      onClick: $event => (openForm('lc_tiku_safe_exam', scope.row.id))
                                    }, toDisplayString(scope.row.title), 9, _hoisted_69)
                                  ]),
                                  _: 1
                                }))
                              : (openBlock(), createBlock(_component_el_table_column, {
                                  key: 3,
                                  prop: "title",
                                  label: "题干",
                                  "min-width": "260",
                                  "show-overflow-tooltip": ""
                                })),
                            (drill.value.mode === 'bank')
                              ? (openBlock(), createBlock(_component_el_table_column, {
                                  key: 4,
                                  label: "专业 / 工种",
                                  "min-width": "140"
                                }, {
                                  default: withCtx((scope) => [
                                    createTextVNode(toDisplayString(scope.row.category_name || '未定专业') + " / " + toDisplayString(scope.row.work_type_name || '未定工种'), 1)
                                  ]),
                                  _: 1
                                }))
                              : (openBlock(), createBlock(_component_el_table_column, {
                                  key: 5,
                                  label: "题型 / 难度",
                                  width: "120"
                                }, {
                                  default: withCtx((scope) => [
                                    createTextVNode(toDisplayString(scope.row.type_name) + " / " + toDisplayString(scope.row.diff_name), 1)
                                  ]),
                                  _: 1
                                })),
                            createVNode(_component_el_table_column, {
                              label: "状态",
                              width: "90"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["kb-tag", 'kb-tag--' + stateKey(scope.row.state_name)])
                                }, toDisplayString(scope.row.state_name), 3)
                              ]),
                              _: 1
                            }),
                            (drill.value.mode === 'bank')
                              ? (openBlock(), createBlock(_component_el_table_column, {
                                  key: 6,
                                  prop: "question_count",
                                  label: "题数",
                                  width: "80",
                                  align: "right"
                                }))
                              : (openBlock(), createBlock(_component_el_table_column, {
                                  key: 7,
                                  prop: "used_count",
                                  label: "引用",
                                  width: "70",
                                  align: "right"
                                })),
                            (drill.value.mode === 'bank')
                              ? (openBlock(), createBlock(_component_el_table_column, {
                                  key: 8,
                                  prop: "pending_count",
                                  label: "待审",
                                  width: "80",
                                  align: "right"
                                }))
                              : (openBlock(), createBlock(_component_el_table_column, {
                                  key: 9,
                                  prop: "kp_names",
                                  label: "知识点",
                                  "min-width": "160",
                                  "show-overflow-tooltip": ""
                                }))
                          ]),
                          _: 1
                        }, 8, ["data"]),
                        createElementVNode("div", _hoisted_70, [
                          createVNode(_component_el_pagination, {
                            "current-page": detailPage.value,
                            "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((detailPage).value = $event)),
                            layout: "total, prev, pager, next",
                            total: detailRows.value.length,
                            "page-size": pageSize,
                            small: "",
                            background: ""
                          }, null, 8, ["current-page", "total"])
                        ])
                      ]))
            ])
          ]))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "kb-dialog",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "view",
              id: formId.value,
              onSuccess: _cache[13] || (_cache[13] = $event => (formOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-05513911"]]);

export { Page, Page as default };
