const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createVNode, withCtx, createTextVNode, createCommentVNode, Fragment, renderList, withKeys, withModifiers, createBlock, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zj-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "zj-head" };
const _hoisted_3 = { class: "zj-head-title" };
const _hoisted_4 = { class: "zj-sub" };
const _hoisted_5 = {
  class: "zj-metrics",
  role: "group",
  "aria-label": "组卷指标"
};
const _hoisted_6 = { class: "zj-metric-num" };
const _hoisted_7 = { class: "zj-metric-num" };
const _hoisted_8 = { class: "zj-metric-num" };
const _hoisted_9 = { class: "zj-metric-num" };
const _hoisted_10 = { class: "zj-head-ops" };
const _hoisted_11 = {
  class: "zj-scope",
  role: "group",
  "aria-label": "数据范围"
};
const _hoisted_12 = {
  key: 0,
  class: "zj-hint"
};
const _hoisted_13 = { class: "zj-body" };
const _hoisted_14 = {
  class: "zj-col zj-col--queue",
  "aria-label": "命题队列"
};
const _hoisted_15 = { class: "zj-col-head" };
const _hoisted_16 = { class: "zj-col-count" };
const _hoisted_17 = { class: "zj-filters" };
const _hoisted_18 = { class: "zj-chips" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = {
  key: 0,
  class: "zj-skeleton"
};
const _hoisted_21 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_22 = {
  key: 2,
  class: "zj-empty"
};
const _hoisted_23 = {
  key: 3,
  class: "zj-cards"
};
const _hoisted_24 = ["aria-selected", "onClick"];
const _hoisted_25 = { class: "zj-card-top" };
const _hoisted_26 = ["title"];
const _hoisted_27 = { class: "zj-card-meta" };
const _hoisted_28 = { class: "zj-mono" };
const _hoisted_29 = { class: "zj-card-foot" };
const _hoisted_30 = { class: "zj-time" };
const _hoisted_31 = ["disabled", "onClick"];
const _hoisted_32 = { class: "zj-col-foot" };
const _hoisted_33 = {
  key: 1,
  class: "zj-foot-hint"
};
const _hoisted_34 = {
  class: "zj-col zj-col--check",
  "aria-label": "结构校验与抽题规则"
};
const _hoisted_35 = { class: "zj-col-head zj-col-head--tabs" };
const _hoisted_36 = { class: "zj-col-body" };
const _hoisted_37 = {
  key: 0,
  class: "zj-empty"
};
const _hoisted_38 = {
  key: 0,
  class: "zj-skeleton zj-skeleton--wide"
};
const _hoisted_39 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_40 = {
  key: 2,
  class: "zj-empty"
};
const _hoisted_41 = { class: "zj-checks" };
const _hoisted_42 = { class: "zj-check-main" };
const _hoisted_43 = { class: "zj-check-name" };
const _hoisted_44 = { class: "zj-check-nums" };
const _hoisted_45 = { class: "zj-check-bar" };
const _hoisted_46 = {
  key: 0,
  class: "zj-skeleton zj-skeleton--wide"
};
const _hoisted_47 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_48 = {
  key: 2,
  class: "zj-empty"
};
const _hoisted_49 = {
  key: 0,
  class: "zj-col-foot"
};
const _hoisted_50 = {
  key: 1,
  class: "zj-foot-hint"
};
const _hoisted_51 = {
  class: "zj-col zj-col--act",
  "aria-label": "处置"
};
const _hoisted_52 = { class: "zj-col-head" };
const _hoisted_53 = { class: "zj-col-count" };
const _hoisted_54 = { class: "zj-col-body" };
const _hoisted_55 = {
  key: 0,
  class: "zj-empty"
};
const _hoisted_56 = { class: "zj-desc" };
const _hoisted_57 = ["title"];
const _hoisted_58 = { class: "zj-mono" };
const _hoisted_59 = { class: "zj-actions" };
const _hoisted_60 = ["disabled"];
const _hoisted_61 = ["disabled"];
const _hoisted_62 = ["disabled"];
const _hoisted_63 = {
  key: 0,
  class: "zj-warn"
};
const _hoisted_64 = { class: "zj-timeline" };
const _hoisted_65 = { class: "zj-node is-done" };
const _hoisted_66 = { class: "zj-node is-done" };
const _hoisted_67 = { class: "zj-copy-summary" };
const _hoisted_68 = {
  key: 0,
  class: "zj-steps"
};
const _hoisted_69 = {
  key: 1,
  class: "zj-warn"
};
const _hoisted_70 = {
  key: 0,
  class: "zj-state"
};
const _hoisted_71 = { class: "zj-desc zj-desc--mini" };
const _hoisted_72 = {
  key: 1,
  class: "zj-ok"
};
const _hoisted_73 = {
  key: 2,
  class: "zj-warn"
};
const PAGE_SIZE = 10;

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
  const matched = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return matched ? matched[1] : '845a77'
})();

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const postData = (table, body) => request({ url: '/lowCode/data/' + table, method: 'post', data: body });
const bindRelation = async (body) => {
  const res = await request({ url: '/lowCode/data/relations/bind', method: 'post', data: body });
  if (res && res.code && res.code !== 200) throw new Error('关联绑定失败：' + (res.msg || res.code))
  return res
};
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
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const pad = (n) => String(n).padStart(2, '0');
const stamp = () => {
  const d = new Date();
  return pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds())
};
const money = (v) => {
  const n = Number(v || 0);
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
};

const currentUserId = ref('1');
const currentUserName = ref('');
const scope = ref('mine');
const stateFilter = ref('');
const keyword = ref('');
const queuePage = ref(1);
const queueTotal = ref(0);
const queueRows = ref([]);
const queueState = ref('loading');
const queueError = ref('');
const selectedId = ref('');
const selected = computed(() => queueRows.value.find((row) => String(row.id) === String(selectedId.value)) || null);
const hint = ref('');
const badOn = ref(false);
const refreshing = ref(false);

const metrics = ref({ my_total: 0, my_draft: 0, my_published: 0, my_bad: 0, all_total: 0 });
const statRows = ref([]);
const dictStates = ref([]);
const dictWorks = ref([]);
const queueSeq = ref(0);
const checkSeq = ref(0);
const ruleSeq = ref(0);

const midTab = ref('check');
const checks = ref([]);
const checkState = ref('idle');
const checkError = ref('');
const ruleRows = ref([]);
const ruleTotal = ref(0);
const rulePage = ref(1);
const ruleState = ref('idle');
const ruleError = ref('');

const allPass = computed(() => checks.value.length > 0 && checks.value.every((ck) => ck.pass_flag === '1'));
const badCount = computed(() => checks.value.filter((ck) => ck.pass_flag !== '1').length);
const headSub = computed(() => {
  const who = currentUserName.value ? currentUserName.value + ' ' : '';
  return who + '选卷 → 核对四项结构 → 复制或续编 · 服务回读于 ' + (lastRefresh.value || '--:--')
});
const lastRefresh = ref('');
const chips = computed(() => {
  const map = {};
  statRows.value.forEach((row) => {
    map[row.state_name] = (map[row.state_name] || 0) + Number(row.cnt || 0);
  });
  const all = Object.keys(map).reduce((sum, key) => sum + map[key], 0);
  return [
    { label: '全部', value: '', count: all },
    { label: '草稿', value: '草稿', count: map['草稿'] || 0 },
    { label: '已发布', value: '已发布', count: map['已发布'] || 0 },
    { label: '已停用', value: '已停用', count: map['已停用'] || 0 }
  ]
});

const stateClass = (name) => {
  if (name === '草稿') return 'zj-tag--draft'
  if (name === '已发布') return 'zj-tag--published'
  if (name === '已停用') return 'zj-tag--stopped'
  return 'zj-tag--draft'
};
const formatDiff = (ck) => {
  const v = Number(ck.diff_value || 0);
  if (!v) return '差 0'
  return (v > 0 ? '+' : '') + money(v)
};
const barWidth = (ck) => {
  if (ck.pass_flag === '1') return '100%'
  const actual = Number(ck.actual_value || 0);
  const expect = Number(ck.expect_value || 0);
  if (!expect) return '18%'
  return Math.max(8, Math.min(100, Math.round((actual / expect) * 100))) + '%'
};
const scopeAuthorId = () => (scope.value === 'mine' ? String(currentUserId.value || '') : '');

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || {};
    currentUserId.value = String(user.userId || user.id || currentUserId.value);
    currentUserName.value = user.nickName || user.userName || '';
  } catch (e) {
    currentUserId.value = '1';
  }
};

const loadMetrics = async () => {
  try {
    const rows = rowsOf(await callService('shijuan_desk_metrics', { authorId: String(currentUserId.value || '') }));
    const row = rows[0] || {};
    metrics.value = {
      my_total: Number(row.my_total || 0),
      my_draft: Number(row.my_draft || 0),
      my_published: Number(row.my_published || 0),
      my_bad: Number(row.my_bad || 0),
      all_total: Number(row.all_total || 0)
    };
  } catch (e) {
    hint.value = '指标加载失败：' + msgOf(e);
  }
};

const applyDict = (rows) => {
  const states = [];
  const works = [];
  const seenState = {};
  const seenWork = {};
  rows.forEach((row) => {
    if (row.state_name && !seenState[row.state_name]) {
      seenState[row.state_name] = true;
      states.push({ state_id: row.state_id, state_name: row.state_name });
    }
    if (row.work_name && !seenWork[row.work_id]) {
      seenWork[row.work_id] = true;
      works.push({ work_id: row.work_id, work_name: row.work_name });
    }
  });
  dictStates.value = states;
  dictWorks.value = works;
};

const loadDict = async () => {
  try {
    applyDict(rowsOf(await callService('shijuan_desk_state_stat', { authorId: '' })));
  } catch (e) {
    dictStates.value = [];
    dictWorks.value = [];
  }
};

const loadStat = async () => {
  try {
    statRows.value = rowsOf(await callService('shijuan_desk_state_stat', { authorId: scopeAuthorId() }));
  } catch (e) {
    statRows.value = [];
  }
};

const applyFallbackHint = () => {
  if (scope.value === 'mine' && metrics.value.my_total === 0) {
    scope.value = 'all';
    hint.value = '当前账号名下无卷，已显示全部卷';
    return true
  }
  return false
};

const loadQueue = async (resetPage) => {
  if (resetPage) queuePage.value = 1;
  const token = ++queueSeq.value;
  queueState.value = 'loading';
  queueError.value = '';
  try {
    const res = await callService('shijuan_desk_paper_list', {
      scope: scope.value,
      authorId: scopeAuthorId(),
      state: stateFilter.value,
      keyword: (keyword.value || '').trim(),
      page: queuePage.value,
      perPage: PAGE_SIZE
    });
    if (token !== queueSeq.value) return
    const rows = rowsOf(res);
    queueRows.value = rows;
    queueTotal.value = totalOf(res);
    queueState.value = rows.length ? 'ready' : 'empty';
    lastRefresh.value = new Date().toTimeString().slice(0, 5);
    if (!rows.length) {
      selectedId.value = '';
      checks.value = [];
      checkState.value = 'idle';
      ruleRows.value = [];
      ruleTotal.value = 0;
      ruleState.value = 'idle';
      return
    }
    const keep = rows.find((row) => String(row.id) === String(selectedId.value));
    const next = keep || rows[0];
    selectedId.value = String(next.id);
    await loadChecks();
    if (midTab.value === 'rules') await loadRules();
  } catch (e) {
    if (token !== queueSeq.value) return
    queueState.value = 'error';
    queueError.value = msgOf(e);
  }
};

const loadChecks = async () => {
  if (!selectedId.value) return
  const token = ++checkSeq.value;
  checkState.value = 'loading';
  checkError.value = '';
  try {
    const rows = rowsOf(await callService('shijuan_desk_structure_check', { paperId: selectedId.value }));
    if (token !== checkSeq.value) return
    checks.value = rows;
    checkState.value = rows.length ? 'ready' : 'empty';
  } catch (e) {
    if (token !== checkSeq.value) return
    checks.value = [];
    checkState.value = 'error';
    checkError.value = msgOf(e);
  }
};

const loadRules = async () => {
  if (!selectedId.value) return
  const token = ++ruleSeq.value;
  ruleState.value = 'loading';
  ruleError.value = '';
  try {
    const res = await callService('shijuan_desk_rule_list', {
      paperId: selectedId.value,
      page: rulePage.value,
      perPage: PAGE_SIZE
    });
    if (token !== ruleSeq.value) return
    const rows = rowsOf(res);
    ruleRows.value = rows;
    ruleTotal.value = totalOf(res);
    ruleState.value = rows.length ? 'ready' : 'empty';
  } catch (e) {
    if (token !== ruleSeq.value) return
    ruleRows.value = [];
    ruleState.value = 'error';
    ruleError.value = msgOf(e);
  }
};

const selectPaper = async (row) => {
  if (!row) return
  selectedId.value = String(row.id);
  rulePage.value = 1;
  const url = new URL(location.href);
  url.searchParams.set('paperId', selectedId.value);
  history.replaceState(null, '', url);
  await loadChecks();
  if (midTab.value === 'rules') await loadRules();
};

const moveCard = (delta) => {
  if (!queueRows.value.length) return
  const idx = queueRows.value.findIndex((row) => String(row.id) === String(selectedId.value));
  const next = Math.min(queueRows.value.length - 1, Math.max(0, (idx < 0 ? 0 : idx) + delta));
  selectPaper(queueRows.value[next]);
};

const onQueuePage = (page) => {
  queuePage.value = page;
  loadQueue();
};
const onRulePage = (page) => {
  rulePage.value = page;
  loadRules();
};
const onTabChange = (name) => {
  if (name === 'rules' && selectedId.value) loadRules();
};
let keywordTimer = null;
const onKeyword = () => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => loadQueue(true), 300);
};
const clearKeyword = () => {
  keyword.value = '';
  loadQueue(true);
};
const setScope = (next) => {
  scope.value = next;
  hint.value = '';
  badOn.value = false;
  loadStat();
  loadQueue(true);
};
const setState = (value) => {
  stateFilter.value = value;
  badOn.value = false;
  loadQueue(true);
};
const focusMine = () => {
  stateFilter.value = '';
  setScope('mine');
};
const focusState = (name) => {
  stateFilter.value = name;
  badOn.value = false;
  scope.value = 'mine';
  loadStat();
  loadQueue(true);
};
const focusBad = () => {
  badOn.value = true;
  hint.value = '结构未过 ' + metrics.value.my_bad + ' 张：逐张点开中栏四项看差额，红项即未过';
  midTab.value = 'check';
  if (selectedId.value) loadChecks();
};

const refreshAll = async () => {
  refreshing.value = true;
  hint.value = '';
  try {
    await Promise.all([loadUser(), loadDict(), loadMetrics()]);
    applyFallbackHint();
    await loadStat();
    await loadQueue(false);
  } finally {
    refreshing.value = false;
  }
};

const copyBusy = ref(false);
const copyDialog = ref(false);
const copyForm = ref({ title: '', paper_no: '', category_id: '' });
const copySteps = ref([]);
const copyFailed = ref(false);
const copySourceMeta = ref({ part_count: 0, item_count: 0, rule_count: 0 });
const copySummary = computed(() => {
  const m = copySourceMeta.value;
  return '将克隆：' + m.part_count + ' 道大题 / ' + m.item_count + ' 道试题 / ' + m.rule_count + ' 条规则'
});
const draftStateId = () => {
  const hit = dictStates.value.find((s) => s.state_name === '草稿');
  return hit ? hit.state_id : ''
};
const setStep = (key, text, state) => {
  const exist = copySteps.value.find((step) => step.key === key);
  if (exist) {
    exist.state = state;
    return
  }
  copySteps.value.push({ key: key, text: text, state: state });
};
const findPaperIdByNo = async (paperNo) => {
  const res = await callService('shijuan_desk_paper_list', {
    scope: 'all', authorId: '', state: '', keyword: paperNo, page: 1, perPage: 5
  });
  const rows = rowsOf(res);
  const hit = rows.find((row) => String(row.paper_no) === String(paperNo));
  return hit ? String(hit.id) : ''
};
const openCopy = async (row) => {
  const target = row || selected.value;
  if (!target) return
  copyForm.value = {
    title: target.title + '（副本）',
    paper_no: target.paper_no + '-C' + stamp(),
    category_id: String(target.category_id || '')
  };
  copySteps.value = [];
  copyFailed.value = false;
  copySourceMeta.value = { part_count: 0, item_count: 0, rule_count: 0 };
  copyDialog.value = true;
  try {
    const rows = rowsOf(await callService('shijuan_desk_copy_source', { paperId: target.id }));
    copySourceMeta.value = {
      part_count: rows.filter((r) => r.row_type === 'part').length,
      item_count: rows.filter((r) => r.row_type === 'item').length,
      rule_count: rows.filter((r) => r.row_type === 'rule').length
    };
  } catch (e) {
    copySourceMeta.value = { part_count: Number(target.part_count || 0), item_count: Number(target.item_count || 0), rule_count: 0 };
  }
};
const confirmCopy = async () => {
  const src = selected.value;
  if (!src) return
  if (!copyForm.value.title.trim() || !copyForm.value.paper_no.trim()) {
    ElMessage.warning('新卷名称与编号不能为空');
    return
  }
  const draft = draftStateId();
  if (!draft) {
    ElMessage.error('缺少草稿状态字典，无法建卷，请联系管理员');
    return
  }
  copyBusy.value = true;
  copySteps.value = [];
  try {
    setStep('paper', '建新卷（草稿）', 'doing');
    const created = await postData('lc_shijuan_safe_exam', {
      title: copyForm.value.title.trim(),
      paper_no: copyForm.value.paper_no.trim(),
      category_id: copyForm.value.category_id,
      build_mode: src.build_mode || '手工组卷',
      total_score: src.total_score,
      pass_score: src.pass_score,
      duration_min: src.duration_min,
      biz_state: draft,
      author_name: currentUserId.value,
      summary: src.summary || ''
    });
    const newPaperId = String(payloadOf(created) || '') || (await findPaperIdByNo(copyForm.value.paper_no.trim()));
    if (!newPaperId) throw new Error('新卷已提交但未回读到 id，请刷新队列后重试')
    setStep('paper', '建新卷（草稿）', 'done');

    setStep('source', '读取原卷结构', 'doing');
    const sourceRows = rowsOf(await callService('shijuan_desk_copy_source', { paperId: src.id }));
    const parts = sourceRows.filter((r) => r.row_type === 'part');
    const items = sourceRows.filter((r) => r.row_type === 'item');
    const rules = sourceRows.filter((r) => r.row_type === 'rule');
    const partMap = {};
    setStep('source', '读取原卷结构（' + parts.length + ' 大题 / ' + items.length + ' 试题 / ' + rules.length + ' 规则）', 'done');

    setStep('parts', '克隆大题', 'doing');
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const res = await postData('lc_shijuan_dati_safe_exam', {
        title: p.title,
        part_no: Number(p.part_no || i + 1),
        question_type: p.question_type,
        part_score: Number(p.part_score || 0),
        question_count: Number(p.question_count || 0),
        guide_text: p.guide_text || '',
        score_mode: p.score_mode || '全对得分'
      });
      const partId = String(payloadOf(res) || '');
      if (!partId) throw new Error('第 ' + (i + 1) + ' 道大题未返回 id')
      partMap[String(p.src_id)] = partId;
      await bindRelation({
        mainTable: 'lc_shijuan_safe_exam', mainId: newPaperId, fieldName: 'datis',
        relateTable: 'lc_shijuan_dati_safe_exam', relateId: partId
      });
    }
    setStep('parts', '克隆大题 ' + parts.length + ' 道', 'done');

    setStep('items', '克隆试题', 'doing');
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const body = {
        title: it.title,
        item_score: Number(it.item_score || 0),
        order_no: Number(it.order_no || i + 1),
        required_flag: it.required_flag || '1',
        source_type: it.source_type || '手工选题'
      };
      if (it.shiti_id) body.shiti_id = String(it.shiti_id);
      const res = await postData('lc_dati_shiti_safe_exam', body);
      const itemId = String(payloadOf(res) || '');
      const partId = partMap[String(it.parent_src_id)];
      if (!itemId || !partId) throw new Error('第 ' + (i + 1) + ' 道试题未能绑定大题')
      await bindRelation({
        mainTable: 'lc_shijuan_dati_safe_exam', mainId: partId, fieldName: 'items',
        relateTable: 'lc_dati_shiti_safe_exam', relateId: itemId
      });
    }
    setStep('items', '克隆试题 ' + items.length + ' 道', 'done');

    setStep('rules', '克隆抽题规则', 'doing');
    for (let i = 0; i < rules.length; i++) {
      const g = rules[i];
      if (!g.rule_state_id) continue
      const targetOld = String(g.target_src_id || '');
      const body = {
        title: g.title,
        rule_no: g.rule_no + '-C',
        question_type: g.question_type,
        draw_count: Number(g.draw_count || 0),
        item_score: Number(g.item_score || 0),
        summary: g.rule_summary || '',
        biz_state: g.rule_state_id || '',
        exec_result: ''
      };
      if (targetOld && partMap[targetOld]) body.target_part = String(partMap[targetOld]);
      const res = await postData('lc_chouti_guize_safe_exam', body);
      const ruleId = String(payloadOf(res) || '');
      if (ruleId) {
        await bindRelation({
          mainTable: 'lc_shijuan_safe_exam', mainId: newPaperId, fieldName: 'rules',
          relateTable: 'lc_chouti_guize_safe_exam', relateId: ruleId
        });
      }
    }
    setStep('rules', '克隆抽题规则 ' + rules.length + ' 条', 'done');

    setStep('verify', '回读新卷校验', 'doing');
    const verifyRows = rowsOf(await callService('shijuan_desk_structure_check', { paperId: newPaperId }));
    const partCheck = verifyRows.find((ck) => ck.check_key === 'quantity');
    if (!partCheck || Number(partCheck.expect_value) !== items.length) {
      setStep('verify', '回读新卷校验：试题 ' + (partCheck ? partCheck.expect_value : 0) + ' 行，与源 ' + items.length + ' 行不一致', 'fail');
      copyFailed.value = true;
      ElMessage.warning('复制未完整：新卷仅 ' + (partCheck ? partCheck.expect_value : 0) + ' 行试题，请核对后删除副本重试');
      return
    }
    setStep('verify', '回读新卷校验通过', 'done');

    copyDialog.value = false;
    ElMessage.success('已复制为新卷：' + copyForm.value.paper_no.trim());
    scope.value = 'all';
    stateFilter.value = '';
    keyword.value = copyForm.value.paper_no.trim();
    await Promise.all([loadMetrics(), loadStat()]);
    await loadQueue(true);
  } catch (e) {
    const doing = copySteps.value.find((step) => step.state === 'doing');
    if (doing) doing.state = 'fail';
    copyFailed.value = true;
    ElMessage.error('复制中断：' + msgOf(e));
  } finally {
    copyBusy.value = false;
  }
};

const runDialog = ref(false);
const runRule = ref(null);
const runCtx = ref(null);
const runPartId = ref('');
const runParts = ref([]);
const runLoading = ref(false);
const runBusy = ref(false);
const runGap = computed(() => {
  if (!runCtx.value) return 0
  return Math.max(0, Number(runCtx.value.draw_count || 0) - Number(runCtx.value.candidate_count || 0))
});
const runCanConfirm = computed(() => !!runCtx.value && !!runCtx.value.target_part_id && runGap.value <= 0 && !runBusy.value);
const ensureParts = async () => {
  if (runParts.value.length) return
  const rows = rowsOf(await callService('shijuan_desk_copy_source', { paperId: selectedId.value }));
  runParts.value = rows.filter((row) => row.row_type === 'part');
};
const openRuleRun = async (rule) => {
  if (!rule || rule.state_name !== '启用') {
    ElMessage.warning('失效规则只读，不能执行');
    return
  }
  runRule.value = rule;
  runCtx.value = null;
  runPartId.value = '';
  runParts.value = [];
  runDialog.value = true;
  runLoading.value = true;
  try {
    let rows = rowsOf(await callService('shijuan_desk_rule_context', { ruleId: rule.id, paperId: selectedId.value, partId: '' }));
    runCtx.value = rows[0] || null;
    if (runCtx.value && !runCtx.value.target_part_id) {
      await ensureParts();
      runPartId.value = runParts.value[0] ? String(runParts.value[0].src_id) : '';
      if (runPartId.value) {
        rows = rowsOf(await callService('shijuan_desk_rule_context', { ruleId: rule.id, paperId: selectedId.value, partId: runPartId.value }));
        runCtx.value = rows[0] || runCtx.value;
      }
    } else if (runCtx.value) {
      runPartId.value = String(runCtx.value.target_part_id);
    }
  } catch (e) {
    ElMessage.error('规则上下文读取失败：' + msgOf(e));
    runDialog.value = false;
  } finally {
    runLoading.value = false;
  }
};
const onRunPartChange = async (partId) => {
  runPartId.value = partId;
  runLoading.value = true;
  try {
    const rows = rowsOf(await callService('shijuan_desk_rule_context', { ruleId: runRule.value.id, paperId: selectedId.value, partId: partId }));
    runCtx.value = rows[0] || runCtx.value;
  } catch (e) {
    ElMessage.error(msgOf(e));
  } finally {
    runLoading.value = false;
  }
};
const confirmRun = async () => {
  if (!runCanConfirm.value) return
  runBusy.value = true;
  try {
    const cands = rowsOf(await callService('shijuan_desk_rule_candidates', {
      questionType: runCtx.value.question_type,
      paperId: selectedId.value
    }));
    const draw = Number(runCtx.value.draw_count || 0);
    const picked = cands.slice(0, draw);
    const baseOrder = Number(runCtx.value.existing_in_part || 0);
    let created = 0;
    for (let i = 0; i < picked.length; i++) {
      const cand = picked[i];
      const res = await postData('lc_dati_shiti_safe_exam', {
        title: cand.title,
        shiti_id: String(cand.shiti_id),
        item_score: Number(runCtx.value.item_score || 0),
        order_no: baseOrder + i + 1,
        required_flag: '1',
        source_type: '规则生成',
        rule_ref: String(runRule.value.id)
      });
      const itemId = String(payloadOf(res) || '');
      if (!itemId) continue
      await bindRelation({
        mainTable: 'lc_shijuan_dati_safe_exam', mainId: runCtx.value.target_part_id, fieldName: 'items',
        relateTable: 'lc_dati_shiti_safe_exam', relateId: itemId
      });
      created += 1;
    }
    const text = '命中 ' + picked.length + ' 题 / 生成 ' + created + ' 行';
    await callService('shijuan_desk_rule_mark', { ruleId: runRule.value.id, execResult: text });
    ElMessage.success(text);
    runDialog.value = false;
    await loadRules();
    await loadChecks();
    await loadQueue(false);
  } catch (e) {
    ElMessage.error('执行失败：' + msgOf(e));
  } finally {
    runBusy.value = false;
  }
};

const formOpen = ref(false);
const formMode = ref('view');
const formTitle = ref('卷详情');
const formTable = ref('lc_shijuan_safe_exam');
const formId = ref('');
const formPath = computed(() => '/app/' + appId + '/dynamic/' + formTable.value + '/form');
const openPaperForm = () => {
  if (!selected.value) return
  formTable.value = 'lc_shijuan_safe_exam';
  formMode.value = 'view';
  formTitle.value = '卷详情';
  formId.value = String(selected.value.id);
  formOpen.value = true;
};
const openRuleForm = (rule) => {
  formTable.value = 'lc_chouti_guize_safe_exam';
  formMode.value = 'view';
  formTitle.value = '抽题规则详情';
  formId.value = String(rule.id);
  formOpen.value = true;
};
const onFormSuccess = () => {
  formOpen.value = false;
  loadChecks();
};
const onSwitchMode = (mode, id) => {
  formMode.value = mode === 'add' ? 'add' : 'edit';
  if (id) formId.value = String(id);
};

const listOpen = ref(false);
const listPath = computed(() => '/app/' + appId + '/dynamic/lc_shijuan_dati_safe_exam/list');
const listPreset = computed(() => ({
  relateMainTable: 'lc_shijuan_safe_exam',
  relateMainId: selectedId.value,
  relateFieldName: 'datis'
}));
const openParts = () => {
  if (!selectedId.value) return
  listOpen.value = true;
};

const openContinuation = () => {
  if (!selected.value) return
  const url = '/app/' + appId + '/dynamic/lc_shijuan_dati_safe_exam/shijuan-bianpai-cz?paperId=' + selected.value.id;
  location.href = url;
};

onMounted(async () => {
  const params = new URLSearchParams(location.search);
  const wanted = params.get('paperId');
  await loadUser();
  await loadDict();
  await loadMetrics();
  applyFallbackHint();
  await loadStat();
  if (wanted) selectedId.value = String(wanted);
  await loadQueue(true);
  if (wanted && String(selectedId.value) !== String(wanted)) {
    const res = await callService('shijuan_desk_paper_list', { scope: 'all', authorId: '', state: '', keyword: '', page: 1, perPage: 200 });
    const hit = rowsOf(res).find((row) => String(row.id) === String(wanted));
    if (hit) {
      scope.value = 'all';
      stateFilter.value = '';
      keyword.value = hit.paper_no;
      await loadStat();
      await loadQueue(true);
    } else {
      selectedId.value = '';
      hint.value = 'URL 指定的试卷不在当前队列，已按默认选卷';
      await loadQueue(true);
    }
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[23] || (_cache[23] = createElementVNode("h2", { class: "zj-title" }, "命题专家组卷工作台", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(headSub.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("button", {
          class: normalizeClass(["zj-metric zj-metric--mine", { 'is-on': scope.value === 'mine' }]),
          onClick: focusMine
        }, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "zj-metric-label" }, "我的卷", -1)),
          createElementVNode("span", _hoisted_6, toDisplayString(metrics.value.my_total), 1)
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["zj-metric zj-metric--draft", { 'is-on': scope.value === 'mine' && stateFilter.value === '草稿' }]),
          onClick: _cache[0] || (_cache[0] = $event => (focusState('草稿')))
        }, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "zj-metric-label" }, "草稿", -1)),
          createElementVNode("span", _hoisted_7, toDisplayString(metrics.value.my_draft), 1)
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["zj-metric zj-metric--published", { 'is-on': scope.value === 'mine' && stateFilter.value === '已发布' }]),
          onClick: _cache[1] || (_cache[1] = $event => (focusState('已发布')))
        }, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "zj-metric-label" }, "已发布", -1)),
          createElementVNode("span", _hoisted_8, toDisplayString(metrics.value.my_published), 1)
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["zj-metric zj-metric--bad", { 'is-on': badOn.value }]),
          onClick: focusBad
        }, [
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "zj-metric-label" }, "结构未过", -1)),
          createElementVNode("span", _hoisted_9, toDisplayString(metrics.value.my_bad), 1)
        ], 2)
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("div", _hoisted_11, [
          createElementVNode("button", {
            class: normalizeClass(["zj-scope-btn", { 'is-on': scope.value === 'mine' }]),
            onClick: _cache[2] || (_cache[2] = $event => (setScope('mine')))
          }, "我的", 2),
          createElementVNode("button", {
            class: normalizeClass(["zj-scope-btn", { 'is-on': scope.value === 'all' }]),
            onClick: _cache[3] || (_cache[3] = $event => (setScope('all')))
          }, "全部", 2)
        ]),
        createVNode(_component_el_button, {
          class: "zj-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (hint.value)
      ? (openBlock(), createElementBlock("p", _hoisted_12, toDisplayString(hint.value), 1))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      createElementVNode("section", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "zj-col-title" }, "命题队列", -1)),
          createElementVNode("span", _hoisted_16, "共 " + toDisplayString(queueTotal.value) + " 张", 1)
        ]),
        createElementVNode("div", _hoisted_17, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((keyword).value = $event)),
            class: "zj-search",
            size: "small",
            placeholder: "搜卷名 / 编号",
            clearable: "",
            onInput: onKeyword,
            onClear: onKeyword
          }, null, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_18, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: 'chip-' + chip.value,
                class: normalizeClass(["zj-chip", { 'is-on': stateFilter.value === chip.value }]),
                onClick: $event => (setState(chip.value))
              }, [
                createTextVNode(toDisplayString(chip.label), 1),
                createElementVNode("b", null, toDisplayString(chip.count), 1)
              ], 10, _hoisted_19))
            }), 128))
          ])
        ]),
        createElementVNode("div", {
          class: "zj-col-body",
          tabindex: "0",
          onKeydown: [
            _cache[6] || (_cache[6] = withKeys(withModifiers($event => (moveCard(-1)), ["prevent"]), ["up"])),
            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (moveCard(1)), ["prevent"]), ["down"]))
          ]
        }, [
          (queueState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_20, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("span", {
                    key: 'sk' + i,
                    class: "zj-skeleton-row"
                  })
                }), 64))
              ]))
            : (queueState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  _cache[30] || (_cache[30] = createElementVNode("p", null, "队列加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(queueError.value), 1),
                  createElementVNode("button", {
                    class: "zj-link",
                    onClick: _cache[5] || (_cache[5] = $event => (loadQueue()))
                  }, "重试")
                ]))
              : (queueState.value === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    createElementVNode("p", null, toDisplayString(keyword.value ? '没有命中的卷' : '名下还没有卷'), 1),
                    createElementVNode("span", null, toDisplayString(keyword.value ? '换个关键词或清除筛选' : '到编制页从零编一张卷'), 1),
                    (keyword.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "zj-link",
                          onClick: clearKeyword
                        }, "清除关键词"))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_23, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(queueRows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.id,
                        class: normalizeClass(["zj-card", { 'is-active': String(row.id) === String(selectedId.value) }]),
                        "aria-selected": String(row.id) === String(selectedId.value) ? 'true' : 'false',
                        onClick: $event => (selectPaper(row))
                      }, [
                        createElementVNode("div", _hoisted_25, [
                          createElementVNode("span", {
                            class: "zj-card-title",
                            title: row.title
                          }, toDisplayString(row.title), 9, _hoisted_26),
                          createElementVNode("span", {
                            class: normalizeClass(["zj-tag", stateClass(row.state_name)])
                          }, toDisplayString(row.state_name), 3)
                        ]),
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("span", _hoisted_28, toDisplayString(row.paper_no), 1),
                          createElementVNode("span", null, toDisplayString(row.work_name || '未设工种'), 1),
                          createElementVNode("span", null, toDisplayString(row.part_count) + "大题 / " + toDisplayString(row.item_count) + "题", 1)
                        ]),
                        createElementVNode("div", _hoisted_29, [
                          createElementVNode("span", _hoisted_30, toDisplayString(row.updated_at || '—'), 1),
                          createElementVNode("button", {
                            class: "zj-link",
                            disabled: copyBusy.value,
                            onClick: withModifiers($event => (openCopy(row)), ["stop"])
                          }, "复制", 8, _hoisted_31)
                        ])
                      ], 10, _hoisted_24))
                    }), 128))
                  ]))
        ], 32),
        createElementVNode("div", _hoisted_32, [
          (queueTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": queuePage.value,
                "onUpdate:currentPage": _cache[8] || (_cache[8] = $event => ((queuePage).value = $event)),
                small: "",
                background: "",
                layout: "total, prev, pager, next",
                total: queueTotal.value,
                "page-size": 10,
                onCurrentChange: onQueuePage
              }, null, 8, ["current-page", "total"]))
            : (openBlock(), createElementBlock("span", _hoisted_33, "共 " + toDisplayString(queueTotal.value) + " 张卷", 1))
        ])
      ]),
      createElementVNode("section", _hoisted_34, [
        createElementVNode("div", _hoisted_35, [
          createVNode(_component_el_tabs, {
            modelValue: midTab.value,
            "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((midTab).value = $event)),
            class: "zj-tabs",
            onTabChange: onTabChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: "结构校验",
                name: "check"
              }),
              createVNode(_component_el_tab_pane, {
                label: '抽题规则 ' + ruleTotal.value,
                name: "rules"
              }, null, 8, ["label"])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_36, [
          (!selectedId.value)
            ? (openBlock(), createElementBlock("div", _hoisted_37, [...(_cache[31] || (_cache[31] = [
                createElementVNode("p", null, "从左栏选一张卷", -1),
                createElementVNode("span", null, "选中后自动跑四项结构校验", -1)
              ]))]))
            : (midTab.value === 'check')
              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  (checkState.value === 'loading')
                    ? (openBlock(), createElementBlock("div", _hoisted_38, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                          return createElementVNode("span", {
                            key: 'ck' + i,
                            class: "zj-skeleton-row"
                          })
                        }), 64))
                      ]))
                    : (checkState.value === 'error')
                      ? (openBlock(), createElementBlock("div", _hoisted_39, [
                          _cache[32] || (_cache[32] = createElementVNode("p", null, "结构校验失败", -1)),
                          createElementVNode("span", null, toDisplayString(checkError.value), 1),
                          createElementVNode("button", {
                            class: "zj-link",
                            onClick: loadChecks
                          }, "重试")
                        ]))
                      : (checkState.value === 'empty')
                        ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[33] || (_cache[33] = [
                            createElementVNode("p", null, "这张卷还没有结构数据", -1),
                            createElementVNode("span", null, "先到编制页建大题，再回来核对", -1)
                          ]))]))
                        : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                            createElementVNode("div", {
                              class: normalizeClass(["zj-verdict", allPass.value ? 'zj-verdict--ok' : 'zj-verdict--bad'])
                            }, toDisplayString(allPass.value ? '结构可交付' : '结构未过 ' + badCount.value + ' 项，先修再交付'), 3),
                            createElementVNode("ul", _hoisted_41, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (ck) => {
                                return (openBlock(), createElementBlock("li", {
                                  key: ck.check_key,
                                  class: normalizeClass(["zj-check", { 'is-bad': ck.pass_flag !== '1' }])
                                }, [
                                  createElementVNode("div", _hoisted_42, [
                                    createElementVNode("span", _hoisted_43, toDisplayString(ck.check_name), 1),
                                    createElementVNode("span", {
                                      class: normalizeClass(["zj-check-diff", ck.pass_flag === '1' ? 'is-ok' : 'is-bad'])
                                    }, toDisplayString(ck.pass_flag === '1' ? '通过' : formatDiff(ck)), 3)
                                  ]),
                                  createElementVNode("div", _hoisted_44, [
                                    createElementVNode("span", null, [
                                      _cache[34] || (_cache[34] = createTextVNode("实际 ", -1)),
                                      createElementVNode("b", null, toDisplayString(ck.actual_value), 1)
                                    ]),
                                    createElementVNode("span", null, [
                                      _cache[35] || (_cache[35] = createTextVNode("期望 ", -1)),
                                      createElementVNode("b", null, toDisplayString(ck.expect_value), 1)
                                    ]),
                                    createElementVNode("span", null, toDisplayString(ck.detail_text), 1)
                                  ]),
                                  createElementVNode("div", _hoisted_45, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["zj-check-fill", ck.pass_flag === '1' ? 'is-ok' : 'is-bad']),
                                      style: normalizeStyle({ width: barWidth(ck) })
                                    }, null, 6)
                                  ]),
                                  createElementVNode("button", {
                                    class: "zj-link",
                                    onClick: openParts
                                  }, "看明细")
                                ], 2))
                              }), 128))
                            ])
                          ], 64))
                ], 64))
              : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  (ruleState.value === 'loading')
                    ? (openBlock(), createElementBlock("div", _hoisted_46, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                          return createElementVNode("span", {
                            key: 'rk' + i,
                            class: "zj-skeleton-row"
                          })
                        }), 64))
                      ]))
                    : (ruleState.value === 'error')
                      ? (openBlock(), createElementBlock("div", _hoisted_47, [
                          _cache[36] || (_cache[36] = createElementVNode("p", null, "规则加载失败", -1)),
                          createElementVNode("span", null, toDisplayString(ruleError.value), 1),
                          createElementVNode("button", {
                            class: "zj-link",
                            onClick: loadRules
                          }, "重试")
                        ]))
                      : (ruleState.value === 'empty')
                        ? (openBlock(), createElementBlock("div", _hoisted_48, [...(_cache[37] || (_cache[37] = [
                            createElementVNode("p", null, "本卷还没配抽题规则", -1),
                            createElementVNode("span", null, "规则在编制页第 3 步配置，配好回这里执行", -1)
                          ]))]))
                        : (openBlock(), createBlock(_component_el_table, {
                            key: 3,
                            data: ruleRows.value,
                            class: "zj-table",
                            size: "small",
                            border: ""
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                prop: "rule_no",
                                label: "规则号",
                                width: "118",
                                "show-overflow-tooltip": ""
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "title",
                                label: "规则名称",
                                "min-width": "150",
                                "show-overflow-tooltip": ""
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "type_name",
                                label: "题型",
                                width: "62"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "draw_count",
                                label: "抽题",
                                width: "56",
                                align: "right"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "item_score",
                                label: "每题分",
                                width: "66",
                                align: "right"
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "part_title",
                                label: "组入大题",
                                "min-width": "120",
                                "show-overflow-tooltip": ""
                              }, {
                                default: withCtx((scope) => [
                                  createTextVNode(toDisplayString(scope.row.part_title || '未绑定'), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                prop: "exec_result",
                                label: "执行结果",
                                "min-width": "150",
                                "show-overflow-tooltip": ""
                              }, {
                                default: withCtx((scope) => [
                                  createElementVNode("span", {
                                    class: normalizeClass(scope.row.exec_result && scope.row.exec_result !== '未执行' ? 'zj-ok' : 'zj-warn')
                                  }, toDisplayString(scope.row.exec_result || '未执行'), 3)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "动作",
                                width: "120",
                                align: "center"
                              }, {
                                default: withCtx((scope) => [
                                  createVNode(_component_el_button, {
                                    link: "",
                                    type: "primary",
                                    size: "small",
                                    disabled: scope.row.state_name !== '启用',
                                    onClick: withModifiers($event => (openRuleRun(scope.row)), ["stop"])
                                  }, {
                                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                                      createTextVNode("执行", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["disabled", "onClick"]),
                                  createVNode(_component_el_button, {
                                    link: "",
                                    size: "small",
                                    onClick: withModifiers($event => (openRuleForm(scope.row)), ["stop"])
                                  }, {
                                    default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                                      createTextVNode("查看", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"]))
                ], 64))
        ]),
        (selectedId.value && midTab.value === 'rules')
          ? (openBlock(), createElementBlock("div", _hoisted_49, [
              (ruleTotal.value > 0)
                ? (openBlock(), createBlock(_component_el_pagination, {
                    key: 0,
                    "current-page": rulePage.value,
                    "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((rulePage).value = $event)),
                    small: "",
                    background: "",
                    layout: "total, prev, pager, next",
                    total: ruleTotal.value,
                    "page-size": 10,
                    onCurrentChange: onRulePage
                  }, null, 8, ["current-page", "total"]))
                : (openBlock(), createElementBlock("span", _hoisted_50, "暂无规则"))
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_51, [
        createElementVNode("div", _hoisted_52, [
          _cache[40] || (_cache[40] = createElementVNode("span", { class: "zj-col-title" }, "处置", -1)),
          createElementVNode("span", _hoisted_53, toDisplayString(selected.value ? selected.value.state_name : '未选卷'), 1)
        ]),
        createElementVNode("div", _hoisted_54, [
          (!selected.value)
            ? (openBlock(), createElementBlock("div", _hoisted_55, [...(_cache[41] || (_cache[41] = [
                createElementVNode("p", null, "选中卷后可复制或续编", -1),
                createElementVNode("span", null, "复制会克隆大题、试题与抽题规则", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("dl", _hoisted_56, [
                  _cache[42] || (_cache[42] = createElementVNode("dt", null, "卷名", -1)),
                  createElementVNode("dd", {
                    title: selected.value.title
                  }, toDisplayString(selected.value.title), 9, _hoisted_57),
                  _cache[43] || (_cache[43] = createElementVNode("dt", null, "编号", -1)),
                  createElementVNode("dd", _hoisted_58, toDisplayString(selected.value.paper_no), 1),
                  _cache[44] || (_cache[44] = createElementVNode("dt", null, "工种", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value.work_name || '—'), 1),
                  _cache[45] || (_cache[45] = createElementVNode("dt", null, "组卷方式", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value.build_mode || '—'), 1),
                  _cache[46] || (_cache[46] = createElementVNode("dt", null, "总分 / 及格", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value.total_score) + " / " + toDisplayString(selected.value.pass_score), 1),
                  _cache[47] || (_cache[47] = createElementVNode("dt", null, "时长", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value.duration_min) + " 分钟", 1),
                  _cache[48] || (_cache[48] = createElementVNode("dt", null, "命题人", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value.author_label || '—'), 1)
                ]),
                createElementVNode("div", _hoisted_59, [
                  createElementVNode("button", {
                    class: "zj-btn zj-btn--primary",
                    disabled: copyBusy.value,
                    onClick: _cache[11] || (_cache[11] = $event => (openCopy(selected.value)))
                  }, "复制为新卷", 8, _hoisted_60),
                  createElementVNode("button", {
                    class: "zj-btn",
                    disabled: selected.value.state_name === '已停用' || copyBusy.value,
                    onClick: openContinuation
                  }, "续编", 8, _hoisted_61),
                  createElementVNode("button", {
                    class: "zj-btn",
                    disabled: copyBusy.value,
                    onClick: openPaperForm
                  }, "卷详情", 8, _hoisted_62)
                ]),
                (selected.value.state_name === '已停用')
                  ? (openBlock(), createElementBlock("p", _hoisted_63, "停用卷只读，续编按钮不可用"))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_64, [
                  createElementVNode("div", _hoisted_65, [
                    _cache[50] || (_cache[50] = createElementVNode("span", { class: "zj-dot" }, null, -1)),
                    createElementVNode("div", null, [
                      _cache[49] || (_cache[49] = createElementVNode("b", null, "创建", -1)),
                      createElementVNode("span", null, toDisplayString(selected.value.created_at || '—'), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_66, [
                    _cache[52] || (_cache[52] = createElementVNode("span", { class: "zj-dot" }, null, -1)),
                    createElementVNode("div", null, [
                      _cache[51] || (_cache[51] = createElementVNode("b", null, "最近修改", -1)),
                      createElementVNode("span", null, toDisplayString(selected.value.updated_at || '—'), 1)
                    ])
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["zj-node", selected.value.publish_at ? 'is-done' : 'is-idle'])
                  }, [
                    _cache[54] || (_cache[54] = createElementVNode("span", { class: "zj-dot" }, null, -1)),
                    createElementVNode("div", null, [
                      _cache[53] || (_cache[53] = createElementVNode("b", null, "发布", -1)),
                      createElementVNode("span", null, toDisplayString(selected.value.publish_at || '未发布'), 1)
                    ])
                  ], 2)
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: copyDialog.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((copyDialog).value = $event)),
      title: "复制为新卷",
      width: "520px",
      class: "zj-dialog",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: copyBusy.value,
          onClick: _cache[15] || (_cache[15] = $event => (copyDialog.value = false))
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: copyBusy.value,
          disabled: copyBusy.value,
          onClick: confirmCopy
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("开始复制", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "84px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "新卷名称" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: copyForm.value.title,
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((copyForm.value.title) = $event)),
                  maxlength: "100",
                  placeholder: "新卷名称"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "试卷编号" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: copyForm.value.paper_no,
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((copyForm.value.paper_no) = $event)),
                  maxlength: "30",
                  placeholder: "试卷编号"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "适用工种" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: copyForm.value.category_id,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((copyForm.value.category_id) = $event)),
                  placeholder: "选择工种"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(dictWorks.value, (w) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: 'w' + w.work_id,
                        label: w.work_name,
                        value: w.work_id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_67, [
          createElementVNode("p", null, toDisplayString(copySummary.value), 1),
          _cache[55] || (_cache[55] = createElementVNode("span", null, "原卷结构与分值不变，新卷为草稿；抽题规则的执行结果会清空。", -1))
        ]),
        (copySteps.value.length)
          ? (openBlock(), createElementBlock("ol", _hoisted_68, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(copySteps.value, (step) => {
                return (openBlock(), createElementBlock("li", {
                  key: step.key,
                  class: normalizeClass('is-' + step.state)
                }, toDisplayString(step.text), 3))
              }), 128))
            ]))
          : createCommentVNode("", true),
        (copyFailed.value)
          ? (openBlock(), createElementBlock("p", _hoisted_69, "复制中途失败：已建行不会回滚，请到列表核对或删除副本后再重试。"))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: runDialog.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((runDialog).value = $event)),
      title: "执行抽题规则",
      width: "520px",
      class: "zj-dialog",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: runBusy.value,
          onClick: _cache[18] || (_cache[18] = $event => (runDialog.value = false))
        }, {
          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: runBusy.value,
          disabled: !runCanConfirm.value,
          onClick: confirmRun
        }, {
          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
            createTextVNode("确认执行", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        (runLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_70, [...(_cache[58] || (_cache[58] = [
              createElementVNode("p", null, "正在读取规则上下文…", -1)
            ]))]))
          : (runCtx.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("dl", _hoisted_71, [
                  _cache[59] || (_cache[59] = createElementVNode("dt", null, "规则", -1)),
                  createElementVNode("dd", null, toDisplayString(runRule.value ? runRule.value.title : ''), 1),
                  _cache[60] || (_cache[60] = createElementVNode("dt", null, "题型 / 抽题", -1)),
                  createElementVNode("dd", null, toDisplayString(runCtx.value.type_name) + " / " + toDisplayString(runCtx.value.draw_count) + " 题", 1),
                  _cache[61] || (_cache[61] = createElementVNode("dt", null, "每题分", -1)),
                  createElementVNode("dd", null, toDisplayString(runCtx.value.item_score), 1),
                  _cache[62] || (_cache[62] = createElementVNode("dt", null, "已在大题", -1)),
                  createElementVNode("dd", null, toDisplayString(runCtx.value.existing_in_part) + " 题", 1)
                ]),
                (!runCtx.value.target_part_id)
                  ? (openBlock(), createBlock(_component_el_form, {
                      key: 0,
                      "label-width": "84px",
                      size: "small"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, { label: "组入大题" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_select, {
                              modelValue: runPartId.value,
                              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((runPartId).value = $event)),
                              placeholder: "选择本卷大题",
                              onChange: onRunPartChange
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(runParts.value, (p) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: 'p' + p.src_id,
                                    label: p.part_no + ' · ' + p.title,
                                    value: String(p.src_id)
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }))
                  : (openBlock(), createElementBlock("p", _hoisted_72, "将写入「" + toDisplayString(runCtx.value.part_title || '所选大题') + "」，生成 " + toDisplayString(runCtx.value.draw_count) + " 行", 1)),
                (runGap.value > 0)
                  ? (openBlock(), createElementBlock("p", _hoisted_73, "候选不足：还差 " + toDisplayString(runGap.value) + " 题，请到编制页放宽知识点范围或改抽题数", 1))
                  : createCommentVNode("", true)
              ], 64))
            : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "zj-dialog",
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
              onSuccess: onFormSuccess,
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: listOpen.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((listOpen).value = $event)),
      title: "本卷大题清单（只读）",
      width: "90%",
      class: "zj-dialog",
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
              onSuccess: _cache[21] || (_cache[21] = $event => (listOpen.value = false))
            }, null, 8, ["path", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e2dc40e8"]]);

export { Page, Page as default };
