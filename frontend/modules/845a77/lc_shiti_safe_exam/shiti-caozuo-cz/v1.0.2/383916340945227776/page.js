const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, Fragment, renderList, normalizeClass, createCommentVNode, withDirectives, createBlock, vShow, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sb-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "sb-head" };
const _hoisted_3 = { class: "sb-head-main" };
const _hoisted_4 = { class: "sb-sub" };
const _hoisted_5 = { class: "sb-head-sum" };
const _hoisted_6 = { class: "sb-sum-item" };
const _hoisted_7 = { class: "sb-sum-item" };
const _hoisted_8 = { class: "sb-sum-item" };
const _hoisted_9 = { class: "sb-head-actions" };
const _hoisted_10 = {
  class: "sb-steps",
  "aria-label": "批处理步骤"
};
const _hoisted_11 = ["disabled", "onClick"];
const _hoisted_12 = { class: "sb-step-no" };
const _hoisted_13 = { class: "sb-step-text" };
const _hoisted_14 = { class: "sb-step-label" };
const _hoisted_15 = { class: "sb-step-hint" };
const _hoisted_16 = {
  key: 0,
  class: "sb-step-dot"
};
const _hoisted_17 = {
  key: 0,
  class: "sb-resume"
};
const _hoisted_18 = { class: "sb-resume-text" };
const _hoisted_19 = { class: "sb-resume-actions" };
const _hoisted_20 = { class: "sb-body" };
const _hoisted_21 = { class: "sb-panel" };
const _hoisted_22 = { class: "sb-filters" };
const _hoisted_23 = { class: "sb-field" };
const _hoisted_24 = { class: "sb-field" };
const _hoisted_25 = { class: "sb-field" };
const _hoisted_26 = { class: "sb-field" };
const _hoisted_27 = { class: "sb-hit" };
const _hoisted_28 = { class: "sb-hit-num" };
const _hoisted_29 = { key: 0 };
const _hoisted_30 = { key: 1 };
const _hoisted_31 = { class: "sb-hit-side" };
const _hoisted_32 = {
  key: 0,
  class: "sb-hit-warn"
};
const _hoisted_33 = {
  key: 1,
  class: "sb-hit-meta"
};
const _hoisted_34 = { class: "sb-bars" };
const _hoisted_35 = { class: "sb-bar-group" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = { class: "sb-bar-group" };
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "sb-bar-group" };
const _hoisted_40 = ["onClick"];
const _hoisted_41 = { class: "sb-table-wrap" };
const _hoisted_42 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_43 = {
  key: 1,
  class: "sb-state sb-state--error"
};
const _hoisted_44 = {
  key: 2,
  class: "sb-state sb-empty"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = { class: "sb-pager" };
const _hoisted_47 = {
  key: 1,
  class: "sb-pager-hint"
};
const _hoisted_48 = { class: "sb-panel" };
const _hoisted_49 = { class: "sb-fields" };
const _hoisted_50 = { class: "sb-fieldcard-flag" };
const _hoisted_51 = { class: "sb-fieldcard-body" };
const _hoisted_52 = { class: "sb-fieldcard-flag" };
const _hoisted_53 = { class: "sb-fieldcard-body" };
const _hoisted_54 = { class: "sb-sentence" };
const _hoisted_55 = { key: 0 };
const _hoisted_56 = { key: 1 };
const _hoisted_57 = { class: "sb-table-wrap" };
const _hoisted_58 = ["onClick"];
const _hoisted_59 = { class: "sb-old" };
const _hoisted_60 = { class: "sb-old" };
const _hoisted_61 = {
  key: 0,
  class: "sb-tag sb-tag--on"
};
const _hoisted_62 = {
  key: 1,
  class: "sb-tag"
};
const _hoisted_63 = {
  key: 1,
  class: "sb-state sb-empty"
};
const _hoisted_64 = { class: "sb-pager" };
const _hoisted_65 = {
  key: 1,
  class: "sb-pager-hint"
};
const _hoisted_66 = { class: "sb-panel" };
const _hoisted_67 = { class: "sb-kp" };
const _hoisted_68 = { class: "sb-field sb-field--wide" };
const _hoisted_69 = { class: "sb-field sb-field--weight" };
const _hoisted_70 = ["disabled"];
const _hoisted_71 = { class: "sb-plan-sum" };
const _hoisted_72 = { class: "sb-plan-item sb-plan-item--go" };
const _hoisted_73 = { class: "sb-plan-item sb-plan-item--skip" };
const _hoisted_74 = { class: "sb-plan-item sb-plan-item--invalid" };
const _hoisted_75 = { class: "sb-plan-note" };
const _hoisted_76 = { class: "sb-table-wrap" };
const _hoisted_77 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_78 = {
  key: 1,
  class: "sb-state sb-state--error"
};
const _hoisted_79 = {
  key: 2,
  class: "sb-state sb-empty"
};
const _hoisted_80 = ["onClick"];
const _hoisted_81 = ["onClick"];
const _hoisted_82 = {
  key: 1,
  class: "sb-muted"
};
const _hoisted_83 = {
  key: 0,
  class: "sb-tag sb-tag--bad"
};
const _hoisted_84 = {
  key: 1,
  class: "sb-tag sb-tag--skip"
};
const _hoisted_85 = {
  key: 2,
  class: "sb-tag sb-tag--on"
};
const _hoisted_86 = ["onClick"];
const _hoisted_87 = {
  key: 1,
  class: "sb-muted"
};
const _hoisted_88 = { class: "sb-panel" };
const _hoisted_89 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_90 = {
  key: 1,
  class: "sb-state sb-state--error"
};
const _hoisted_91 = {
  key: 2,
  class: "sb-state sb-cleared"
};
const _hoisted_92 = { key: 3 };
const _hoisted_93 = { class: "sb-conflict-head" };
const _hoisted_94 = { class: "sb-conflict-num" };
const _hoisted_95 = ["onClick"];
const _hoisted_96 = { class: "sb-cgroup-name" };
const _hoisted_97 = { class: "sb-cgroup-count" };
const _hoisted_98 = { class: "sb-cgroup-tip" };
const _hoisted_99 = { class: "sb-caret" };
const _hoisted_100 = ["onClick"];
const _hoisted_101 = ["onClick"];
const _hoisted_102 = { class: "sb-pending" };
const _hoisted_103 = { class: "sb-pending-item" };
const _hoisted_104 = { class: "sb-pending-item" };
const _hoisted_105 = { class: "sb-pending-item" };
const _hoisted_106 = { class: "sb-pending-item" };
const _hoisted_107 = {
  key: 0,
  class: "sb-panel sb-saved"
};
const _hoisted_108 = { class: "sb-panel" };
const _hoisted_109 = { class: "sb-result" };
const _hoisted_110 = { class: "sb-result-item" };
const _hoisted_111 = { class: "sb-result-item" };
const _hoisted_112 = { class: "sb-result-item" };
const _hoisted_113 = { class: "sb-result-item" };
const _hoisted_114 = { class: "sb-result-item" };
const _hoisted_115 = { class: "sb-result-note" };
const _hoisted_116 = { class: "sb-table-wrap" };
const _hoisted_117 = { class: "sb-result-actions" };
const _hoisted_118 = {
  key: 1,
  class: "sb-foot"
};
const _hoisted_119 = { class: "sb-foot-state" };
const _hoisted_120 = {
  key: 0,
  class: "sb-loading"
};
const _hoisted_121 = {
  key: 1,
  class: "sb-state--error"
};
const _hoisted_122 = {
  key: 2,
  class: "sb-foot-hint"
};
const _hoisted_123 = { class: "sb-foot-actions" };
const DRAFT_KEY = 'shiti_batch_draft_v1';
const DRAFT_KEEP_MS = 7 * 24 * 3600 * 1000;
const pageSize = 12;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const affectedOf = (res) => {
  const d = payloadOf(res);
  if (d && d.affected !== undefined) return Number(d.affected)
  if (d && d.data && d.data.affected !== undefined) return Number(d.data.affected)
  if (typeof d === 'number') return d
  return 0
};
const nowStr = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
};
const toNum = (v) => {
  const n = Number(v);
  return isNaN(n) ? 0 : n
};
const fmtWeight = (v) => {
  const n = Number(v);
  if (!n) return '0%'
  return Math.round(n * 100) + '%'
};

/* ---------- 基础状态 ---------- */
const step = ref(1);
const steps = [
  { key: 'scope', label: '圈定范围', hint: '题库/题型/难度/状态' },
  { key: 'change', label: '改值预览', hint: '选字段与新值' },
  { key: 'attach', label: '挂知识点', hint: '主知识点 + 权重' },
  { key: 'check', label: '冲突与提交', hint: '清零后提交' }
];
const updatedAt = ref('--');
const operatorId = ref(1);
const operatorName = ref('当前用户');

const dicts = reactive({ question_type: [], difficulty: [], biz_state: [] });
const banks = ref([]);
const kps = ref([]);

const filters = reactive({ bankid: '', qtype: '', diff: '', state: '' });
const stat = reactive({
  total: 0, q_single: 0, q_multi: 0, q_judge: 0, q_short: 0,
  d_easy: 0, d_mid: 0, d_hard: 0,
  s_draft: 0, s_pending: 0, s_on: 0, s_off: 0
});
const statLoading = ref(false);
const scopeRows = ref([]);
const scopeLoading = ref(false);
const scopeError = ref('');
const page1 = ref(1);
const page2 = ref(1);

const fields = reactive({ question_type: false, difficulty: false });
const newVals = reactive({ question_type: '', difficulty: '' });

const kpid = ref('');
const weightPercent = ref(100);
const planRows = ref([]);
const planLoading = ref(false);
const planError = ref('');
const forced = reactive({});

const conflicts = ref([]);
const conflictLoading = ref(false);
const conflictError = ref('');
const collapsed = reactive({});
const CLOSE_TIP = {
  '简答型带选项': '简答题不应带选项，到题里清空选项',
  '单选多正确项': '单选题只能有 1 个正确项',
  '难度为空': '难度必填，请在题里补难度'
};
const CLOSE_COLOR = {
  '简答型带选项': '#D98A1F',
  '单选多正确项': '#C24B4B',
  '难度为空': '#5B6B82'
};

const submitting = ref(false);
const stepError = ref('');
const traceRows = ref([]);
const result = reactive({ rows: 0, fields: 0, cells: 0, attached: 0, affected: 0 });

const resumeDraft = ref(null);
const draftSaved = ref(false);
const draftSavedStep = ref(3);

const formOpen = ref(false);
const formTitle = ref('查看');
const formPath = ref('');
const formMode = ref('view');
const formId = ref('');

/* ---------- 计算 ---------- */
const scopeTotal = computed(() => toNum(stat.total));
const kpName = computed(() => {
  const hit = kps.value.find((k) => String(k.id) === String(kpid.value));
  return hit ? hit.title : ''
});
const changedFields = computed(() => {
  const out = [];
  if (fields.question_type && newVals.question_type) out.push({ key: 'question_type', label: '题型' });
  if (fields.difficulty && newVals.difficulty) out.push({ key: 'difficulty', label: '难度' });
  return out
});
const isChanging = computed(() => changedFields.value.length > 0);

const pagedScopeRows = computed(() => {
  const start = (page1.value - 1) * pageSize;
  return scopeRows.value.slice(start, start + pageSize)
});
const pagedPreviewRows = computed(() => {
  const start = (page2.value - 1) * pageSize;
  return scopeRows.value.slice(start, start + pageSize)
});

const changedRows = computed(() => {
  if (!isChanging.value) return []
  return scopeRows.value.filter((row) => rowChangeCount(row) > 0)
});
const changedCellCount = computed(() => changedRows.value.reduce((sum, row) => sum + rowChangeCount(row), 0));

const planStats = computed(() => {
  let attach = 0;
  let skip = 0;
  let invalid = 0;
  planRows.value.forEach((row) => {
    if (!row.link_id) {
      invalid += 1;
    } else if (isDup(row) && !forced[row.qid]) {
      skip += 1;
    } else {
      attach += 1;
    }
  });
  return { attachCount: attach, skipCount: skip, invalidCount: invalid }
});
const forcedCount = computed(() => planRows.value.filter((row) => row.link_id && isDup(row) && forced[row.qid]).length);

const conflictTotal = computed(() => conflicts.value.length);
const conflictGroups = computed(() => {
  const map = {};
  conflicts.value.forEach((row) => {
    const type = row.ctype || '其他';
    if (!map[type]) map[type] = [];
    map[type].push(row);
  });
  return Object.keys(map).map((type) => ({
    type,
    rows: map[type],
    tip: CLOSE_TIP[type] || '',
    color: CLOSE_COLOR[type] || '#5B6B82'
  }))
});

const filtersText = computed(() => {
  const bits = [];
  if (filters.bankid) {
    const bank = banks.value.find((b) => String(b.id) === String(filters.bankid));
    bits.push('题库：' + (bank ? bank.title : filters.bankid));
  }
  const dictKeys = ['qtype', 'diff', 'state'];
  dictKeys.forEach((key) => {
    if (filters[key]) bits.push(DICT_LABEL[key] + '：' + nameOf(key, filters[key]));
  });
  return bits.length ? bits.join(' · ') : '全部题库 · 全部题型 · 全部难度 · 全部状态'
});
const DICT_LABEL = { qtype: '题型', diff: '难度', state: '状态' };

const canNext = computed(() => {
  if (step.value === 1) return scopeTotal.value > 0 && !scopeLoading.value
  if (step.value === 2) return isChanging.value && scopeRows.value.length > 0
  if (step.value === 3) return !!kpid.value && !planLoading.value
  return false
});
const canSubmit = computed(() => {
  if (submitting.value) return false
  if (conflictTotal.value > 0) return false
  if (!changedCellCount.value && planStats.value.attachCount + forcedCount.value === 0) return false
  return true
});
const footHint = computed(() => {
  if (step.value === 1) {
    if (!scopeTotal.value) return '还没有命中试题：放宽条件后「下一步」才会亮起'
    return '本批命中 ' + scopeTotal.value + ' 题，可以进入改值预览'
  }
  if (step.value === 2) {
    if (!isChanging.value) return '先点字段卡选「题型 / 难度」并选新值，「下一步」才会亮起'
    return '将改 ' + changedRows.value.length + ' 行 × ' + changedFields.value.length + ' 字段 = ' + changedCellCount.value + ' 格'
  }
  if (step.value === 3) {
    if (!kpid.value) return '选一个知识点才能逐行判定；不挂知识点也可提交字段改值'
    return '将挂接 ' + planStats.value.attachCount + ' 行，跳过 ' + planStats.value.skipCount + ' 行，无效 ' + planStats.value.invalidCount + ' 行'
  }
  if (step.value === 4) {
    if (conflictTotal.value) return '还有 ' + conflictTotal.value + ' 条冲突，先清零再提交（提交按钮当前置灰）'
    return '冲突已清零，可以提交；写入按「先改值后挂接」两段执行'
  }
  return '本批已提交，可在下方查看变更留痕'
});

/* ---------- 字典与下拉 ---------- */
const nameOf = (key, value) => {
  if (!value) return '不变'
  const dictKey = key === 'qtype' ? 'question_type' : key === 'diff' ? 'difficulty' : key === 'state' ? 'biz_state' : key;
  const hit = (dicts[dictKey] || []).find((d) => String(d.id) === String(value));
  return hit ? hit.name : value
};
const statOf = (key, name) => {
  if (key === 'qtype') {
    return { 单选: stat.q_single, 多选: stat.q_multi, 判断: stat.q_judge, 简答: stat.q_short }[name] || 0
  }
  if (key === 'diff') {
    return { 易: stat.d_easy, 中: stat.d_mid, 难: stat.d_hard }[name] || 0
  }
  return { 草稿: stat.s_draft, 待审: stat.s_pending, 启用: stat.s_on, 停用: stat.s_off }[name] || 0
};

async function loadDicts() {
  try {
    const res = await callService('shiti_batch_dict_options', {});
    const rows = rowsOf(res);
    const bucket = { question_type: [], difficulty: [], biz_state: [] };
    rows.forEach((row) => {
      if (bucket[row.dict_type]) bucket[row.dict_type].push({ id: row.dict_id, name: row.node_name });
    });
    Object.keys(bucket).forEach((key) => {
      dicts[key] = bucket[key];
    });
  } catch (e) {
    console.error('dict failed', e);
  }
}

async function loadBanks() {
  try {
    banks.value = rowsOf(await callService('shiti_batch_bank_options', {}));
  } catch (e) {
    console.error('banks failed', e);
  }
}

async function loadKps() {
  try {
    kps.value = rowsOf(await callService('shiti_batch_kp_options', {}));
    if (kps.value.length && !kpid.value) kpid.value = String(kps.value[0].id);
  } catch (e) {
    console.error('kps failed', e);
  }
}

/* ---------- 范围 ---------- */
const scopePayload = () => ({
  bankid: filters.bankid || '',
  qtype: filters.qtype || '',
  diff: filters.diff || '',
  state: filters.state || ''
});

async function loadStat() {
  statLoading.value = true;
  stepError.value = '';
  try {
    const rows = rowsOf(await callService('shiti_batch_scope_stat', scopePayload()));
    Object.keys(stat).forEach((key) => {
      stat[key] = rows.length ? toNum(rows[0][key]) : 0;
    });
    updatedAt.value = nowStr();
  } catch (e) {
    stepError.value = '范围口径加载失败，请重试';
    Object.keys(stat).forEach((key) => {
      stat[key] = 0;
    });
  } finally {
    statLoading.value = false;
  }
}

async function loadScope() {
  scopeLoading.value = true;
  scopeError.value = '';
  try {
    scopeRows.value = rowsOf(await callService('shiti_batch_scope_list', scopePayload()));
    page1.value = 1;
    page2.value = 1;
  } catch (e) {
    scopeRows.value = [];
    scopeError.value = '命中明细加载失败，请重试';
  } finally {
    scopeLoading.value = false;
  }
}

async function reloadScope() {
  await loadStat();
  await loadScope();
}

let filterTimer = null;
watch(
  () => [filters.bankid, filters.qtype, filters.diff, filters.state],
  () => {
    if (filterTimer) clearTimeout(filterTimer);
    filterTimer = setTimeout(() => {
      reloadScope();
    }, 300);
  }
);

function pickFilter(key, id) {
  const value = String(id);
  filters[key] = filters[key] === value ? '' : value;
}
function clearFilters() {
  filters.bankid = '';
  filters.qtype = '';
  filters.diff = '';
  filters.state = '';
}

/* ---------- 改值 ---------- */
function toggleField(key) {
  fields[key] = !fields[key];
  if (!fields[key]) newVals[key] = '';
}
function clearFields() {
  fields.question_type = false;
  fields.difficulty = false;
  newVals.question_type = '';
  newVals.difficulty = '';
}

function oldValue(row, key) {
  return key === 'question_type' ? String(row.type_id || '') : String(row.diff_id || '')
}
function oldName(row, key) {
  const name = key === 'question_type' ? row.type_name : row.diff_name;
  return name || '未设置'
}
function cellNew(row, key) {
  if (!fields[key]) return '不变'
  const value = newVals[key];
  if (!value) return '待选新值'
  if (String(value) === oldValue(row, key)) return oldName(row, key) + '（无变化）'
  return nameOf(key, value)
}
function cellClass(row, key) {
  if (!fields[key]) return 'sb-same'
  const value = newVals[key];
  if (!value) return 'sb-same'
  return String(value) === oldValue(row, key) ? 'sb-same' : 'sb-new'
}
function rowChangeCount(row) {
  let count = 0;
  if (fields.question_type && newVals.question_type && oldValue(row, 'question_type') !== String(newVals.question_type)) {
    count += 1;
  }
  if (fields.difficulty && newVals.difficulty && oldValue(row, 'difficulty') !== String(newVals.difficulty)) {
    count += 1;
  }
  return count
}
function scopeRowClass({ row }) {
  return rowChangeCount(row) > 0 ? 'sb-row--changing' : ''
}

/* ---------- 挂接 ---------- */
async function loadPlan() {
  if (!scopeRows.value.length) {
    planRows.value = [];
    return
  }
  planLoading.value = true;
  planError.value = '';
  try {
    const body = { ids: scopeRows.value.map((row) => String(row.id)).join(','), kpid: kpid.value || '' };
    const rows = rowsOf(await callService('shiti_batch_attach_plan', body));
    const seen = {};
    planRows.value = rows.filter((row) => {
      const key = String(row.qid);
      if (seen[key]) return false
      seen[key] = true;
      return true
    });
  } catch (e) {
    planRows.value = [];
    planError.value = '挂接判定加载失败，请重试';
  } finally {
    planLoading.value = false;
  }
}
const isDup = (row) => String(row.is_dup) === '1' || (row.cur_kp_id && String(row.cur_kp_id) === String(kpid.value));
function toggleForce(qid) {
  forced[qid] = !forced[qid];
}

/* ---------- 冲突 ---------- */
async function loadConflicts() {
  if (!scopeRows.value.length) {
    conflicts.value = [];
    return
  }
  conflictLoading.value = true;
  conflictError.value = '';
  try {
    const body = { ids: scopeRows.value.map((row) => String(row.id)).join(',') };
    conflicts.value = rowsOf(await callService('shiti_batch_conflicts', body));
    conflicts.value.forEach((row) => {
      if (collapsed[row.ctype] === undefined) collapsed[row.ctype] = false;
    });
  } catch (e) {
    conflicts.value = [];
    conflictError.value = '冲突检测加载失败，请重试';
  } finally {
    conflictLoading.value = false;
  }
}
function toggleGroup(type) {
  collapsed[type] = !collapsed[type];
}

/* ---------- 步骤 ---------- */
function stepDone(idx) {
  if (step.value === 5) return true
  if (step.value > idx) return true
  if (step.value === idx) return false
  return false
}

async function goStep(target) {
  if (target > step.value) return
  step.value = target;
  stepError.value = '';
  if (target === 3) await loadPlan();
  if (target === 4) await loadConflicts();
}

async function nextStep() {
  if (!canNext.value) return
  if (step.value === 1) {
    step.value = 2;
  } else if (step.value === 2) {
    step.value = 3;
    await loadPlan();
  } else if (step.value === 3) {
    step.value = 4;
    await loadConflicts();
  }
}
function prevStep() {
  if (step.value > 1) step.value -= 1;
}
function retryStep() {
  if (step.value === 1) reloadScope();
  else if (step.value === 3) loadPlan();
  else if (step.value === 4) loadConflicts();
  else reloadScope();
}

/* ---------- 暂存 / 恢复 ---------- */
function collectDraft() {
  return {
    v: 1,
    savedAt: Date.now(),
    savedLabel: nowStr(),
    restoreStep: changedFields.value.length ? 3 : step.value,
    rowCount: scopeTotal.value,
    filters: { ...filters },
    fields: { ...fields },
    newVals: { ...newVals },
    kpid: kpid.value,
    weightPercent: weightPercent.value
  }
}
function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null
    const data = JSON.parse(raw);
    if (!data || data.v !== 1) return null
    if (Date.now() - toNum(data.savedAt) > DRAFT_KEEP_MS) {
      localStorage.removeItem(DRAFT_KEY);
      return null
    }
    return data
  } catch (e) {
    localStorage.removeItem(DRAFT_KEY);
    return null
  }
}
async function saveDraft() {
  if (!scopeTotal.value) return
  try {
    await ElMessageBox.confirm(
      '本批 ' + scopeTotal.value + ' 题将暂存到本浏览器（7 天有效），关闭页面后可回来续做。跨设备、换浏览器不保留。',
      '暂存并退出',
      { confirmButtonText: '暂存', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  const data = collectDraft();
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    draftSavedStep.value = data.restoreStep;
    draftSaved.value = true;
    ElMessage.success('已暂存：' + data.savedLabel);
  } catch (e) {
    ElMessage.error('浏览器本地存储不可用，暂存失败');
  }
}
async function restoreDraft() {
  const data = resumeDraft.value;
  if (!data) return
  filters.bankid = (data.filters && data.filters.bankid) || '';
  filters.qtype = (data.filters && data.filters.qtype) || '';
  filters.diff = (data.filters && data.filters.diff) || '';
  filters.state = (data.filters && data.filters.state) || '';
  fields.question_type = !!(data.fields && data.fields.question_type);
  fields.difficulty = !!(data.fields && data.fields.difficulty);
  newVals.question_type = (data.newVals && data.newVals.question_type) || '';
  newVals.difficulty = (data.newVals && data.newVals.difficulty) || '';
  kpid.value = data.kpid || kpid.value;
  weightPercent.value = toNum(data.weightPercent) || 100;
  resumeDraft.value = null;
  await reloadScope();
  step.value = Math.min(Math.max(toNum(data.restoreStep) || 1, 1), 3);
  if (step.value === 3) await loadPlan();
  ElMessage.success('已恢复 ' + data.savedLabel + ' 的暂存批处理');
}
async function discardDraft() {
  try {
    await ElMessageBox.confirm('丢弃后本次范围与改值不再恢复，确定丢弃？', '丢弃暂存', {
      confirmButtonText: '丢弃',
      cancelButtonText: '取消',
      type: 'warning'
    });
  } catch (e) {
    return
  }
  localStorage.removeItem(DRAFT_KEY);
  resumeDraft.value = null;
  ElMessage.info('已丢弃暂存');
}
async function resetAll() {
  try {
    await ElMessageBox.confirm('重置会清空本页的圈定范围与改值（已提交的留痕保留），确定继续？', '重置', {
      confirmButtonText: '重置',
      cancelButtonText: '取消',
      type: 'warning'
    });
  } catch (e) {
    return
  }
  localStorage.removeItem(DRAFT_KEY);
  resumeDraft.value = null;
  clearFilters();
  clearFields();
  kpid.value = kps.value.length ? String(kps.value[0].id) : '';
  weightPercent.value = 100;
  conflicts.value = [];
  planRows.value = [];
  traceRows.value = [];
  step.value = 1;
  draftSaved.value = false;
  await reloadScope();
}

/* ---------- 提交 ---------- */
async function submitBatch() {
  if (!canSubmit.value) return
  const attachRows = planRows.value.filter((row) => row.link_id && (!isDup(row) || forced[row.qid]));
  try {
    await ElMessageBox.confirm(
      '将写入：字段 ' + changedCellCount.value + ' 格（' + changedRows.value.length + ' 行），知识点挂接 ' +
        attachRows.length + ' 条。提交后立即改库并留痕，确定提交？',
      '提交本批',
      { confirmButtonText: '提交', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  submitting.value = true;
  stepError.value = '';
  const qtypeNew = fields.question_type && newVals.question_type ? String(newVals.question_type) : '';
  const diffNew = fields.difficulty && newVals.difficulty ? String(newVals.difficulty) : '';
  const timeStr = nowStr();
  try {
    let affected = 0;
    if (changedCellCount.value > 0) {
      const res = await callService('shiti_batch_apply', {
        ids: scopeRows.value.map((row) => String(row.id)).join(','),
        qtype: qtypeNew,
        diff: diffNew,
        operatorid: String(operatorId.value)
      });
      affected = affectedOf(res);
    }
    let attached = 0;
    if (attachRows.length) {
      await callService('shiti_batch_kp_patch', {
        linkids: attachRows.map((row) => String(row.link_id)).join(','),
        kpid: String(kpid.value),
        weight: (weightPercent.value / 100).toFixed(2),
        operatorid: String(operatorId.value)
      });
      attached = attachRows.length;
    }
    const trace = [];
    const traceFields = ['question_type', 'difficulty'];
    changedRows.value.forEach((row) => {
      traceFields.forEach((key) => {
        if (!fields[key] || !newVals[key]) return
        if (oldValue(row, key) === String(newVals[key])) return
        trace.push({
          question_no: row.question_no,
          field: key === 'question_type' ? '题型' : '难度',
          oldv: oldName(row, key),
          newv: nameOf(key, newVals[key]),
          operator: operatorName.value,
          time: timeStr
        });
      });
    });
    attachRows.forEach((row) => {
      trace.push({
        question_no: row.question_no,
        field: '主知识点',
        oldv: row.cur_kp_name || '未挂',
        newv: kpName.value + '（权重 ' + weightPercent.value + '%）',
        operator: operatorName.value,
        time: timeStr
      });
    });
    traceRows.value = trace;
    result.rows = changedRows.value.length;
    result.fields = changedFields.value.length;
    result.cells = changedCellCount.value;
    result.attached = attached;
    result.affected = affected;
    const summary = {
      savedAt: Date.now(),
      operator: operatorName.value,
      trace
    };
    try {
      localStorage.setItem('shiti_batch_trace_v1', JSON.stringify(summary));
      localStorage.removeItem(DRAFT_KEY);
    } catch (e) {
      /* 本地存储不可用时只影响留痕的跨会话查看，不影响本批结果 */
    }
    resumeDraft.value = null;
    step.value = 5;
    await loadStat();
    ElMessage.success('提交完成：字段 ' + result.cells + ' 格，挂接 ' + result.attached + ' 条');
  } catch (e) {
    stepError.value = '提交失败：写服务未返回成功，本批状态与预览已保留，可重试';
    ElMessage.error('提交失败，请重试');
  } finally {
    submitting.value = false;
  }
}

function restart() {
  clearFields();
  conflicts.value = [];
  planRows.value = [];
  traceRows.value = [];
  step.value = 1;
  reloadScope();
}

function exportTrace() {
  const head = '题号\t字段\t旧值\t新值\t操作人\t时间';
  const body = traceRows.value
    .map((row) => [row.question_no, row.field, row.oldv, row.newv, row.operator, row.time].join('\t'))
    .join('\n');
  const text = head + '\n' + body;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => ElMessage.success('留痕已复制到剪贴板（TSV）'),
      () => ElMessage.warning('复制失败，请手动选择表格内容')
    );
  } else {
    ElMessage.warning('当前浏览器不支持一键复制，请手动选择表格内容');
  }
}

/* ---------- 模态 ---------- */
function openQuestion(id) {
  formTitle.value = '查看试题';
  formPath.value = '/app/' + appId + '/dynamic/lc_shiti_safe_exam/form';
  formMode.value = 'view';
  formId.value = String(id);
  formOpen.value = true;
}
function openKp(id) {
  if (!id) return
  formTitle.value = '查看知识点';
  formPath.value = '/app/' + appId + '/dynamic/lc_zhishidian_safe_exam/form';
  formMode.value = 'view';
  formId.value = String(id);
  formOpen.value = true;
}

/* ---------- 初始化 ---------- */
async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d;
    operatorId.value = Number(user.userId || user.id || 1);
    operatorName.value = user.nickName || user.userName || user.user_name || '当前用户';
  } catch (e) {
    operatorId.value = 1;
    operatorName.value = '当前用户';
  }
}

onMounted(async () => {
  resumeDraft.value = readDraft();
  await loadOperator();
  await Promise.all([loadDicts(), loadBanks(), loadKps()]);
  await reloadScope();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[16] || (_cache[16] = createElementVNode("h2", { class: "sb-title" }, "试题批量维护操作台", -1)),
        createElementVNode("p", _hoisted_4, "四步批量改题型与难度、挂知识点 · 可取中暂存续做，冲突清零才提交 · 更新于 " + toDisplayString(updatedAt.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(scopeTotal.value), 1),
          _cache[17] || (_cache[17] = createElementVNode("span", null, "已圈定试题", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(changedCellCount.value), 1),
          _cache[18] || (_cache[18] = createElementVNode("span", null, "将改字段格", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(planStats.value.attachCount), 1),
          _cache[19] || (_cache[19] = createElementVNode("span", null, "将挂接", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createVNode(_component_el_button, {
          size: "small",
          disabled: !scopeTotal.value || submitting.value,
          onClick: saveDraft
        }, {
          default: withCtx(() => [...(_cache[20] || (_cache[20] = [
            createTextVNode("暂存并退出", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          disabled: submitting.value,
          onClick: resetAll
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode("重置", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]),
    createElementVNode("nav", _hoisted_10, [
      (openBlock(), createElementBlock(Fragment, null, renderList(steps, (s, idx) => {
        return createElementVNode("button", {
          key: s.key,
          class: normalizeClass(["sb-step", {
          'is-done': stepDone(idx + 1),
          'is-current': step.value === idx + 1,
          'is-locked': idx + 1 > step.value,
          'has-warn': s.key === 'check' && conflictTotal.value > 0
        }]),
          disabled: idx + 1 > step.value,
          onClick: $event => (goStep(idx + 1))
        }, [
          createElementVNode("span", _hoisted_12, toDisplayString(stepDone(idx + 1) ? '✓' : idx + 1), 1),
          createElementVNode("span", _hoisted_13, [
            createElementVNode("span", _hoisted_14, toDisplayString(s.label), 1),
            createElementVNode("span", _hoisted_15, toDisplayString(s.hint), 1)
          ]),
          (s.key === 'check' && conflictTotal.value > 0)
            ? (openBlock(), createElementBlock("i", _hoisted_16))
            : createCommentVNode("", true)
        ], 10, _hoisted_11)
      }), 64))
    ]),
    (resumeDraft.value)
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("div", _hoisted_18, [
            createElementVNode("b", null, "发现 " + toDisplayString(resumeDraft.value.savedLabel) + " 的暂存批处理", 1),
            createElementVNode("span", null, toDisplayString(resumeDraft.value.rowCount) + " 题 · 暂存于第 " + toDisplayString(resumeDraft.value.restoreStep) + " 步（同浏览器 7 天内有效）", 1)
          ]),
          createElementVNode("div", _hoisted_19, [
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              onClick: restoreDraft
            }, {
              default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                createTextVNode("恢复", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_button, {
              size: "small",
              onClick: discardDraft
            }, {
              default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                createTextVNode("丢弃", -1)
              ]))]),
              _: 1
            })
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_20, [
      withDirectives(createElementVNode("div", _hoisted_21, [
        _cache[34] || (_cache[34] = createElementVNode("div", { class: "sb-panel-head" }, [
          createElementVNode("h3", null, "第 1 步 · 按条件圈定本批试题"),
          createElementVNode("span", { class: "sb-panel-tip" }, "条件一变，命中行数与明细同步重取；本批只影响命中的行")
        ], -1)),
        createElementVNode("div", _hoisted_22, [
          createElementVNode("label", _hoisted_23, [
            _cache[24] || (_cache[24] = createElementVNode("span", null, "题库", -1)),
            createVNode(_component_el_select, {
              modelValue: filters.bankid,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.bankid) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部题库"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(banks.value, (b) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: b.id,
                    label: b.title,
                    value: String(b.id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_24, [
            _cache[25] || (_cache[25] = createElementVNode("span", null, "题型", -1)),
            createVNode(_component_el_select, {
              modelValue: filters.qtype,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.qtype) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部题型"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.question_type, (d) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: d.id,
                    label: d.name,
                    value: String(d.id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_25, [
            _cache[26] || (_cache[26] = createElementVNode("span", null, "难度", -1)),
            createVNode(_component_el_select, {
              modelValue: filters.diff,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.diff) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部难度"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.difficulty, (d) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: d.id,
                    label: d.name,
                    value: String(d.id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_26, [
            _cache[27] || (_cache[27] = createElementVNode("span", null, "状态", -1)),
            createVNode(_component_el_select, {
              modelValue: filters.state,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.state) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部状态"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.biz_state, (d) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: d.id,
                    label: d.name,
                    value: String(d.id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("button", {
            class: "sb-link sb-clear",
            onClick: clearFilters
          }, "清空条件")
        ]),
        createElementVNode("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            (statLoading.value)
              ? (openBlock(), createElementBlock("span", _hoisted_29, "--"))
              : (openBlock(), createElementBlock("span", _hoisted_30, toDisplayString(scopeTotal.value), 1))
          ]),
          createElementVNode("div", _hoisted_31, [
            _cache[28] || (_cache[28] = createElementVNode("p", { class: "sb-hit-label" }, "命中试题（本批范围）", -1)),
            (!statLoading.value && !scopeTotal.value)
              ? (openBlock(), createElementBlock("p", _hoisted_32, " 当前条件没有命中试题，请放宽条件（清空题库 / 题型 / 难度或状态） "))
              : (openBlock(), createElementBlock("p", _hoisted_33, toDisplayString(filtersText.value), 1))
          ]),
          createElementVNode("div", _hoisted_34, [
            createElementVNode("div", _hoisted_35, [
              _cache[29] || (_cache[29] = createElementVNode("span", { class: "sb-bar-title" }, "题型", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.question_type, (d) => {
                return (openBlock(), createElementBlock("button", {
                  key: 't' + d.id,
                  class: normalizeClass(["sb-bar", { 'is-on': filters.qtype === String(d.id) }]),
                  onClick: $event => (pickFilter('qtype', d.id))
                }, [
                  createTextVNode(toDisplayString(d.name) + " ", 1),
                  createElementVNode("b", null, toDisplayString(statOf('qtype', d.name)), 1)
                ], 10, _hoisted_36))
              }), 128))
            ]),
            createElementVNode("div", _hoisted_37, [
              _cache[30] || (_cache[30] = createElementVNode("span", { class: "sb-bar-title" }, "难度", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.difficulty, (d) => {
                return (openBlock(), createElementBlock("button", {
                  key: 'd' + d.id,
                  class: normalizeClass(["sb-bar", { 'is-on': filters.diff === String(d.id) }]),
                  onClick: $event => (pickFilter('diff', d.id))
                }, [
                  createTextVNode(toDisplayString(d.name) + " ", 1),
                  createElementVNode("b", null, toDisplayString(statOf('diff', d.name)), 1)
                ], 10, _hoisted_38))
              }), 128))
            ]),
            createElementVNode("div", _hoisted_39, [
              _cache[31] || (_cache[31] = createElementVNode("span", { class: "sb-bar-title" }, "状态", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.biz_state, (d) => {
                return (openBlock(), createElementBlock("button", {
                  key: 's' + d.id,
                  class: normalizeClass(["sb-bar", { 'is-on': filters.state === String(d.id) }]),
                  onClick: $event => (pickFilter('state', d.id))
                }, [
                  createTextVNode(toDisplayString(d.name) + " ", 1),
                  createElementVNode("b", null, toDisplayString(statOf('state', d.name)), 1)
                ], 10, _hoisted_40))
              }), 128))
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_41, [
          (scopeLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'sk' + i,
                    class: "sb-skeleton-row"
                  })
                }), 64))
              ]))
            : (scopeError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  createElementVNode("span", null, toDisplayString(scopeError.value), 1),
                  createElementVNode("button", {
                    class: "sb-link",
                    onClick: retryStep
                  }, "点击重试")
                ]))
              : (!scopeRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [
                    _cache[32] || (_cache[32] = createElementVNode("p", null, "当前条件没有命中试题", -1)),
                    _cache[33] || (_cache[33] = createElementVNode("span", null, "放宽条件后再看；本页不会对 0 行的批次做任何写入", -1)),
                    createElementVNode("button", {
                      class: "sb-link",
                      onClick: clearFilters
                    }, "清空条件")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: pagedScopeRows.value,
                    size: "small",
                    class: "sb-table",
                    "row-class-name": scopeRowClass
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "题号",
                        width: "110"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("button", {
                            class: "sb-qno",
                            onClick: $event => (openQuestion(row.id))
                          }, toDisplayString(row.question_no), 9, _hoisted_45)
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
                        prop: "type_name",
                        label: "题型",
                        width: "80"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "diff_name",
                        label: "难度",
                        width: "80"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "state_name",
                        label: "状态",
                        width: "80"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "知识点/权重",
                        width: "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", null, toDisplayString(row.kp_count) + " 条 · " + toDisplayString(fmtWeight(row.weight_sum)), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_46, [
          (scopeTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": page1.value,
                "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((page1).value = $event)),
                layout: "total, prev, pager, next",
                total: scopeRows.value.length,
                "page-size": pageSize,
                small: "",
                background: ""
              }, null, 8, ["current-page", "total"]))
            : (openBlock(), createElementBlock("span", _hoisted_47, "共 0 行"))
        ])
      ], 512), [
        [vShow, step.value === 1 && !draftSaved.value]
      ]),
      withDirectives(createElementVNode("div", _hoisted_48, [
        _cache[43] || (_cache[43] = createElementVNode("div", { class: "sb-panel-head" }, [
          createElementVNode("h3", null, "第 2 步 · 选字段与新值，逐行预览改动前后"),
          createElementVNode("span", { class: "sb-panel-tip" }, "未选的字段整列显示「不变」，不改库")
        ], -1)),
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", {
            class: normalizeClass(["sb-fieldcard", { 'is-on': fields.question_type }])
          }, [
            createElementVNode("button", {
              class: "sb-fieldcard-head",
              onClick: _cache[5] || (_cache[5] = $event => (toggleField('question_type')))
            }, [
              _cache[35] || (_cache[35] = createElementVNode("span", { class: "sb-fieldcard-name" }, "题型", -1)),
              createElementVNode("span", _hoisted_50, toDisplayString(fields.question_type ? '改' : '不改'), 1)
            ]),
            createElementVNode("div", _hoisted_51, [
              createVNode(_component_el_select, {
                modelValue: newVals.question_type,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((newVals.question_type) = $event)),
                size: "small",
                disabled: !fields.question_type,
                placeholder: "选新题型"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.question_type, (d) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: d.id,
                      label: d.name,
                      value: String(d.id)
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue", "disabled"])
            ])
          ], 2),
          createElementVNode("div", {
            class: normalizeClass(["sb-fieldcard", { 'is-on': fields.difficulty }])
          }, [
            createElementVNode("button", {
              class: "sb-fieldcard-head",
              onClick: _cache[7] || (_cache[7] = $event => (toggleField('difficulty')))
            }, [
              _cache[36] || (_cache[36] = createElementVNode("span", { class: "sb-fieldcard-name" }, "难度", -1)),
              createElementVNode("span", _hoisted_52, toDisplayString(fields.difficulty ? '改' : '不改'), 1)
            ]),
            createElementVNode("div", _hoisted_53, [
              createVNode(_component_el_select, {
                modelValue: newVals.difficulty,
                "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((newVals.difficulty) = $event)),
                size: "small",
                disabled: !fields.difficulty,
                placeholder: "选新难度"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.difficulty, (d) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: d.id,
                      label: d.name,
                      value: String(d.id)
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue", "disabled"])
            ])
          ], 2),
          createElementVNode("div", _hoisted_54, [
            (!changedFields.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_55, "本批 " + toDisplayString(scopeTotal.value) + " 题：还没有选字段，先点上面的字段卡", 1))
              : (openBlock(), createElementBlock("p", _hoisted_56, [
                  _cache[37] || (_cache[37] = createTextVNode(" 把本批 ", -1)),
                  createElementVNode("b", null, toDisplayString(scopeTotal.value), 1),
                  _cache[38] || (_cache[38] = createTextVNode(" 题 ", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(changedFields.value, (f) => {
                    return (openBlock(), createElementBlock("span", {
                      key: f.key,
                      class: "sb-sentence-item"
                    }, toDisplayString(f.label) + "改为「" + toDisplayString(nameOf(f.key, newVals[f.key])) + "」 ", 1))
                  }), 128)),
                  createTextVNode(" 共 " + toDisplayString(changedCellCount.value) + " 格、" + toDisplayString(changedRows.value.length) + " 行会变 ", 1)
                ])),
            createElementVNode("button", {
              class: "sb-link",
              onClick: clearFields
            }, "全部还原")
          ])
        ]),
        createElementVNode("div", _hoisted_57, [
          (scopeRows.value.length)
            ? (openBlock(), createBlock(_component_el_table, {
                key: 0,
                data: pagedPreviewRows.value,
                size: "small",
                class: "sb-table"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: "题号",
                    width: "110"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("button", {
                        class: "sb-qno",
                        onClick: $event => (openQuestion(row.id))
                      }, toDisplayString(row.question_no), 9, _hoisted_58)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "title",
                    label: "题干",
                    "min-width": "240",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    label: "题型（改动前 → 改动后）",
                    width: "200"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_59, toDisplayString(row.type_name), 1),
                      _cache[39] || (_cache[39] = createElementVNode("span", { class: "sb-arrow" }, "→", -1)),
                      createElementVNode("span", {
                        class: normalizeClass(cellClass(row, 'question_type'))
                      }, toDisplayString(cellNew(row, 'question_type')), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "难度（改动前 → 改动后）",
                    width: "200"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_60, toDisplayString(row.diff_name), 1),
                      _cache[40] || (_cache[40] = createElementVNode("span", { class: "sb-arrow" }, "→", -1)),
                      createElementVNode("span", {
                        class: normalizeClass(cellClass(row, 'difficulty'))
                      }, toDisplayString(cellNew(row, 'difficulty')), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "本行改动",
                    width: "110"
                  }, {
                    default: withCtx(({ row }) => [
                      (rowChangeCount(row))
                        ? (openBlock(), createElementBlock("span", _hoisted_61, toDisplayString(rowChangeCount(row)) + " 格", 1))
                        : (openBlock(), createElementBlock("span", _hoisted_62, "无变化"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"]))
            : (openBlock(), createElementBlock("div", _hoisted_63, [
                _cache[41] || (_cache[41] = createElementVNode("p", null, "还没有圈定范围", -1)),
                _cache[42] || (_cache[42] = createElementVNode("span", null, "回第 1 步按题库 / 题型 / 难度 / 状态圈定本批试题", -1)),
                createElementVNode("button", {
                  class: "sb-link",
                  onClick: _cache[9] || (_cache[9] = $event => (goStep(1)))
                }, "回第 1 步")
              ]))
        ]),
        createElementVNode("div", _hoisted_64, [
          (scopeRows.value.length)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": page2.value,
                "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((page2).value = $event)),
                layout: "total, prev, pager, next",
                total: scopeRows.value.length,
                "page-size": pageSize,
                small: "",
                background: ""
              }, null, 8, ["current-page", "total"]))
            : (openBlock(), createElementBlock("span", _hoisted_65, "共 0 行"))
        ])
      ], 512), [
        [vShow, step.value === 2 && !draftSaved.value]
      ]),
      withDirectives(createElementVNode("div", _hoisted_66, [
        _cache[51] || (_cache[51] = createElementVNode("div", { class: "sb-panel-head" }, [
          createElementVNode("h3", null, "第 3 步 · 批量挂主知识点并设权重"),
          createElementVNode("span", { class: "sb-panel-tip" }, "每行写一条 M05 关联（主知识点 + 权重），已挂同一知识点计入跳过")
        ], -1)),
        createElementVNode("div", _hoisted_67, [
          createElementVNode("label", _hoisted_68, [
            _cache[44] || (_cache[44] = createElementVNode("span", null, "知识点", -1)),
            createVNode(_component_el_select, {
              modelValue: kpid.value,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((kpid).value = $event)),
              size: "small",
              filterable: "",
              placeholder: "选一个知识点（按分类路径检索）"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(kps.value, (k) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: k.id,
                    label: k.node_path,
                    value: String(k.id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_69, [
            _cache[45] || (_cache[45] = createElementVNode("span", null, "考核权重", -1)),
            createVNode(_component_el_input_number, {
              modelValue: weightPercent.value,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((weightPercent).value = $event)),
              min: 1,
              max: 100,
              step: 5,
              size: "small"
            }, null, 8, ["modelValue"]),
            _cache[46] || (_cache[46] = createElementVNode("em", null, "%", -1))
          ]),
          createElementVNode("button", {
            class: "sb-link",
            disabled: planLoading.value,
            onClick: loadPlan
          }, "重新判定", 8, _hoisted_70)
        ]),
        createElementVNode("div", _hoisted_71, [
          createElementVNode("div", _hoisted_72, [
            createElementVNode("b", null, toDisplayString(planStats.value.attachCount), 1),
            _cache[47] || (_cache[47] = createElementVNode("span", null, "将挂接", -1))
          ]),
          createElementVNode("div", _hoisted_73, [
            createElementVNode("b", null, toDisplayString(planStats.value.skipCount), 1),
            _cache[48] || (_cache[48] = createElementVNode("span", null, "跳过（已挂同一知识点）", -1))
          ]),
          createElementVNode("div", _hoisted_74, [
            createElementVNode("b", null, toDisplayString(planStats.value.invalidCount), 1),
            _cache[49] || (_cache[49] = createElementVNode("span", null, "无效（无关联行）", -1))
          ]),
          createElementVNode("p", _hoisted_75, " 权重按百分比输入，落库为 " + toDisplayString((weightPercent.value / 100).toFixed(2)) + "（0～1 小数）；跳过的行默认不写库 ", 1)
        ]),
        createElementVNode("div", _hoisted_76, [
          (planLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_77, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'pk' + i,
                    class: "sb-skeleton-row"
                  })
                }), 64))
              ]))
            : (planError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_78, [
                  createElementVNode("span", null, toDisplayString(planError.value), 1),
                  createElementVNode("button", {
                    class: "sb-link",
                    onClick: loadPlan
                  }, "点击重试")
                ]))
              : (!kpid.value)
                ? (openBlock(), createElementBlock("div", _hoisted_79, [...(_cache[50] || (_cache[50] = [
                    createElementVNode("p", null, "还没有选知识点", -1),
                    createElementVNode("span", null, "选一个知识点即可逐行判定本批要不要挂；不挂也能继续提交字段改值", -1)
                  ]))]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: planRows.value,
                    size: "small",
                    class: "sb-table"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "题号",
                        width: "110"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("button", {
                            class: "sb-qno",
                            onClick: $event => (openQuestion(row.qid))
                          }, toDisplayString(row.question_no), 9, _hoisted_80)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "title",
                        label: "题干",
                        "min-width": "240",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "现挂知识点",
                        "min-width": "180"
                      }, {
                        default: withCtx(({ row }) => [
                          (row.cur_kp_name)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                class: "sb-link",
                                onClick: $event => (openKp(row.cur_kp_id))
                              }, toDisplayString(row.cur_kp_name), 9, _hoisted_81))
                            : (openBlock(), createElementBlock("span", _hoisted_82, "未挂"))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "现权重",
                        width: "90"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtWeight(row.cur_weight)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "判定",
                        width: "120"
                      }, {
                        default: withCtx(({ row }) => [
                          (!row.link_id)
                            ? (openBlock(), createElementBlock("span", _hoisted_83, "无效"))
                            : (isDup(row) && !forced[row.qid])
                              ? (openBlock(), createElementBlock("span", _hoisted_84, "跳过"))
                              : (openBlock(), createElementBlock("span", _hoisted_85, "将挂接"))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "动作",
                        width: "110"
                      }, {
                        default: withCtx(({ row }) => [
                          (row.link_id && isDup(row))
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                class: "sb-link",
                                onClick: $event => (toggleForce(row.qid))
                              }, toDisplayString(forced[row.qid] ? '取消强制' : '仍要挂'), 9, _hoisted_86))
                            : (openBlock(), createElementBlock("span", _hoisted_87, "—"))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ])
      ], 512), [
        [vShow, step.value === 3 && !draftSaved.value]
      ]),
      withDirectives(createElementVNode("div", _hoisted_88, [
        _cache[58] || (_cache[58] = createElementVNode("div", { class: "sb-panel-head" }, [
          createElementVNode("h3", null, "第 4 步 · 提交前核对冲突清单"),
          createElementVNode("span", { class: "sb-panel-tip" }, "冲突按三类分组，逐条可定位到题；清零后才能提交")
        ], -1)),
        (conflictLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_89, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("div", {
                  key: 'ck' + i,
                  class: "sb-skeleton-row"
                })
              }), 64))
            ]))
          : (conflictError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_90, [
                createElementVNode("span", null, toDisplayString(conflictError.value), 1),
                createElementVNode("button", {
                  class: "sb-link",
                  onClick: loadConflicts
                }, "重新检测")
              ]))
            : (!conflictTotal.value)
              ? (openBlock(), createElementBlock("div", _hoisted_91, [
                  _cache[52] || (_cache[52] = createElementVNode("p", null, "✓ 三类冲突均为 0，口径干净，可以提交", -1)),
                  createElementVNode("span", null, "字段留痕 " + toDisplayString(changedCellCount.value) + " 条 · 挂接 " + toDisplayString(planStats.value.attachCount + forcedCount.value) + " 条", 1)
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_92, [
                  createElementVNode("div", _hoisted_93, [
                    createElementVNode("span", _hoisted_94, toDisplayString(conflictTotal.value), 1),
                    _cache[53] || (_cache[53] = createElementVNode("span", null, "条冲突待处理，先到题目里修好再回来「重新检测」", -1)),
                    createElementVNode("button", {
                      class: "sb-link",
                      onClick: loadConflicts
                    }, "重新检测")
                  ]),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(conflictGroups.value, (g) => {
                    return (openBlock(), createElementBlock("div", {
                      key: g.type,
                      class: "sb-cgroup"
                    }, [
                      createElementVNode("button", {
                        class: "sb-cgroup-head",
                        onClick: $event => (toggleGroup(g.type))
                      }, [
                        createElementVNode("i", {
                          class: "sb-cgroup-dot",
                          style: normalizeStyle({ background: g.color })
                        }, null, 4),
                        createElementVNode("span", _hoisted_96, toDisplayString(g.type), 1),
                        createElementVNode("b", _hoisted_97, toDisplayString(g.rows.length), 1),
                        createElementVNode("span", _hoisted_98, toDisplayString(g.tip), 1),
                        createElementVNode("span", _hoisted_99, toDisplayString(collapsed[g.type] ? '展开' : '收起'), 1)
                      ], 8, _hoisted_95),
                      (!collapsed[g.type])
                        ? (openBlock(), createBlock(_component_el_table, {
                            key: 0,
                            data: g.rows,
                            size: "small",
                            class: "sb-table"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                label: "题号",
                                width: "110"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("button", {
                                    class: "sb-qno",
                                    onClick: $event => (openQuestion(row.qid))
                                  }, toDisplayString(row.question_no), 9, _hoisted_100)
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
                                prop: "type_name",
                                label: "题型",
                                width: "80"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "option_count",
                                label: "选项数",
                                width: "80"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "correct_count",
                                label: "正确项",
                                width: "80"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "定位",
                                width: "90"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("button", {
                                    class: "sb-link",
                                    onClick: $event => (openQuestion(row.qid))
                                  }, "定位到题", 8, _hoisted_101)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"]))
                        : createCommentVNode("", true)
                    ]))
                  }), 128))
                ])),
        createElementVNode("div", _hoisted_102, [
          createElementVNode("div", _hoisted_103, [
            _cache[54] || (_cache[54] = createElementVNode("span", null, "改动行数", -1)),
            createElementVNode("b", null, toDisplayString(changedRows.value.length), 1)
          ]),
          createElementVNode("div", _hoisted_104, [
            _cache[55] || (_cache[55] = createElementVNode("span", null, "改动字段数", -1)),
            createElementVNode("b", null, toDisplayString(changedFields.value.length), 1)
          ]),
          createElementVNode("div", _hoisted_105, [
            _cache[56] || (_cache[56] = createElementVNode("span", null, "字段留痕", -1)),
            createElementVNode("b", null, toDisplayString(changedCellCount.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_106, [
            _cache[57] || (_cache[57] = createElementVNode("span", null, "知识点挂接", -1)),
            createElementVNode("b", null, toDisplayString(planStats.value.attachCount + forcedCount.value) + " 条", 1)
          ])
        ])
      ], 512), [
        [vShow, step.value === 4 && !draftSaved.value]
      ]),
      (draftSaved.value)
        ? (openBlock(), createElementBlock("div", _hoisted_107, [
            _cache[60] || (_cache[60] = createElementVNode("div", { class: "sb-saved-icon" }, "✓", -1)),
            _cache[61] || (_cache[61] = createElementVNode("h3", null, "已暂存，可以关闭页面", -1)),
            createElementVNode("p", null, "本批 " + toDisplayString(scopeTotal.value) + " 题 · 暂存于第 " + toDisplayString(draftSavedStep.value) + " 步；同一浏览器 7 天内重新进入本页会自动提示恢复（跨设备、换浏览器不保留）", 1),
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              onClick: _cache[13] || (_cache[13] = $event => (draftSaved.value = false))
            }, {
              default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                createTextVNode("留在本页继续编辑", -1)
              ]))]),
              _: 1
            })
          ]))
        : createCommentVNode("", true),
      withDirectives(createElementVNode("div", _hoisted_108, [
        _cache[69] || (_cache[69] = createElementVNode("div", { class: "sb-panel-head" }, [
          createElementVNode("h3", null, "提交完成 · 本批变更留痕"),
          createElementVNode("span", { class: "sb-panel-tip" }, "每改一格一条留痕：题号、字段、旧值、新值、操作人、时间")
        ], -1)),
        createElementVNode("div", _hoisted_109, [
          createElementVNode("div", _hoisted_110, [
            createElementVNode("b", null, toDisplayString(result.rows), 1),
            _cache[62] || (_cache[62] = createElementVNode("span", null, "改动行数", -1))
          ]),
          createElementVNode("div", _hoisted_111, [
            createElementVNode("b", null, toDisplayString(result.fields), 1),
            _cache[63] || (_cache[63] = createElementVNode("span", null, "改动字段数", -1))
          ]),
          createElementVNode("div", _hoisted_112, [
            createElementVNode("b", null, toDisplayString(result.cells), 1),
            _cache[64] || (_cache[64] = createElementVNode("span", null, "字段留痕条数", -1))
          ]),
          createElementVNode("div", _hoisted_113, [
            createElementVNode("b", null, toDisplayString(result.attached), 1),
            _cache[65] || (_cache[65] = createElementVNode("span", null, "挂接条数", -1))
          ]),
          createElementVNode("div", _hoisted_114, [
            createElementVNode("b", null, toDisplayString(result.affected), 1),
            _cache[66] || (_cache[66] = createElementVNode("span", null, "写服务 affected", -1))
          ])
        ]),
        createElementVNode("p", _hoisted_115, " 留痕条数 = 改动行数 × 改动字段数 = " + toDisplayString(result.rows) + " × " + toDisplayString(result.fields) + " = " + toDisplayString(result.cells) + " 条；知识点挂接 " + toDisplayString(result.attached) + " 条另计。 ", 1),
        createElementVNode("div", _hoisted_116, [
          createVNode(_component_el_table, {
            data: traceRows.value,
            size: "small",
            class: "sb-table",
            "max-height": "420"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "question_no",
                label: "题号",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "field",
                label: "字段",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "oldv",
                label: "旧值",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "newv",
                label: "新值",
                "min-width": "170",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "operator",
                label: "操作人",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "time",
                label: "时间",
                width: "150"
              })
            ]),
            _: 1
          }, 8, ["data"])
        ]),
        createElementVNode("div", _hoisted_117, [
          createVNode(_component_el_button, {
            size: "small",
            onClick: exportTrace
          }, {
            default: withCtx(() => [...(_cache[67] || (_cache[67] = [
              createTextVNode("导出留痕", -1)
            ]))]),
            _: 1
          }),
          _cache[68] || (_cache[68] = createElementVNode("span", { class: "sb-muted" }, "导出的是一段 TSV 文本，可直接粘到表格里", -1))
        ])
      ], 512), [
        [vShow, step.value === 5 && !draftSaved.value]
      ])
    ]),
    (!draftSaved.value)
      ? (openBlock(), createElementBlock("footer", _hoisted_118, [
          createElementVNode("div", _hoisted_119, [
            (scopeLoading.value || planLoading.value || conflictLoading.value)
              ? (openBlock(), createElementBlock("span", _hoisted_120, "正在按当前条件取数…"))
              : (stepError.value)
                ? (openBlock(), createElementBlock("span", _hoisted_121, [
                    createTextVNode(toDisplayString(stepError.value) + " ", 1),
                    createElementVNode("button", {
                      class: "sb-link",
                      onClick: retryStep
                    }, "重试")
                  ]))
                : (openBlock(), createElementBlock("span", _hoisted_122, toDisplayString(footHint.value), 1))
          ]),
          createElementVNode("div", _hoisted_123, [
            (step.value > 1 && step.value < 5)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  size: "small",
                  disabled: submitting.value,
                  onClick: prevStep
                }, {
                  default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                    createTextVNode("上一步", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]))
              : createCommentVNode("", true),
            (step.value < 4)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 1,
                  size: "small",
                  type: "primary",
                  disabled: !canNext.value || submitting.value,
                  onClick: nextStep
                }, {
                  default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                    createTextVNode(" 下一步 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]))
              : createCommentVNode("", true),
            (step.value === 4)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 2,
                  size: "small",
                  type: "primary",
                  disabled: !canSubmit.value,
                  loading: submitting.value,
                  onClick: submitBatch
                }, {
                  default: withCtx(() => [
                    createTextVNode(" 提交（字段留痕 " + toDisplayString(changedCellCount.value) + " 条） ", 1)
                  ]),
                  _: 1
                }, 8, ["disabled", "loading"]))
              : createCommentVNode("", true),
            (step.value === 5)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 3,
                  size: "small",
                  type: "primary",
                  onClick: restart
                }, {
                  default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                    createTextVNode("再批一批", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ])
        ]))
      : createCommentVNode("", true),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "sb-dialog",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: _cache[14] || (_cache[14] = $event => (formOpen.value = false))
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-35de5a7c"]]);

export { Page, Page as default };
