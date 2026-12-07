const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, createTextVNode, Fragment, renderList, createCommentVNode, createBlock, withModifiers, createStaticVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "mg-page",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "mg-head" };
const _hoisted_3 = { class: "mg-head-main" };
const _hoisted_4 = { class: "mg-sub" };
const _hoisted_5 = {
  class: "mg-scope",
  role: "group",
  "aria-label": "范围切换"
};
const _hoisted_6 = { class: "mg-stats" };
const _hoisted_7 = ["disabled", "onClick"];
const _hoisted_8 = { class: "mg-stat-num" };
const _hoisted_9 = { class: "mg-stat-label" };
const _hoisted_10 = {
  key: 0,
  class: "mg-stat-err"
};
const _hoisted_11 = {
  key: 0,
  class: "mg-gaps"
};
const _hoisted_12 = ["disabled", "onClick"];
const _hoisted_13 = { class: "mg-filter" };
const _hoisted_14 = { class: "mg-chips" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "mg-filter-sum" };
const _hoisted_17 = {
  key: 0,
  class: "mg-skeleton-list"
};
const _hoisted_18 = {
  key: 1,
  class: "mg-state mg-state--error"
};
const _hoisted_19 = {
  key: 2,
  class: "mg-empty mg-empty--stream"
};
const _hoisted_20 = ["aria-selected", "onDblclick"];
const _hoisted_21 = { class: "mg-card-head" };
const _hoisted_22 = { class: "mg-card-no" };
const _hoisted_23 = { class: "mg-card-meta" };
const _hoisted_24 = ["title"];
const _hoisted_25 = { class: "mg-card-actions" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = ["onClick"];
const _hoisted_28 = ["title", "onDblclick"];
const _hoisted_29 = {
  key: 0,
  class: "mg-card-reject"
};
const _hoisted_30 = { class: "mg-card-foot" };
const _hoisted_31 = { class: "mg-count" };
const _hoisted_32 = { class: "mg-count" };
const _hoisted_33 = {
  key: 0,
  class: "mg-flag mg-flag--danger"
};
const _hoisted_34 = ["title"];
const _hoisted_35 = ["disabled", "title", "onClick"];
const _hoisted_36 = {
  key: 3,
  class: "mg-hint-inline"
};
const _hoisted_37 = {
  key: 1,
  class: "mg-expand"
};
const _hoisted_38 = { class: "mg-seg" };
const _hoisted_39 = { class: "mg-seg-head" };
const _hoisted_40 = { class: "mg-seg-badge" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = ["disabled", "onClick"];
const _hoisted_43 = {
  key: 0,
  class: "mg-hint"
};
const _hoisted_44 = {
  key: 1,
  class: "mg-skeleton-rows"
};
const _hoisted_45 = {
  key: 2,
  class: "mg-state mg-state--error mg-state--inline"
};
const _hoisted_46 = ["onClick"];
const _hoisted_47 = {
  key: 3,
  class: "mg-empty mg-empty--inline"
};
const _hoisted_48 = ["onClick"];
const _hoisted_49 = {
  key: 4,
  class: "mg-opts"
};
const _hoisted_50 = { class: "mg-col-label" };
const _hoisted_51 = { class: "mg-col-flag" };
const _hoisted_52 = { class: "mg-col-act" };
const _hoisted_53 = ["disabled", "onClick"];
const _hoisted_54 = ["disabled", "onClick"];
const _hoisted_55 = { class: "mg-seg" };
const _hoisted_56 = { class: "mg-seg-head" };
const _hoisted_57 = ["onClick"];
const _hoisted_58 = ["disabled", "onClick"];
const _hoisted_59 = {
  key: 0,
  class: "mg-picker"
};
const _hoisted_60 = { class: "mg-picker-head" };
const _hoisted_61 = {
  key: 0,
  class: "mg-skeleton-rows"
};
const _hoisted_62 = {
  key: 1,
  class: "mg-state mg-state--error mg-state--inline"
};
const _hoisted_63 = {
  key: 2,
  class: "mg-empty mg-empty--inline"
};
const _hoisted_64 = {
  key: 3,
  class: "mg-picker-list"
};
const _hoisted_65 = ["disabled", "onClick"];
const _hoisted_66 = ["title"];
const _hoisted_67 = { class: "mg-picker-code" };
const _hoisted_68 = { class: "mg-picker-parent" };
const _hoisted_69 = {
  key: 1,
  class: "mg-skeleton-rows"
};
const _hoisted_70 = {
  key: 2,
  class: "mg-state mg-state--error mg-state--inline"
};
const _hoisted_71 = ["onClick"];
const _hoisted_72 = {
  key: 3,
  class: "mg-empty mg-empty--inline"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = {
  key: 4,
  class: "mg-kps"
};
const _hoisted_75 = ["title"];
const _hoisted_76 = { class: "mg-kp-code" };
const _hoisted_77 = { class: "mg-kp-src" };
const _hoisted_78 = { class: "mg-kp-main" };
const _hoisted_79 = { class: "mg-kp-weight" };
const _hoisted_80 = { class: "mg-kp-act" };
const _hoisted_81 = ["disabled", "onClick"];
const _hoisted_82 = ["disabled", "onClick"];
const _hoisted_83 = { class: "mg-kp-bar" };
const _hoisted_84 = { class: "mg-kp-bar-text" };
const _hoisted_85 = { class: "mg-pager" };
const _hoisted_86 = {
  key: 1,
  class: "mg-pager-hint"
};
const DEFAULT_PER = 10;
const formTable = 'lc_shiti_safe_exam';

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
  return bound || '845a77'
})();

const pageSizeDefault = DEFAULT_PER;

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  return []
};
const totalOf = (res) => {
  const d = payloadOf(res);
  if (d && typeof d.total === 'number') return d.total
  return rowsOf(res).length
};
const affectedOf = (res) => {
  const d = payloadOf(res);
  if (d && typeof d.affected === 'number') return d.affected
  if (typeof d === 'number') return d
  if (d && typeof d.total === 'number') return d.total
  return 1
};
const idOf = (res) => {
  const d = payloadOf(res);
  if (d === null || d === undefined) return ''
  if (typeof d === 'string' || typeof d === 'number') return String(d)
  if (d.id) return String(d.id)
  return ''
};
const nowStr = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes())
};

/* ---------- 范围与口径 ---------- */
const operatorId = ref(1);
const scope = ref('mine');
const autoSwitched = ref(false);
const updatedAt = ref('--:--');
const refreshing = ref(false);

const metrics = ref({
  total: 0, draft: 0, pending: 0, active: 0, stopped: 0,
  rejected: 0, answer_missing: 0, kp_missing: 0, weight_bad: 0
});
const dimRows = ref([]);
const statState = ref('loading');
const statError = ref('');
const dimState = ref('loading');

/* ---------- 筛选 ---------- */
const stateFilter = ref('');
const flagFilter = ref('');
const typeFilter = ref('');
const keyword = ref('');
const sort = ref('recent');
const page = ref(1);
const perPage = ref(DEFAULT_PER);
const total = ref(0);

/* ---------- 卡片流 ---------- */
const cards = ref([]);
const listState = ref('loading');
const listError = ref('');
const expandedId = ref('');
const streamRef = ref(null);
let seqList = 0;

/* ---------- 展开段：选项 ---------- */
const options = ref([]);
const optState = ref('idle');
const optError = ref('');
const addingOption = ref(false);
let seqOpt = 0;

/* ---------- 展开段：知识点 ---------- */
const kps = ref([]);
const kpState = ref('idle');
const kpError = ref('');
let seqKp = 0;
const pickerOpen = ref('');
const pickRows = ref([]);
const pickState = ref('idle');
const pickError = ref('');
const pickKeyword = ref('');
const pickingId = ref('');
let seqPick = 0;
let pickTimer = null;
let kwTimer = null;

/* ---------- 模态 ---------- */
const formOpen = ref(false);
const formMode = ref('add');
const formId = ref(null);
const formTitle = ref('');
const formPreset = ref(null);
const listOpen = ref(false);
const listTitle = ref('');
const listTable = ref('lc_xuanxiang_safe_exam');
const listPreset = ref(null);

const stateKey = (name) => ({ 草稿: 'draft', 待审: 'pending', 启用: 'on', 停用: 'off' }[name] || 'unknown');
const scopeHint = computed(() => (scope.value === 'mine'
  ? '我的题 · 命题专家本人范围'
  : (operatorId.value === 1 ? '全部题 · 管理员视图（全部命题专家）' : '全部题 · 跨命题专家')));
const statChips = computed(() => ([
  { key: 'all', label: '全部', value: '', count: metrics.value.total },
  { key: 'draft', label: '草稿', value: '草稿', count: metrics.value.draft },
  { key: 'pending', label: '待审', value: '待审', count: metrics.value.pending },
  { key: 'on', label: '启用', value: '启用', count: metrics.value.active },
  { key: 'off', label: '停用', value: '停用', count: metrics.value.stopped }
]));
const filterChips = [
  { label: '全部', value: '' },
  { label: '草稿', value: '草稿' },
  { label: '待审', value: '待审' },
  { label: '启用', value: '启用' },
  { label: '停用', value: '停用' }
];
const typeChips = computed(() => {
  const map = {};
  dimRows.value.forEach((row) => {
    const key = String(row.type_id || row.type_name);
    if (!map[key]) map[key] = { type_id: String(row.type_id || ''), type_name: row.type_name || '未分类', cnt: 0 };
    map[key].cnt += Number(row.cnt || 0);
  });
  return Object.keys(map).map((k) => map[k])
});
const showGaps = computed(() => dimState.value !== 'error'
  && (Number(metrics.value.rejected) || Number(metrics.value.answer_missing)
    || Number(metrics.value.kp_missing) || Number(metrics.value.weight_bad)
    || typeChips.value.length));
const hasFilter = computed(() => Boolean(stateFilter.value || flagFilter.value || typeFilter.value || keyword.value.trim()));
const emptyText = computed(() => {
  if (keyword.value.trim()) return '没有命中的试题'
  if (flagFilter.value === 'rejected') return '没有被退回的试题'
  if (hasFilter.value) return '该筛选条件下没有试题'
  return scope.value === 'mine' ? '你名下还没有试题' : '还没有试题'
});
const emptyHint = computed(() => (hasFilter.value ? '换个条件或清除筛选再看' : '点「+ 录题」新增一道，保存后会自动置顶'));
const formPath = computed(() => '/app/' + appId + '/dynamic/' + formTable + '/form');
const listPath = computed(() => '/app/' + appId + '/dynamic/' + listTable + '/list');

const pct = (v) => Math.round(Number(v || 0) * 10000) / 100;
const weightText = (card) => pct(card.weight_sum) + '%';
const weightOk = (card) => Math.abs(Number(card.weight_sum || 0) - 1) < 0.005;
const needOptions = (card) => !['简答', '判断'].includes(card.type_name);
const canSubmit = (card) => (needOptions(card) ? Number(card.option_count) > 0 : true) && weightOk(card);
const submitHint = (card) => {
  if (!needOptions(card)) return weightOk(card) ? '提交待审' : '权重合计需为 100% 才能提交'
  if (!Number(card.option_count)) return '至少要有 1 个选项才能提交'
  if (!weightOk(card)) return '权重合计需为 100% 才能提交'
  return '提交后进入待审，管理员审核前不可再改状态'
};
const barWidth = (card) => Math.min(100, Math.max(0, pct(card.weight_sum))) + '%';
const lackText = (card) => (Math.round((100 - pct(card.weight_sum)) * 100) / 100) + '%';

/* ---------- 口径 ---------- */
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

async function loadStat() {
  statState.value = 'loading';
  statError.value = '';
  try {
    const res = await callService('mingti_gzt_stat', { scope: scope.value, ownerId: scope.value === 'mine' ? operatorId.value : '' });
    const rows = rowsOf(res);
    if (rows.length) metrics.value = Object.assign({}, metrics.value, rows[0]);
    statState.value = 'ok';
    updatedAt.value = nowStr();
  } catch (e) {
    statState.value = 'error';
    statError.value = '状态计数加载失败';
    console.error('mingti stat failed', e);
  }
}

async function loadDim() {
  dimState.value = 'loading';
  try {
    const res = await callService('mingti_gzt_dim', { scope: scope.value, ownerId: scope.value === 'mine' ? operatorId.value : '' });
    dimRows.value = rowsOf(res);
    dimState.value = 'ok';
  } catch (e) {
    dimState.value = 'error';
    console.error('mingti dim failed', e);
  }
}

async function loadCards(keepExpand) {
  const my = ++seqList;
  listState.value = 'loading';
  listError.value = '';
  try {
    const res = await callService('mingti_gzt_card_list', {
      scope: scope.value,
      ownerId: scope.value === 'mine' ? operatorId.value : '',
      state: stateFilter.value,
      flag: flagFilter.value,
      typeId: typeFilter.value,
      keyword: keyword.value.trim(),
      sort: sort.value,
      page: page.value,
      perPage: perPage.value
    });
    if (my !== seqList) return
    cards.value = rowsOf(res);
    total.value = totalOf(res);
    listState.value = 'ok';
    if (!cards.value.length && scope.value === 'mine' && operatorId.value === 1 && !autoSwitched.value) {
      autoSwitched.value = true;
      scope.value = 'all';
      ElMessage.info('你还没有属于自己的试题，已显示全部命题专家的题');
      await loadStat();
      await loadDim();
      return loadCards(false)
    }
    if (keepExpand && expandedId.value) {
      const hit = cards.value.find((c) => String(c.id) === String(expandedId.value));
      if (hit) return loadExpand(hit)
    }
    expandedId.value = '';
    options.value = [];
    kps.value = [];
    if (cards.value.length) await expandCard(cards.value[0]);
  } catch (e) {
    if (my !== seqList) return
    listState.value = 'error';
    listError.value = '卡片流加载失败，请重试';
    console.error('mingti card list failed', e);
  }
}

async function reloadCards(keepExpand) {
  await loadCards(keepExpand);
}

/* ---------- 展开 / 收起 ---------- */
async function toggleExpand(card) {
  if (String(expandedId.value) === String(card.id)) {
    expandedId.value = '';
    options.value = [];
    kps.value = [];
    pickerOpen.value = '';
    return
  }
  await expandCard(card);
}

async function expandCard(card) {
  expandedId.value = card.id;
  pickerOpen.value = '';
  pickRows.value = [];
  pickKeyword.value = '';
  await Promise.all([loadOptions(card.id), loadKps(card.id)]);
  const el = streamRef.value && streamRef.value.querySelector('.mg-card.is-open');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}

async function loadExpand(card) {
  await Promise.all([loadOptions(card.id), loadKps(card.id)]);
}

/* ---------- 选项段 ---------- */
async function loadOptions(questionId) {
  const my = ++seqOpt;
  optState.value = 'loading';
  optError.value = '';
  try {
    const res = await callService('mingti_gzt_option_list', { questionId });
    if (my !== seqOpt) return
    options.value = rowsOf(res).map((row) => Object.assign({}, row, { _busy: false }));
    optState.value = 'ok';
  } catch (e) {
    if (my !== seqOpt) return
    optState.value = 'error';
    optError.value = '选项加载失败';
    console.error('mingti option list failed', e);
  }
}

async function saveOption(card, row) {
  if (!String(row.title || '').trim()) {
    ElMessage.warning('选项内容不能为空');
    return
  }
  row._busy = true;
  try {
    const res = await callService('mingti_gzt_option_patch', {
      optionId: row.id,
      title: String(row.title).trim(),
      optionScore: Number(row.option_score || 0),
      orderNo: Number(row.order_no || 1)
    });
    if (affectedOf(res) < 1) ElMessage.warning('该选项已被他人改动，已为你刷新');
    else ElMessage.success('选项已保存');
    await loadOptions(card.id);
    await loadCards(true);
  } catch (e) {
    ElMessage.error('选项保存失败');
    console.error('option patch failed', e);
  } finally {
    row._busy = false;
  }
}

async function toggleCorrect(card, row) {
  const mode = card.type_name === '多选' ? 'multi' : 'single';
  row._busy = true;
  try {
    const res = await callService('mingti_gzt_option_flag', { questionId: card.id, optionId: row.id, mode });
    if (affectedOf(res) < 1) ElMessage.warning('正确项未变更，已为你刷新');
    await loadOptions(card.id);
  } catch (e) {
    ElMessage.error('正确项保存失败');
    console.error('option flag failed', e);
    await loadOptions(card.id);
  } finally {
    row._busy = false;
  }
}

async function addOption(card) {
  addingOption.value = true;
  try {
    const nextNo = options.value.length + 1;
    const label = String.fromCharCode(64 + Math.min(26, nextNo));
    const created = await request({
      url: '/lowCode/data/lc_xuanxiang_safe_exam',
      method: 'post',
      data: { title: '新选项', option_label: label, correct_flag: '0', option_score: 0, order_no: nextNo, del_flag: '0' }
    });
    const newId = idOf(created);
    if (!newId) throw new Error('no id returned')
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: 'lc_shiti_safe_exam',
        mainId: Number(card.id),
        fieldName: 'options',
        relateTable: 'lc_xuanxiang_safe_exam',
        relateId: Number(newId)
      }
    });
    ElMessage.success('已加一个空选项，改完内容点保存');
    await loadOptions(card.id);
    await loadCards(true);
  } catch (e) {
    ElMessage.error('新增选项失败');
    console.error('option add failed', e);
  } finally {
    addingOption.value = false;
  }
}

async function removeOption(card, row) {
  try {
    await ElMessageBox.confirm('删除选项「' + row.option_label + '」，该题的正确答案可能受影响。确认删除？', '删除选项', {
      confirmButtonText: '确认删除', cancelButtonText: '取消', type: 'warning'
    });
  } catch (e) {
    return
  }
  row._busy = true;
  try {
    await request({ url: '/lowCode/data/lc_xuanxiang_safe_exam/' + row.id, method: 'delete' });
    ElMessage.success('选项已删除');
    await loadOptions(card.id);
    await loadCards(true);
  } catch (e) {
    ElMessage.error('删除选项失败');
    console.error('option remove failed', e);
  } finally {
    row._busy = false;
  }
}

/* ---------- 知识点段 ---------- */
async function loadKps(questionId) {
  const my = ++seqKp;
  kpState.value = 'loading';
  kpError.value = '';
  try {
    const res = await callService('mingti_gzt_kp_list', { questionId });
    if (my !== seqKp) return
    kps.value = rowsOf(res).map((row) => Object.assign({}, row, { _busy: false, weight: pct(row.weight) }));
    kpState.value = 'ok';
  } catch (e) {
    if (my !== seqKp) return
    kpState.value = 'error';
    kpError.value = '知识点加载失败';
    console.error('mingti kp list failed', e);
  }
}

async function loadPick() {
  const my = ++seqPick;
  pickState.value = 'loading';
  pickError.value = '';
  try {
    const res = await callService('mingti_gzt_kp_pick', { keyword: pickKeyword.value.trim(), page: 1, perPage: 20 });
    if (my !== seqPick) return
    pickRows.value = rowsOf(res);
    pickState.value = 'ok';
  } catch (e) {
    if (my !== seqPick) return
    pickState.value = 'error';
    pickError.value = '候选知识点加载失败';
    console.error('mingti kp pick failed', e);
  }
}

function openPicker(card) {
  if (pickerOpen.value === card.id) {
    closePicker();
    return
  }
  pickerOpen.value = card.id;
  pickKeyword.value = '';
  loadPick();
}

function closePicker() {
  pickerOpen.value = '';
  pickRows.value = [];
  pickState.value = 'idle';
}

function onPickKeyword() {
  if (pickTimer) clearTimeout(pickTimer);
  pickTimer = setTimeout(() => loadPick(), 300);
}

function clearPickKeyword() {
  pickKeyword.value = '';
  loadPick();
}

async function pickKp(card, kp) {
  if (kps.value.some((row) => String(row.kp_id) === String(kp.id))) {
    ElMessage.warning('该知识点已挂在这道题上');
    return
  }
  pickingId.value = kp.id;
  try {
    const created = await request({
      url: '/lowCode/data/lc_shiti_zhishidian_safe_exam',
      method: 'post',
      data: {
        title: kp.title + ' · 试题挂接',
        main_flag: kps.value.length ? '0' : '1',
        weight: kps.value.length ? 0 : 1,
        del_flag: '0'
      }
    });
    const linkId = idOf(created);
    if (!linkId) throw new Error('no id returned')
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: 'lc_shiti_zhishidian_safe_exam',
        mainId: Number(linkId),
        fieldName: 'zhishidian_id',
        relateTable: 'lc_zhishidian_safe_exam',
        relateId: Number(kp.id)
      }
    });
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: 'lc_shiti_safe_exam',
        mainId: Number(card.id),
        fieldName: 'links',
        relateTable: 'lc_shiti_zhishidian_safe_exam',
        relateId: Number(linkId)
      }
    });
    ElMessage.success('已挂接「' + kp.title + '」');
    closePicker();
    await loadKps(card.id);
    await loadCards(true);
  } catch (e) {
    ElMessage.error('挂接知识点失败');
    console.error('kp bind failed', e);
  } finally {
    pickingId.value = '';
  }
}

async function setMain(card, row) {
  const target = row.main_flag === '1' ? '0' : '1';
  row._busy = true;
  try {
    if (target === '1') {
      const others = kps.value.filter((r) => String(r.linkId) !== String(row.linkId) && r.main_flag === '1');
      for (const other of others) {
        await callService('mingti_gzt_kp_patch', { linkId: other.linkId, mainFlag: '0', weight: Number(other.weight || 0) / 100 });
      }
    }
    const res = await callService('mingti_gzt_kp_patch', { linkId: row.linkId, mainFlag: target, weight: Number(row.weight || 0) / 100 });
    if (affectedOf(res) < 1) ElMessage.warning('主知识点未切换成功，已为你刷新');
    await loadKps(card.id);
  } catch (e) {
    ElMessage.error('主知识点切换失败');
    console.error('kp main failed', e);
    await loadKps(card.id);
  } finally {
    row._busy = false;
  }
}

async function saveWeight(card, row) {
  row._busy = true;
  try {
    const res = await callService('mingti_gzt_kp_patch', {
      linkId: row.linkId,
      mainFlag: row.main_flag === '1' ? '1' : '0',
      weight: Number(row.weight || 0) / 100
    });
    if (affectedOf(res) < 1) ElMessage.warning('权重未保存，已为你刷新');
    else ElMessage.success('权重已保存');
    await loadKps(card.id);
    await loadCards(true);
  } catch (e) {
    ElMessage.error('权重保存失败');
    console.error('kp weight failed', e);
  } finally {
    row._busy = false;
  }
}

async function unbindKp(card, row) {
  try {
    await ElMessageBox.confirm('解绑知识点「' + (row.kp_title || '') + '」，同时移除该条的权重。确认解绑？', '解绑知识点', {
      confirmButtonText: '确认解绑', cancelButtonText: '取消', type: 'warning'
    });
  } catch (e) {
    return
  }
  row._busy = true;
  try {
    await request({ url: '/lowCode/data/lc_shiti_zhishidian_safe_exam/' + row.linkId, method: 'delete' });
    ElMessage.success('已解绑');
    await loadKps(card.id);
    await loadCards(true);
  } catch (e) {
    ElMessage.error('解绑失败');
    console.error('kp unbind failed', e);
  } finally {
    row._busy = false;
  }
}

/* ---------- 提交待审 ---------- */
async function submitCard(card) {
  if (!canSubmit(card)) {
    ElMessage.warning(submitHint(card));
    return
  }
  try {
    await ElMessageBox.confirm(
      '选项 ' + card.option_count + ' 个、知识点 ' + card.kp_count + ' 条、权重合计 ' + weightText(card)
        + '。提交后进入待审，审核结果出来前不能改状态。确认提交？',
      '提交待审',
      { confirmButtonText: '确认提交', cancelButtonText: '再改改', type: 'info' }
    );
  } catch (e) {
    return
  }
  try {
    const res = await callService('mingti_gzt_submit', { questionId: card.id, operatorId: operatorId.value });
    if (affectedOf(res) < 1) ElMessage.warning('该题已提交或缺必填项，已为你刷新');
    else ElMessage.success('已提交待审');
    await loadStat();
    await loadCards(true);
  } catch (e) {
    ElMessage.error('提交失败');
    console.error('submit failed', e);
  }
}

/* ---------- 筛选与翻页 ---------- */
function applyState(value) {
  stateFilter.value = stateFilter.value === value ? '' : value;
  flagFilter.value = '';
  page.value = 1;
  loadCards(false);
}

function toggleRejected() {
  flagFilter.value = flagFilter.value === 'rejected' ? '' : 'rejected';
  stateFilter.value = '';
  page.value = 1;
  loadCards(false);
}

function toggleGap(kind) {
  if (kind === 'answer') {
    flagFilter.value = flagFilter.value === 'answer' ? '' : 'answer';
  } else if (kind === 'kp') {
    flagFilter.value = flagFilter.value === 'kp' ? '' : 'kp';
  } else {
    flagFilter.value = flagFilter.value === 'weight' ? '' : 'weight';
  }
  stateFilter.value = '';
  page.value = 1;
  loadCards(false);
}

function applyType(typeId) {
  typeFilter.value = typeFilter.value === typeId ? '' : typeId;
  page.value = 1;
  loadCards(false);
}

function onKeyword() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    page.value = 1;
    loadCards(false);
  }, 300);
}

function clearFilters() {
  stateFilter.value = '';
  flagFilter.value = '';
  typeFilter.value = '';
  keyword.value = '';
  page.value = 1;
  loadCards(false);
}

function onPage(next) {
  page.value = next;
  loadCards(false);
}

function onSize(size) {
  perPage.value = size || pageSizeDefault;
  page.value = 1;
  loadCards(false);
}

async function setScope(next) {
  if (scope.value === next) return
  scope.value = next;
  autoSwitched.value = true;
  page.value = 1;
  expandedId.value = '';
  await Promise.all([loadStat(), loadDim()]);
  await loadCards(false);
}

async function reloadAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadStat(), loadDim()]);
    await loadCards(true);
  } finally {
    refreshing.value = false;
  }
}

/* ---------- 生成页模态 ---------- */
function openForm(mode, card) {
  formMode.value = mode;
  formId.value = mode === 'view' && card ? card.id : null;
  formTitle.value = mode === 'add' ? '录题（新增试题）' : '查看试题';
  formPreset.value = mode === 'add' ? { user_id: operatorId.value } : null;
  formOpen.value = true;
}

function onSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function onFormSuccess() {
  formOpen.value = false;
  ElMessage.success('已保存');
  await Promise.all([loadStat(), loadDim()]);
  page.value = 1;
  await loadCards(false);
}

function openList(kind, card) {
  if (kind === 'options') {
    listTable.value = 'lc_xuanxiang_safe_exam';
    listTitle.value = '选项明细（只读）';
    listPreset.value = { relateMainTable: 'lc_shiti_safe_exam', relateMainId: card.id, relateFieldName: 'options' };
  } else {
    listTable.value = 'lc_shiti_zhishidian_safe_exam';
    listTitle.value = '知识点明细（只读）';
    listPreset.value = { relateMainTable: 'lc_shiti_safe_exam', relateMainId: card.id, relateFieldName: 'links' };
  }
  listOpen.value = true;
}

onMounted(async () => {
  await loadOperator();
  await Promise.all([loadStat(), loadDim()]);
  await loadCards(false);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[16] || (_cache[16] = createElementVNode("h2", { class: "mg-title" }, "命题专家题库工作台", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(scopeHint.value) + " · 更新于 " + toDisplayString(updatedAt.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("button", {
          class: normalizeClass(["mg-scope-btn", { 'is-on': scope.value === 'mine' }]),
          onClick: _cache[0] || (_cache[0] = $event => (setScope('mine')))
        }, "我的题", 2),
        createElementVNode("button", {
          class: normalizeClass(["mg-scope-btn", { 'is-on': scope.value === 'all' }]),
          onClick: _cache[1] || (_cache[1] = $event => (setScope('all')))
        }, "全部题", 2)
      ]),
      createVNode(_component_el_button, {
        class: "mg-refresh",
        size: "small",
        loading: refreshing.value,
        disabled: refreshing.value,
        onClick: reloadAll
      }, {
        default: withCtx(() => [...(_cache[17] || (_cache[17] = [
          createTextVNode("刷新", -1)
        ]))]),
        _: 1
      }, 8, ["loading", "disabled"])
    ]),
    createElementVNode("section", _hoisted_6, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(statChips.value, (s) => {
        return (openBlock(), createElementBlock("button", {
          key: s.key,
          class: normalizeClass(["mg-stat", ['mg-stat--' + s.key, { 'is-on': stateFilter.value === s.value }]]),
          disabled: statState.value === 'loading',
          onClick: $event => (applyState(s.value))
        }, [
          createElementVNode("span", _hoisted_8, toDisplayString(statState.value === 'loading' ? '--' : s.count), 1),
          createElementVNode("span", _hoisted_9, toDisplayString(s.label), 1)
        ], 10, _hoisted_7))
      }), 128)),
      (statState.value === 'error')
        ? (openBlock(), createElementBlock("span", _hoisted_10, [
            createTextVNode(toDisplayString(statError.value) + " ", 1),
            createElementVNode("button", {
              class: "mg-link",
              onClick: loadStat
            }, "retry")
          ]))
        : createCommentVNode("", true)
    ]),
    (showGaps.value)
      ? (openBlock(), createElementBlock("section", _hoisted_11, [
          createElementVNode("button", {
            class: normalizeClass(["mg-gap mg-gap--reject", { 'is-on': flagFilter.value === 'rejected' }]),
            onClick: toggleRejected
          }, [
            _cache[18] || (_cache[18] = createTextVNode(" 被退回 ", -1)),
            createElementVNode("b", null, toDisplayString(metrics.value.rejected), 1)
          ], 2),
          createElementVNode("button", {
            class: normalizeClass(["mg-gap", { 'is-on': flagFilter.value === 'answer' }]),
            onClick: _cache[2] || (_cache[2] = $event => (toggleGap('answer')))
          }, [
            _cache[19] || (_cache[19] = createTextVNode(" 缺标准答案 ", -1)),
            createElementVNode("b", null, toDisplayString(metrics.value.answer_missing), 1)
          ], 2),
          createElementVNode("button", {
            class: normalizeClass(["mg-gap", { 'is-on': flagFilter.value === 'kp' }]),
            onClick: _cache[3] || (_cache[3] = $event => (toggleGap('kp')))
          }, [
            _cache[20] || (_cache[20] = createTextVNode(" 未挂知识点 ", -1)),
            createElementVNode("b", null, toDisplayString(metrics.value.kp_missing), 1)
          ], 2),
          createElementVNode("button", {
            class: normalizeClass(["mg-gap", { 'is-on': flagFilter.value === 'weight' }]),
            onClick: _cache[4] || (_cache[4] = $event => (toggleGap('weight')))
          }, [
            _cache[21] || (_cache[21] = createTextVNode(" 权重未满 100% ", -1)),
            createElementVNode("b", null, toDisplayString(metrics.value.weight_bad), 1)
          ], 2),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "mg-gap-sep" }, null, -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(typeChips.value, (t) => {
            return (openBlock(), createElementBlock("button", {
              key: 't' + t.type_id,
              class: normalizeClass(["mg-gap mg-gap--type", { 'is-on': typeFilter.value === t.type_id }]),
              disabled: !Number(t.cnt),
              onClick: $event => (applyType(t.type_id))
            }, [
              createTextVNode(toDisplayString(t.type_name) + " ", 1),
              createElementVNode("b", null, toDisplayString(t.cnt), 1)
            ], 10, _hoisted_12))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        (openBlock(), createElementBlock(Fragment, null, renderList(filterChips, (c) => {
          return createElementVNode("button", {
            key: 'f' + c.value,
            class: normalizeClass(["mg-chip", { 'is-on': stateFilter.value === c.value && flagFilter.value === '' }]),
            onClick: $event => (applyState(c.value))
          }, toDisplayString(c.label), 11, _hoisted_15)
        }), 64))
      ]),
      createVNode(_component_el_input, {
        modelValue: keyword.value,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((keyword).value = $event)),
        class: "mg-keyword",
        size: "small",
        placeholder: "搜试题编号 / 题干",
        clearable: "",
        onInput: onKeyword
      }, null, 8, ["modelValue"]),
      createVNode(_component_el_select, {
        modelValue: sort.value,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((sort).value = $event)),
        class: "mg-sort",
        size: "small",
        onChange: _cache[7] || (_cache[7] = $event => (reloadCards(true)))
      }, {
        default: withCtx(() => [
          createVNode(_component_el_option, {
            label: "最近修改",
            value: "recent"
          }),
          createVNode(_component_el_option, {
            label: "最早修改",
            value: "oldest"
          }),
          createVNode(_component_el_option, {
            label: "按编号",
            value: "no"
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("span", _hoisted_16, "共 " + toDisplayString(total.value) + " 条", 1)
    ]),
    createElementVNode("section", {
      ref_key: "streamRef",
      ref: streamRef,
      class: "mg-stream"
    }, [
      (listState.value === 'loading')
        ? (openBlock(), createElementBlock("div", _hoisted_17, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
              return createElementVNode("div", {
                key: 'sk' + i,
                class: "mg-skeleton-card"
              })
            }), 64))
          ]))
        : (listState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createElementVNode("p", null, toDisplayString(listError.value || '卡片流加载失败'), 1),
              createElementVNode("button", {
                class: "mg-btn",
                onClick: _cache[8] || (_cache[8] = $event => (reloadCards(false)))
              }, "重试")
            ]))
          : (!cards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                createElementVNode("p", null, toDisplayString(emptyText.value), 1),
                createElementVNode("span", null, toDisplayString(emptyHint.value), 1),
                (hasFilter.value)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      size: "small",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    }))
                  : (openBlock(), createBlock(_component_el_button, {
                      key: 1,
                      size: "small",
                      type: "primary",
                      onClick: _cache[9] || (_cache[9] = $event => (openForm('add', null)))
                    }, {
                      default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                        createTextVNode("+ 录题", -1)
                      ]))]),
                      _: 1
                    }))
              ]))
            : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(cards.value, (card) => {
                return (openBlock(), createElementBlock("article", {
                  key: card.id,
                  class: normalizeClass(["mg-card", { 'is-open': expandedId.value === card.id, 'is-off': card.state_name === '停用' }]),
                  "aria-selected": expandedId.value === card.id,
                  onDblclick: $event => (toggleExpand(card))
                }, [
                  createElementVNode("div", _hoisted_21, [
                    createElementVNode("span", {
                      class: normalizeClass(["mg-tag", 'mg-tag--' + stateKey(card.state_name)])
                    }, toDisplayString(card.state_name || '未知状态'), 3),
                    createElementVNode("span", _hoisted_22, toDisplayString(card.question_no), 1),
                    createElementVNode("span", _hoisted_23, toDisplayString(card.type_name) + " · " + toDisplayString(card.diff_name || '未定难度'), 1),
                    createElementVNode("span", {
                      class: "mg-card-used",
                      title: '被引用 ' + card.used_count + ' 次'
                    }, "引用 " + toDisplayString(card.used_count), 9, _hoisted_24),
                    createElementVNode("span", _hoisted_25, [
                      createElementVNode("button", {
                        class: "mg-link",
                        onClick: withModifiers($event => (openForm('view', card)), ["stop"])
                      }, "详情", 8, _hoisted_26),
                      createElementVNode("button", {
                        class: "mg-btn mg-btn--tiny",
                        onClick: withModifiers($event => (toggleExpand(card)), ["stop"])
                      }, toDisplayString(expandedId.value === card.id ? '收起' : '展开'), 9, _hoisted_27)
                    ])
                  ]),
                  createElementVNode("p", {
                    class: "mg-card-title",
                    title: card.title,
                    onDblclick: $event => (toggleExpand(card))
                  }, toDisplayString(card.title), 41, _hoisted_28),
                  (card.reject_note)
                    ? (openBlock(), createElementBlock("p", _hoisted_29, "退回原因：" + toDisplayString(card.reject_note), 1))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_30, [
                    createElementVNode("span", _hoisted_31, "选项 " + toDisplayString(card.option_count), 1),
                    createElementVNode("span", _hoisted_32, "知识点 " + toDisplayString(card.kp_count), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["mg-count", { 'is-warn': !weightOk(card) }])
                    }, "权重合计 " + toDisplayString(weightText(card)), 3),
                    (String(card.answer_missing) === '1')
                      ? (openBlock(), createElementBlock("span", _hoisted_33, "缺答案"))
                      : createCommentVNode("", true),
                    (card.main_kp)
                      ? (openBlock(), createElementBlock("span", {
                          key: 1,
                          class: "mg-main-kp",
                          title: card.main_kp
                        }, "主考点：" + toDisplayString(card.main_kp), 9, _hoisted_34))
                      : createCommentVNode("", true),
                    _cache[25] || (_cache[25] = createElementVNode("span", { class: "mg-foot-space" }, null, -1)),
                    (card.state_name === '草稿')
                      ? (openBlock(), createElementBlock("button", {
                          key: 2,
                          class: "mg-btn mg-btn--primary",
                          disabled: !canSubmit(card),
                          title: submitHint(card),
                          onClick: withModifiers($event => (submitCard(card)), ["stop"])
                        }, " 提交待审 ", 8, _hoisted_35))
                      : (openBlock(), createElementBlock("span", _hoisted_36, "仅草稿可提交"))
                  ]),
                  (expandedId.value === card.id)
                    ? (openBlock(), createElementBlock("div", _hoisted_37, [
                        createElementVNode("div", _hoisted_38, [
                          createElementVNode("div", _hoisted_39, [
                            _cache[26] || (_cache[26] = createElementVNode("span", { class: "mg-seg-title" }, "选项", -1)),
                            createElementVNode("span", _hoisted_40, toDisplayString(options.value.length), 1),
                            createElementVNode("button", {
                              class: "mg-link",
                              onClick: $event => (openList('options', card))
                            }, "明细", 8, _hoisted_41),
                            (needOptions(card))
                              ? (openBlock(), createElementBlock("button", {
                                  key: 0,
                                  class: "mg-btn mg-btn--tiny",
                                  disabled: addingOption.value,
                                  onClick: $event => (addOption(card))
                                }, "+ 加一个选项", 8, _hoisted_42))
                              : createCommentVNode("", true)
                          ]),
                          (!needOptions(card))
                            ? (openBlock(), createElementBlock("p", _hoisted_43, toDisplayString(card.type_name) + "题型不需要选项，可直接提交", 1))
                            : (optState.value === 'loading')
                              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                                  (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                                    return createElementVNode("div", {
                                      key: 'os' + i,
                                      class: "mg-skeleton-row"
                                    })
                                  }), 64))
                                ]))
                              : (optState.value === 'error')
                                ? (openBlock(), createElementBlock("div", _hoisted_45, [
                                    createElementVNode("span", null, toDisplayString(optError.value || '选项加载失败'), 1),
                                    createElementVNode("button", {
                                      class: "mg-link",
                                      onClick: $event => (loadOptions(card.id))
                                    }, "retry", 8, _hoisted_46)
                                  ]))
                                : (!options.value.length)
                                  ? (openBlock(), createElementBlock("div", _hoisted_47, [
                                      _cache[27] || (_cache[27] = createElementVNode("p", null, "该题还没有选项", -1)),
                                      _cache[28] || (_cache[28] = createElementVNode("span", null, "选择题至少要有一个选项才能提交待审", -1)),
                                      createElementVNode("button", {
                                        class: "mg-link",
                                        onClick: $event => (addOption(card))
                                      }, "+ 加一个选项", 8, _hoisted_48)
                                    ]))
                                  : (openBlock(), createElementBlock("div", _hoisted_49, [
                                      _cache[29] || (_cache[29] = createStaticVNode("<div class=\"mg-opt-head\" data-v-7ffe5c60><span class=\"mg-col-label\" data-v-7ffe5c60>标记</span><span class=\"mg-col-title\" data-v-7ffe5c60>选项内容</span><span class=\"mg-col-num\" data-v-7ffe5c60>分值</span><span class=\"mg-col-num\" data-v-7ffe5c60>排序</span><span class=\"mg-col-flag\" data-v-7ffe5c60>正确</span><span class=\"mg-col-act\" data-v-7ffe5c60>操作</span></div>", 1)),
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(options.value, (row) => {
                                        return (openBlock(), createElementBlock("div", {
                                          key: row.id,
                                          class: normalizeClass(["mg-opt-row", { 'is-right': row.correct_flag === '1' }])
                                        }, [
                                          createElementVNode("span", _hoisted_50, toDisplayString(row.option_label), 1),
                                          createVNode(_component_el_input, {
                                            modelValue: row.title,
                                            "onUpdate:modelValue": $event => ((row.title) = $event),
                                            class: "mg-col-title",
                                            size: "small",
                                            maxlength: "200",
                                            title: row.title
                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "title"]),
                                          createVNode(_component_el_input_number, {
                                            modelValue: row.option_score,
                                            "onUpdate:modelValue": $event => ((row.option_score) = $event),
                                            class: "mg-col-num",
                                            size: "small",
                                            min: 0,
                                            max: 100,
                                            step: 0.5,
                                            controls: false
                                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                          createVNode(_component_el_input_number, {
                                            modelValue: row.order_no,
                                            "onUpdate:modelValue": $event => ((row.order_no) = $event),
                                            class: "mg-col-num",
                                            size: "small",
                                            min: 1,
                                            max: 999,
                                            controls: false
                                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                          createElementVNode("span", _hoisted_51, [
                                            createVNode(_component_el_switch, {
                                              "model-value": row.correct_flag === '1',
                                              size: "small",
                                              loading: row._busy,
                                              disabled: row._busy,
                                              onChange: $event => (toggleCorrect(card, row))
                                            }, null, 8, ["model-value", "loading", "disabled", "onChange"])
                                          ]),
                                          createElementVNode("span", _hoisted_52, [
                                            createElementVNode("button", {
                                              class: "mg-btn mg-btn--tiny",
                                              disabled: row._busy,
                                              onClick: $event => (saveOption(card, row))
                                            }, "保存", 8, _hoisted_53),
                                            createElementVNode("button", {
                                              class: "mg-link mg-link--danger",
                                              disabled: row._busy,
                                              onClick: $event => (removeOption(card, row))
                                            }, "删除", 8, _hoisted_54)
                                          ])
                                        ], 2))
                                      }), 128))
                                    ]))
                        ]),
                        createElementVNode("div", _hoisted_55, [
                          createElementVNode("div", _hoisted_56, [
                            _cache[30] || (_cache[30] = createElementVNode("span", { class: "mg-seg-title" }, "知识点", -1)),
                            createElementVNode("span", {
                              class: normalizeClass(["mg-seg-badge", { 'is-warn': !weightOk(card) }])
                            }, "合计 " + toDisplayString(weightText(card)), 3),
                            createElementVNode("button", {
                              class: "mg-link",
                              onClick: $event => (openList('links', card))
                            }, "明细", 8, _hoisted_57),
                            createElementVNode("button", {
                              class: "mg-btn mg-btn--tiny",
                              disabled: pickerOpen.value === card.id,
                              onClick: $event => (openPicker(card))
                            }, " + 挂知识点 ", 8, _hoisted_58)
                          ]),
                          (pickerOpen.value === card.id)
                            ? (openBlock(), createElementBlock("div", _hoisted_59, [
                                createElementVNode("div", _hoisted_60, [
                                  createVNode(_component_el_input, {
                                    modelValue: pickKeyword.value,
                                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((pickKeyword).value = $event)),
                                    size: "small",
                                    placeholder: "搜知识点名称 / 编码",
                                    clearable: "",
                                    onInput: onPickKeyword
                                  }, null, 8, ["modelValue"]),
                                  createElementVNode("button", {
                                    class: "mg-link",
                                    onClick: closePicker
                                  }, "收起")
                                ]),
                                (pickState.value === 'loading')
                                  ? (openBlock(), createElementBlock("div", _hoisted_61, [
                                      (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                                        return createElementVNode("div", {
                                          key: 'ps' + i,
                                          class: "mg-skeleton-row"
                                        })
                                      }), 64))
                                    ]))
                                  : (pickState.value === 'error')
                                    ? (openBlock(), createElementBlock("div", _hoisted_62, [
                                        createElementVNode("span", null, toDisplayString(pickError.value || '候选知识点加载失败'), 1),
                                        createElementVNode("button", {
                                          class: "mg-link",
                                          onClick: loadPick
                                        }, "retry")
                                      ]))
                                    : (!pickRows.value.length)
                                      ? (openBlock(), createElementBlock("div", _hoisted_63, [
                                          _cache[31] || (_cache[31] = createElementVNode("p", null, "知识库里没有匹配的知识点", -1)),
                                          createElementVNode("button", {
                                            class: "mg-link",
                                            onClick: clearPickKeyword
                                          }, "清除关键词")
                                        ]))
                                      : (openBlock(), createElementBlock("div", _hoisted_64, [
                                          (openBlock(true), createElementBlock(Fragment, null, renderList(pickRows.value, (kp) => {
                                            return (openBlock(), createElementBlock("button", {
                                              key: 'kp' + kp.id,
                                              class: "mg-picker-item",
                                              disabled: pickingId.value === kp.id,
                                              onClick: $event => (pickKp(card, kp))
                                            }, [
                                              createElementVNode("span", {
                                                class: "mg-picker-title",
                                                title: kp.title
                                              }, toDisplayString(kp.title), 9, _hoisted_66),
                                              createElementVNode("span", _hoisted_67, toDisplayString(kp.node_code), 1),
                                              createElementVNode("span", _hoisted_68, toDisplayString(kp.parent_name), 1)
                                            ], 8, _hoisted_65))
                                          }), 128))
                                        ]))
                              ]))
                            : createCommentVNode("", true),
                          (kpState.value === 'loading')
                            ? (openBlock(), createElementBlock("div", _hoisted_69, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                                  return createElementVNode("div", {
                                    key: 'ks' + i,
                                    class: "mg-skeleton-row"
                                  })
                                }), 64))
                              ]))
                            : (kpState.value === 'error')
                              ? (openBlock(), createElementBlock("div", _hoisted_70, [
                                  createElementVNode("span", null, toDisplayString(kpError.value || '知识点加载失败'), 1),
                                  createElementVNode("button", {
                                    class: "mg-link",
                                    onClick: $event => (loadKps(card.id))
                                  }, "retry", 8, _hoisted_71)
                                ]))
                              : (!kps.value.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_72, [
                                    _cache[32] || (_cache[32] = createElementVNode("p", null, "还没挂知识点", -1)),
                                    _cache[33] || (_cache[33] = createElementVNode("span", null, "挂接并设置主知识点与权重后才好按知识点组卷", -1)),
                                    createElementVNode("button", {
                                      class: "mg-link",
                                      onClick: $event => (openPicker(card))
                                    }, "+ 挂知识点", 8, _hoisted_73)
                                  ]))
                                : (openBlock(), createElementBlock("div", _hoisted_74, [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(kps.value, (row) => {
                                      return (openBlock(), createElementBlock("div", {
                                        key: row.linkId,
                                        class: normalizeClass(["mg-kp-row", { 'is-main': row.main_flag === '1' }])
                                      }, [
                                        createElementVNode("span", {
                                          class: "mg-kp-title",
                                          title: row.kp_title
                                        }, toDisplayString(row.kp_title || '（知识点已失效）'), 9, _hoisted_75),
                                        createElementVNode("span", _hoisted_76, toDisplayString(row.node_code), 1),
                                        createElementVNode("span", _hoisted_77, toDisplayString(row.source_name), 1),
                                        createElementVNode("span", _hoisted_78, [
                                          createVNode(_component_el_switch, {
                                            "model-value": row.main_flag === '1',
                                            size: "small",
                                            loading: row._busy,
                                            disabled: row._busy,
                                            onChange: $event => (setMain(card, row))
                                          }, null, 8, ["model-value", "loading", "disabled", "onChange"]),
                                          _cache[34] || (_cache[34] = createElementVNode("em", null, "主知识点", -1))
                                        ]),
                                        createElementVNode("span", _hoisted_79, [
                                          createVNode(_component_el_input_number, {
                                            modelValue: row.weight,
                                            "onUpdate:modelValue": $event => ((row.weight) = $event),
                                            size: "small",
                                            min: 0,
                                            max: 100,
                                            step: 5,
                                            controls: false
                                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                          _cache[35] || (_cache[35] = createElementVNode("em", null, "%", -1))
                                        ]),
                                        createElementVNode("span", _hoisted_80, [
                                          createElementVNode("button", {
                                            class: "mg-btn mg-btn--tiny",
                                            disabled: row._busy,
                                            onClick: $event => (saveWeight(card, row))
                                          }, "保存", 8, _hoisted_81),
                                          createElementVNode("button", {
                                            class: "mg-link mg-link--danger",
                                            disabled: row._busy,
                                            onClick: $event => (unbindKp(card, row))
                                          }, "解绑", 8, _hoisted_82)
                                        ])
                                      ], 2))
                                    }), 128)),
                                    createElementVNode("div", _hoisted_83, [
                                      createElementVNode("div", {
                                        class: normalizeClass(["mg-kp-bar-fill", { 'is-warn': !weightOk(card) }]),
                                        style: normalizeStyle({ width: barWidth(card) })
                                      }, null, 6),
                                      createElementVNode("span", _hoisted_84, toDisplayString(weightOk(card) ? '权重合计已满 100%' : '还差 ' + lackText(card)), 1)
                                    ])
                                  ]))
                        ])
                      ]))
                    : createCommentVNode("", true)
                ], 42, _hoisted_20))
              }), 128))
    ], 512),
    createElementVNode("div", _hoisted_85, [
      (total.value > 0)
        ? (openBlock(), createBlock(_component_el_pagination, {
            key: 0,
            "current-page": page.value,
            "onUpdate:currentPage": _cache[11] || (_cache[11] = $event => ((page).value = $event)),
            "page-size": perPage.value,
            "onUpdate:pageSize": _cache[12] || (_cache[12] = $event => ((perPage).value = $event)),
            "page-sizes": [10, 20, 50],
            layout: "total, sizes, prev, pager, next",
            total: total.value,
            small: "",
            background: "",
            onCurrentChange: onPage,
            onSizeChange: onSize
          }, null, 8, ["current-page", "page-size", "total"]))
        : (openBlock(), createElementBlock("span", _hoisted_86, "共 " + toDisplayString(total.value) + " 道试题", 1))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "mg-dialog",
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
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((listOpen).value = $event)),
      title: listTitle.value,
      width: "90%",
      class: "mg-dialog",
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
              onSuccess: _cache[14] || (_cache[14] = $event => (listOpen.value = false))
            }, null, 8, ["path", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7ffe5c60"]]);

export { Page, Page as default };
