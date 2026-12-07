const { ref, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, createTextVNode, Fragment, renderList, createCommentVNode, withKeys, withModifiers, createBlock, withDirectives, vShow  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "tg-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "tg-head" };
const _hoisted_3 = { class: "tg-head-main" };
const _hoisted_4 = { class: "tg-sub" };
const _hoisted_5 = { class: "tg-metrics" };
const _hoisted_6 = { class: "tg-metric-num" };
const _hoisted_7 = { class: "tg-metric-num" };
const _hoisted_8 = { class: "tg-metric-num" };
const _hoisted_9 = { class: "tg-metric-num" };
const _hoisted_10 = { class: "tg-body" };
const _hoisted_11 = { class: "tg-col tg-left" };
const _hoisted_12 = { class: "tg-col-head" };
const _hoisted_13 = {
  class: "tg-switch",
  role: "group",
  "aria-label": "视图切换"
};
const _hoisted_14 = { class: "tg-left-filter" };
const _hoisted_15 = {
  key: 0,
  class: "tg-chips"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { key: 0 };
const _hoisted_18 = {
  key: 0,
  class: "tg-skeleton"
};
const _hoisted_19 = {
  key: 1,
  class: "tg-state tg-state--error"
};
const _hoisted_20 = {
  key: 2,
  class: "tg-empty"
};
const _hoisted_21 = {
  key: 3,
  class: "tg-empty"
};
const _hoisted_22 = {
  key: 4,
  class: "tg-cards"
};
const _hoisted_23 = ["aria-selected", "onClick"];
const _hoisted_24 = { class: "tg-card-top" };
const _hoisted_25 = ["title"];
const _hoisted_26 = { class: "tg-card-meta" };
const _hoisted_27 = { class: "tg-card-foot" };
const _hoisted_28 = { class: "tg-card-count" };
const _hoisted_29 = {
  key: 0,
  class: "tg-card-warn"
};
const _hoisted_30 = {
  key: 1,
  class: "tg-card-hint",
  title: "草稿库不参与启停，改状态请在详情里操作"
};
const _hoisted_31 = ["onClick"];
const _hoisted_32 = {
  key: 5,
  class: "tg-tree"
};
const _hoisted_33 = ["onClick"];
const _hoisted_34 = ["title"];
const _hoisted_35 = { class: "tg-tree-count" };
const _hoisted_36 = { class: "tg-tree-children" };
const _hoisted_37 = ["aria-selected", "onClick"];
const _hoisted_38 = ["title"];
const _hoisted_39 = {
  key: 0,
  class: "tg-tree-none"
};
const _hoisted_40 = { class: "tg-pager" };
const _hoisted_41 = {
  key: 1,
  class: "tg-pager-hint"
};
const _hoisted_42 = { class: "tg-col tg-right" };
const _hoisted_43 = { class: "tg-col-head tg-right-head" };
const _hoisted_44 = { class: "tg-scope" };
const _hoisted_45 = ["title"];
const _hoisted_46 = { class: "tg-scope-sub" };
const _hoisted_47 = { class: "tg-right-tools" };
const _hoisted_48 = { key: 0 };
const _hoisted_49 = { class: "tg-question-chips" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = { class: "tg-col-body" };
const _hoisted_52 = {
  key: 0,
  class: "tg-skeleton"
};
const _hoisted_53 = {
  key: 1,
  class: "tg-state tg-state--error"
};
const _hoisted_54 = {
  key: 2,
  class: "tg-empty"
};
const _hoisted_55 = ["title", "onClick"];
const _hoisted_56 = ["title"];
const _hoisted_57 = ["title"];
const _hoisted_58 = { class: "tg-cell-sub" };
const _hoisted_59 = {
  key: 0,
  class: "tg-tag tg-tag--off"
};
const _hoisted_60 = { class: "tg-cell-num" };
const _hoisted_61 = ["title"];
const _hoisted_62 = {
  key: 0,
  class: "tg-flag"
};
const _hoisted_63 = {
  key: 0,
  class: "tg-flag-item"
};
const _hoisted_64 = {
  key: 1,
  class: "tg-flag-item"
};
const _hoisted_65 = { class: "tg-pager" };
const _hoisted_66 = {
  key: 1,
  class: "tg-pager-hint"
};
const pageSize = 10;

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
const totalOf = (res) => {
  const d = payloadOf(res);
  if (d && typeof d.total === 'number') return d.total
  if (d && d.data && typeof d.data.total === 'number') return d.data.total
  return rowsOf(res).length
};
const affectedOf = (res) => {
  const d = payloadOf(res);
  if (d && typeof d.affected === 'number') return d.affected
  if (d && typeof d.total === 'number') return d.total
  if (d && typeof d.affectedRows === 'number') return d.affectedRows
  return null
};
const nowStr = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getHours())}:${p(d.getMinutes())}`
};

const metrics = ref({ bank_total: 0, bank_active: 0, question_total: 0, question_pending: 0, answer_missing: 0, zero_used: 0, kp_total: 0 });
const updatedAt = ref('--:--');
const refreshing = ref(false);
const operatorId = ref(1);

const viewMode = ref('bank');
const keyword = ref('');
const bankState = ref('');
const bankPage = ref(1);
const bankTotal = ref(0);
const bankRows = ref([]);
const selectedBankId = ref('');

const kpRows = ref([]);
const selectedKpId = ref('');
const collapsedGroups = ref([]);

const questionRows = ref([]);
const questionTotal = ref(0);
const questionPage = ref(1);
const questionState = ref('');
const questionKeyword = ref('');
const selectedRows = ref([]);
const metricOn = ref('');

const leftState = ref('loading');
const rightState = ref('loading');
const leftError = ref('');
const rightError = ref('');
const actingId = ref(null);
const togglingId = ref('');
const questionTableRef = ref(null);

let seqBank = 0;
let seqKp = 0;
let seqQuestion = 0;

const formOpen = ref(false);
const formMode = ref('add');
const formId = ref(null);
const formTitle = ref('');
const formTable = ref('lc_tiku_safe_exam');
const formPreset = ref(null);
const listOpen = ref(false);
const listTable = ref('lc_shiti_zhishidian_safe_exam');
const listPreset = ref(null);

const stateKey = (name) => ({ 启用: 'on', 待审: 'pending', 草稿: 'draft', 停用: 'off', 退回: 'reject' }[name] || 'unknown');
const kpBrief = (row) => {
  const names = String(row.kp_names || '').split('、').filter(Boolean);
  if (!names.length) return '未挂接'
  if (names.length <= 2) return names.join('、')
  return names.slice(0, 2).join('、') + ' 等' + names.length + '个'
};
const isFlagged = (row) => Number(row.answer_missing) || !Number(row.kp_count);

const pageBanks = computed(() => {
  const start = (bankPage.value - 1) * pageSize;
  return bankRows.value.slice(start, start + pageSize)
});
const bankChips = computed(() => [
  { label: '全部', value: '', count: metrics.value.bank_total || '' },
  { label: '启用', value: '启用', count: metrics.value.bank_active || '' },
  { label: '草稿', value: '草稿', count: '' },
  { label: '停用', value: '停用', count: '' }
]);
const questionChips = computed(() => [
  { label: '全部', value: '' },
  { label: '待审', value: '待审' },
  { label: '草稿', value: '草稿' },
  { label: '启用', value: '启用' },
  { label: '停用', value: '停用' }
]);
const kpTree = computed(() => {
  const groups = [];
  const index = {};
  kpRows.value.forEach((node) => {
    const gid = String(node.parent_id || 'none');
    if (!index[gid]) {
      index[gid] = { id: gid, name: node.parent_name || '未分类', children: [], total: 0 };
      groups.push(index[gid]);
    }
    index[gid].children.push(node);
    index[gid].total += 1;
  });
  return groups
});
const selectedBank = computed(() => bankRows.value.find((r) => String(r.id) === String(selectedBankId.value)) || null);
const selectedKp = computed(() => kpRows.value.find((r) => String(r.id) === String(selectedKpId.value)) || null);
const scopeName = computed(() => {
  if (metricOn.value === 'pending') return '全部题库 · 待审试题'
  if (metricOn.value === 'question') return '全部题库 · 试题'
  if (viewMode.value === 'kp') return selectedKp.value ? '知识点：' + selectedKp.value.title : '未选知识点'
  return selectedBank.value ? '题库：' + selectedBank.value.title : '未选题库'
});
const pendingInView = computed(() => questionRows.value.filter((r) => r.state_name === '待审').length);
const emptyQuestionText = computed(() => {
  if (!questionRows.value.length && questionKeyword.value) return '没有命中的试题'
  if (questionState.value) return '该条件下没有试题'
  return metricOn.value ? '全部题库下暂无试题' : '当前对象下还没有试题'
});
const formPath = computed(() => '/app/' + appId + '/dynamic/' + formTable.value + '/form');
const listPath = computed(() => '/app/' + appId + '/dynamic/' + listTable.value + '/list');

const isFollowBankOff = (row) => {
  const bank = selectedBank.value;
  if (!bank || viewMode.value !== 'bank' || metricOn.value) return false
  return bank.state_name === '停用' && row.state_name === '停用'
};
const rowClass = ({ row }) => (isFollowBankOff(row) ? 'tg-row--off' : '');

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d;
    operatorId.value = Number(user.userId || user.id || 1);
  } catch (e) {
    operatorId.value = 1;
  }
}

async function loadMetrics() {
  try {
    const res = await callService('tiku_desk_metrics', {});
    const rows = rowsOf(res);
    if (rows.length) metrics.value = Object.assign({}, metrics.value, rows[0]);
    updatedAt.value = nowStr();
  } catch (e) {
    console.error('metrics failed', e);
    throw e
  }
}

async function loadBanks(keepSelection) {
  const my = ++seqBank;
  leftState.value = 'loading';
  leftError.value = '';
  try {
    const res = await callService('tiku_desk_bank_list', {
      keyword: keyword.value.trim(),
      state: bankState.value,
      page: bankPage.value,
      perPage: pageSize
    });
    if (my !== seqBank) return
    const rows = rowsOf(res);
    bankRows.value = rows;
    bankTotal.value = totalOf(res);
    leftState.value = 'ok';
    const keep = keepSelection ? String(selectedBankId.value) : '';
    const hit = keep ? rows.find((r) => String(r.id) === keep) : null;
    if (hit) {
      selectedBankId.value = hit.id;
    } else if (rows.length) {
      selectBank(rows[0], true);
    } else {
      selectedBankId.value = '';
      questionRows.value = [];
      questionTotal.value = 0;
      rightState.value = 'ok';
    }
  } catch (e) {
    if (my !== seqBank) return
    leftState.value = 'error';
    leftError.value = (e && e.message) || '题库加载失败';
  }
}

async function loadKpTree() {
  const my = ++seqKp;
  leftState.value = 'loading';
  leftError.value = '';
  try {
    const res = await callService('tiku_desk_kp_tree', { keyword: keyword.value.trim() });
    if (my !== seqKp) return
    const rows = rowsOf(res);
    kpRows.value = rows;
    leftState.value = 'ok';
    const keep = String(selectedKpId.value);
    const hit = rows.find((r) => String(r.id) === keep);
    if (hit) {
      selectedKpId.value = hit.id;
    } else {
      const group = kpRows.value.length ? String(kpRows.value[0].parent_id || 'none') : '';
      if (group) collapsedGroups.value = collapsedGroups.value.filter((g) => g !== group);
      if (rows.length) selectKp(rows[0], true);
      else {
        selectedKpId.value = '';
        questionRows.value = [];
        questionTotal.value = 0;
        rightState.value = 'ok';
      }
    }
  } catch (e) {
    if (my !== seqKp) return
    leftState.value = 'error';
    leftError.value = (e && e.message) || '知识点加载失败';
  }
}

async function loadQuestions(keepPage) {
  const my = ++seqQuestion;
  rightState.value = 'loading';
  rightError.value = '';
  if (!keepPage) questionPage.value = 1;
  if (!metricOn.value && !selectedBankId.value && !selectedKpId.value && viewMode.value === 'bank') {
    questionRows.value = [];
    questionTotal.value = 0;
    rightState.value = 'ok';
    return
  }
  const body = {
    state: questionState.value,
    keyword: questionKeyword.value.trim(),
    page: questionPage.value,
    perPage: pageSize
  };
  if (!metricOn.value) {
    if (viewMode.value === 'kp') body.kpId = String(selectedKpId.value || '');
    else body.bankId = String(selectedBankId.value || '');
  }
  try {
    const res = await callService('tiku_desk_question_list', body);
    if (my !== seqQuestion) return
    questionRows.value = rowsOf(res);
    questionTotal.value = totalOf(res);
    rightState.value = 'ok';
    if (questionTableRef.value) questionTableRef.value.clearSelection();
  } catch (e) {
    if (my !== seqQuestion) return
    rightState.value = 'error';
    rightError.value = (e && e.message) || '试题加载失败';
  }
}

function selectBank(row, silent) {
  if (!row) return
  const changed = String(selectedBankId.value) !== String(row.id);
  selectedBankId.value = row.id;
  if (!silent) metricOn.value = '';
  if (changed || silent) {
    selectedKpId.value = '';
    loadQuestions(false);
  }
}

function selectKp(node, silent) {
  if (!node) return
  const changed = String(selectedKpId.value) !== String(node.id);
  selectedKpId.value = node.id;
  if (!silent) metricOn.value = '';
  if (changed || silent) loadQuestions(false);
}

function switchView(mode) {
  if (viewMode.value === mode) return
  viewMode.value = mode;
  metricOn.value = '';
  questionState.value = '';
  questionKeyword.value = '';
  questionRows.value = [];
  questionTotal.value = 0;
  questionPage.value = 1;
  if (mode === 'kp') {
    if (kpRows.value.length) {
      const group = String(kpRows.value[0].parent_id || 'none');
      collapsedGroups.value = collapsedGroups.value.filter((g) => g !== group);
      selectKp(kpRows.value[0], true);
    } else {
      loadKpTree();
    }
  } else {
    if (bankRows.value.length) selectBank(bankRows.value[0], true);
    else loadBanks(false);
  }
}

function toggleGroup(gid) {
  const list = collapsedGroups.value.slice();
  const idx = list.indexOf(gid);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(gid);
  collapsedGroups.value = list;
}

function moveCard(step) {
  if (viewMode.value !== 'bank' || !bankRows.value.length) return
  const idx = bankRows.value.findIndex((r) => String(r.id) === String(selectedBankId.value));
  const next = Math.min(bankRows.value.length - 1, Math.max(0, (idx < 0 ? 0 : idx) + step));
  selectBank(bankRows.value[next]);
}

function onBankPage() {
  const first = pageBanks.value[0];
  if (first) selectBank(first);
}

function onQuestionPage() {
  loadQuestions(true);
}

function setBankState(value) {
  if (bankState.value === value) return
  bankState.value = value;
  bankPage.value = 1;
  metricOn.value = value === '启用' ? 'active' : '';
  loadBanks(false);
}

function setQuestionState(value) {
  if (questionState.value === value) return
  questionState.value = value;
  questionPage.value = 1;
  metricOn.value = value === '待审' ? 'pending' : '';
  loadQuestions(false);
}

function resetQuestionFilter() {
  questionState.value = '';
  questionKeyword.value = '';
  metricOn.value = '';
  questionPage.value = 1;
  loadQuestions(false);
}

function clearKeyword() {
  keyword.value = '';
  if (viewMode.value === 'bank') loadBanks(false);
  else loadKpTree();
}

async function applyMetric(kind) {
  if (kind === 'bank') {
    viewMode.value = 'bank';
    bankState.value = '';
    metricOn.value = '';
    bankPage.value = 1;
    await loadBanks(false);
    return
  }
  if (kind === 'active') {
    viewMode.value = 'bank';
    bankState.value = '启用';
    metricOn.value = 'active';
    bankPage.value = 1;
    await loadBanks(false);
    return
  }
  metricOn.value = kind;
  questionPage.value = 1;
  questionState.value = kind === 'pending' ? '待审' : '';
  await loadQuestions(false);
}

async function toggleBank(row) {
  const target = row.state_name === '启用' ? '停用' : '启用';
  const tip = target === '停用'
    ? '停用后该题库不再参与组卷抽题，其试题行会标「随库停用」。确认停用「' + row.title + '」？'
    : '启用后该题库恢复可抽题。确认启用「' + row.title + '」？';
  try {
    await ElMessageBox.confirm(tip, target + '题库', { type: 'warning', confirmButtonText: '确认' + target, cancelButtonText: '取消' });
  } catch (e) {
    return
  }
  togglingId.value = row.id;
  try {
    const res = await callService('tiku_desk_bank_toggle', {
      bankId: String(row.id),
      targetState: target,
      operatorId: String(operatorId.value)
    });
    const affected = affectedOf(res);
    if (affected === 0) ElMessage.warning('该题库状态已变化，已为你刷新');
    else ElMessage.success('已' + target);
    await loadMetrics();
    await loadBanks(true);
    await loadQuestions(true);
  } catch (e) {
    console.error('toggle bank failed', e);
    ElMessage.error('启停失败，已保留原状态');
    await loadBanks(true);
  } finally {
    togglingId.value = '';
  }
}

function onSelectionChange(rows) {
  selectedRows.value = rows || [];
}

function onRowClick(row, column, event) {
  if (event && event.target && event.target.closest && event.target.closest('button,.el-checkbox,.el-switch,.el-button,.el-link')) return
  if (questionTableRef.value) questionTableRef.value.toggleRowSelection(row);
}

async function approveQuestion(row) {
  if (actingId.value) return
  try {
    await ElMessageBox.confirm('确认通过试题「' + row.question_no + '」？通过后状态为启用，审核人记为当前账号。', '审核通过', {
      type: 'warning',
      confirmButtonText: '确认通过',
      cancelButtonText: '再看一眼'
    });
  } catch (e) {
    return
  }
  actingId.value = row.id;
  try {
    const res = await callService('tiku_desk_question_approve', { questionId: String(row.id), operatorId: String(operatorId.value) });
    if (affectedOf(res) === 0) ElMessage.warning('该题状态已变化，已为你刷新');
    else ElMessage.success('已通过，状态改为启用');
    await loadMetrics();
    await loadQuestions(true);
  } catch (e) {
    console.error('approve failed', e);
    ElMessage.error('审核失败，可能已被他人处理');
    await loadQuestions(true);
  } finally {
    actingId.value = null;
  }
}

async function rejectQuestion(row) {
  if (actingId.value) return
  let reason = '';
  try {
    const res = await ElMessageBox.prompt('请填写退回原因（至少 5 个字），原因会显示在该题行内。', '退回试题 ' + row.question_no, {
      confirmButtonText: '确认退回',
      cancelButtonText: '返回',
      inputPlaceholder: '例如：标准答案缺失 / 未挂接知识点',
      inputValidator: (v) => (String(v || '').trim().length >= 5 ? true : '退回原因至少 5 个字')
    });
    reason = String(res.value || '').trim();
  } catch (e) {
    return
  }
  actingId.value = row.id;
  try {
    const svcRes = await callService('tiku_desk_question_reject', {
      questionId: String(row.id),
      reason: reason,
      operatorId: String(operatorId.value)
    });
    if (affectedOf(svcRes) === 0) ElMessage.warning('该题状态已变化，已为你刷新');
    else ElMessage.success('已退回，状态回草稿');
    await loadMetrics();
    await loadQuestions(true);
  } catch (e) {
    console.error('reject failed', e);
    ElMessage.error('退回失败，可能已被他人处理');
    await loadQuestions(true);
  } finally {
    actingId.value = null;
  }
}

async function batchStop() {
  const rows = selectedRows.value.slice();
  if (!rows.length) return
  const already = rows.filter((r) => r.state_name === '停用').length;
  try {
    await ElMessageBox.confirm(
      '已选 ' + rows.length + ' 条' + (already ? '，其中 ' + already + ' 条已是停用将跳过' : '') + '。停用后这些题不再参与组卷抽题，操作人记为当前账号。确认提交？',
      '批量停用',
      { type: 'warning', confirmButtonText: '确认停用', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  actingId.value = 'batch';
  try {
    const res = await callService('tiku_desk_question_batch_stop', {
      ids: rows.map((r) => String(r.id)).join(','),
      operatorId: String(operatorId.value)
    });
    const affected = affectedOf(res);
    const expect = rows.length - already;
    if (affected !== null && affected < expect) ElMessage.warning('已停用 ' + affected + ' 条，' + (expect - affected) + ' 条已被他人改动');
    else ElMessage.success('已停用 ' + (affected === null ? expect : affected) + ' 条');
    await loadMetrics();
    await loadQuestions(true);
  } catch (e) {
    console.error('batch stop failed', e);
    ElMessage.error('批量停用失败，请重试');
  } finally {
    actingId.value = null;
  }
}

function openForm(table, mode, id) {
  formTable.value = table;
  formMode.value = mode;
  formId.value = id;
  formTitle.value = (mode === 'add' ? '新建' : '查看') + (table === 'lc_tiku_safe_exam' ? '题库' : '试题');
  formPreset.value = mode === 'add' && selectedBank.value
    ? { category_id: selectedBank.value.category_id, work_type: selectedBank.value.work_type }
    : null;
  formOpen.value = true;
}

function openLinks(row) {
  listTable.value = 'lc_shiti_zhishidian_safe_exam';
  listPreset.value = { links: String(row.id) };
  listOpen.value = true;
}

async function onFormSuccess() {
  formOpen.value = false;
  await loadMetrics();
  if (viewMode.value === 'bank') await loadBanks(true);
  else await loadKpTree();
  await loadQuestions(true);
}

function onSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadLeft() {
  if (viewMode.value === 'bank') await loadBanks(true);
  else await loadKpTree();
}

async function reloadAll() {
  refreshing.value = true;
  try {
    await loadMetrics();
    if (viewMode.value === 'bank') await loadBanks(true);
    else await loadKpTree();
    await loadQuestions(true);
  } catch (e) {
    console.error('reload failed', e);
    ElMessage.error('刷新失败，请稍后重试');
    leftState.value = 'error';
    rightState.value = 'error';
  } finally {
    refreshing.value = false;
  }
}

let keywordTimer = null;
watch(keyword, () => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    if (viewMode.value === 'bank') {
      bankPage.value = 1;
      loadBanks(true);
    } else {
      loadKpTree();
    }
  }, 300);
});

watch(questionKeyword, () => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    questionPage.value = 1;
    loadQuestions(false);
  }, 300);
});

onMounted(async () => {
  await loadOperator();
  try {
    await loadMetrics();
  } catch (e) {
    leftState.value = 'error';
    rightState.value = 'error';
    leftError.value = '口径加载失败';
    rightError.value = '口径加载失败';
    return
  }
  await loadBanks(false);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[20] || (_cache[20] = createElementVNode("h2", { class: "tg-title" }, "培训管理员题库管理工作台", -1)),
        createElementVNode("p", _hoisted_4, "左选题库或知识点，右侧看题并就地审核 · 更新于 " + toDisplayString(updatedAt.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("button", {
          class: normalizeClass(["tg-metric tg-metric--bank", { 'is-on': metricOn.value === 'bank' }]),
          onClick: _cache[0] || (_cache[0] = $event => (applyMetric('bank')))
        }, [
          createElementVNode("span", _hoisted_6, toDisplayString(metrics.value.bank_total), 1),
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "tg-metric-label" }, "题库数", -1))
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["tg-metric tg-metric--active", { 'is-on': metricOn.value === 'active' }]),
          onClick: _cache[1] || (_cache[1] = $event => (applyMetric('active')))
        }, [
          createElementVNode("span", _hoisted_7, toDisplayString(metrics.value.bank_active), 1),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "tg-metric-label" }, "启用题库", -1))
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["tg-metric tg-metric--question", { 'is-on': metricOn.value === 'question' }]),
          onClick: _cache[2] || (_cache[2] = $event => (applyMetric('question')))
        }, [
          createElementVNode("span", _hoisted_8, toDisplayString(metrics.value.question_total), 1),
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "tg-metric-label" }, "试题总数", -1))
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["tg-metric tg-metric--pending", { 'is-on': metricOn.value === 'pending' }]),
          onClick: _cache[3] || (_cache[3] = $event => (applyMetric('pending')))
        }, [
          createElementVNode("span", _hoisted_9, toDisplayString(metrics.value.question_pending), 1),
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "tg-metric-label" }, "待审试题", -1))
        ], 2)
      ]),
      createVNode(_component_el_button, {
        class: "tg-refresh",
        size: "small",
        loading: refreshing.value,
        disabled: refreshing.value,
        onClick: reloadAll
      }, {
        default: withCtx(() => [...(_cache[25] || (_cache[25] = [
          createTextVNode("刷新", -1)
        ]))]),
        _: 1
      }, 8, ["loading", "disabled"])
    ]),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            createElementVNode("button", {
              class: normalizeClass(["tg-switch-btn", { 'is-on': viewMode.value === 'bank' }]),
              onClick: _cache[4] || (_cache[4] = $event => (switchView('bank')))
            }, "题库", 2),
            createElementVNode("button", {
              class: normalizeClass(["tg-switch-btn", { 'is-on': viewMode.value === 'kp' }]),
              onClick: _cache[5] || (_cache[5] = $event => (switchView('kp')))
            }, "知识点", 2)
          ]),
          createVNode(_component_el_button, {
            class: "tg-new",
            size: "small",
            type: "primary",
            disabled: viewMode.value !== 'bank',
            onClick: _cache[6] || (_cache[6] = $event => (openForm('lc_tiku_safe_exam', 'add', null)))
          }, {
            default: withCtx(() => [...(_cache[26] || (_cache[26] = [
              createTextVNode("+ 新建题库", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ]),
        createElementVNode("div", _hoisted_14, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((keyword).value = $event)),
            class: "tg-search",
            size: "small",
            placeholder: "搜题库名称 / 编号 / 知识点",
            clearable: ""
          }, null, 8, ["modelValue"]),
          (viewMode.value === 'bank')
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(bankChips.value, (chip) => {
                  return (openBlock(), createElementBlock("button", {
                    key: 'b' + chip.value,
                    class: normalizeClass(["tg-chip", { 'is-on': bankState.value === chip.value }]),
                    onClick: $event => (setBankState(chip.value))
                  }, [
                    createTextVNode(toDisplayString(chip.label), 1),
                    (chip.count !== '')
                      ? (openBlock(), createElementBlock("b", _hoisted_17, toDisplayString(chip.count), 1))
                      : createCommentVNode("", true)
                  ], 10, _hoisted_16))
                }), 128))
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", {
          class: "tg-col-body",
          tabindex: "0",
          onKeydown: [
            _cache[11] || (_cache[11] = withKeys(withModifiers($event => (moveCard(-1)), ["prevent"]), ["up"])),
            _cache[12] || (_cache[12] = withKeys(withModifiers($event => (moveCard(1)), ["prevent"]), ["down"]))
          ]
        }, [
          (leftState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("div", {
                    key: 'sk' + i,
                    class: "tg-skeleton-row"
                  })
                }), 64))
              ]))
            : (leftState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  createElementVNode("span", null, toDisplayString(leftError.value || '左栏加载失败'), 1),
                  createElementVNode("button", {
                    class: "tg-link",
                    onClick: reloadLeft
                  }, "点击重试")
                ]))
              : (viewMode.value === 'bank' && !pageBanks.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    createElementVNode("p", null, toDisplayString(keyword.value ? '没有命中的题库' : '还没有题库，先建一个'), 1),
                    createElementVNode("span", null, toDisplayString(keyword.value ? '换个关键词或清除筛选' : '新建后即可在左栏选题库、右栏审试题'), 1),
                    (keyword.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "tg-link",
                          onClick: clearKeyword
                        }, "清除关键词"))
                      : (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          size: "small",
                          type: "primary",
                          onClick: _cache[8] || (_cache[8] = $event => (openForm('lc_tiku_safe_exam', 'add', null)))
                        }, {
                          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                            createTextVNode("+ 新建题库", -1)
                          ]))]),
                          _: 1
                        }))
                  ]))
                : (viewMode.value === 'kp' && !kpRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_21, [
                      _cache[28] || (_cache[28] = createElementVNode("p", null, "该分类下还没有知识点", -1)),
                      _cache[29] || (_cache[29] = createElementVNode("span", null, "可切回题库视图继续审题，或到知识点管理里补建", -1)),
                      createElementVNode("button", {
                        class: "tg-link",
                        onClick: _cache[9] || (_cache[9] = $event => (switchView('bank')))
                      }, "切回题库视图")
                    ]))
                  : (viewMode.value === 'bank')
                    ? (openBlock(), createElementBlock("div", _hoisted_22, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(pageBanks.value, (row) => {
                          return (openBlock(), createElementBlock("article", {
                            key: 'bank' + row.id,
                            class: normalizeClass(["tg-card", { 'is-active': String(selectedBankId.value) === String(row.id), 'is-off': row.state_name === '停用' }]),
                            role: "button",
                            "aria-selected": String(selectedBankId.value) === String(row.id),
                            onClick: $event => (selectBank(row))
                          }, [
                            createElementVNode("div", _hoisted_24, [
                              createElementVNode("span", {
                                class: "tg-card-name",
                                title: row.title
                              }, toDisplayString(row.title), 9, _hoisted_25),
                              createVNode(_component_el_switch, {
                                "model-value": row.state_name === '启用',
                                size: "small",
                                loading: togglingId.value === row.id,
                                disabled: togglingId.value === row.id || row.state_name === '草稿',
                                onClick: _cache[10] || (_cache[10] = withModifiers(() => {}, ["stop"])),
                                onChange: $event => (toggleBank(row))
                              }, null, 8, ["model-value", "loading", "disabled", "onChange"])
                            ]),
                            createElementVNode("div", _hoisted_26, [
                              createElementVNode("span", null, toDisplayString(row.bank_no), 1),
                              createElementVNode("span", null, toDisplayString(row.category_name || '未定专业') + toDisplayString(row.work_type_name ? ' / ' + row.work_type_name : ''), 1)
                            ]),
                            createElementVNode("div", _hoisted_27, [
                              createElementVNode("span", {
                                class: normalizeClass(["tg-tag", 'tg-tag--' + stateKey(row.state_name)])
                              }, toDisplayString(row.state_name || '未知状态'), 3),
                              createElementVNode("span", _hoisted_28, "题 " + toDisplayString(row.question_count || 0), 1),
                              (Number(row.pending_count) > 0)
                                ? (openBlock(), createElementBlock("span", _hoisted_29, "待审 " + toDisplayString(row.pending_count), 1))
                                : createCommentVNode("", true),
                              (row.state_name === '草稿')
                                ? (openBlock(), createElementBlock("span", _hoisted_30, "不可启停"))
                                : createCommentVNode("", true),
                              createElementVNode("button", {
                                class: "tg-link tg-card-detail",
                                onClick: withModifiers($event => (openForm('lc_tiku_safe_exam', 'view', row.id)), ["stop"])
                              }, "详情", 8, _hoisted_31)
                            ])
                          ], 10, _hoisted_23))
                        }), 128))
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_32, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(kpTree.value, (group) => {
                          return (openBlock(), createElementBlock("div", {
                            key: 'g' + group.id,
                            class: "tg-tree-group"
                          }, [
                            createElementVNode("div", {
                              class: "tg-tree-parent",
                              onClick: $event => (toggleGroup(group.id))
                            }, [
                              createElementVNode("span", {
                                class: normalizeClass(["tg-tree-arrow", { 'is-open': !collapsedGroups.value.includes(group.id) }])
                              }, null, 2),
                              createElementVNode("span", {
                                class: "tg-tree-title",
                                title: group.name
                              }, toDisplayString(group.name), 9, _hoisted_34),
                              createElementVNode("span", _hoisted_35, toDisplayString(group.total), 1)
                            ], 8, _hoisted_33),
                            withDirectives(createElementVNode("div", _hoisted_36, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(group.children, (node) => {
                                return (openBlock(), createElementBlock("div", {
                                  key: 'kp' + node.id,
                                  class: normalizeClass(["tg-tree-node", { 'is-active': String(selectedKpId.value) === String(node.id) }]),
                                  role: "treeitem",
                                  "aria-selected": String(selectedKpId.value) === String(node.id),
                                  onClick: $event => (selectKp(node))
                                }, [
                                  createElementVNode("span", {
                                    class: "tg-tree-title",
                                    title: node.title
                                  }, toDisplayString(node.title), 9, _hoisted_38),
                                  createElementVNode("span", {
                                    class: normalizeClass(["tg-tree-badge", { 'is-zero': !Number(node.active_count) }])
                                  }, toDisplayString(node.active_count || 0), 3)
                                ], 10, _hoisted_37))
                              }), 128)),
                              (!group.children.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_39, "该分类下暂无知识点"))
                                : createCommentVNode("", true)
                            ], 512), [
                              [vShow, !collapsedGroups.value.includes(group.id)]
                            ])
                          ]))
                        }), 128))
                      ]))
        ], 32),
        createElementVNode("div", _hoisted_40, [
          (viewMode.value === 'bank' && bankTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": bankPage.value,
                "onUpdate:currentPage": _cache[13] || (_cache[13] = $event => ((bankPage).value = $event)),
                layout: "total, prev, pager, next",
                total: bankTotal.value,
                "page-size": pageSize,
                small: "",
                background: "",
                onCurrentChange: onBankPage
              }, null, 8, ["current-page", "total"]))
            : (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(viewMode.value === 'bank' ? '共 ' + bankTotal.value + ' 个题库' : '共 ' + kpRows.value.length + ' 个知识点'), 1))
        ])
      ]),
      createElementVNode("section", _hoisted_42, [
        createElementVNode("div", _hoisted_43, [
          createElementVNode("div", _hoisted_44, [
            createElementVNode("h3", {
              class: "tg-scope-name",
              title: scopeName.value
            }, toDisplayString(scopeName.value), 9, _hoisted_45),
            createElementVNode("span", _hoisted_46, toDisplayString(questionTotal.value) + " 题 · 每页 " + toDisplayString(pageSize) + " 条 · 本页待审 " + toDisplayString(pendingInView.value), 1)
          ]),
          createElementVNode("div", _hoisted_47, [
            createVNode(_component_el_input, {
              modelValue: questionKeyword.value,
              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((questionKeyword).value = $event)),
              class: "tg-search tg-search--right",
              size: "small",
              placeholder: "搜试题编号 / 题干",
              clearable: ""
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !selectedRows.value.length,
              onClick: batchStop
            }, {
              default: withCtx(() => [
                _cache[30] || (_cache[30] = createTextVNode("批量停用", -1)),
                (selectedRows.value.length)
                  ? (openBlock(), createElementBlock("span", _hoisted_48, "（" + toDisplayString(selectedRows.value.length) + "）", 1))
                  : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_49, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(questionChips.value, (chip) => {
            return (openBlock(), createElementBlock("button", {
              key: 'q' + chip.value,
              class: normalizeClass(["tg-chip", { 'is-on': questionState.value === chip.value }]),
              onClick: $event => (setQuestionState(chip.value))
            }, toDisplayString(chip.label), 11, _hoisted_50))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_51, [
          (rightState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_52, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'qsk' + i,
                    class: "tg-skeleton-row"
                  })
                }), 64))
              ]))
            : (rightState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_53, [
                  createElementVNode("span", null, toDisplayString(rightError.value || '试题加载失败'), 1),
                  createElementVNode("button", {
                    class: "tg-link",
                    onClick: _cache[15] || (_cache[15] = $event => (_ctx.reloadQuestions(false)))
                  }, "点击重试")
                ]))
              : (!questionRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_54, [
                    createElementVNode("p", null, toDisplayString(emptyQuestionText.value), 1),
                    _cache[31] || (_cache[31] = createElementVNode("span", null, "可切状态筛选、清除关键词，或回到左栏另选对象", -1)),
                    createElementVNode("button", {
                      class: "tg-link",
                      onClick: resetQuestionFilter
                    }, "清除筛选")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    ref_key: "questionTableRef",
                    ref: questionTableRef,
                    class: "tg-table",
                    data: questionRows.value,
                    size: "small",
                    border: "",
                    "row-key": "id",
                    "row-class-name": rowClass,
                    onSelectionChange: onSelectionChange,
                    onRowClick: onRowClick
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        type: "selection",
                        width: "40",
                        align: "center"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "试题编号",
                        width: "118"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("button", {
                            class: "tg-link tg-no",
                            title: scope.row.question_no,
                            onClick: withModifiers($event => (openForm('lc_shiti_safe_exam', 'view', scope.row.id)), ["stop"])
                          }, toDisplayString(scope.row.question_no), 9, _hoisted_55)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "题干",
                        "min-width": "180",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            title: scope.row.title
                          }, toDisplayString(scope.row.title), 9, _hoisted_56),
                          (scope.row.reject_note)
                            ? (openBlock(), createElementBlock("span", {
                                key: 0,
                                class: "tg-reject-note",
                                title: scope.row.reject_note
                              }, toDisplayString(scope.row.reject_note), 9, _hoisted_57))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "题型/难度",
                        width: "104",
                        align: "center"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", _hoisted_58, toDisplayString(scope.row.type_name || '未定') + " · " + toDisplayString(scope.row.diff_name || '未定'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "104",
                        align: "center"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(["tg-tag", 'tg-tag--' + stateKey(scope.row.state_name)])
                          }, toDisplayString(scope.row.state_name || '未知状态'), 3),
                          (isFollowBankOff(scope.row))
                            ? (openBlock(), createElementBlock("span", _hoisted_59, "随库停用"))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "引用",
                        width: "62",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", _hoisted_60, toDisplayString(scope.row.used_count || 0), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "知识点/缺项",
                        width: "150"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: "tg-cell-sub tg-cell-kp",
                            title: scope.row.kp_names || ''
                          }, toDisplayString(kpBrief(scope.row)), 9, _hoisted_61),
                          (isFlagged(scope.row))
                            ? (openBlock(), createElementBlock("span", _hoisted_62, [
                                (Number(scope.row.answer_missing))
                                  ? (openBlock(), createElementBlock("span", _hoisted_63, "缺答案"))
                                  : createCommentVNode("", true),
                                (!Number(scope.row.kp_count))
                                  ? (openBlock(), createElementBlock("span", _hoisted_64, "缺知识点"))
                                  : createCommentVNode("", true)
                              ]))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "动作",
                        width: "132",
                        align: "center"
                      }, {
                        default: withCtx((scope) => [
                          (scope.row.state_name === '待审')
                            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                createVNode(_component_el_button, {
                                  link: "",
                                  type: "success",
                                  size: "small",
                                  loading: actingId.value === scope.row.id,
                                  onClick: withModifiers($event => (approveQuestion(scope.row)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                                    createTextVNode("通过", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["loading", "onClick"]),
                                createVNode(_component_el_button, {
                                  link: "",
                                  type: "danger",
                                  size: "small",
                                  loading: actingId.value === scope.row.id,
                                  onClick: withModifiers($event => (rejectQuestion(scope.row)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                                    createTextVNode("退回", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["loading", "onClick"])
                              ], 64))
                            : (openBlock(), createBlock(_component_el_button, {
                                key: 1,
                                link: "",
                                type: "primary",
                                size: "small",
                                onClick: withModifiers($event => (openLinks(scope.row)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                                  createTextVNode("挂接", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_65, [
          (questionTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": questionPage.value,
                "onUpdate:currentPage": _cache[16] || (_cache[16] = $event => ((questionPage).value = $event)),
                layout: "total, prev, pager, next",
                total: questionTotal.value,
                "page-size": pageSize,
                small: "",
                background: "",
                onCurrentChange: onQuestionPage
              }, null, 8, ["current-page", "total"]))
            : (openBlock(), createElementBlock("span", _hoisted_66, "共 " + toDisplayString(questionTotal.value) + " 道试题", 1))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "tg-dialog",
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
              preset: formPreset.value,
              onSuccess: onFormSuccess,
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "mode", "id", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: listOpen.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((listOpen).value = $event)),
      title: "试题挂接清单（只读）",
      width: "90%",
      class: "tg-dialog",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (listOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: listPath.value,
              mode: "view",
              preset: listPreset.value,
              onSuccess: _cache[18] || (_cache[18] = $event => (listOpen.value = false))
            }, null, 8, ["path", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-716e94b4"]]);

export { Page, Page as default };
