const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, createVNode, withCtx, createTextVNode, Fragment, renderList, unref, createBlock, withKeys, withModifiers  } = window.__HC_VUE__ || {};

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
const _hoisted_4 = { class: "sb-head-title" };
const _hoisted_5 = {
  key: 0,
  class: "sb-no"
};
const _hoisted_6 = { class: "sb-head-meta" };
const _hoisted_7 = { class: "sb-head-chips" };
const _hoisted_8 = { class: "sb-head-acts" };
const _hoisted_9 = { class: "sb-steps" };
const _hoisted_10 = ["disabled", "onClick"];
const _hoisted_11 = { class: "sb-step-no" };
const _hoisted_12 = { class: "sb-step-txt" };
const _hoisted_13 = { class: "sb-body" };
const _hoisted_14 = {
  key: 0,
  class: "sb-pane"
};
const _hoisted_15 = { class: "sb-card" };
const _hoisted_16 = { class: "sb-card-head" };
const _hoisted_17 = { class: "sb-card-acts" };
const _hoisted_18 = { class: "sb-form" };
const _hoisted_19 = { key: 0 };
const _hoisted_20 = { key: 0 };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = { key: 0 };
const _hoisted_23 = { key: 0 };
const _hoisted_24 = { key: 0 };
const _hoisted_25 = { class: "sb-field" };
const _hoisted_26 = { class: "sb-field sb-field--wide" };
const _hoisted_27 = { class: "sb-note" };
const _hoisted_28 = {
  key: 0,
  class: "sb-error-line"
};
const _hoisted_29 = {
  key: 1,
  class: "sb-pane"
};
const _hoisted_30 = { class: "sb-card" };
const _hoisted_31 = { class: "sb-card-head" };
const _hoisted_32 = { class: "sb-card-acts" };
const _hoisted_33 = { key: 0 };
const _hoisted_34 = { key: 1 };
const _hoisted_35 = { key: 2 };
const _hoisted_36 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_37 = {
  key: 1,
  class: "sb-error"
};
const _hoisted_38 = {
  key: 2,
  class: "sb-empty"
};
const _hoisted_39 = { class: "sb-tag sb-tag--type" };
const _hoisted_40 = ["data-part-id"];
const _hoisted_41 = { class: "sb-diff-mini" };
const _hoisted_42 = ["value", "disabled", "onChange"];
const _hoisted_43 = ["onClick"];
const _hoisted_44 = {
  key: 4,
  class: "sb-tip"
};
const _hoisted_45 = {
  key: 2,
  class: "sb-pane"
};
const _hoisted_46 = { class: "sb-card" };
const _hoisted_47 = { class: "sb-card-head" };
const _hoisted_48 = { class: "sb-card-acts" };
const _hoisted_49 = { class: "sb-form sb-form--rule" };
const _hoisted_50 = { class: "sb-field" };
const _hoisted_51 = { class: "sb-field" };
const _hoisted_52 = { class: "sb-field" };
const _hoisted_53 = { class: "sb-field" };
const _hoisted_54 = { class: "sb-field" };
const _hoisted_55 = { class: "sb-field" };
const _hoisted_56 = { class: "sb-field sb-field--wide" };
const _hoisted_57 = { class: "sb-metric" };
const _hoisted_58 = { class: "sb-metric" };
const _hoisted_59 = { class: "sb-metric" };
const _hoisted_60 = { class: "sb-metric" };
const _hoisted_61 = {
  key: 0,
  class: "sb-suggest"
};
const _hoisted_62 = { class: "sb-suggest-acts" };
const _hoisted_63 = {
  key: 1,
  class: "sb-suggest sb-suggest--ok"
};
const _hoisted_64 = {
  key: 1,
  class: "sb-empty sb-empty--sm"
};
const _hoisted_65 = {
  key: 2,
  class: "sb-result"
};
const _hoisted_66 = {
  key: 3,
  class: "sb-tip"
};
const _hoisted_67 = {
  key: 4,
  class: "sb-sub"
};
const _hoisted_68 = { class: "sb-sub-head" };
const _hoisted_69 = { class: "sb-tag sb-tag--type" };
const _hoisted_70 = { class: "sb-card" };
const _hoisted_71 = { class: "sb-card-head" };
const _hoisted_72 = { class: "sb-sub-note" };
const _hoisted_73 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_74 = {
  key: 1,
  class: "sb-error"
};
const _hoisted_75 = {
  key: 2,
  class: "sb-empty"
};
const _hoisted_76 = { class: "sb-tag sb-tag--type" };
const _hoisted_77 = ["disabled", "onClick"];
const _hoisted_78 = ["disabled", "onClick"];
const _hoisted_79 = ["onClick"];
const _hoisted_80 = {
  key: 3,
  class: "sb-pane"
};
const _hoisted_81 = { class: "sb-card" };
const _hoisted_82 = { class: "sb-card-head" };
const _hoisted_83 = { class: "sb-card-acts" };
const _hoisted_84 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_85 = {
  key: 1,
  class: "sb-error"
};
const _hoisted_86 = {
  key: 2,
  class: "sb-checks"
};
const _hoisted_87 = { class: "sb-check-main" };
const _hoisted_88 = { class: "sb-check-name" };
const _hoisted_89 = { class: "sb-check-flag" };
const _hoisted_90 = { class: "sb-check-nums" };
const _hoisted_91 = {
  key: 0,
  class: "sb-check-hint"
};
const _hoisted_92 = ["onClick"];
const _hoisted_93 = { class: "sb-submit" };
const _hoisted_94 = {
  key: 4,
  class: "sb-pane"
};
const _hoisted_95 = { class: "sb-card" };
const _hoisted_96 = { class: "sb-publish" };
const _hoisted_97 = { class: "sb-publish-row" };
const _hoisted_98 = { class: "sb-publish-row" };
const _hoisted_99 = { class: "sb-publish-row" };
const _hoisted_100 = { class: "sb-publish-row" };
const _hoisted_101 = { class: "sb-publish-row" };
const _hoisted_102 = { class: "sb-publish-row" };
const _hoisted_103 = { class: "sb-publish-row" };
const _hoisted_104 = { class: "sb-publish-row" };
const _hoisted_105 = { class: "sb-checks sb-checks--compact" };
const _hoisted_106 = { class: "sb-check-name" };
const _hoisted_107 = { class: "sb-check-flag" };
const _hoisted_108 = { class: "sb-publish-acts" };
const _hoisted_109 = {
  key: 1,
  class: "sb-tag sb-tag--ok"
};
const _hoisted_110 = {
  key: 2,
  class: "sb-warn-line"
};
const _hoisted_111 = {
  key: 0,
  class: "sb-result"
};
const _hoisted_112 = { class: "sb-foot" };
const _hoisted_113 = { class: "sb-foot-reason" };
const _hoisted_114 = { class: "sb-foot-acts" };
const _hoisted_115 = { class: "sb-picker-bar" };
const _hoisted_116 = { class: "sb-sub-note" };
const _hoisted_117 = {
  key: 0,
  class: "sb-skeleton"
};
const _hoisted_118 = {
  key: 1,
  class: "sb-error"
};
const _hoisted_119 = {
  key: 2,
  class: "sb-empty"
};
const _hoisted_120 = ["onClick"];
const _hoisted_121 = { class: "sb-checks sb-checks--compact" };
const _hoisted_122 = { class: "sb-check-name" };
const _hoisted_123 = { class: "sb-check-flag" };
const _hoisted_124 = ["onClick"];
const _hoisted_125 = { class: "sb-publish-confirm" };
const _hoisted_126 = { class: "sb-publish" };
const _hoisted_127 = { class: "sb-publish-row" };
const _hoisted_128 = { class: "sb-publish-row" };
const _hoisted_129 = { class: "sb-publish-row" };
const STATE_DRAFT = '383932103886245888';
const RULE_ON = '383932116787924992';
const PREVIEW_PER_PAGE = 10;
const RULE_PER_PAGE = 10;
const PICKER_PER_PAGE = 8;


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
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const WORK_OPTIONS = [
  { id: '383932103315820544', name: '电工' },
  { id: '383932103349374976', name: '焊工' },
  { id: '383932103374540800', name: '高处' },
  { id: '383932103403900928', name: '叉车' },
  { id: '383932103429066752', name: '危化' },
  { id: '383932103454232576', name: '其他' }
];
const MODE_OPTIONS = ['手工组卷', '规则抽题'];
const TYPE_NAMES = ['单选', '多选', '判断', '简答'];
const TYPE_PART = {
  单选: '383932108265099264', 多选: '383932108298653696', 判断: '383932108328013824', 简答: '383932108365762560'
};
const TYPE_RULE = {
  单选: '383932116230082560', 多选: '383932116267831296', 判断: '383932116301385728', 简答: '383932116343328768'
};
const SCORE_MODES = ['全对得分', '按选项给分'];
const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const unwrap = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = unwrap(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const totalOf = (res) => {
  const d = unwrap(res);
  if (d && typeof d.total === 'number') return d.total
  if (d && d.data && typeof d.data.total === 'number') return d.data.total
  return rowsOf(res).length
};
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const num = (v) => {
  const n = Number(v || 0);
  if (!Number.isFinite(n)) return '0'
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
};
const round1 = (v) => Math.round(Number(v || 0) * 10) / 10;
const signed = (v) => {
  const n = round1(v);
  if (Math.abs(n) < 0.05) return '0'
  return (n > 0 ? '+' : '') + num(n)
};

const step = ref(1);
const stepDefs = [
  { no: 1, key: 'param', name: '卷参数', hint: '名称/工种/分值' },
  { no: 2, key: 'parts', name: '建大题', hint: '四题型与分值' },
  { no: 3, key: 'rules', name: '配规则试算', hint: '试算后生成' },
  { no: 4, key: 'checks', name: '校验清单', hint: '四项口径' },
  { no: 5, key: 'publish', name: '审核发布', hint: '草稿转已发布' }
];

const userId = ref('1');
const userName = ref('');
const paperId = ref('');
const paper = ref({});
const parts = ref([]);
const rules = ref([]);
const checks = ref([]);
const kps = ref([]);
const pool = ref([]);
const submitted = ref(false);
const busy = ref(false);
const formError = ref('');
const partTip = ref('');
const ruleTip = ref('');
const genResult = ref('');
const publishResult = ref('');
const loading = reactive({ paper: false, parts: false, rules: false, checks: false });
const loadErr = reactive({ paper: '', parts: '', rules: '', checks: '' });

const form = reactive({
  title: '', paperNo: '', workId: '', buildMode: '手工组卷',
  totalScore: 100, passScore: 60, durationMin: 90, summary: ''
});
const fieldErr = reactive({ title: '', paperNo: '', workId: '', buildMode: '', totalScore: '', passScore: '' });

const ruleForm = reactive({
  ruleId: '', title: '', typeName: '单选', drawCount: 5, itemScore: 2,
  kpId: '', targetPart: '', summary: ''
});
const previewLoading = ref(false);
const preview = reactive({ done: false, hit: 0, take: 0, sumScore: 0, diff: 0, rows: [], suggest: '' });
const previewPage = ref(1);
const rulePage = ref(1);
const ruleNoOf = ref('');

const pickerOpen = ref(false);
const pickerRows = ref([]);
const pickerTotal = ref(0);
const pickerPage = ref(1);
const pickerKeyword = ref('');
const pickerLoading = ref(false);
const pickerError = ref('');

const checkOpen = ref(false);
const publishOpen = ref(false);

const formOpen = ref(false);
const formTitle = ref('');
const formPath = ref('');
const formMode = ref('view');
const formPreset = ref(null);
const formId = ref('');
const formKind = ref('');

const workOptions = WORK_OPTIONS;
const modeOptions = MODE_OPTIONS;
const typeNames = TYPE_NAMES;
const scoreModes = SCORE_MODES;

const hasPaper = computed(() => Boolean(paperId.value));
const stateName = computed(() => paper.value.state_name || (hasPaper.value ? '草稿' : ''));
const readonly = computed(() => stateName.value === '已发布' || stateName.value === '已停用');
const stateClass = computed(() => {
  if (stateName.value === '已发布') return 'sb-tag--ok'
  if (stateName.value === '已停用') return 'sb-tag--off'
  return 'sb-tag--draft'
});
const workName = computed(() => {
  const hit = WORK_OPTIONS.find((w) => w.id === form.workId);
  return hit ? hit.name : ''
});
const totalScore = computed(() => Number(hasPaper.value ? paper.value.total_score : form.totalScore) || 0);
const partScoreSum = computed(() => round1(parts.value.reduce((s, r) => s + Number(r.part_score || 0), 0)));
const partDiff = computed(() => round1(partScoreSum.value - totalScore.value));
const itemDiff = computed(() => round1(Number(paper.value.score_sum || 0) - totalScore.value));
const quantityOk = computed(() => parts.value.length > 0 && parts.value.every((r) => Number(r.real_count) === Number(r.declared_count)));
const quantityText = computed(() => {
  if (!hasPaper.value) return '—'
  const bad = parts.value.filter((r) => Number(r.real_count) !== Number(r.declared_count)).length;
  return bad ? bad + ' 道大题题量不符' : '一致'
});
const executedCount = computed(() => rules.value.filter((r) => r.exec_result && r.exec_result !== '未执行').length);
const allPass = computed(() => checks.value.length === 4 && checks.value.every((c) => c.pass_flag === '1'));
const previewPageRows = computed(() => {
  const start = (previewPage.value - 1) * PREVIEW_PER_PAGE;
  return preview.rows.slice(start, start + PREVIEW_PER_PAGE)
});
const rulePageRows = computed(() => {
  const start = (rulePage.value - 1) * RULE_PER_PAGE;
  return rules.value.slice(start, start + RULE_PER_PAGE)
});
const previewPerPage = PREVIEW_PER_PAGE;
const rulePerPage = RULE_PER_PAGE;
const pickerPerPage = PICKER_PER_PAGE;

const formValid = computed(() => {
  if (!form.title || !form.paperNo || !form.workId || !form.buildMode) return false
  if (!(Number(form.totalScore) > 0)) return false
  return Number(form.passScore) < Number(form.totalScore)
});

const gate = computed(() => {
  if (readonly.value) return { ok: false, reason: '试卷已发布，结构与分值只读；要改需先停用' }
  if (step.value === 1) {
    if (!formValid.value) return { ok: false, reason: '总分需 >0、及格线 < 总分，且名称/编号/工种/组卷方式不能为空' }
    return { ok: true, reason: hasPaper.value ? '将保存卷参数' : '将新建草稿卷并保存参数' }
  }
  if (step.value === 2) {
    if (!parts.value.length) return { ok: false, reason: '还没有大题，先建大题' }
    if (Math.abs(partDiff.value) >= 0.05) return { ok: false, reason: '大题分值和与总分差 ' + signed(partDiff.value) + ' 分，调平后放行' }
    return { ok: true, reason: '分值和已调平' }
  }
  if (step.value === 3) {
    if (executedCount.value < 1) return { ok: false, reason: '还没有执行过的抽题规则，先试算并执行生成' }
    return { ok: true, reason: '已执行 ' + executedCount.value + ' 条规则' }
  }
  if (step.value === 4) {
    if (!allPass.value) return { ok: false, reason: '四项校验未全过，先按定位回去改' }
    if (!submitted.value) return { ok: false, reason: '校验已全过，请先点「提交」' }
    return { ok: true, reason: '已提交，可进入第 5 步审核发布' }
  }
  return { ok: false, reason: '已是最后一步' }
});

const chipClass = (ok) => ({ 'is-ok': ok, 'is-bad': !ok });
const partRowClass = ({ row }) => (Number(row.real_count) !== Number(row.declared_count) ? 'is-bad-row' : '');
const stepDone = (no) => {
  if (no === 1) return hasPaper.value
  if (no === 2) return parts.value.length > 0 && Math.abs(partDiff.value) < 0.05
  if (no === 3) return executedCount.value > 0
  if (no === 4) return allPass.value && submitted.value
  return readonly.value
};
const stepReachable = (no) => {
  if (no === 1) return true
  if (no === 2) return stepDone(1)
  return stepDone(no - 1)
};
const hasType = (t) => parts.value.some((p) => p.type_name === t);

const clearErr = (key) => { fieldErr[key] = ''; };

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const body = unwrap(res) || {};
    const user = body.user || {};
    userId.value = String(user.userId || user.id || userId.value);
    userName.value = user.nickName || user.userName || '';
  } catch (e) {
    userName.value = '';
  }
};

const readQueryPaper = () => {
  const search = String(location.search || '');
  const hit = search.match(/paperId=([^&]+)/);
  return hit ? decodeURIComponent(hit[1]) : ''
};
const writeQueryPaper = (id) => {
  try {
    const url = new URL(location.href);
    url.searchParams.set('paperId', id);
    history.replaceState(null, '', url.toString());
  } catch (e) {
    /* 忽略：URL 不可写时不影响页内续填 */
  }
};

const loadPaper = async () => {
  if (!paperId.value) return
  loading.paper = true;
  loadErr.paper = '';
  try {
    const row = rowsOf(await callService('shijuan_compose_paper', { paperId: paperId.value }))[0];
    if (!row) {
      loadErr.paper = '没有找到这张卷，可能已被删除';
      return
    }
    paper.value = row;
    form.title = row.title || '';
    form.paperNo = row.paper_no || '';
    form.workId = row.work_id || '';
    form.buildMode = row.build_mode || '手工组卷';
    form.totalScore = Number(row.total_score || 0);
    form.passScore = Number(row.pass_score || 0);
    form.durationMin = Number(row.duration_min || 0);
    form.summary = row.summary || '';
  } catch (e) {
    loadErr.paper = msgOf(e);
  } finally {
    loading.paper = false;
  }
};

const loadParts = async () => {
  if (!paperId.value) {
    parts.value = [];
    return
  }
  loading.parts = true;
  loadErr.parts = '';
  try {
    parts.value = rowsOf(await callService('shijuan_compose_part_list', { paperId: paperId.value }));
    if (!ruleForm.targetPart && parts.value.length) ruleForm.targetPart = parts.value[0].part_id;
  } catch (e) {
    loadErr.parts = msgOf(e);
  } finally {
    loading.parts = false;
  }
};

const loadRules = async () => {
  if (!paperId.value) {
    rules.value = [];
    return
  }
  loading.rules = true;
  loadErr.rules = '';
  try {
    const res = await callService('shijuan_compose_rule_list', { paperId: paperId.value, page: 1, perPage: 100 });
    rules.value = rowsOf(res);
    if (rulePage.value > 1 && (rulePage.value - 1) * RULE_PER_PAGE >= rules.value.length) rulePage.value = 1;
  } catch (e) {
    loadErr.rules = msgOf(e);
  } finally {
    loading.rules = false;
  }
};

const loadChecks = async () => {
  if (!paperId.value) {
    checks.value = [];
    return
  }
  loading.checks = true;
  loadErr.checks = '';
  try {
    checks.value = rowsOf(await callService('shijuan_compose_validate', { paperId: paperId.value }));
  } catch (e) {
    loadErr.checks = msgOf(e);
  } finally {
    loading.checks = false;
  }
};

const loadKps = async () => {
  if (kps.value.length) return
  try {
    kps.value = rowsOf(await callService('shijuan_compose_zhishidian', {}));
  } catch (e) {
    kps.value = [];
  }
};

const loadPool = async () => {
  if (!paperId.value) return
  try {
    pool.value = rowsOf(await callService('shijuan_compose_pool_stat', { paperId: paperId.value }));
  } catch (e) {
    pool.value = [];
  }
};

const refreshAll = async () => {
  await loadPaper();
  await loadParts();
  await loadRules();
  if (step.value >= 4) await loadChecks();
};

const decideStep = () => {
  if (!paperId.value) return 1
  if (readonly.value) return 5
  if (!parts.value.length) return 2
  if (!rules.value.length) return 3
  if (executedCount.value < 1) return 3
  return 4
};

const gotoStep = (no) => {
  if (no > 1 && !stepReachable(no)) {
    ElMessage.warning('第 ' + no + ' 步还未解锁：' + gateForNo(no));
    return
  }
  step.value = no;
  if (no === 3) {
    loadKps();
    loadPool();
  }
  if (no === 4) loadChecks();
  if (no === 5) {
    loadChecks();
    loadRules();
  }
};

const gateForNo = (no) => {
  if (no === 2) return hasPaper.value ? '可以进入' : '先保存第 1 步卷参数'
  if (no === 3) return Math.abs(partDiff.value) < 0.05 ? '可以进入' : '先把大题分值和调平'
  if (no === 4) return executedCount.value > 0 ? '可以进入' : '先执行生成至少一条规则'
  return allPass.value && submitted.value ? '可以进入' : '先在第 4 步让四项校验全过并提交'
};

const jumpChip = (no) => {
  if (no === 1) return
  if (no === 2 && !hasPaper.value) {
    ElMessage.info('先保存卷参数');
    return
  }
  gotoStep(no);
};

const validateStep1 = () => {
  fieldErr.title = form.title ? '' : '请填试卷名称';
  fieldErr.paperNo = form.paperNo ? '' : '请填试卷编号';
  fieldErr.workId = form.workId ? '' : '请选择适用工种';
  fieldErr.buildMode = form.buildMode ? '' : '请选择组卷方式';
  fieldErr.totalScore = Number(form.totalScore) > 0 ? '' : '总分必须大于 0';
  fieldErr.passScore = Number(form.passScore) < Number(form.totalScore) ? '' : '及格线必须小于总分';
  return !Object.keys(fieldErr).some((k) => fieldErr[k])
};

const createRow = async (table, body) => {
  const res = await request({ url: '/lowCode/data/' + table, method: 'post', data: body });
  if (res && res.code && res.code !== 200) throw new Error(res.msg || '建行失败')
  const data = unwrap(res);
  return data && data.id ? String(data.id) : String(data || '')
};

const bindRelation = async (mainTable, mainId, fieldName, relateTable, relateId) => {
  const res = await request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: {
      mainTable: mainTable,
      mainId: String(mainId),
      fieldName: fieldName,
      relateTable: relateTable,
      relateIds: [String(relateId)]
    }
  });
  if (res && res.code && res.code !== 200) throw new Error(res.msg || '绑定失败')
  return res
};

const saveStep1 = async () => {
  if (readonly.value) return
  if (!validateStep1()) {
    ElMessage.warning('还有字段没过：先补齐再保存');
    return
  }
  busy.value = true;
  formError.value = '';
  try {
    if (!paperId.value) {
      const body = {
        title: form.title,
        paper_no: form.paperNo,
        category_id: form.workId,
        build_mode: form.buildMode,
        total_score: form.totalScore,
        pass_score: form.passScore,
        duration_min: form.durationMin,
        summary: form.summary,
        biz_state: STATE_DRAFT,
        author_name: String(userId.value),
        user_id: String(userId.value)
      };
      const created = await createRow('lc_shijuan_safe_exam', body);
      if (!created || created === 'undefined') throw new Error('新建试卷未返回 id')
      paperId.value = created;
      writeQueryPaper(created);
      try {
        await bindRelation('lc_shijuan_safe_exam', created, 'author_name', 'sys_user', userId.value);
      } catch (e) {
        formError.value = '命题人关联未写入（列值已存）：' + msgOf(e);
      }
    } else {
      const res = await callService('shijuan_compose_paper_save', {
        paperId: paperId.value,
        title: form.title,
        paperNo: form.paperNo,
        categoryId: form.workId,
        buildMode: form.buildMode,
        totalScore: String(form.totalScore),
        passScore: String(form.passScore),
        durationMin: String(form.durationMin),
        summary: form.summary
      });
      if (res && res.code && res.code !== 200) throw new Error(res.msg || '保存失败')
    }
    await refreshAll();
    step.value = 2;
    ElMessage.success('卷参数已保存为草稿');
  } catch (e) {
    formError.value = msgOf(e);
  } finally {
    busy.value = false;
  }
};

const nextStep = async () => {
  if (step.value === 1) {
    await saveStep1();
    return
  }
  if (!gate.value.ok) {
    ElMessage.warning(gate.value.reason);
    return
  }
  gotoStep(step.value + 1);
};

const defaultPartScore = () => round1((Number(totalScore.value) || 0) / 4);

const partTitle = (typeName, no) => '第 ' + no + ' 部分 · ' + typeName + '（' + (paper.value.title || form.title) + '）';

const buildPart = async (typeName) => {
  if (readonly.value || !paperId.value) return
  busy.value = true;
  partTip.value = '';
  try {
    const no = parts.value.reduce((m, r) => Math.max(m, Number(r.part_no || 0)), 0) + 1;
    const id = await createRow('lc_shijuan_dati_safe_exam', {
      title: partTitle(typeName, no),
      part_no: no,
      question_type: TYPE_PART[typeName],
      part_score: defaultPartScore(),
      question_count: 0,
      guide_text: '本大题按题型组题，请按题干要求逐题作答。',
      score_mode: '全对得分'
    });
    await bindRelation('lc_shijuan_safe_exam', paperId.value, 'datis', 'lc_shijuan_dati_safe_exam', id);
    await loadParts();
    partTip.value = '已建「' + typeName + '」大题，可继续调分值。';
  } catch (e) {
    partTip.value = '建大题失败：' + msgOf(e);
  } finally {
    busy.value = false;
  }
};

const buildFour = async () => {
  if (readonly.value || !paperId.value) return
  busy.value = true;
  partTip.value = '';
  const missing = TYPE_NAMES.filter((t) => !hasType(t));
  if (!missing.length) {
    busy.value = false;
    partTip.value = '四个题型都已有大题，只需调分值。';
    return
  }
  let made = 0;
  try {
    for (const t of missing) {
      const no = parts.value.reduce((m, r) => Math.max(m, Number(r.part_no || 0)), 0) + 1;
      const id = await createRow('lc_shijuan_dati_safe_exam', {
        title: partTitle(t, no),
        part_no: no,
        question_type: TYPE_PART[t],
        part_score: defaultPartScore(),
        question_count: 0,
        guide_text: '本大题按题型组题，请按题干要求逐题作答。',
        score_mode: '全对得分'
      });
      await bindRelation('lc_shijuan_safe_exam', paperId.value, 'datis', 'lc_shijuan_dati_safe_exam', id);
      made += 1;
      await loadParts();
    }
    partTip.value = '本次建了 ' + made + ' 道大题；分值和与总分的差额见上方差额条。';
  } catch (e) {
    partTip.value = '批量建大题中断（已建 ' + made + ' 道）：' + msgOf(e);
    await loadParts();
  } finally {
    busy.value = false;
  }
};

const savePartScore = async (row, value) => {
  if (readonly.value) return
  try {
    const res = await callService('shijuan_compose_part_save', { partId: row.part_id, partScore: String(value) });
    if (res && res.code && res.code !== 200) throw new Error(res.msg || '保存失败')
    row.part_score = value;
    await loadParts();
    partTip.value = '大题分值已写库 · 分值和 ' + num(partScoreSum.value);
  } catch (e) {
    partTip.value = '改分值失败：' + msgOf(e);
    await loadParts();
  }
};

const savePartField = async (row, field, value) => {
  if (readonly.value) return
  try {
    const body = { partId: row.part_id };
    if (field === 'guide_text') body.guideText = String(value || '');
    else if (field === 'score_mode') body.scoreMode = String(value || '全对得分');
    const res = await callService('shijuan_compose_part_save', body);
    if (res && res.code && res.code !== 200) throw new Error(res.msg || '保存失败')
    partTip.value = '大题' + (field === 'guide_text' ? '说明' : '判分方式') + '已写库';
    await loadParts();
  } catch (e) {
    partTip.value = '保存失败：' + msgOf(e);
    await loadParts();
  }
};

const onRuleTypeChange = () => {
  preview.done = false;
  genResult.value = '';
};

const resetRule = () => {
  ruleForm.ruleId = '';
  ruleForm.title = '';
  ruleForm.typeName = '单选';
  ruleForm.drawCount = 5;
  ruleForm.itemScore = 2;
  ruleForm.kpId = '';
  ruleForm.summary = '';
  preview.done = false;
  preview.rows = [];
  genResult.value = '';
  ruleTip.value = '';
};

const fetchCandidates = async () => {
  const res = await callService('shijuan_compose_rule_preview', {
    typeName: ruleForm.typeName,
    zhishidianId: ruleForm.kpId || '',
    keyword: '',
    paperId: paperId.value,
    page: 1,
    perPage: 200
  });
  return { rows: rowsOf(res), total: totalOf(res) }
};

const trial = async () => {
  if (!ruleForm.targetPart) {
    ruleTip.value = '先选组入大题';
    return
  }
  previewLoading.value = true;
  ruleTip.value = '';
  try {
    const got = await fetchCandidates();
    const want = Number(ruleForm.drawCount || 0);
    const take = Math.min(want, got.total);
    const genSum = round1(Number(paper.value.score_sum || 0) + take * Number(ruleForm.itemScore || 0));
    preview.done = true;
    preview.hit = got.total;
    preview.take = take;
    preview.rows = got.rows;
    preview.sumScore = genSum;
    preview.diff = round1(genSum - totalScore.value);
    previewPage.value = 1;
    if (got.total < want) {
      const hit = pool.value.find((p) => p.type_name === ruleForm.typeName);
      const avail = hit ? Number(hit.avail_count || 0) : got.total;
      preview.suggest = ruleForm.kpId
        ? '改数量为 ' + got.total + ' 可立即生成；或清空知识点范围（本卷该题型还有 ' + avail + ' 题可用）后再试算。'
        : '本卷该题型可用题只有 ' + avail + ' 题：把数量改小，或换题型/放宽口径。';
      ruleTip.value = '试算只算不写库 · 命中不足';
    } else {
      preview.suggest = '';
      ruleTip.value = '试算只算不写库 · 命中 ' + got.total + ' 题';
    }
  } catch (e) {
    ruleTip.value = '试算失败：' + msgOf(e);
  } finally {
    previewLoading.value = false;
  }
};

const applySuggestCount = async () => {
  ruleForm.drawCount = Math.max(1, preview.hit);
  await trial();
};

const applySuggestScope = async () => {
  ruleForm.kpId = '';
  await trial();
};

const ensureRule = async () => {
  const payload = {
    title: ruleForm.title || ruleForm.typeName + '抽题规则',
    ruleNo: '',
    questionType: TYPE_RULE[ruleForm.typeName],
    drawCount: String(ruleForm.drawCount),
    itemScore: String(ruleForm.itemScore),
    summary: ruleForm.summary || ''
  };
  if (ruleForm.ruleId) {
    const keepNo = (rules.value.find((r) => r.rule_id === ruleForm.ruleId) || {}).rule_no || ruleNoOf.value || '';
    const res = await callService('shijuan_compose_rule_save', Object.assign(payload, { ruleId: ruleForm.ruleId, ruleNo: keepNo }));
    if (res && res.code && res.code !== 200) throw new Error(res.msg || '规则保存失败')
    ruleNoOf.value = keepNo;
    return ruleForm.ruleId
  }
  const no = 'RULE-' + String(Date.now()).slice(-10);
  const id = await createRow('lc_chouti_guize_safe_exam', {
    title: payload.title,
    rule_no: no,
    question_type: payload.questionType,
    draw_count: Number(ruleForm.drawCount),
    item_score: Number(ruleForm.itemScore),
    summary: payload.summary,
    biz_state: RULE_ON,
    exec_result: '未执行'
  });
  await bindRelation('lc_shijuan_safe_exam', paperId.value, 'rules', 'lc_chouti_guize_safe_exam', id);
  await bindRelation('lc_chouti_guize_safe_exam', id, 'target_part', 'lc_shijuan_dati_safe_exam', ruleForm.targetPart);
  if (ruleForm.kpId) await bindRelation('lc_chouti_guize_safe_exam', id, 'zhishidian_scope', 'lc_zhishidian_safe_exam', ruleForm.kpId);
  ruleForm.ruleId = id;
  ruleNoOf.value = no;
  return id
};

const generate = async () => {
  if (readonly.value) return
  if (!preview.done) {
    ruleTip.value = '先试算再执行生成';
    return
  }
  busy.value = true;
  genResult.value = '';
  ruleTip.value = '';
  let made = 0;
  let skipped = 0;
  try {
    const ruleId = await ensureRule();
    const got = await fetchCandidates();
    const part = parts.value.find((p) => p.part_id === ruleForm.targetPart) || {};
    let order = Number(part.real_count || 0) + 1;
    const want = Math.min(Number(ruleForm.drawCount || 0), got.rows.length);
    for (const cand of got.rows.slice(0, want)) {
      const itemId = await createRow('lc_dati_shiti_safe_exam', {
        title: cand.title || ('试题 ' + cand.question_no),
        item_score: Number(ruleForm.itemScore),
        order_no: order,
        required_flag: '1',
        source_type: '规则生成'
      });
      await bindRelation('lc_shijuan_dati_safe_exam', ruleForm.targetPart, 'items', 'lc_dati_shiti_safe_exam', itemId);
      await bindRelation('lc_dati_shiti_safe_exam', itemId, 'shiti_id', 'lc_shiti_safe_exam', cand.shiti_id);
      await bindRelation('lc_dati_shiti_safe_exam', itemId, 'rule_ref', 'lc_chouti_guize_safe_exam', ruleId);
      made += 1;
      order += 1;
    }
    skipped = Math.max(0, Number(ruleForm.drawCount || 0) - want);
    const execText = '命中 ' + got.total + ' / 生成 ' + made + (skipped ? ' / 跳过重复 ' + skipped : '');
    const res = await callService('shijuan_compose_rule_save', {
      ruleId: ruleId,
      ruleNo: ruleNoOf.value || (rules.value.find((r) => r.rule_id === ruleId) || {}).rule_no || 'RULE-' + String(Date.now()).slice(-10),
      execResult: execText
    });
    if (res && res.code && res.code !== 200) throw new Error(res.msg || '回写执行结果失败')
    await callService('shijuan_compose_part_count', { paperId: paperId.value });
    genResult.value = execText + '；分值和与差额已按新结构重算。';
    await refreshAll();
    await loadPool();
  } catch (e) {
    genResult.value = '生成中断（已生成 ' + made + ' 行）：' + msgOf(e);
    await refreshAll();
  } finally {
    busy.value = false;
  }
};

const useRule = async (row, execute) => {
  ruleForm.ruleId = row.rule_id;
  ruleForm.title = row.title;
  ruleForm.typeName = row.type_name && TYPE_NAMES.includes(row.type_name) ? row.type_name : '单选';
  ruleForm.drawCount = Number(row.draw_count || 1);
  ruleForm.itemScore = Number(row.item_score || 1);
  ruleForm.kpId = row.kp_id || '';
  ruleForm.targetPart = row.target_part || (parts.value[0] || {}).part_id || '';
  ruleForm.summary = row.summary || '';
  await trial();
  if (execute) await generate();
};

const locateCheck = (check) => {
  const no = Number(check.target_step || 4);
  gotoStep(no);
  checkOpen.value = false;
  const pid = check.target_part_id;
  window.setTimeout(() => {
    const anchor = pid ? document.querySelector('[data-part-id="' + pid + '"]') : null;
    const box = anchor ? anchor.closest('tr') || anchor : null;
    if (box && box.scrollIntoView) {
      box.scrollIntoView({ block: 'center', behavior: 'smooth' });
      box.classList.add('is-flash');
      window.setTimeout(() => box.classList.remove('is-flash'), 2000);
    }
  }, 260);
};

const submitPaper = async () => {
  if (!allPass.value) {
    ElMessage.warning('四项校验未全过，不能提交');
    return
  }
  try {
    await ElMessageBox.confirm('提交后试卷仍为草稿，可继续修改；确认提交？', '提交确认', {
      confirmButtonText: '提交',
      cancelButtonText: '取消',
      type: 'warning'
    });
  } catch (e) {
    return
  }
  submitted.value = true;
  ElMessage.success('已提交，可进入第 5 步审核发布');
  gotoStep(5);
};

const openChecks = () => {
  checkOpen.value = true;
  loadChecks();
};

const openPublish = () => {
  if (!allPass.value) {
    ElMessage.warning('四项校验未全过，发布按钮不出现');
    return
  }
  publishOpen.value = true;
};

const doPublish = async () => {
  busy.value = true;
  publishResult.value = '';
  try {
    const res = await callService('shijuan_compose_publish', { paperId: paperId.value });
    if (res && res.code && res.code !== 200) throw new Error(res.msg || '发布失败')
    const affected = Number(unwrap(res) || 0);
    await refreshAll();
    await loadChecks();
    publishResult.value = affected > 0
      ? '已发布 · ' + (paper.value.publish_time || '') + '；结构已转只读'
      : '状态未变化（可能已被他人发布）：当前 ' + stateName.value;
    publishOpen.value = false;
    ElMessage.success('审核发布完成');
  } catch (e) {
    publishResult.value = '发布失败：' + msgOf(e);
  } finally {
    busy.value = false;
  }
};

const openForm = (kind, row) => {
  formKind.value = kind;
  if (kind === 'paper') {
    formTitle.value = '试卷表单';
    formPath.value = '/app/' + appId + '/dynamic/lc_shijuan_safe_exam/form';
    formMode.value = 'view';
    formId.value = paperId.value;
    formPreset.value = null;
    if (!paperId.value) {
      ElMessage.info('还没有保存的试卷，先在第 1 步保存');
      return
    }
  } else if (kind === 'part') {
    formTitle.value = '大题表单';
    formPath.value = '/app/' + appId + '/dynamic/lc_shijuan_dati_safe_exam/form';
    formMode.value = 'view';
    formId.value = (row || {}).part_id || '';
    formPreset.value = null;
    if (!row) {
      ElMessage.info('先选中一道大题');
      return
    }
  } else {
    formTitle.value = '抽题规则表单';
    formPath.value = '/app/' + appId + '/dynamic/lc_chouti_guize_safe_exam/form';
    formMode.value = 'view';
    formId.value = (row || {}).rule_id || '';
    formPreset.value = null;
  }
  formOpen.value = true;
};

const onFormSaved = async () => {
  formOpen.value = false;
  await refreshAll();
  if (step.value === 3) await loadPool();
};

const openPicker = () => {
  pickerOpen.value = true;
  pickerKeyword.value = '';
  loadPaperOptions(1);
};

const loadPaperOptions = async (page) => {
  pickerPage.value = Number(page || 1);
  pickerLoading.value = true;
  pickerError.value = '';
  try {
    const res = await callService('shijuan_compose_paper_list', {
      keyword: pickerKeyword.value,
      state: '',
      page: pickerPage.value,
      perPage: PICKER_PER_PAGE
    });
    pickerRows.value = rowsOf(res);
    pickerTotal.value = totalOf(res);
  } catch (e) {
    pickerError.value = msgOf(e);
  } finally {
    pickerLoading.value = false;
  }
};

const pickPaper = async (row) => {
  paperId.value = row.paper_id;
  writeQueryPaper(row.paper_id);
  pickerOpen.value = false;
  await loadPaper();
  await loadParts();
  await loadRules();
  await loadChecks();
  submitted.value = false;
  step.value = decideStep();
  ElMessage.success('已载入「' + row.title + '」，停在第 ' + step.value + ' 步');
};

onMounted(async () => {
  await loadUser();
  const qid = readQueryPaper();
  if (qid) {
    paperId.value = qid;
    await loadPaper();
    await loadParts();
    await loadRules();
    await loadChecks();
    step.value = loadErr.paper ? 1 : decideStep();
    if (step.value === 3) {
      loadKps();
      loadPool();
    }
  } else {
    step.value = 1;
  }
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("h1", null, toDisplayString(paper.value.title || form.title || '未命名的新试卷'), 1),
          (paper.value.paper_no || form.paperNo)
            ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(paper.value.paper_no || form.paperNo), 1))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: normalizeClass(["sb-tag", stateClass.value])
          }, toDisplayString(stateName.value || '草稿'), 3)
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", null, "工种 " + toDisplayString(paper.value.work_name || workName.value || '—'), 1),
          createElementVNode("span", null, "总分 " + toDisplayString(num(paper.value.total_score || form.totalScore)), 1),
          createElementVNode("span", null, "及格线 " + toDisplayString(num(paper.value.pass_score || form.passScore)), 1),
          createElementVNode("span", null, "时长 " + toDisplayString(num(paper.value.duration_min || form.durationMin)) + " 分钟", 1),
          createElementVNode("span", null, "最近保存 " + toDisplayString(paper.value.updated_at || '尚未保存'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("button", {
          class: normalizeClass(["sb-chip", chipClass(!hasPaper.value || Math.abs(partDiff.value) < 0.05)]),
          onClick: _cache[0] || (_cache[0] = $event => (jumpChip(2)))
        }, [
          _cache[41] || (_cache[41] = createElementVNode("em", null, "大题分值和", -1)),
          createElementVNode("b", null, toDisplayString(num(partScoreSum.value)) + " / " + toDisplayString(num(totalScore.value)), 1),
          createElementVNode("i", null, toDisplayString(hasPaper.value ? signed(partDiff.value) : '—'), 1)
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["sb-chip", chipClass(hasPaper.value && Math.abs(itemDiff.value) < 0.05)]),
          onClick: _cache[1] || (_cache[1] = $event => (jumpChip(3)))
        }, [
          _cache[42] || (_cache[42] = createElementVNode("em", null, "试题分值和", -1)),
          createElementVNode("b", null, toDisplayString(num(paper.value.score_sum)) + " / " + toDisplayString(num(totalScore.value)), 1),
          createElementVNode("i", null, toDisplayString(hasPaper.value ? signed(itemDiff.value) : '—'), 1)
        ], 2),
        createElementVNode("button", {
          class: normalizeClass(["sb-chip", chipClass(hasPaper.value && quantityOk.value)]),
          onClick: _cache[2] || (_cache[2] = $event => (jumpChip(4)))
        }, [
          _cache[43] || (_cache[43] = createElementVNode("em", null, "题量", -1)),
          createElementVNode("b", null, toDisplayString(num(paper.value.item_count)), 1),
          createElementVNode("i", null, toDisplayString(quantityText.value), 1)
        ], 2),
        createElementVNode("div", _hoisted_8, [
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.paper,
            onClick: refreshAll
          }, {
            default: withCtx(() => [...(_cache[44] || (_cache[44] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading"]),
          createVNode(_component_el_button, {
            size: "small",
            disabled: !hasPaper.value,
            onClick: _cache[3] || (_cache[3] = $event => (openForm('paper')))
          }, {
            default: withCtx(() => [...(_cache[45] || (_cache[45] = [
              createTextVNode("看卷表单", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ])
    ]),
    createElementVNode("nav", _hoisted_9, [
      (openBlock(), createElementBlock(Fragment, null, renderList(stepDefs, (s, i) => {
        return createElementVNode("button", {
          key: s.key,
          class: normalizeClass(["sb-step", { 'is-current': step.value === s.no, 'is-done': step.value > s.no && stepDone(s.no), 'is-locked': s.no > 1 && !stepReachable(s.no) }]),
          disabled: s.no > 1 && !stepReachable(s.no),
          onClick: $event => (gotoStep(s.no))
        }, [
          createElementVNode("span", _hoisted_11, toDisplayString(step.value > s.no && stepDone(s.no) ? '✓' : s.no), 1),
          createElementVNode("span", _hoisted_12, [
            createElementVNode("b", null, toDisplayString(s.name), 1),
            createElementVNode("em", null, toDisplayString(s.hint), 1)
          ])
        ], 10, _hoisted_10)
      }), 64))
    ]),
    createElementVNode("main", _hoisted_13, [
      (step.value === 1)
        ? (openBlock(), createElementBlock("section", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", _hoisted_16, [
                _cache[47] || (_cache[47] = createElementVNode("h2", null, "卷参数", -1)),
                createElementVNode("div", _hoisted_17, [
                  createVNode(_component_el_button, {
                    size: "small",
                    disabled: readonly.value,
                    onClick: openPicker
                  }, {
                    default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                      createTextVNode("从已有卷继续", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ])
              ]),
              createElementVNode("div", _hoisted_18, [
                createElementVNode("label", {
                  class: normalizeClass(["sb-field", { 'is-bad': fieldErr.title }])
                }, [
                  _cache[48] || (_cache[48] = createElementVNode("span", null, [
                    createTextVNode("试卷名称 "),
                    createElementVNode("i", null, "*")
                  ], -1)),
                  createVNode(_component_el_input, {
                    modelValue: form.title,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.title) = $event)),
                    disabled: readonly.value,
                    placeholder: "如：2026 年电工安全知识考核卷",
                    maxlength: "100",
                    onInput: _cache[5] || (_cache[5] = $event => (clearErr('title')))
                  }, null, 8, ["modelValue", "disabled"]),
                  (fieldErr.title)
                    ? (openBlock(), createElementBlock("em", _hoisted_19, toDisplayString(fieldErr.title), 1))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("label", {
                  class: normalizeClass(["sb-field", { 'is-bad': fieldErr.paperNo }])
                }, [
                  _cache[49] || (_cache[49] = createElementVNode("span", null, [
                    createTextVNode("试卷编号 "),
                    createElementVNode("i", null, "*")
                  ], -1)),
                  createVNode(_component_el_input, {
                    modelValue: form.paperNo,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.paperNo) = $event)),
                    disabled: readonly.value,
                    placeholder: "如：PAPER-2026-001",
                    maxlength: "30",
                    onInput: _cache[7] || (_cache[7] = $event => (clearErr('paperNo')))
                  }, null, 8, ["modelValue", "disabled"]),
                  (fieldErr.paperNo)
                    ? (openBlock(), createElementBlock("em", _hoisted_20, toDisplayString(fieldErr.paperNo), 1))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("label", {
                  class: normalizeClass(["sb-field", { 'is-bad': fieldErr.workId }])
                }, [
                  _cache[50] || (_cache[50] = createElementVNode("span", null, [
                    createTextVNode("适用工种 "),
                    createElementVNode("i", null, "*")
                  ], -1)),
                  createVNode(_component_el_select, {
                    modelValue: form.workId,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.workId) = $event)),
                    disabled: readonly.value,
                    placeholder: "选择工种",
                    onChange: _cache[9] || (_cache[9] = $event => (clearErr('workId')))
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(workOptions), (w) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: w.id,
                          label: w.name,
                          value: w.id
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "disabled"]),
                  (fieldErr.workId)
                    ? (openBlock(), createElementBlock("em", _hoisted_21, toDisplayString(fieldErr.workId), 1))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("label", {
                  class: normalizeClass(["sb-field", { 'is-bad': fieldErr.buildMode }])
                }, [
                  _cache[51] || (_cache[51] = createElementVNode("span", null, [
                    createTextVNode("组卷方式 "),
                    createElementVNode("i", null, "*")
                  ], -1)),
                  createVNode(_component_el_select, {
                    modelValue: form.buildMode,
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.buildMode) = $event)),
                    disabled: readonly.value,
                    placeholder: "选择组卷方式",
                    onChange: _cache[11] || (_cache[11] = $event => (clearErr('buildMode')))
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(modeOptions), (m) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: m,
                          label: m,
                          value: m
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "disabled"]),
                  (fieldErr.buildMode)
                    ? (openBlock(), createElementBlock("em", _hoisted_22, toDisplayString(fieldErr.buildMode), 1))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("label", {
                  class: normalizeClass(["sb-field", { 'is-bad': fieldErr.totalScore }])
                }, [
                  _cache[52] || (_cache[52] = createElementVNode("span", null, [
                    createTextVNode("总分 "),
                    createElementVNode("i", null, "*")
                  ], -1)),
                  createVNode(_component_el_input_number, {
                    modelValue: form.totalScore,
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.totalScore) = $event)),
                    min: 0,
                    max: 999,
                    step: 10,
                    precision: 1,
                    disabled: readonly.value,
                    onChange: _cache[13] || (_cache[13] = $event => (clearErr('totalScore')))
                  }, null, 8, ["modelValue", "disabled"]),
                  (fieldErr.totalScore)
                    ? (openBlock(), createElementBlock("em", _hoisted_23, toDisplayString(fieldErr.totalScore), 1))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("label", {
                  class: normalizeClass(["sb-field", { 'is-bad': fieldErr.passScore }])
                }, [
                  _cache[53] || (_cache[53] = createElementVNode("span", null, [
                    createTextVNode("及格线 "),
                    createElementVNode("i", null, "*")
                  ], -1)),
                  createVNode(_component_el_input_number, {
                    modelValue: form.passScore,
                    "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.passScore) = $event)),
                    min: 0,
                    max: 999,
                    step: 5,
                    precision: 1,
                    disabled: readonly.value,
                    onChange: _cache[15] || (_cache[15] = $event => (clearErr('passScore')))
                  }, null, 8, ["modelValue", "disabled"]),
                  (fieldErr.passScore)
                    ? (openBlock(), createElementBlock("em", _hoisted_24, toDisplayString(fieldErr.passScore), 1))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("label", _hoisted_25, [
                  _cache[54] || (_cache[54] = createElementVNode("span", null, "考试时长（分钟）", -1)),
                  createVNode(_component_el_input_number, {
                    modelValue: form.durationMin,
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.durationMin) = $event)),
                    min: 10,
                    max: 600,
                    step: 10,
                    disabled: readonly.value
                  }, null, 8, ["modelValue", "disabled"])
                ]),
                createElementVNode("label", _hoisted_26, [
                  _cache[55] || (_cache[55] = createElementVNode("span", null, "试卷说明", -1)),
                  createVNode(_component_el_input, {
                    modelValue: form.summary,
                    "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.summary) = $event)),
                    type: "textarea",
                    rows: 3,
                    disabled: readonly.value,
                    maxlength: "500",
                    placeholder: "说明适用范围与考核重点"
                  }, null, 8, ["modelValue", "disabled"])
                ])
              ]),
              createElementVNode("div", _hoisted_27, [
                _cache[56] || (_cache[56] = createElementVNode("span", null, "放行条件：总分 > 0 且及格线 < 总分；工种与组卷方式不能为空。保存即写草稿并记录命题人。", -1)),
                (formError.value)
                  ? (openBlock(), createElementBlock("span", _hoisted_28, [
                      createTextVNode(toDisplayString(formError.value) + " ", 1),
                      createElementVNode("button", {
                        class: "sb-link",
                        onClick: saveStep1
                      }, "重试")
                    ]))
                  : createCommentVNode("", true)
              ])
            ])
          ]))
        : (step.value === 2)
          ? (openBlock(), createElementBlock("section", _hoisted_29, [
              createElementVNode("div", _hoisted_30, [
                createElementVNode("div", _hoisted_31, [
                  _cache[59] || (_cache[59] = createElementVNode("h2", null, "按题型建大题", -1)),
                  createElementVNode("div", _hoisted_32, [
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      disabled: readonly.value || busy.value,
                      loading: busy.value,
                      onClick: buildFour
                    }, {
                      default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                        createTextVNode("一键建 4 道大题", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(typeNames), (t) => {
                      return (openBlock(), createBlock(_component_el_button, {
                        key: 'mk' + t,
                        size: "small",
                        disabled: readonly.value || busy.value || hasType(t),
                        onClick: $event => (buildPart(t))
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(hasType(t) ? t + '已建' : '补建' + t), 1)
                        ]),
                        _: 2
                      }, 1032, ["disabled", "onClick"]))
                    }), 128)),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: readonly.value || !parts.value.length,
                      onClick: _cache[18] || (_cache[18] = $event => (openForm('part', parts.value[0])))
                    }, {
                      default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                        createTextVNode("改大题", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"])
                  ])
                ]),
                createElementVNode("div", {
                  class: normalizeClass(["sb-diffbar", { 'is-bad': Math.abs(partDiff.value) >= 0.05, 'is-ok': parts.value.length && Math.abs(partDiff.value) < 0.05 }])
                }, [
                  createElementVNode("span", null, [
                    _cache[60] || (_cache[60] = createTextVNode("大题分值和 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(partScoreSum.value)), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[61] || (_cache[61] = createTextVNode("总分 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(totalScore.value)), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[62] || (_cache[62] = createTextVNode("差额 ", -1)),
                    createElementVNode("b", null, toDisplayString(signed(partDiff.value)), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[63] || (_cache[63] = createTextVNode("大题数 ", -1)),
                    createElementVNode("b", null, toDisplayString(parts.value.length), 1),
                    _cache[64] || (_cache[64] = createTextVNode(" / 4", -1))
                  ]),
                  (Math.abs(partDiff.value) >= 0.05)
                    ? (openBlock(), createElementBlock("em", _hoisted_33, "差额不为 0，调平后才能进第 3 步"))
                    : (parts.value.length)
                      ? (openBlock(), createElementBlock("em", _hoisted_34, "差额已调平，可以进第 3 步配抽题规则"))
                      : (openBlock(), createElementBlock("em", _hoisted_35, "还没有大题，先点「一键建 4 道大题」"))
                ], 2),
                (loading.parts)
                  ? (openBlock(), createElementBlock("div", _hoisted_36, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                        return createElementVNode("div", {
                          key: 'ps' + n,
                          class: "sb-skeleton-row"
                        })
                      }), 64)),
                      _cache[65] || (_cache[65] = createElementVNode("span", { class: "sb-loading-txt" }, "加载中…", -1))
                    ]))
                  : (_ctx.partsError)
                    ? (openBlock(), createElementBlock("div", _hoisted_37, [
                        createElementVNode("span", null, toDisplayString(_ctx.partsError), 1),
                        createElementVNode("button", {
                          class: "sb-link",
                          onClick: loadParts
                        }, "重试")
                      ]))
                    : (!parts.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_38, [
                          _cache[67] || (_cache[67] = createElementVNode("b", null, "空态 · 这张卷还没有大题", -1)),
                          _cache[68] || (_cache[68] = createElementVNode("span", null, "按题型一键建 4 道大题，或逐个补建；建完再调分值。", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            disabled: readonly.value,
                            onClick: buildFour
                          }, {
                            default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                              createTextVNode("一键建 4 道大题", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"])
                        ]))
                      : (openBlock(), createBlock(_component_el_table, {
                          key: 3,
                          data: parts.value,
                          size: "small",
                          class: "sb-table",
                          "row-class-name": partRowClass
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              label: "序号",
                              width: "64",
                              prop: "part_no"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题型",
                              width: "90"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", _hoisted_39, toDisplayString(scope.row.type_name), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "大题名称",
                              "min-width": "220",
                              "show-overflow-tooltip": ""
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: "sb-part-anchor",
                                  "data-part-id": scope.row.part_id
                                }, toDisplayString(scope.row.title), 9, _hoisted_40)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "大题分值",
                              width: "128"
                            }, {
                              default: withCtx((scope) => [
                                createVNode(_component_el_input_number, {
                                  "model-value": Number(scope.row.part_score || 0),
                                  min: 0,
                                  max: 999,
                                  step: 1,
                                  precision: 1,
                                  size: "small",
                                  disabled: readonly.value,
                                  "controls-position": "right",
                                  onChange: $event => (savePartScore(scope.row, $event))
                                }, null, 8, ["model-value", "disabled", "onChange"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "判分方式",
                              width: "132"
                            }, {
                              default: withCtx((scope) => [
                                createVNode(_component_el_select, {
                                  "model-value": scope.row.score_mode || '全对得分',
                                  size: "small",
                                  disabled: readonly.value,
                                  onChange: $event => (savePartField(scope.row, 'score_mode', $event))
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(scoreModes), (m) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: 'sm' + m,
                                        label: m,
                                        value: m
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["model-value", "disabled", "onChange"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "声明题量",
                              width: "92",
                              prop: "declared_count"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "实有题量",
                              width: "92"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass({ 'sb-bad-txt': Number(scope.row.real_count) !== Number(scope.row.declared_count) })
                                }, toDisplayString(num(scope.row.real_count)), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "试题分值和",
                              width: "118"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass({ 'sb-bad-txt': Math.abs(Number(scope.row.row_diff || 0)) >= 0.05 })
                                }, toDisplayString(num(scope.row.score_sum)), 3),
                                createElementVNode("i", _hoisted_41, toDisplayString(signed(scope.row.row_diff)), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "大题说明",
                              "min-width": "230"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("input", {
                                  class: "sb-inline",
                                  value: scope.row.guide_text,
                                  disabled: readonly.value,
                                  onChange: $event => (savePartField(scope.row, 'guide_text', $event.target.value))
                                }, null, 40, _hoisted_42)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "操作",
                              width: "96"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("button", {
                                  class: "sb-link",
                                  onClick: $event => (openForm('part', scope.row))
                                }, "改大题", 8, _hoisted_43)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])),
                (partTip.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_44, toDisplayString(partTip.value), 1))
                  : createCommentVNode("", true)
              ])
            ]))
          : (step.value === 3)
            ? (openBlock(), createElementBlock("section", _hoisted_45, [
                createElementVNode("div", _hoisted_46, [
                  createElementVNode("div", _hoisted_47, [
                    _cache[72] || (_cache[72] = createElementVNode("h2", null, "配抽题规则", -1)),
                    createElementVNode("div", _hoisted_48, [
                      createVNode(_component_el_button, {
                        size: "small",
                        type: "primary",
                        disabled: readonly.value || previewLoading.value || !ruleForm.targetPart,
                        loading: previewLoading.value,
                        onClick: trial
                      }, {
                        default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                          createTextVNode("试算", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled", "loading"]),
                      createVNode(_component_el_button, {
                        size: "small",
                        disabled: readonly.value || busy.value || !preview.done,
                        loading: busy.value,
                        onClick: generate
                      }, {
                        default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                          createTextVNode("执行生成", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled", "loading"]),
                      createVNode(_component_el_button, {
                        size: "small",
                        disabled: readonly.value,
                        onClick: resetRule
                      }, {
                        default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                          createTextVNode("清空表单", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_49, [
                    createElementVNode("label", _hoisted_50, [
                      _cache[73] || (_cache[73] = createElementVNode("span", null, "规则名称", -1)),
                      createVNode(_component_el_input, {
                        modelValue: ruleForm.title,
                        "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((ruleForm.title) = $event)),
                        disabled: readonly.value,
                        placeholder: "如：单选按知识点抽 5 题",
                        maxlength: "100"
                      }, null, 8, ["modelValue", "disabled"])
                    ]),
                    createElementVNode("label", _hoisted_51, [
                      _cache[74] || (_cache[74] = createElementVNode("span", null, "抽题题型", -1)),
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.typeName,
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((ruleForm.typeName) = $event)),
                        disabled: readonly.value,
                        onChange: onRuleTypeChange
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(typeNames), (t) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 'rt' + t,
                              label: t,
                              value: t
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled"])
                    ]),
                    createElementVNode("label", _hoisted_52, [
                      _cache[75] || (_cache[75] = createElementVNode("span", null, "抽题数量", -1)),
                      createVNode(_component_el_input_number, {
                        modelValue: ruleForm.drawCount,
                        "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((ruleForm.drawCount) = $event)),
                        min: 1,
                        max: 100,
                        step: 1,
                        disabled: readonly.value
                      }, null, 8, ["modelValue", "disabled"])
                    ]),
                    createElementVNode("label", _hoisted_53, [
                      _cache[76] || (_cache[76] = createElementVNode("span", null, "每题分值", -1)),
                      createVNode(_component_el_input_number, {
                        modelValue: ruleForm.itemScore,
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((ruleForm.itemScore) = $event)),
                        min: 0.5,
                        max: 50,
                        step: 0.5,
                        precision: 1,
                        disabled: readonly.value
                      }, null, 8, ["modelValue", "disabled"])
                    ]),
                    createElementVNode("label", _hoisted_54, [
                      _cache[77] || (_cache[77] = createElementVNode("span", null, "知识点范围", -1)),
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.kpId,
                        "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((ruleForm.kpId) = $event)),
                        disabled: readonly.value,
                        clearable: "",
                        placeholder: "不限知识点"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(kps.value, (k) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 'kp' + k.id,
                              label: k.title,
                              value: k.id
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled"])
                    ]),
                    createElementVNode("label", _hoisted_55, [
                      _cache[78] || (_cache[78] = createElementVNode("span", null, "组入大题", -1)),
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.targetPart,
                        "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((ruleForm.targetPart) = $event)),
                        disabled: readonly.value,
                        placeholder: "选择目标大题"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(parts.value, (p) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 'tp' + p.part_id,
                              label: p.part_no + ' · ' + p.type_name + ' · ' + p.title,
                              value: p.part_id
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled"])
                    ]),
                    createElementVNode("label", _hoisted_56, [
                      _cache[79] || (_cache[79] = createElementVNode("span", null, "规则说明", -1)),
                      createVNode(_component_el_input, {
                        modelValue: ruleForm.summary,
                        "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((ruleForm.summary) = $event)),
                        type: "textarea",
                        rows: 2,
                        disabled: readonly.value,
                        maxlength: "200",
                        placeholder: "说明这条规则的抽题口径"
                      }, null, 8, ["modelValue", "disabled"])
                    ])
                  ]),
                  (preview.done)
                    ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: normalizeClass(["sb-preview", { 'is-bad': Math.abs(preview.diff) >= 0.05, 'is-ok': Math.abs(preview.diff) < 0.05 }])
                      }, [
                        createElementVNode("div", _hoisted_57, [
                          _cache[80] || (_cache[80] = createElementVNode("em", null, "命中题数", -1)),
                          createElementVNode("b", null, toDisplayString(num(preview.hit)), 1)
                        ]),
                        createElementVNode("div", _hoisted_58, [
                          _cache[81] || (_cache[81] = createElementVNode("em", null, "本次生成", -1)),
                          createElementVNode("b", null, toDisplayString(num(preview.take)) + " 题", 1)
                        ]),
                        createElementVNode("div", _hoisted_59, [
                          _cache[82] || (_cache[82] = createElementVNode("em", null, "生成后分值和", -1)),
                          createElementVNode("b", null, toDisplayString(num(preview.sumScore)), 1)
                        ]),
                        createElementVNode("div", _hoisted_60, [
                          _cache[83] || (_cache[83] = createElementVNode("em", null, "与总分差额", -1)),
                          createElementVNode("b", null, toDisplayString(signed(preview.diff)), 1)
                        ]),
                        (preview.hit < Number(ruleForm.drawCount || 0))
                          ? (openBlock(), createElementBlock("div", _hoisted_61, [
                              createElementVNode("b", null, "命中不足：需要 " + toDisplayString(num(ruleForm.drawCount)) + " 题，只能命中 " + toDisplayString(num(preview.hit)) + " 题", 1),
                              createElementVNode("span", null, toDisplayString(preview.suggest), 1),
                              createElementVNode("div", _hoisted_62, [
                                createVNode(_component_el_button, {
                                  size: "small",
                                  disabled: readonly.value || preview.hit <= 0,
                                  onClick: applySuggestCount
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("改数量为 " + toDisplayString(num(preview.hit)), 1)
                                  ]),
                                  _: 1
                                }, 8, ["disabled"]),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  disabled: readonly.value || !ruleForm.kpId,
                                  onClick: applySuggestScope
                                }, {
                                  default: withCtx(() => [...(_cache[84] || (_cache[84] = [
                                    createTextVNode("扩知识点范围（清空筛选）", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["disabled"])
                              ])
                            ]))
                          : (openBlock(), createElementBlock("div", _hoisted_63, [...(_cache[85] || (_cache[85] = [
                              createElementVNode("b", null, "命中充足，可执行生成", -1),
                              createElementVNode("span", null, "生成只写本卷的大题试题，重复题自动跳过并计数。", -1)
                            ]))]))
                      ], 2))
                    : (openBlock(), createElementBlock("div", _hoisted_64, [...(_cache[86] || (_cache[86] = [
                        createElementVNode("b", null, "空态 · 还没试算", -1),
                        createElementVNode("span", null, "选好题型、数量、每题分值与组入大题后点「试算」，只算不写库。", -1)
                      ]))])),
                  (genResult.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_65, [
                        _cache[87] || (_cache[87] = createElementVNode("b", null, "执行结果", -1)),
                        createTextVNode(" " + toDisplayString(genResult.value), 1)
                      ]))
                    : createCommentVNode("", true),
                  (ruleTip.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_66, toDisplayString(ruleTip.value), 1))
                    : createCommentVNode("", true),
                  (preview.done)
                    ? (openBlock(), createElementBlock("div", _hoisted_67, [
                        createElementVNode("div", _hoisted_68, [
                          _cache[88] || (_cache[88] = createElementVNode("h3", null, "候选题（本卷未用、已启用）", -1)),
                          createElementVNode("span", null, "共 " + toDisplayString(num(preview.hit)) + " 题，按题号升序", 1)
                        ]),
                        createVNode(_component_el_table, {
                          data: previewPageRows.value,
                          size: "small",
                          class: "sb-table",
                          "max-height": "260"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              label: "题号",
                              width: "130",
                              prop: "question_no"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题名",
                              "min-width": "280",
                              "show-overflow-tooltip": "",
                              prop: "title"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题型",
                              width: "90"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", _hoisted_69, toDisplayString(scope.row.type_name), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "知识点",
                              width: "180",
                              "show-overflow-tooltip": ""
                            }, {
                              default: withCtx((scope) => [
                                createTextVNode(toDisplayString(scope.row.kp_title || '—'), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "本次采用",
                              width: "96"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass((previewPage.value - 1) * unref(previewPerPage) + scope.$index < preview.take ? 'sb-on' : 'sb-off')
                                }, toDisplayString((previewPage.value - 1) * unref(previewPerPage) + scope.$index < preview.take ? '采用' : '超出数量'), 3)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]),
                        createVNode(_component_el_pagination, {
                          "current-page": previewPage.value,
                          "onUpdate:currentPage": _cache[26] || (_cache[26] = $event => ((previewPage).value = $event)),
                          "page-size": unref(previewPerPage),
                          total: preview.rows.length,
                          layout: "total, prev, pager, next",
                          small: "",
                          class: "sb-pager"
                        }, null, 8, ["current-page", "page-size", "total"])
                      ]))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_70, [
                  createElementVNode("div", _hoisted_71, [
                    _cache[89] || (_cache[89] = createElementVNode("h2", null, "本卷抽题规则", -1)),
                    createElementVNode("span", _hoisted_72, "已执行 " + toDisplayString(num(executedCount.value)) + " / " + toDisplayString(rules.value.length) + " 条", 1)
                  ]),
                  (loading.rules)
                    ? (openBlock(), createElementBlock("div", _hoisted_73, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                          return createElementVNode("div", {
                            key: 'rs' + n,
                            class: "sb-skeleton-row"
                          })
                        }), 64)),
                        _cache[90] || (_cache[90] = createElementVNode("span", { class: "sb-loading-txt" }, "加载中…", -1))
                      ]))
                    : (_ctx.rulesError)
                      ? (openBlock(), createElementBlock("div", _hoisted_74, [
                          createElementVNode("span", null, toDisplayString(_ctx.rulesError), 1),
                          createElementVNode("button", {
                            class: "sb-link",
                            onClick: loadRules
                          }, "重试")
                        ]))
                      : (!rules.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_75, [...(_cache[91] || (_cache[91] = [
                            createElementVNode("b", null, "空态 · 还没有抽题规则", -1),
                            createElementVNode("span", null, "在上面配一条规则并「执行生成」，生成结果会写在规则上。", -1)
                          ]))]))
                        : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                            createVNode(_component_el_table, {
                              data: rulePageRows.value,
                              size: "small",
                              class: "sb-table"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_table_column, {
                                  label: "规则编号",
                                  width: "130",
                                  prop: "rule_no"
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "规则名称",
                                  "min-width": "200",
                                  "show-overflow-tooltip": "",
                                  prop: "title"
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "题型",
                                  width: "86"
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("span", _hoisted_76, toDisplayString(scope.row.type_name), 1)
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "数量 × 每题分值",
                                  width: "132"
                                }, {
                                  default: withCtx((scope) => [
                                    createTextVNode(toDisplayString(num(scope.row.draw_count)) + " × " + toDisplayString(num(scope.row.item_score)), 1)
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "组入大题",
                                  "min-width": "180",
                                  "show-overflow-tooltip": ""
                                }, {
                                  default: withCtx((scope) => [
                                    createTextVNode(toDisplayString(scope.row.target_part_title || '—'), 1)
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "状态",
                                  width: "86"
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("span", {
                                      class: normalizeClass(["sb-tag", scope.row.state_name === '启用' ? 'sb-tag--ok' : 'sb-tag--off'])
                                    }, toDisplayString(scope.row.state_name || '—'), 3)
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "执行结果",
                                  "min-width": "210",
                                  "show-overflow-tooltip": ""
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("span", {
                                      class: normalizeClass({ 'sb-on': scope.row.exec_result && scope.row.exec_result !== '未执行' })
                                    }, toDisplayString(scope.row.exec_result || '未执行'), 3)
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_table_column, {
                                  label: "操作",
                                  width: "188"
                                }, {
                                  default: withCtx((scope) => [
                                    createElementVNode("button", {
                                      class: "sb-link",
                                      disabled: readonly.value,
                                      onClick: $event => (useRule(scope.row))
                                    }, "再试算", 8, _hoisted_77),
                                    createElementVNode("button", {
                                      class: "sb-link",
                                      disabled: readonly.value || scope.row.state_name !== '启用',
                                      onClick: $event => (useRule(scope.row, true))
                                    }, "执行生成", 8, _hoisted_78),
                                    createElementVNode("button", {
                                      class: "sb-link",
                                      onClick: $event => (openForm('rule', scope.row))
                                    }, "改规则", 8, _hoisted_79)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["data"]),
                            createVNode(_component_el_pagination, {
                              "current-page": rulePage.value,
                              "onUpdate:currentPage": _cache[27] || (_cache[27] = $event => ((rulePage).value = $event)),
                              "page-size": unref(rulePerPage),
                              total: rules.value.length,
                              layout: "total, prev, pager, next",
                              small: "",
                              class: "sb-pager"
                            }, null, 8, ["current-page", "page-size", "total"])
                          ], 64))
                ])
              ]))
            : (step.value === 4)
              ? (openBlock(), createElementBlock("section", _hoisted_80, [
                  createElementVNode("div", _hoisted_81, [
                    createElementVNode("div", _hoisted_82, [
                      _cache[93] || (_cache[93] = createElementVNode("h2", null, "四项口径校验", -1)),
                      createElementVNode("div", _hoisted_83, [
                        createVNode(_component_el_button, {
                          size: "small",
                          loading: loading.checks,
                          onClick: loadChecks
                        }, {
                          default: withCtx(() => [...(_cache[92] || (_cache[92] = [
                            createTextVNode("重新校验", -1)
                          ]))]),
                          _: 1
                        }, 8, ["loading"])
                      ])
                    ]),
                    (loading.checks)
                      ? (openBlock(), createElementBlock("div", _hoisted_84, [
                          (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                            return createElementVNode("div", {
                              key: 'cs' + n,
                              class: "sb-skeleton-row"
                            })
                          }), 64)),
                          _cache[94] || (_cache[94] = createElementVNode("span", { class: "sb-loading-txt" }, "加载中…", -1))
                        ]))
                      : (_ctx.checksError)
                        ? (openBlock(), createElementBlock("div", _hoisted_85, [
                            createElementVNode("span", null, toDisplayString(_ctx.checksError), 1),
                            createElementVNode("button", {
                              class: "sb-link",
                              onClick: loadChecks
                            }, "重试")
                          ]))
                        : (openBlock(), createElementBlock("ul", _hoisted_86, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                              return (openBlock(), createElementBlock("li", {
                                key: 'ck' + c.check_key,
                                class: normalizeClass(["sb-check", { 'is-bad': c.pass_flag !== '1' }])
                              }, [
                                createElementVNode("div", _hoisted_87, [
                                  createElementVNode("span", _hoisted_88, toDisplayString(c.check_name), 1),
                                  createElementVNode("b", _hoisted_89, toDisplayString(c.pass_flag === '1' ? '通过' : '未过'), 1)
                                ]),
                                createElementVNode("div", _hoisted_90, [
                                  createElementVNode("span", null, "实际 " + toDisplayString(num(c.actual_value)), 1),
                                  createElementVNode("span", null, "期望 " + toDisplayString(num(c.expect_value)), 1),
                                  createElementVNode("span", {
                                    class: normalizeClass({ 'sb-bad-txt': Math.abs(Number(c.diff_value || 0)) >= 0.05 })
                                  }, "差额 " + toDisplayString(signed(c.diff_value)), 3)
                                ]),
                                (c.pass_flag !== '1')
                                  ? (openBlock(), createElementBlock("p", _hoisted_91, toDisplayString(c.hint), 1))
                                  : createCommentVNode("", true),
                                createElementVNode("button", {
                                  class: "sb-link",
                                  onClick: $event => (locateCheck(c))
                                }, "定位到第 " + toDisplayString(c.target_step) + " 步" + toDisplayString(c.target_part_no ? ' · 大题 ' + c.target_part_no : ''), 9, _hoisted_92)
                              ], 2))
                            }), 128))
                          ])),
                    createElementVNode("div", {
                      class: normalizeClass(["sb-verdict", allPass.value ? 'is-ok' : 'is-bad'])
                    }, [
                      createElementVNode("b", null, toDisplayString(allPass.value ? '四项全过' : '还有未过项'), 1),
                      createElementVNode("span", null, toDisplayString(allPass.value ? '可以提交；提交后试卷仍为草稿，可继续改。' : '未全过时「提交」置灰，先按上面的定位回去改。'), 1)
                    ], 2),
                    createElementVNode("div", _hoisted_93, [
                      createElementVNode("div", null, [
                        _cache[95] || (_cache[95] = createElementVNode("b", null, "提交前确认", -1)),
                        createElementVNode("span", null, toDisplayString(submitted.value ? '已提交，可进入第 5 步审核发布' : '校验全过后点提交，解锁第 5 步'), 1)
                      ]),
                      createVNode(_component_el_button, {
                        type: "primary",
                        size: "small",
                        disabled: readonly.value || !allPass.value || submitted.value,
                        onClick: submitPaper
                      }, {
                        default: withCtx(() => [...(_cache[96] || (_cache[96] = [
                          createTextVNode("提交", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    createElementVNode("div", { class: "sb-note" }, [
                      _cache[97] || (_cache[97] = createElementVNode("span", null, "本步只做校验与提交，不写任何字段；发布在第 5 步执行，发布后结构只读。", -1)),
                      createElementVNode("button", {
                        class: "sb-link",
                        onClick: openChecks
                      }, "看校验定位清单")
                    ])
                  ])
                ]))
              : (openBlock(), createElementBlock("section", _hoisted_94, [
                  createElementVNode("div", _hoisted_95, [
                    _cache[109] || (_cache[109] = createElementVNode("div", { class: "sb-card-head" }, [
                      createElementVNode("h2", null, "审核发布"),
                      createElementVNode("span", { class: "sb-sub-note" }, "发布后结构与分值只读，改需先停用")
                    ], -1)),
                    createElementVNode("div", _hoisted_96, [
                      createElementVNode("div", _hoisted_97, [
                        _cache[98] || (_cache[98] = createElementVNode("em", null, "试卷名称", -1)),
                        createElementVNode("b", null, toDisplayString(paper.value.title), 1)
                      ]),
                      createElementVNode("div", _hoisted_98, [
                        _cache[99] || (_cache[99] = createElementVNode("em", null, "试卷编号", -1)),
                        createElementVNode("b", null, toDisplayString(paper.value.paper_no), 1)
                      ]),
                      createElementVNode("div", _hoisted_99, [
                        _cache[100] || (_cache[100] = createElementVNode("em", null, "适用工种", -1)),
                        createElementVNode("b", null, toDisplayString(paper.value.work_name || '—'), 1)
                      ]),
                      createElementVNode("div", _hoisted_100, [
                        _cache[101] || (_cache[101] = createElementVNode("em", null, "总分 / 及格线", -1)),
                        createElementVNode("b", null, toDisplayString(num(paper.value.total_score)) + " / " + toDisplayString(num(paper.value.pass_score)), 1)
                      ]),
                      createElementVNode("div", _hoisted_101, [
                        _cache[102] || (_cache[102] = createElementVNode("em", null, "时长", -1)),
                        createElementVNode("b", null, toDisplayString(num(paper.value.duration_min)) + " 分钟", 1)
                      ]),
                      createElementVNode("div", _hoisted_102, [
                        _cache[103] || (_cache[103] = createElementVNode("em", null, "大题数 / 题量", -1)),
                        createElementVNode("b", null, toDisplayString(num(paper.value.part_count)) + " / " + toDisplayString(num(paper.value.item_count)), 1)
                      ]),
                      createElementVNode("div", _hoisted_103, [
                        _cache[104] || (_cache[104] = createElementVNode("em", null, "分值和", -1)),
                        createElementVNode("b", {
                          class: normalizeClass({ 'sb-bad-txt': Math.abs(itemDiff.value) >= 0.05 })
                        }, toDisplayString(num(paper.value.score_sum)), 3)
                      ]),
                      createElementVNode("div", _hoisted_104, [
                        _cache[105] || (_cache[105] = createElementVNode("em", null, "已执行规则", -1)),
                        createElementVNode("b", null, toDisplayString(num(executedCount.value)) + " / " + toDisplayString(rules.value.length), 1)
                      ])
                    ]),
                    createElementVNode("ul", _hoisted_105, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                        return (openBlock(), createElementBlock("li", {
                          key: 'pc' + c.check_key,
                          class: normalizeClass(["sb-check", { 'is-bad': c.pass_flag !== '1' }])
                        }, [
                          createElementVNode("span", _hoisted_106, toDisplayString(c.check_name), 1),
                          createElementVNode("b", _hoisted_107, toDisplayString(c.pass_flag === '1' ? '通过' : '未过'), 1)
                        ], 2))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_108, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: _cache[28] || (_cache[28] = $event => (gotoStep(4)))
                      }, {
                        default: withCtx(() => [...(_cache[106] || (_cache[106] = [
                          createTextVNode("回第 4 步", -1)
                        ]))]),
                        _: 1
                      }),
                      (!readonly.value)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            size: "small",
                            type: "primary",
                            disabled: !allPass.value,
                            onClick: openPublish
                          }, {
                            default: withCtx(() => [...(_cache[107] || (_cache[107] = [
                              createTextVNode("审核发布", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"]))
                        : createCommentVNode("", true),
                      (readonly.value)
                        ? (openBlock(), createElementBlock("span", _hoisted_109, "已发布 · " + toDisplayString(paper.value.publish_time || '—'), 1))
                        : (!allPass.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_110, "四项校验未全过，发布按钮不出现"))
                          : createCommentVNode("", true)
                    ]),
                    (publishResult.value)
                      ? (openBlock(), createElementBlock("p", _hoisted_111, [
                          _cache[108] || (_cache[108] = createElementVNode("b", null, "发布结果", -1)),
                          createTextVNode(" " + toDisplayString(publishResult.value), 1)
                        ]))
                      : createCommentVNode("", true)
                  ])
                ]))
    ]),
    createElementVNode("footer", _hoisted_112, [
      createElementVNode("span", _hoisted_113, toDisplayString(gate.value.reason || '当前步已满足放行条件'), 1),
      createElementVNode("div", _hoisted_114, [
        createVNode(_component_el_button, {
          size: "small",
          disabled: step.value === 1,
          onClick: _cache[29] || (_cache[29] = $event => (gotoStep(step.value - 1)))
        }, {
          default: withCtx(() => [...(_cache[110] || (_cache[110] = [
            createTextVNode("上一步", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        (step.value < 5)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              size: "small",
              type: "primary",
              disabled: !gate.value.ok || busy.value,
              loading: busy.value,
              onClick: nextStep
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(step.value === 1 ? '校验并保存' : '下一步'), 1)
              ]),
              _: 1
            }, 8, ["disabled", "loading"]))
          : (openBlock(), createBlock(_component_el_button, {
              key: 1,
              size: "small",
              type: "primary",
              disabled: readonly.value || !allPass.value,
              onClick: openPublish
            }, {
              default: withCtx(() => [...(_cache[111] || (_cache[111] = [
                createTextVNode("审核发布", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: pickerOpen.value,
      "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((pickerOpen).value = $event)),
      title: "从已有卷继续",
      width: "90%",
      class: "sb-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_115, [
          createVNode(_component_el_input, {
            modelValue: pickerKeyword.value,
            "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((pickerKeyword).value = $event)),
            placeholder: "按卷名或编号搜索",
            clearable: "",
            style: {"width":"260px"},
            onKeyup: _cache[31] || (_cache[31] = withKeys($event => (loadPaperOptions(1)), ["enter"]))
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            size: "small",
            onClick: _cache[32] || (_cache[32] = $event => (loadPaperOptions(1)))
          }, {
            default: withCtx(() => [...(_cache[112] || (_cache[112] = [
              createTextVNode("搜索", -1)
            ]))]),
            _: 1
          }),
          createElementVNode("span", _hoisted_116, "共 " + toDisplayString(num(pickerTotal.value)) + " 张，按最近更新倒序", 1)
        ]),
        (pickerLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_117, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("div", {
                  key: 'pk' + n,
                  class: "sb-skeleton-row"
                })
              }), 64)),
              _cache[113] || (_cache[113] = createElementVNode("span", { class: "sb-loading-txt" }, "加载中…", -1))
            ]))
          : (pickerError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_118, [
                createElementVNode("span", null, toDisplayString(pickerError.value), 1),
                createElementVNode("button", {
                  class: "sb-link",
                  onClick: _cache[33] || (_cache[33] = $event => (loadPaperOptions(pickerPage.value)))
                }, "重试")
              ]))
            : (!pickerRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_119, [...(_cache[114] || (_cache[114] = [
                  createElementVNode("b", null, "空态 · 没有命中试卷", -1),
                  createElementVNode("span", null, "换个关键字，或直接在本页新建一张卷。", -1)
                ]))]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 3,
                  data: pickerRows.value,
                  size: "small",
                  class: "sb-table",
                  onRowClick: pickPaper
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "试卷名称",
                      "min-width": "240",
                      prop: "title",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "编号",
                      width: "180",
                      prop: "paper_no"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "状态",
                      width: "92"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass(["sb-tag", scope.row.state_name === '已发布' ? 'sb-tag--ok' : 'sb-tag--off'])
                        }, toDisplayString(scope.row.state_name), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "总分",
                      width: "80",
                      prop: "total_score"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "大题数",
                      width: "88",
                      prop: "part_count"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "更新时间",
                      width: "150",
                      prop: "updated_at"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "92"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("button", {
                          class: "sb-link",
                          onClick: withModifiers($event => (pickPaper(scope.row)), ["stop"])
                        }, "继续编制", 8, _hoisted_120)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])),
        createVNode(_component_el_pagination, {
          "current-page": pickerPage.value,
          "onUpdate:currentPage": _cache[34] || (_cache[34] = $event => ((pickerPage).value = $event)),
          "page-size": unref(pickerPerPage),
          total: pickerTotal.value,
          layout: "total, prev, pager, next",
          small: "",
          class: "sb-pager",
          onCurrentChange: loadPaperOptions
        }, null, 8, ["current-page", "page-size", "total"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: checkOpen.value,
      "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((checkOpen).value = $event)),
      title: "校验定位清单",
      width: "560px",
      class: "sb-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[36] || (_cache[36] = $event => (checkOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[115] || (_cache[115] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("ul", _hoisted_121, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
            return (openBlock(), createElementBlock("li", {
              key: 'dc' + c.check_key,
              class: normalizeClass(["sb-check", { 'is-bad': c.pass_flag !== '1' }])
            }, [
              createElementVNode("span", _hoisted_122, toDisplayString(c.check_name), 1),
              createElementVNode("b", _hoisted_123, toDisplayString(c.pass_flag === '1' ? '通过' : '未过'), 1),
              createElementVNode("button", {
                class: "sb-link",
                onClick: $event => (locateCheck(c))
              }, "定位", 8, _hoisted_124)
            ], 2))
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: publishOpen.value,
      "onUpdate:modelValue": _cache[39] || (_cache[39] = $event => ((publishOpen).value = $event)),
      title: "审核发布",
      width: "560px",
      class: "sb-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[38] || (_cache[38] = $event => (publishOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[121] || (_cache[121] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: busy.value,
          disabled: !allPass.value || busy.value,
          onClick: doPublish
        }, {
          default: withCtx(() => [...(_cache[122] || (_cache[122] = [
            createTextVNode("确认发布", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_125, [
          createTextVNode(" 将把「" + toDisplayString(paper.value.title) + "」由草稿改为", 1),
          _cache[116] || (_cache[116] = createElementVNode("strong", null, "已发布", -1)),
          _cache[117] || (_cache[117] = createTextVNode("，写入发布时间；发布后试卷结构与分值只读，改需先停用。 ", -1))
        ]),
        createElementVNode("div", _hoisted_126, [
          createElementVNode("div", _hoisted_127, [
            _cache[118] || (_cache[118] = createElementVNode("em", null, "总分 / 及格线", -1)),
            createElementVNode("b", null, toDisplayString(num(paper.value.total_score)) + " / " + toDisplayString(num(paper.value.pass_score)), 1)
          ]),
          createElementVNode("div", _hoisted_128, [
            _cache[119] || (_cache[119] = createElementVNode("em", null, "分值和", -1)),
            createElementVNode("b", null, toDisplayString(num(paper.value.score_sum)), 1)
          ]),
          createElementVNode("div", _hoisted_129, [
            _cache[120] || (_cache[120] = createElementVNode("em", null, "校验结论", -1)),
            createElementVNode("b", null, toDisplayString(allPass.value ? '四项全过' : '有未过项'), 1)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "sb-dialog",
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
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-3453de8d"]]);

export { Page, Page as default };
