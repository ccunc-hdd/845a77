const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, Fragment, renderList, createVNode, withCtx, createTextVNode, withDirectives, createBlock, vShow, normalizeStyle, withKeys  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jf-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "jf-head" };
const _hoisted_3 = { class: "jf-head-main" };
const _hoisted_4 = { class: "jf-head-title" };
const _hoisted_5 = {
  key: 0,
  class: "jf-no"
};
const _hoisted_6 = { class: "jf-head-meta" };
const _hoisted_7 = { class: "jf-head-side" };
const _hoisted_8 = { class: "jf-chips" };
const _hoisted_9 = ["title", "onClick"];
const _hoisted_10 = { class: "jf-head-acts" };
const _hoisted_11 = { class: "jf-steps" };
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "jf-step-no" };
const _hoisted_14 = { class: "jf-step-txt" };
const _hoisted_15 = {
  class: "jf-card",
  "data-check-key": "time_window"
};
const _hoisted_16 = { class: "jf-card-head" };
const _hoisted_17 = { class: "jf-card-acts" };
const _hoisted_18 = { class: "jf-form-grid" };
const _hoisted_19 = { class: "jf-col" };
const _hoisted_20 = {
  class: "jf-card",
  "data-check-key": "paper"
};
const _hoisted_21 = { class: "jf-card-head" };
const _hoisted_22 = { class: "jf-card-acts" };
const _hoisted_23 = {
  key: 0,
  class: "jf-paper"
};
const _hoisted_24 = { class: "jf-paper-main" };
const _hoisted_25 = { class: "jf-paper-title" };
const _hoisted_26 = { class: "jf-tag is-soft" };
const _hoisted_27 = { class: "jf-paper-meta" };
const _hoisted_28 = { class: "jf-paper-side" };
const _hoisted_29 = {
  key: 1,
  class: "jf-empty"
};
const _hoisted_30 = { class: "jf-card" };
const _hoisted_31 = { class: "jf-card-head" };
const _hoisted_32 = { class: "jf-card-acts" };
const _hoisted_33 = { class: "jf-pass" };
const _hoisted_34 = { class: "jf-pass-ref" };
const _hoisted_35 = {
  key: 0,
  class: "jf-pass-err"
};
const _hoisted_36 = {
  key: 1,
  class: "jf-pass-ok"
};
const _hoisted_37 = {
  class: "jf-col",
  "data-check-key": "sessions"
};
const _hoisted_38 = { class: "jf-card" };
const _hoisted_39 = { class: "jf-card-head" };
const _hoisted_40 = { class: "jf-card-acts" };
const _hoisted_41 = { class: "jf-sum-gap" };
const _hoisted_42 = {
  key: 0,
  class: "jf-skeleton"
};
const _hoisted_43 = { class: "jf-pager" };
const _hoisted_44 = {
  key: 2,
  class: "jf-empty"
};
const _hoisted_45 = {
  class: "jf-col",
  "data-check-key": "capacity"
};
const _hoisted_46 = { class: "jf-kpi" };
const _hoisted_47 = { class: "jf-kpi-label" };
const _hoisted_48 = { class: "jf-kpi-value" };
const _hoisted_49 = { class: "jf-kpi-note" };
const _hoisted_50 = { class: "jf-two" };
const _hoisted_51 = { class: "jf-card" };
const _hoisted_52 = { class: "jf-card-head" };
const _hoisted_53 = { class: "jf-card-acts" };
const _hoisted_54 = {
  key: 0,
  class: "jf-skeleton"
};
const _hoisted_55 = {
  key: 1,
  class: "jf-error"
};
const _hoisted_56 = {
  key: 0,
  class: "jf-empty is-compact"
};
const _hoisted_57 = { class: "jf-state-name" };
const _hoisted_58 = { class: "jf-state-bar" };
const _hoisted_59 = { class: "jf-state-cnt" };
const _hoisted_60 = { class: "jf-state-pct" };
const _hoisted_61 = { class: "jf-card" };
const _hoisted_62 = { class: "jf-card" };
const _hoisted_63 = { class: "jf-card-head" };
const _hoisted_64 = { class: "jf-card-acts" };
const _hoisted_65 = {
  key: 0,
  class: "jf-skeleton"
};
const _hoisted_66 = {
  key: 1,
  class: "jf-checks"
};
const _hoisted_67 = { class: "jf-check-icon" };
const _hoisted_68 = { class: "jf-check-name" };
const _hoisted_69 = { class: "jf-check-val" };
const _hoisted_70 = { class: "jf-check-exp" };
const _hoisted_71 = { class: "jf-check-hint" };
const _hoisted_72 = { class: "jf-publish-summary" };
const _hoisted_73 = { class: "jf-foot" };
const _hoisted_74 = { class: "jf-ico" };
const _hoisted_75 = { class: "jf-foot-acts" };
const _hoisted_76 = { class: "jf-dlg-bar" };
const _hoisted_77 = { class: "jf-pager" };
const _hoisted_78 = { class: "jf-dlg-bar" };
const _hoisted_79 = { class: "jf-pager" };
const _hoisted_80 = { class: "jf-form-hint" };
const _hoisted_81 = {
  key: 0,
  class: "jf-error is-inline"
};
const _hoisted_82 = { class: "jf-confirm" };
const _hoisted_83 = { class: "jf-confirm-row" };
const _hoisted_84 = { class: "jf-confirm-row" };
const _hoisted_85 = { class: "jf-confirm-row" };
const _hoisted_86 = { class: "jf-confirm-row" };
const _hoisted_87 = { class: "jf-confirm-row" };
const _hoisted_88 = { class: "jf-confirm-row" };
const SESSION_PAGE = 10;
const DIALOG_PAGE = 8;
const DRAFT_STATE = '草稿';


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


(() => {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const workOptions = [
  { id: '383973383576096768', name: '电工' },
  { id: '383973383605456896', name: '焊工' },
  { id: '383973383634817024', name: '高处' },
  { id: '383973383659982848', name: '叉车' },
  { id: '383973383689342976', name: '危化' },
  { id: '383973383714508800', name: '其他' }
];

const stepDefs = [
  { no: 1, name: '计划参数', hint: '名称/单位/时间窗' },
  { no: 2, name: '绑卷定线', hint: '选卷 + 及格线' },
  { no: 3, name: '排场次', hint: '容量与考场' },
  { no: 4, name: '预览发布', hint: '影响面 + 四项' }
];

const stateColors = { 待审: '#D98A1F', 已通过: '#2E9E5B', 已驳回: '#C24B4B', 已取消: '#5B6B82' };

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
const shortTime = (v) => {
  if (!v) return '—'
  const s = String(v).replace('T', ' ');
  return s.length >= 16 ? s.slice(5, 16) : s
};
const fullTime = (v) => {
  if (!v) return ''
  return String(v).replace('T', ' ').slice(0, 19)
};
const newRowId = () => String(Date.now()) + String(Math.floor(Math.random() * 900) + 100);
const clockNow = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
};

const step = ref(1);
const bodyRef = ref(null);
const planId = ref('');
const plan = ref({});
const depts = ref([]);
const sessions = ref([]);
const sessionPage = ref(1);
const checks = ref([]);
const teams = ref([]);
const preview = ref({});
const signups = ref([]);
const signupState = ref('');
const drafts = ref([]);
const draftTotal = ref(0);
const draftPage = ref(1);
const draftKeyword = ref('');
const papers = ref([]);
const paperTotal = ref(0);
const paperPage = ref(1);
const paperKeyword = ref('');
const passSavedAt = ref('');
const terminateReason = ref('');
const sessionError = ref('');
const previewError = ref('');
const userId = ref('');

const loading = reactive({ plan: false, sessions: false, checks: false, preview: false, papers: false, drafts: false, signups: false });
const busy = reactive({ step1: false, paper: false, session: false, publish: false, terminate: false });

const form = reactive({
  title: '',
  planNo: '',
  deptId: '',
  workId: '',
  signupStart: '',
  signupEnd: '',
  examStart: '',
  examEnd: '',
  summary: '',
  passScore: 0
});
const fieldErr = reactive({
  title: '',
  deptId: '',
  workId: '',
  signupStart: '',
  signupEnd: '',
  examStart: '',
  examEnd: ''
});

const modal = reactive({ draft: false, paper: false, session: false, publish: false, terminate: false, signups: false });
const sessionForm = reactive({ sessionId: '', title: '', sessionNo: '', startAt: '', endAt: '', roomName: '', capacity: 0 });

const hasPlan = computed(() => !!planId.value);
const planNo = computed(() => plan.value.plan_no || form.planNo || '');
const stateName = computed(() => plan.value.state_name || DRAFT_STATE);
const readonly = computed(() => hasPlan.value && stateName.value !== DRAFT_STATE);
const hasPaper = computed(() => !!plan.value.paper_id);
const sessionCnt = computed(() => Number(plan.value.session_cnt || sessions.value.length || 0));
const capSum = computed(() => sessions.value.reduce((sum, s) => sum + Number(s.capacity || 0), 0));
const allocSum = computed(() => sessions.value.reduce((sum, s) => sum + Number(s.alloc_count || 0), 0));
const signupCnt = computed(() => Number(plan.value.signup_cnt || preview.value.signup_total || 0));
const capGap = computed(() => capSum.value - signupCnt.value);
const capOk = computed(() => sessionCnt.value > 0 && capGap.value >= 0 && sessions.value.every((s) => Number(s.gap_cnt) >= 0));
const signupTotal = computed(() => Number(preview.value.signup_total || 0));
const allPass = computed(() => checks.value.length === 4 && checks.value.every((c) => c.pass_flag === '1'));
const passCount = computed(() => checks.value.filter((c) => c.pass_flag === '1').length);
const hasShorts = computed(() => sessions.value.some((s) => Number(s.gap_cnt) < 0));
const headTitle = computed(() => plan.value.title || form.title || '尚未保存的新计划');
const deptName = computed(() => (depts.value.find((d) => d.dept_id === form.deptId) || {}).dept_name || '');
const workName = computed(() => (workOptions.find((w) => w.id === form.workId) || {}).name || '');
const stateClass = computed(() => {
  if (!hasPlan.value) return 'is-soft'
  if (stateName.value === '已发布' || stateName.value === '进行中') return 'is-ok'
  if (stateName.value === '已终止') return 'is-bad'
  if (stateName.value === '已结束') return 'is-off'
  return 'is-soft'
});
const passPercent = computed(() => {
  const total = Number(plan.value.paper_score || 0);
  if (!total) return 0
  const pct = (Number(form.passScore || 0) / total) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)))
});
const passError = computed(() => {
  if (!hasPaper.value) return '先选卷再设及格线'
  const score = Number(form.passScore || 0);
  const total = Number(plan.value.paper_score || 0);
  if (score <= 0) return '及格线必须大于 0'
  if (total > 0 && score >= total) return '及格线必须小于卷总分 ' + num(total)
  return ''
});
const sessionRows = computed(() => sessions.value);
const sessionPages = computed(() => Math.max(1, Math.ceil(sessionRows.value.length / SESSION_PAGE)));
const sessionPageRows = computed(() => {
  const start = (sessionPage.value - 1) * SESSION_PAGE;
  return sessionRows.value.slice(start, start + SESSION_PAGE)
});
const teamEmptyText = computed(() => (signupTotal.value ? '本计划报名未填班组' : '本计划还没有报名'));

const chips = computed(() => [
  {
    key: 'paper',
    label: '试卷',
    value: hasPaper.value ? '已绑' : '未绑',
    note: hasPaper.value ? '及格线 ' + num(form.passScore) : '待选卷',
    ok: hasPaper.value,
    hint: hasPaper.value ? plan.value.paper_title : '还没选卷',
    step: 2
  },
  {
    key: 'session',
    label: '场次',
    value: num(sessionCnt.value) + ' 场',
    note: '容量 ' + num(capSum.value),
    ok: sessionCnt.value > 0,
    hint: sessionCnt.value > 0 ? '已排场次' : '还没排场次',
    step: 3
  },
  {
    key: 'capacity',
    label: '容量',
    value: num(capSum.value) + ' / ' + num(signupCnt.value),
    note: capGap.value >= 0 ? '余 ' + num(capGap.value) : '差 ' + num(-capGap.value),
    ok: sessionCnt.value > 0 && capGap.value >= 0 && !hasShorts.value,
    hint: '容量合计与参考人数',
    step: 3
  }
]);

const kpiCards = computed(() => [
  { key: 'signup', label: '受影响报名', value: num(signupTotal.value), note: '条报名随计划进入考试', tone: 'primary' },
  { key: 'session', label: '场次', value: num(sessionCnt.value), note: '场（容量 ' + num(capSum.value) + ' 座）', tone: 'ok' },
  { key: 'start', label: '首场开考', value: shortTime(preview.value.first_start), note: '末场结束 ' + shortTime(preview.value.last_end), tone: 'info' },
  { key: 'paper', label: '试卷 / 及格线', value: num(plan.value.paper_score) + ' / ' + num(form.passScore), note: plan.value.paper_title || '未绑卷', tone: 'warn' }
]);

const stateRows = computed(() => {
  const total = signupTotal.value || 0;
  const list = [
    { key: 'pending', label: '待审', cnt: Number(preview.value.pending_cnt || 0) },
    { key: 'passed', label: '已通过', cnt: Number(preview.value.passed_cnt || 0) },
    { key: 'rejected', label: '已驳回', cnt: Number(preview.value.rejected_cnt || 0) },
    { key: 'canceled', label: '已取消', cnt: Number(preview.value.canceled_cnt || 0) }
  ];
  return list.map((s) => ({
    ...s,
    color: stateColors[s.label] || '#5B6B82',
    percent: total ? Math.round((s.cnt / total) * 100) : 0
  }))
});

const nextGate = computed(() => {
  if (readonly.value) return { ok: false, reason: '该计划已「' + stateName.value + '」，本页只读；要改请刷新后到对应步骤之外处理' }
  if (step.value === 1) {
    if (!hasPlan.value) return { ok: true, reason: '填完 8 项后点「下一步」建草稿并进入绑卷' }
    return stepDone(1) ? { ok: true, reason: '计划参数已保存，可进第 2 步绑卷' } : { ok: false, reason: '还有字段没填完或时间窗不成序，补齐后才可保存' }
  }
  if (step.value === 2) {
    if (!hasPaper.value) return { ok: false, reason: '还没绑卷：点「选择试卷」选一张已发布卷' }
    if (passError.value) return { ok: false, reason: passError.value }
    return { ok: true, reason: '卷与及格线已就绪，可进第 3 步排场次' }
  }
  if (step.value === 3) {
    if (!sessionCnt.value) return { ok: false, reason: '还没排场次：至少建 1 场才能预览发布' }
    if (hasShorts.value) return { ok: false, reason: '有场次容量小于已分配人数，先调大容量' }
    if (capGap.value < 0) return { ok: false, reason: '容量合计还差 ' + num(-capGap.value) + ' 个座位，补一场再预览' }
    return { ok: true, reason: '容量已覆盖参考人数，可进第 4 步看影响面' }
  }
  if (!allPass.value) {
    const first = checks.value.find((c) => c.pass_flag !== '1');
    return { ok: false, reason: first ? '还没过：' + first.check_name + ' · ' + first.hint : '校验加载中，稍候再发布' }
  }
  return { ok: true, reason: '四项全过，可以发布' }
});

const timeOk = () => {
  const s1 = form.signupStart;
  const s2 = form.signupEnd;
  const e1 = form.examStart;
  const e2 = form.examEnd;
  if (!s1 || !s2 || !e1 || !e2) return false
  return s1 <= s2 && s2 < e1 && e1 <= e2
};

const stepDone = (no) => {
  if (no === 1) return hasPlan.value && !!form.title && !!form.deptId && !!form.workId && timeOk()
  if (no === 2) return hasPaper.value && !passError.value
  if (no === 3) return sessionCnt.value > 0 && capOk.value
  return allPass.value
};
const stepReachable = (no) => {
  if (no === 1) return true
  if (no === 2) return hasPlan.value
  if (no === 3) return stepDone(2)
  return stepDone(3)
};

const clearErr = (key) => {
  if (key in fieldErr) fieldErr[key] = '';
};

const applyPlan = (row) => {
  plan.value = row || {};
  planId.value = (row && row.plan_id) || '';
  if (!row) return
  form.title = row.title || '';
  form.planNo = row.plan_no || '';
  form.deptId = row.dept_id || '';
  form.workId = row.work_id || '';
  form.signupStart = fullTime(row.signup_start);
  form.signupEnd = fullTime(row.signup_end);
  form.examStart = fullTime(row.exam_start);
  form.examEnd = fullTime(row.exam_end);
  form.summary = row.summary || '';
  form.passScore = Number(row.pass_score || 0);
};

const deriveStep = () => {
  if (!hasPlan.value) return 1
  if (readonly.value) return 4
  if (!hasPaper.value) return 2
  if (!Number(plan.value.session_cnt || 0)) return 3
  return 4
};

const loadPlan = async () => {
  if (!planId.value) return
  loading.plan = true;
  try {
    const res = await callService('kaoshi_plan_publish_load', { planId: String(planId.value) });
    const row = rowsOf(res)[0];
    if (!row) {
      ElMessage.warning('没读到这条计划，可能已被删除');
      return
    }
    applyPlan(row);
  } catch (e) {
    ElMessage.error('读取计划失败：' + msgOf(e));
  } finally {
    loading.plan = false;
  }
};

const loadDepts = async () => {
  try {
    const res = await callService('kaoshi_plan_publish_dept_options', {});
    depts.value = rowsOf(res);
  } catch (e) {
    depts.value = [];
  }
};

const loadSessions = async () => {
  if (!planId.value) {
    sessions.value = [];
    return
  }
  loading.sessions = true;
  try {
    const res = await callService('kaoshi_plan_publish_session_list', { planId: String(planId.value) });
    sessions.value = rowsOf(res);
    if (sessionPage.value > sessionPages.value) sessionPage.value = sessionPages.value;
  } catch (e) {
    sessions.value = [];
    ElMessage.error('读取场次失败：' + msgOf(e));
  } finally {
    loading.sessions = false;
  }
};

const loadChecks = async () => {
  if (!planId.value) {
    checks.value = [];
    return
  }
  loading.checks = true;
  try {
    const res = await callService('kaoshi_plan_publish_rule_check', { planId: String(planId.value) });
    checks.value = rowsOf(res);
  } catch (e) {
    checks.value = [];
    ElMessage.error('校验清单读取失败：' + msgOf(e));
  } finally {
    loading.checks = false;
  }
};

const loadPreview = async () => {
  if (!planId.value) return
  loading.preview = true;
  previewError.value = '';
  try {
    const res = await callService('kaoshi_plan_publish_scope_preview', { planId: String(planId.value) });
    preview.value = rowsOf(res)[0] || {};
    const teamRes = await callService('kaoshi_plan_publish_scope_teams', { planId: String(planId.value) });
    teams.value = rowsOf(teamRes);
  } catch (e) {
    previewError.value = '影响面读取失败：' + msgOf(e);
    teams.value = [];
  } finally {
    loading.preview = false;
  }
};

const loadDrafts = async (page) => {
  if (page) draftPage.value = page;
  modal.draft = true;
  loading.drafts = true;
  try {
    const res = await callService('kaoshi_plan_publish_draft_list', {
      keyword: draftKeyword.value,
      page: draftPage.value,
      perPage: DIALOG_PAGE
    });
    drafts.value = rowsOf(res);
    draftTotal.value = totalOf(res);
  } catch (e) {
    drafts.value = [];
    draftTotal.value = 0;
    ElMessage.error('草稿清单读取失败：' + msgOf(e));
  } finally {
    loading.drafts = false;
  }
};

const loadPapers = async (page) => {
  if (page) paperPage.value = page;
  modal.paper = true;
  loading.papers = true;
  try {
    const res = await callService('kaoshi_plan_publish_paper_options', {
      keyword: paperKeyword.value,
      page: paperPage.value,
      perPage: DIALOG_PAGE
    });
    papers.value = rowsOf(res);
    paperTotal.value = totalOf(res);
  } catch (e) {
    papers.value = [];
    paperTotal.value = 0;
    ElMessage.error('试卷清单读取失败：' + msgOf(e));
  } finally {
    loading.papers = false;
  }
};

const openDrafts = () => {
  draftPage.value = 1;
  loadDrafts(1);
};
const openPapers = () => {
  if (readonly.value) return
  paperPage.value = 1;
  loadPapers(1);
};

const openSignups = async (state) => {
  signupState.value = state;
  modal.signups = true;
  loading.signups = true;
  try {
    const res = await callService('kaoshi_plan_publish_scope_signups', { planId: String(planId.value), state });
    signups.value = rowsOf(res);
  } catch (e) {
    signups.value = [];
    ElMessage.error('名单读取失败：' + msgOf(e));
  } finally {
    loading.signups = false;
  }
};

const pickDraft = (row) => {
  modal.draft = false;
  applyPlan(row);
  loadPlanConstrained(row.plan_id);
};

const loadPlanConstrained = async (id) => {
  planId.value = String(id);
  await loadPlan();
  await loadSessions();
  step.value = deriveStep();
  if (step.value === 4) {
    await loadPreview();
    await loadChecks();
  }
};

const refreshAll = async () => {
  await loadPlan();
  if (planId.value) {
    await loadSessions();
    if (step.value === 4) {
      await loadPreview();
      await loadChecks();
    }
  }
};

const validateStep1 = () => {
  fieldErr.title = form.title ? '' : '请填考试名称';
  fieldErr.deptId = form.deptId ? '' : '请选择参考单位';
  fieldErr.workId = form.workId ? '' : '请选择适用工种';
  fieldErr.signupStart = form.signupStart ? '' : '请填报名开始时间';
  fieldErr.signupEnd = form.signupEnd ? '' : '请填报名截止时间';
  fieldErr.examStart = form.examStart ? '' : '请填考试窗开始';
  fieldErr.examEnd = form.examEnd ? '' : '请填考试窗结束';
  if (!fieldErr.signupStart && !fieldErr.signupEnd && form.signupStart > form.signupEnd) fieldErr.signupEnd = '报名截止不能早于报名开始';
  if (!fieldErr.signupEnd && !fieldErr.examStart && form.signupEnd >= form.examStart) fieldErr.examStart = '考试窗开始必须晚于报名截止';
  if (!fieldErr.examStart && !fieldErr.examEnd && form.examStart > form.examEnd) fieldErr.examEnd = '考试窗结束不能早于开始';
  return !Object.keys(fieldErr).some((k) => fieldErr[k])
};

const nextPlanNo = () => {
  const dept = String(form.deptId || '').slice(-3);
  const stamp = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const tail = String(stamp.getFullYear()).slice(2) + pad(stamp.getMonth() + 1) + pad(stamp.getDate()) + pad(stamp.getHours()) + pad(stamp.getMinutes());
  return 'PLN-' + dept + '-' + tail
};

const saveStep1 = async () => {
  if (readonly.value) return
  if (!validateStep1()) {
    ElMessage.warning('还有字段没过：先补齐再保存');
    return
  }
  busy.step1 = true;
  try {
    if (!hasPlan.value) {
      const rowId = newRowId();
      const planNo = nextPlanNo();
      const body = {
        rowId,
        pTitle: form.title,
        pPlanNo: planNo,
        pWorkType: form.workId,
        pDeptId: form.deptId,
        pSignupStart: form.signupStart,
        pSignupEnd: form.signupEnd,
        pExamStart: form.examStart,
        pExamEnd: form.examEnd,
        pSummary: form.summary || '',
        userId: userId.value
      };
      const res = await callService('kaoshi_plan_publish_plan_new', body);
      const affected = Number(unwrap(res));
      if (!affected) {
        ElMessage.error('新建计划未写入：检查时间窗或编号是否重复');
        return
      }
      planId.value = rowId;
      form.planNo = planNo;
      syncQueryPlan(rowId);
      await loadPlan();
      if (plan.value.plan_no !== planNo) form.planNo = planNo;
      ElMessage.success('计划草稿已创建并回填编号 ' + (plan.value.plan_no || planNo));
    } else {
      const res = await callService('kaoshi_plan_publish_save_plan', {
        planId: String(planId.value),
        pTitle: form.title,
        pWorkType: form.workId,
        pDeptId: form.deptId,
        pSignupStart: form.signupStart,
        pSignupEnd: form.signupEnd,
        pExamStart: form.examStart,
        pExamEnd: form.examEnd,
        pSummary: form.summary || ''
      });
      const affected = Number(unwrap(res));
      if (!affected) {
        ElMessage.warning('没有变化或该计划已不是草稿，已刷新最新值');
      } else {
        ElMessage.success('计划参数已保存');
      }
      await loadPlan();
    }
    step.value = 2;
  } catch (e) {
    ElMessage.error('保存计划失败：' + msgOf(e));
  } finally {
    busy.step1 = false;
  }
};

const bindRelation = async (fieldName, relateTable, relateId) => {
  const res = await request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: {
      mainTable: 'lc_kaoshi_jihua_safe_exam',
      mainId: String(planId.value),
      fieldName,
      relateTable,
      relateIds: [String(relateId)]
    }
  });
  if (res && res.code && res.code !== 200) throw new Error(res.msg || '关系绑定失败')
  return res
};

const pickPaper = async (row) => {
  if (readonly.value) return
  if (String(row.paper_id) === String(plan.value.paper_id)) {
    modal.paper = false;
    return
  }
  try {
    await bindRelation('shijuan_id', 'lc_shijuan_safe_exam', row.paper_id);
  } catch (e) {
    ElMessage.error('绑卷失败，未写入及格线：' + msgOf(e));
    return
  }
  modal.paper = false;
  await loadPlan();
  form.passScore = Number(plan.value.paper_pass || 0);
  passSavedAt.value = '';
  ElMessage.success('已绑定「' + row.title + '」，请确认及格线');
};

const onPassChange = () => {
  passSavedAt.value = '';
};

const savePaper = async () => {
  if (readonly.value) return
  if (!hasPaper.value) {
    ElMessage.warning('先选一张已发布卷');
    return
  }
  if (passError.value) {
    ElMessage.warning(passError.value);
    return
  }
  busy.paper = true;
  try {
    const res = await callService('kaoshi_plan_publish_save_paper', {
      planId: String(planId.value),
      paperId: String(plan.value.paper_id),
      pPassScore: Number(form.passScore)
    });
    const affected = Number(unwrap(res));
    if (!affected) {
      ElMessage.warning('及格线未写入：卷未绑定或分数越界，已刷新最新值');
    } else {
      passSavedAt.value = clockNow();
      ElMessage.success('及格线已保存');
    }
    await loadPlan();
  } catch (e) {
    ElMessage.error('保存及格线失败：' + msgOf(e));
  } finally {
    busy.paper = false;
  }
};

const nextStep = async () => {
  if (step.value === 1) {
    await saveStep1();
    return
  }
  if (step.value === 2) {
    if (passError.value) {
      ElMessage.warning(passError.value);
      return
    }
    await savePaper();
    step.value = 3;
    await loadSessions();
  }
};

const prevStep = () => {
  if (step.value > 1) step.value -= 1;
};

const gotoStep = (no) => {
  if (no === step.value) return
  if (!stepReachable(no)) {
    ElMessage.info('先把上一步做齐：' + nextGate.value.reason);
    return
  }
  step.value = no;
  if (no === 3) loadSessions();
  if (no === 4) {
    loadPreview();
    loadChecks();
  }
  if (bodyRef.value) bodyRef.value.scrollTop = 0;
};

const jumpChip = (chip) => {
  if (!hasPlan.value) {
    ElMessage.info('先在第 1 步保存计划参数');
    return
  }
  gotoStep(chip.step);
};

const locate = (check) => {
  gotoStep(Number(check.target_step) || 1);
  setTimeout(() => {
    const el = bodyRef.value && bodyRef.value.querySelector('[data-check-key="' + check.check_key + '"]');
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el.classList.add('is-flash');
      setTimeout(() => el.classList.remove('is-flash'), 2000);
    }
  }, 60);
};

const sessionRowClass = ({ row }) => (Number(row.gap_cnt) < 0 ? 'jf-row-bad' : '');

const openSession = (row) => {
  if (readonly.value) return
  sessionError.value = '';
  if (row) {
    sessionForm.sessionId = row.session_id;
    sessionForm.title = row.title;
    sessionForm.sessionNo = row.session_no;
    sessionForm.startAt = fullTime(row.start_time);
    sessionForm.endAt = fullTime(row.end_time);
    sessionForm.roomName = row.room_name;
    sessionForm.capacity = Number(row.capacity || 0);
  } else {
    sessionForm.sessionId = '';
    sessionForm.title = '【' + (plan.value.title || '本场考试') + '】第 ' + (sessionRows.value.length + 1) + ' 场';
    sessionForm.sessionNo = '';
    sessionForm.startAt = fullTime(plan.value.exam_start || form.examStart);
    sessionForm.endAt = fullTime(plan.value.exam_end || form.examEnd);
    sessionForm.roomName = '';
    sessionForm.capacity = Math.max(signupCnt.value - capSum.value, 0) || 30;
  }
  modal.session = true;
};

const saveSession = async () => {
  sessionError.value = '';
  const f = sessionForm;
  if (!f.title.trim()) {
    sessionError.value = '场次名称不能为空';
    return
  }
  if (!f.startAt || !f.endAt || !(f.startAt < f.endAt)) {
    sessionError.value = '结束时间必须晚于开考时间';
    return
  }
  if (!f.roomName.trim()) {
    sessionError.value = '考场不能为空';
    return
  }
  if (!Number(f.capacity)) {
    sessionError.value = '容量必须大于 0';
    return
  }
  busy.session = true;
  try {
    if (f.sessionId) {
      const res = await callService('kaoshi_plan_publish_session_save', {
        sessionId: String(f.sessionId),
        pTitle: f.title,
        pStartAt: f.startAt,
        pEndAt: f.endAt,
        pRoomName: f.roomName,
        pCapacity: Number(f.capacity)
      });
      const affected = Number(unwrap(res));
      if (!affected) {
        sessionError.value = '保存未生效：容量小于已分配人数或字段不合法';
        await loadSessions();
        return
      }
      ElMessage.success('场次已保存');
    } else {
      const rowId = newRowId();
      const sessionNo = f.sessionNo.trim() || 'SES-' + String(rowId).slice(-8);
      const res = await callService('kaoshi_plan_publish_session_new', {
        rowId,
        planId: String(planId.value),
        pTitle: f.title,
        pSessionNo: sessionNo,
        pStartAt: f.startAt,
        pEndAt: f.endAt,
        pRoomName: f.roomName,
        pCapacity: Number(f.capacity),
        userId: userId.value
      });
      const affected = Number(unwrap(res));
      if (!affected) {
        sessionError.value = '新建未写入：检查容量、考场或场次编号是否重复';
        return
      }
      await bindRelation('sessions', 'lc_kaoshi_changci_safe_exam', rowId);
      ElMessage.success('场次已新建：' + sessionNo);
    }
    modal.session = false;
    await loadPlan();
    await loadSessions();
  } catch (e) {
    sessionError.value = '保存场次失败：' + msgOf(e);
  } finally {
    busy.session = false;
  }
};

const saveCapacity = async (row) => {
  const value = Number(row.capacity || 0);
  if (value < Number(row.alloc_count || 0)) {
    ElMessage.warning('容量 ' + num(value) + ' 小于已分配 ' + num(row.alloc_count) + '，已还原');
    await loadSessions();
    return
  }
  try {
    const res = await callService('kaoshi_plan_publish_session_save', {
      sessionId: String(row.session_id),
      pTitle: row.title,
      pStartAt: fullTime(row.start_time),
      pEndAt: fullTime(row.end_time),
      pRoomName: row.room_name,
      pCapacity: value
    });
    const affected = Number(unwrap(res));
    if (!affected) {
      ElMessage.warning('容量未写入，已还原最新值');
    }
    await loadPlan();
    await loadSessions();
  } catch (e) {
    ElMessage.error('改容量失败：' + msgOf(e));
    await loadSessions();
  }
};

const openPublish = () => {
  if (!allPass.value) {
    ElMessage.warning(nextGate.value.reason);
    return
  }
  modal.publish = true;
};

const doPublish = async () => {
  busy.publish = true;
  try {
    const res = await callService('kaoshi_plan_publish_publish', { planId: String(planId.value) });
    const affected = Number(unwrap(res));
    if (!affected) {
      ElMessage.warning('发布未生效：该计划已不是草稿或前置条件不满足，已刷新');
      modal.publish = false;
      await refreshAll();
      return
    }
    modal.publish = false;
    ElMessage.success('已发布');
    await loadPlan();
    await loadSessions();
    await loadChecks();
  } catch (e) {
    ElMessage.error('发布失败：' + msgOf(e));
  } finally {
    busy.publish = false;
  }
};

const openTerminate = () => {
  terminateReason.value = '';
  modal.terminate = true;
};

const doTerminate = async () => {
  const reason = terminateReason.value.trim();
  if (reason.length < 10) return
  busy.terminate = true;
  try {
    const res = await callService('kaoshi_plan_publish_terminate', { planId: String(planId.value), pReason: reason });
    const affected = Number(unwrap(res));
    if (!affected) {
      ElMessage.warning('终止未生效：该计划已不是草稿，已刷新');
    } else {
      ElMessage.success('已终止，原因已记入计划说明');
    }
    modal.terminate = false;
    await loadPlan();
  } catch (e) {
    ElMessage.error('终止失败：' + msgOf(e));
  } finally {
    busy.terminate = false;
  }
};

const readQueryPlan = () => {
  const hit = String(location.search || '').match(/planId=([^&]+)/);
  return hit ? decodeURIComponent(hit[1]) : ''
};
const syncQueryPlan = (id) => {
  try {
    const url = new URL(location.href);
    url.searchParams.set('planId', id);
    history.replaceState(null, '', url.toString());
  } catch (e) {
    /* 忽略：URL 不可写时不影响页内续填 */
  }
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const body = unwrap(res) || {};
    const user = body.user || {};
    userId.value = String(user.userId || user.id || '');
  } catch (e) {
    userId.value = '';
  }
};

onMounted(async () => {
  await Promise.all([loadDepts(), loadUser()]);
  const qid = readQueryPlan();
  if (qid) {
    await loadPlanConstrained(qid);
    return
  }
  step.value = 1;
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("h1", null, toDisplayString(headTitle.value), 1),
          (planNo.value)
            ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(planNo.value), 1))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: normalizeClass(["jf-tag", stateClass.value])
          }, toDisplayString(stateName.value), 3)
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", null, "单位 " + toDisplayString(plan.value.dept_name || deptName.value || '—'), 1),
          createElementVNode("span", null, "工种 " + toDisplayString(plan.value.work_name || workName.value || '—'), 1),
          createElementVNode("span", null, "报名 " + toDisplayString(shortTime(plan.value.signup_start || form.signupStart)) + " ~ " + toDisplayString(shortTime(plan.value.signup_end || form.signupEnd)), 1),
          createElementVNode("span", null, "考试 " + toDisplayString(shortTime(plan.value.exam_start || form.examStart)) + " ~ " + toDisplayString(shortTime(plan.value.exam_end || form.examEnd)), 1),
          createElementVNode("span", null, "最近变更 " + toDisplayString(plan.value.updated_at || '尚未保存'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("div", _hoisted_8, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
            return (openBlock(), createElementBlock("button", {
              key: chip.key,
              type: "button",
              class: normalizeClass(["jf-chip", chip.ok ? 'is-ok' : 'is-bad']),
              title: chip.hint,
              onClick: $event => (jumpChip(chip))
            }, [
              createElementVNode("em", null, toDisplayString(chip.label), 1),
              createElementVNode("b", null, toDisplayString(chip.value), 1),
              createElementVNode("i", null, toDisplayString(chip.note), 1)
            ], 10, _hoisted_9))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_10, [
          createVNode(_component_el_button, {
            size: "small",
            plain: "",
            onClick: openDrafts
          }, {
            default: withCtx(() => [...(_cache[52] || (_cache[52] = [
              createTextVNode("续填草稿", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.plan,
            onClick: refreshAll
          }, {
            default: withCtx(() => [...(_cache[53] || (_cache[53] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading"])
        ])
      ])
    ]),
    createElementVNode("nav", _hoisted_11, [
      (openBlock(), createElementBlock(Fragment, null, renderList(stepDefs, (s) => {
        return createElementVNode("button", {
          key: s.no,
          type: "button",
          class: normalizeClass(["jf-step", { 'is-current': step.value === s.no, 'is-done': stepDone(s.no) && step.value !== s.no, 'is-locked': !stepReachable(s.no) }]),
          onClick: $event => (gotoStep(s.no))
        }, [
          createElementVNode("span", _hoisted_13, toDisplayString(stepDone(s.no) ? '✓' : s.no), 1),
          createElementVNode("span", _hoisted_14, [
            createElementVNode("b", null, toDisplayString(s.name), 1),
            createElementVNode("em", null, toDisplayString(s.hint), 1)
          ])
        ], 10, _hoisted_12)
      }), 64))
    ]),
    createElementVNode("section", {
      ref_key: "bodyRef",
      ref: bodyRef,
      class: "jf-body"
    }, [
      withDirectives(createElementVNode("div", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          _cache[55] || (_cache[55] = createElementVNode("div", { class: "jf-card-title" }, [
            createElementVNode("i", null, "01"),
            createElementVNode("b", null, "计划参数"),
            createElementVNode("em", null, "名称、参考单位、适用工种与两个时间窗")
          ], -1)),
          createElementVNode("div", _hoisted_17, [
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              onClick: openDrafts
            }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("从已有草稿继续", -1)
              ]))]),
              _: 1
            })
          ])
        ]),
        createVNode(_component_el_form, {
          class: "jf-form",
          "label-width": "92px",
          disabled: readonly.value
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_18, [
              createVNode(_component_el_form_item, {
                label: "考试名称",
                error: fieldErr.title
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.title,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.title) = $event)),
                    maxlength: "100",
                    placeholder: "例如：2026 年电工复审考试",
                    onBlur: _cache[1] || (_cache[1] = $event => (clearErr('title')))
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, { label: "计划编号" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.planNo,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.planNo) = $event)),
                    readonly: "",
                    placeholder: "保存后自动生成"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "参考单位",
                error: fieldErr.deptId
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.deptId,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.deptId) = $event)),
                    filterable: "",
                    placeholder: "选择单位",
                    class: "jf-fill",
                    onChange: _cache[4] || (_cache[4] = $event => (clearErr('deptId')))
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(depts.value, (d) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: d.dept_id,
                          label: d.dept_name,
                          value: d.dept_id
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "适用工种",
                error: fieldErr.workId
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.workId,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.workId) = $event)),
                    placeholder: "选择工种",
                    class: "jf-fill",
                    onChange: _cache[6] || (_cache[6] = $event => (clearErr('workId')))
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createElementBlock(Fragment, null, renderList(workOptions, (w) => {
                        return createVNode(_component_el_option, {
                          key: w.id,
                          label: w.name,
                          value: w.id
                        }, null, 8, ["label", "value"])
                      }), 64))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "报名开始",
                error: fieldErr.signupStart
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_date_picker, {
                    modelValue: form.signupStart,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.signupStart) = $event)),
                    type: "datetime",
                    "value-format": "YYYY-MM-DD HH:mm:ss",
                    format: "YYYY-MM-DD HH:mm",
                    placeholder: "报名开始时间",
                    class: "jf-fill",
                    onChange: _cache[8] || (_cache[8] = $event => (clearErr('signupStart')))
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "报名截止",
                error: fieldErr.signupEnd
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_date_picker, {
                    modelValue: form.signupEnd,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.signupEnd) = $event)),
                    type: "datetime",
                    "value-format": "YYYY-MM-DD HH:mm:ss",
                    format: "YYYY-MM-DD HH:mm",
                    placeholder: "报名截止时间",
                    class: "jf-fill",
                    onChange: _cache[10] || (_cache[10] = $event => (clearErr('signupEnd')))
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "考试窗起",
                error: fieldErr.examStart
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_date_picker, {
                    modelValue: form.examStart,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.examStart) = $event)),
                    type: "datetime",
                    "value-format": "YYYY-MM-DD HH:mm:ss",
                    format: "YYYY-MM-DD HH:mm",
                    placeholder: "考试窗开始",
                    class: "jf-fill",
                    onChange: _cache[12] || (_cache[12] = $event => (clearErr('examStart')))
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "考试窗止",
                error: fieldErr.examEnd
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_date_picker, {
                    modelValue: form.examEnd,
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.examEnd) = $event)),
                    type: "datetime",
                    "value-format": "YYYY-MM-DD HH:mm:ss",
                    format: "YYYY-MM-DD HH:mm",
                    placeholder: "考试窗结束",
                    class: "jf-fill",
                    onChange: _cache[14] || (_cache[14] = $event => (clearErr('examEnd')))
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"])
            ]),
            createVNode(_component_el_form_item, { label: "计划说明" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: form.summary,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.summary) = $event)),
                  type: "textarea",
                  rows: 2,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "为什么要发这场考试、覆盖哪些班组（选填）"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["disabled"]),
        _cache[56] || (_cache[56] = createElementVNode("div", { class: "jf-tip" }, [
          createElementVNode("span", { class: "jf-dot is-info" }),
          createTextVNode(" 时间窗口径：报名开始 ≤ 报名截止 < 考试窗起 ≤ 考试窗止；保存后计划为「草稿」，第 3 步排完场次才能发布。 ")
        ], -1))
      ], 512), [
        [vShow, step.value === 1]
      ]),
      withDirectives(createElementVNode("div", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            _cache[57] || (_cache[57] = createElementVNode("div", { class: "jf-card-title" }, [
              createElementVNode("i", null, "02"),
              createElementVNode("b", null, "绑定试卷"),
              createElementVNode("em", null, "只列已发布试卷，绑完再定及格线")
            ], -1)),
            createElementVNode("div", _hoisted_22, [
              createVNode(_component_el_button, {
                size: "small",
                type: "primary",
                plain: "",
                disabled: readonly.value,
                onClick: openPapers
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(hasPaper.value ? '换一张卷' : '选择试卷'), 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          (hasPaper.value)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                createElementVNode("div", _hoisted_24, [
                  createElementVNode("div", _hoisted_25, [
                    createElementVNode("b", null, toDisplayString(plan.value.paper_title), 1),
                    createElementVNode("span", _hoisted_26, toDisplayString(plan.value.paper_no), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["jf-tag", plan.value.paper_state_name === '已发布' ? 'is-ok' : 'is-bad'])
                    }, toDisplayString(plan.value.paper_state_name), 3)
                  ]),
                  createElementVNode("div", _hoisted_27, [
                    createElementVNode("span", null, [
                      _cache[58] || (_cache[58] = createTextVNode("总分 ", -1)),
                      createElementVNode("b", null, toDisplayString(num(plan.value.paper_score)), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[59] || (_cache[59] = createTextVNode("卷及格线 ", -1)),
                      createElementVNode("b", null, toDisplayString(num(plan.value.paper_pass)), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[60] || (_cache[60] = createTextVNode("时长 ", -1)),
                      createElementVNode("b", null, toDisplayString(num(plan.value.paper_duration)), 1),
                      _cache[61] || (_cache[61] = createTextVNode(" 分钟", -1))
                    ])
                  ])
                ]),
                createElementVNode("div", _hoisted_28, [
                  createVNode(_component_el_progress, {
                    type: "dashboard",
                    percentage: passPercent.value,
                    width: 86,
                    color: passPercent.value > 0 ? '#1B5FA8' : '#C24B4B'
                  }, null, 8, ["percentage", "color"]),
                  _cache[62] || (_cache[62] = createElementVNode("span", { class: "jf-paper-caption" }, "本计划及格线占卷总分", -1))
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_29, [
                _cache[64] || (_cache[64] = createElementVNode("span", { class: "jf-empty-icon" }, "▤", -1)),
                _cache[65] || (_cache[65] = createElementVNode("p", { class: "jf-empty-main" }, "还没选卷，考生发下去也考不了", -1)),
                _cache[66] || (_cache[66] = createElementVNode("p", { class: "jf-empty-sub" }, "先选一张已发布试卷，再设及格线（须大于 0 且小于卷总分）", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  disabled: readonly.value,
                  onClick: openPapers
                }, {
                  default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                    createTextVNode("选择试卷", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"])
              ]))
        ]),
        createElementVNode("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[68] || (_cache[68] = createElementVNode("div", { class: "jf-card-title" }, [
              createElementVNode("i", null, "02"),
              createElementVNode("b", null, "及格线"),
              createElementVNode("em", null, "低于此分判不及格，写回考试计划")
            ], -1)),
            createElementVNode("div", _hoisted_32, [
              createVNode(_component_el_button, {
                size: "small",
                loading: busy.paper,
                disabled: readonly.value || !hasPaper.value,
                onClick: _cache[16] || (_cache[16] = $event => (savePaper()))
              }, {
                default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                  createTextVNode("保存及格线", -1)
                ]))]),
                _: 1
              }, 8, ["loading", "disabled"])
            ])
          ]),
          createElementVNode("div", _hoisted_33, [
            createVNode(_component_el_input_number, {
              modelValue: form.passScore,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.passScore) = $event)),
              min: 0,
              max: Math.max(Number(plan.value.paper_score || 0), 100),
              step: 1,
              precision: 1,
              disabled: readonly.value || !hasPaper.value,
              "controls-position": "right",
              class: "jf-pass-input",
              onChange: onPassChange
            }, null, 8, ["modelValue", "max", "disabled"]),
            _cache[69] || (_cache[69] = createElementVNode("span", { class: "jf-pass-unit" }, "分", -1)),
            createElementVNode("span", _hoisted_34, "卷总分 " + toDisplayString(num(plan.value.paper_score)) + " 分", 1),
            (passError.value)
              ? (openBlock(), createElementBlock("span", _hoisted_35, toDisplayString(passError.value), 1))
              : (passSavedAt.value)
                ? (openBlock(), createElementBlock("span", _hoisted_36, "已于 " + toDisplayString(passSavedAt.value) + " 回读一致", 1))
                : createCommentVNode("", true)
          ]),
          _cache[70] || (_cache[70] = createElementVNode("div", { class: "jf-tip" }, [
            createElementVNode("span", { class: "jf-dot is-info" }),
            createTextVNode(" 及格线 >0 且 < 卷总分才允许保存；改卷后需重新保存及格线，否则第 4 步第二项不放行。 ")
          ], -1))
        ])
      ], 512), [
        [vShow, step.value === 2]
      ]),
      withDirectives(createElementVNode("div", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          createElementVNode("div", _hoisted_39, [
            _cache[72] || (_cache[72] = createElementVNode("div", { class: "jf-card-title" }, [
              createElementVNode("i", null, "03"),
              createElementVNode("b", null, "考试场次"),
              createElementVNode("em", null, "逐场定时间、考场与容量；容量不得小于已分配")
            ], -1)),
            createElementVNode("div", _hoisted_40, [
              createVNode(_component_el_button, {
                size: "small",
                type: "primary",
                plain: "",
                disabled: readonly.value,
                onClick: _cache[18] || (_cache[18] = $event => (openSession()))
              }, {
                default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                  createTextVNode("新建场次", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          createElementVNode("div", {
            class: normalizeClass(["jf-sum", capOk.value ? 'is-ok' : 'is-bad'])
          }, [
            createElementVNode("span", null, [
              _cache[73] || (_cache[73] = createTextVNode("场次 ", -1)),
              createElementVNode("b", null, toDisplayString(sessionRows.value.length), 1)
            ]),
            createElementVNode("span", null, [
              _cache[74] || (_cache[74] = createTextVNode("容量合计 ", -1)),
              createElementVNode("b", null, toDisplayString(num(capSum.value)), 1)
            ]),
            createElementVNode("span", null, [
              _cache[75] || (_cache[75] = createTextVNode("已分配 ", -1)),
              createElementVNode("b", null, toDisplayString(num(allocSum.value)), 1)
            ]),
            createElementVNode("span", null, [
              _cache[76] || (_cache[76] = createTextVNode("参考人数 ", -1)),
              createElementVNode("b", null, toDisplayString(num(signupCnt.value)), 1)
            ]),
            createElementVNode("span", _hoisted_41, [
              _cache[77] || (_cache[77] = createTextVNode(" 余量 ", -1)),
              createElementVNode("b", null, toDisplayString(capGap.value >= 0 ? num(capGap.value) : '-' + num(-capGap.value)), 1)
            ]),
            createElementVNode("em", null, toDisplayString(capOk.value ? '容量已覆盖参考人数' : '还差 ' + num(Math.max(signupCnt.value - capSum.value, 0)) + ' 个座位，补一场再进第 4 步'), 1)
          ], 2),
          (loading.sessions)
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "jf-skeleton-row"
                  })
                }), 64))
              ]))
            : (sessionRows.value.length)
              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createVNode(_component_el_table, {
                    data: sessionPageRows.value,
                    size: "small",
                    class: "jf-table",
                    "row-class-name": sessionRowClass
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "session_no",
                        label: "场次编号",
                        width: "150"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "title",
                        label: "场次名称",
                        "min-width": "170",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "开考",
                        width: "140"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(shortTime(row.start_time)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "结束",
                        width: "140"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(shortTime(row.end_time)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "room_name",
                        label: "考场",
                        width: "100"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "容量",
                        width: "130"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_input_number, {
                            modelValue: row.capacity,
                            "onUpdate:modelValue": $event => ((row.capacity) = $event),
                            min: 0,
                            step: 5,
                            size: "small",
                            disabled: readonly.value,
                            "controls-position": "right",
                            class: "jf-cap",
                            onChange: $event => (saveCapacity(row))
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "alloc_count",
                        label: "已分配",
                        width: "80",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "差额",
                        width: "84",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(Number(row.gap_cnt) < 0 ? 'jf-num-bad' : 'jf-num-ok')
                          }, toDisplayString(num(row.gap_cnt)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "state_name",
                        label: "状态",
                        width: "90"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "86",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            disabled: readonly.value,
                            onClick: $event => (openSession(row))
                          }, {
                            default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                              createTextVNode("改场次", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("div", _hoisted_43, [
                    createVNode(_component_el_pagination, {
                      "current-page": sessionPage.value,
                      "onUpdate:currentPage": _cache[19] || (_cache[19] = $event => ((sessionPage).value = $event)),
                      "page-size": SESSION_PAGE,
                      total: sessionRows.value.length,
                      layout: "total, prev, pager, next",
                      background: "",
                      small: ""
                    }, null, 8, ["current-page", "total"])
                  ])
                ], 64))
              : (openBlock(), createElementBlock("div", _hoisted_44, [
                  _cache[80] || (_cache[80] = createElementVNode("span", { class: "jf-empty-icon" }, "▦", -1)),
                  _cache[81] || (_cache[81] = createElementVNode("p", { class: "jf-empty-main" }, "这场考试还一场都没排", -1)),
                  _cache[82] || (_cache[82] = createElementVNode("p", { class: "jf-empty-sub" }, "按批次建场次并填容量；容量合计要装得下参考人数才能发布", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    disabled: readonly.value,
                    onClick: _cache[20] || (_cache[20] = $event => (openSession()))
                  }, {
                    default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                      createTextVNode("新建场次", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ])),
          _cache[83] || (_cache[83] = createElementVNode("div", { class: "jf-tip" }, [
            createElementVNode("span", { class: "jf-dot is-warn" }),
            createTextVNode(" 单场容量小于已分配人数时拒绝保存；要成批拖拽改期请到「考场场次可视化编排台」，本页只做逐场建与改。 ")
          ], -1))
        ])
      ], 512), [
        [vShow, step.value === 3]
      ]),
      withDirectives(createElementVNode("div", _hoisted_45, [
        createElementVNode("div", _hoisted_46, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
            return (openBlock(), createElementBlock("div", {
              key: k.key,
              class: normalizeClass(["jf-kpi-card", 'tone-' + k.tone])
            }, [
              createElementVNode("span", _hoisted_47, toDisplayString(k.label), 1),
              createElementVNode("b", _hoisted_48, toDisplayString(k.value), 1),
              createElementVNode("em", _hoisted_49, toDisplayString(k.note), 1)
            ], 2))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_50, [
          createElementVNode("div", _hoisted_51, [
            createElementVNode("div", _hoisted_52, [
              _cache[85] || (_cache[85] = createElementVNode("div", { class: "jf-card-title" }, [
                createElementVNode("i", null, "04"),
                createElementVNode("b", null, "报名受影响面"),
                createElementVNode("em", null, "发布后这些报名会随计划进入考试流程")
              ], -1)),
              createElementVNode("div", _hoisted_53, [
                createVNode(_component_el_button, {
                  size: "small",
                  text: "",
                  loading: loading.preview,
                  onClick: _cache[21] || (_cache[21] = $event => (loadPreview()))
                }, {
                  default: withCtx(() => [...(_cache[84] || (_cache[84] = [
                    createTextVNode("重新预览", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            (loading.preview)
              ? (openBlock(), createElementBlock("div", _hoisted_54, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "jf-skeleton-row"
                    })
                  }), 64))
                ]))
              : (previewError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_55, [
                    _cache[87] || (_cache[87] = createElementVNode("span", { class: "jf-ico" }, "!", -1)),
                    createElementVNode("span", null, toDisplayString(previewError.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      text: "",
                      type: "primary",
                      onClick: _cache[22] || (_cache[22] = $event => (loadPreview()))
                    }, {
                      default: withCtx(() => [...(_cache[86] || (_cache[86] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    (signupTotal.value === 0)
                      ? (openBlock(), createElementBlock("div", _hoisted_56, [...(_cache[88] || (_cache[88] = [
                          createElementVNode("p", { class: "jf-empty-main" }, "本计划还没有报名", -1),
                          createElementVNode("p", { class: "jf-empty-sub" }, "发布后考生即可在我的考试计划里看到，不影响本次发布", -1)
                        ]))]))
                      : createCommentVNode("", true),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(stateRows.value, (s) => {
                      return (openBlock(), createElementBlock("div", {
                        key: s.key,
                        class: normalizeClass(["jf-state-row", signupTotal.value ? '' : 'is-off'])
                      }, [
                        createElementVNode("span", _hoisted_57, toDisplayString(s.label), 1),
                        createElementVNode("span", _hoisted_58, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: s.percent + '%', background: s.color })
                          }, null, 4)
                        ]),
                        createElementVNode("b", _hoisted_59, toDisplayString(num(s.cnt)), 1),
                        createElementVNode("span", _hoisted_60, toDisplayString(s.percent) + "%", 1),
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          size: "small",
                          onClick: $event => (openSignups(s.label))
                        }, {
                          default: withCtx(() => [...(_cache[89] || (_cache[89] = [
                            createTextVNode("看名单", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"])
                      ], 2))
                    }), 128))
                  ], 64))
          ]),
          createElementVNode("div", _hoisted_61, [
            _cache[90] || (_cache[90] = createElementVNode("div", { class: "jf-card-head" }, [
              createElementVNode("div", { class: "jf-card-title" }, [
                createElementVNode("i", null, "04"),
                createElementVNode("b", null, "班组分布"),
                createElementVNode("em", null, "按班组看报名与通过（只读）")
              ])
            ], -1)),
            createVNode(_component_el_table, {
              data: teams.value,
              size: "small",
              class: "jf-table",
              "empty-text": teamEmptyText.value
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "team_name",
                  label: "班组",
                  "min-width": "110",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "signup_cnt",
                  label: "报名",
                  width: "70",
                  align: "right"
                }),
                createVNode(_component_el_table_column, {
                  prop: "passed_cnt",
                  label: "已通过",
                  width: "80",
                  align: "right"
                }),
                createVNode(_component_el_table_column, {
                  prop: "pending_cnt",
                  label: "待审",
                  width: "70",
                  align: "right"
                }),
                createVNode(_component_el_table_column, {
                  label: "通过率",
                  width: "86",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(num(row.pass_rate)) + "%", 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data", "empty-text"])
          ])
        ]),
        createElementVNode("div", _hoisted_62, [
          createElementVNode("div", _hoisted_63, [
            _cache[91] || (_cache[91] = createElementVNode("div", { class: "jf-card-title" }, [
              createElementVNode("i", null, "04"),
              createElementVNode("b", null, "发布校验清单"),
              createElementVNode("em", null, "四项全过才放行；未过点「定位」回对应步改")
            ], -1)),
            createElementVNode("div", _hoisted_64, [
              createElementVNode("span", {
                class: normalizeClass(["jf-gate", allPass.value ? 'is-ok' : 'is-bad'])
              }, toDisplayString(allPass.value ? '可以发布' : passCount.value + ' / 4 项通过'), 3)
            ])
          ]),
          (loading.checks)
            ? (openBlock(), createElementBlock("div", _hoisted_65, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "jf-skeleton-row"
                  })
                }), 64))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_66, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                  return (openBlock(), createElementBlock("div", {
                    key: c.check_key,
                    class: normalizeClass(["jf-check", c.pass_flag === '1' ? 'is-ok' : 'is-bad'])
                  }, [
                    createElementVNode("span", _hoisted_67, toDisplayString(c.pass_flag === '1' ? '✓' : '!'), 1),
                    createElementVNode("span", _hoisted_68, toDisplayString(c.check_name), 1),
                    createElementVNode("span", _hoisted_69, [
                      _cache[92] || (_cache[92] = createTextVNode("实际 ", -1)),
                      createElementVNode("b", null, toDisplayString(c.actual_value), 1)
                    ]),
                    createElementVNode("span", _hoisted_70, "期望 " + toDisplayString(c.expect_value), 1),
                    createElementVNode("span", _hoisted_71, toDisplayString(c.pass_flag === '1' ? '已通过' : c.hint), 1),
                    (c.pass_flag !== '1')
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          link: "",
                          type: "primary",
                          size: "small",
                          onClick: $event => (locate(c))
                        }, {
                          default: withCtx(() => [...(_cache[93] || (_cache[93] = [
                            createTextVNode("定位", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128))
              ])),
          createElementVNode("div", _hoisted_72, [
            createElementVNode("span", null, [
              _cache[94] || (_cache[94] = createTextVNode("发布后：计划转「已发布」，", -1)),
              createElementVNode("b", null, toDisplayString(num(sessionCnt.value)), 1),
              _cache[95] || (_cache[95] = createTextVNode(" 场次与 ", -1)),
              createElementVNode("b", null, toDisplayString(num(signupTotal.value)), 1),
              _cache[96] || (_cache[96] = createTextVNode(" 条报名进入考试流程；", -1))
            ]),
            _cache[97] || (_cache[97] = createElementVNode("span", null, "改期或加场需回第 3 步（已发布后本页只读）。", -1))
          ])
        ])
      ], 512), [
        [vShow, step.value === 4]
      ])
    ], 512),
    createElementVNode("footer", _hoisted_73, [
      createElementVNode("div", {
        class: normalizeClass(["jf-foot-reason", nextGate.value.ok ? 'is-ok' : 'is-bad'])
      }, [
        createElementVNode("span", _hoisted_74, toDisplayString(nextGate.value.ok ? '✓' : '!'), 1),
        createElementVNode("span", null, toDisplayString(nextGate.value.reason), 1)
      ], 2),
      createElementVNode("div", _hoisted_75, [
        createVNode(_component_el_button, {
          size: "small",
          disabled: step.value === 1,
          onClick: prevStep
        }, {
          default: withCtx(() => [...(_cache[98] || (_cache[98] = [
            createTextVNode("上一步", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        (step.value < 3)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              size: "small",
              type: "primary",
              loading: busy.step1 || busy.paper,
              disabled: readonly.value,
              onClick: nextStep
            }, {
              default: withCtx(() => [...(_cache[99] || (_cache[99] = [
                createTextVNode(" 下一步 ", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled"]))
          : createCommentVNode("", true),
        (step.value === 3)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 1,
              size: "small",
              type: "primary",
              disabled: readonly.value || !stepDone(3),
              onClick: _cache[23] || (_cache[23] = $event => (gotoStep(4)))
            }, {
              default: withCtx(() => [...(_cache[100] || (_cache[100] = [
                createTextVNode(" 预览并发布 ", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]))
          : createCommentVNode("", true),
        (step.value === 4)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 2,
              size: "small",
              type: "primary",
              disabled: readonly.value || !allPass.value,
              onClick: openPublish
            }, {
              default: withCtx(() => [...(_cache[101] || (_cache[101] = [
                createTextVNode("发布", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]))
          : createCommentVNode("", true),
        (step.value === 4)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 3,
              size: "small",
              type: "danger",
              plain: "",
              disabled: readonly.value,
              onClick: openTerminate
            }, {
              default: withCtx(() => [...(_cache[102] || (_cache[102] = [
                createTextVNode("终止", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: modal.draft,
      "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((modal.draft) = $event)),
      title: "从已有草稿继续",
      width: "90%",
      top: "6vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_76, [
          createVNode(_component_el_input, {
            modelValue: draftKeyword.value,
            "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((draftKeyword).value = $event)),
            placeholder: "按计划名称或编号搜索",
            clearable: "",
            style: {"width":"280px"},
            onKeyup: _cache[25] || (_cache[25] = withKeys($event => (loadDrafts(1)), ["enter"])),
            onClear: _cache[26] || (_cache[26] = $event => (loadDrafts(1)))
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            size: "small",
            onClick: _cache[27] || (_cache[27] = $event => (loadDrafts(1)))
          }, {
            default: withCtx(() => [...(_cache[103] || (_cache[103] = [
              createTextVNode("搜索", -1)
            ]))]),
            _: 1
          }),
          _cache[104] || (_cache[104] = createElementVNode("span", { class: "jf-dlg-tip" }, "只列「草稿」计划；选中后按已填内容推导步位", -1))
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: drafts.value,
          size: "small",
          height: "380",
          class: "jf-table",
          "empty-text": "没有草稿计划，关闭后直接新建"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "plan_no",
              label: "编号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "title",
              label: "计划名称",
              "min-width": "200",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "dept_name",
              label: "单位",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "work_name",
              label: "工种",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              label: "报名窗",
              width: "150"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(shortTime(row.signup_start)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "session_cnt",
              label: "场次",
              width: "70",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "signup_cnt",
              label: "报名",
              width: "70",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              label: "更新",
              width: "140"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(shortTime(row.updated_at)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "76",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  onClick: $event => (pickDraft(row))
                }, {
                  default: withCtx(() => [...(_cache[105] || (_cache[105] = [
                    createTextVNode("继续", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.drafts]
        ]),
        createElementVNode("div", _hoisted_77, [
          createVNode(_component_el_pagination, {
            "current-page": draftPage.value,
            "onUpdate:currentPage": _cache[28] || (_cache[28] = $event => ((draftPage).value = $event)),
            "page-size": DIALOG_PAGE,
            total: draftTotal.value,
            layout: "total, prev, pager, next",
            background: "",
            small: "",
            onCurrentChange: _cache[29] || (_cache[29] = $event => (loadDrafts()))
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: modal.paper,
      "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((modal.paper) = $event)),
      title: "选择已发布试卷",
      width: "90%",
      top: "6vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_78, [
          createVNode(_component_el_input, {
            modelValue: paperKeyword.value,
            "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((paperKeyword).value = $event)),
            placeholder: "按试卷名称或编号搜索",
            clearable: "",
            style: {"width":"280px"},
            onKeyup: _cache[32] || (_cache[32] = withKeys($event => (loadPapers(1)), ["enter"])),
            onClear: _cache[33] || (_cache[33] = $event => (loadPapers(1)))
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            size: "small",
            onClick: _cache[34] || (_cache[34] = $event => (loadPapers(1)))
          }, {
            default: withCtx(() => [...(_cache[106] || (_cache[106] = [
              createTextVNode("搜索", -1)
            ]))]),
            _: 1
          }),
          _cache[107] || (_cache[107] = createElementVNode("span", { class: "jf-dlg-tip" }, "只列「已发布」卷；选中即绑定到本计划", -1))
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: papers.value,
          size: "small",
          height: "380",
          class: "jf-table",
          "empty-text": "没有已发布试卷，先去试卷与组卷发布一张"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "paper_no",
              label: "编号",
              width: "190"
            }),
            createVNode(_component_el_table_column, {
              prop: "title",
              label: "试卷名称",
              "min-width": "220",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "total_score",
              label: "总分",
              width: "70",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "pass_score",
              label: "卷及格线",
              width: "86",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "duration_min",
              label: "时长",
              width: "70",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "build_mode",
              label: "组卷方式",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "part_count",
              label: "大题",
              width: "64",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "76",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  disabled: row.paper_id === plan.value.paper_id,
                  onClick: $event => (pickPaper(row))
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.paper_id === plan.value.paper_id ? '已绑' : '选它'), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.papers]
        ]),
        createElementVNode("div", _hoisted_79, [
          createVNode(_component_el_pagination, {
            "current-page": paperPage.value,
            "onUpdate:currentPage": _cache[35] || (_cache[35] = $event => ((paperPage).value = $event)),
            "page-size": DIALOG_PAGE,
            total: paperTotal.value,
            layout: "total, prev, pager, next",
            background: "",
            small: "",
            onCurrentChange: _cache[36] || (_cache[36] = $event => (loadPapers()))
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: modal.session,
      "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((modal.session) = $event)),
      title: sessionForm.sessionId ? '改场次' : '新建场次',
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[44] || (_cache[44] = $event => (modal.session = false))
        }, {
          default: withCtx(() => [...(_cache[109] || (_cache[109] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: busy.session,
          onClick: saveSession
        }, {
          default: withCtx(() => [...(_cache[110] || (_cache[110] = [
            createTextVNode("保存", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, { "label-width": "86px" }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "场次名称" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: sessionForm.title,
                  "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((sessionForm.title) = $event)),
                  maxlength: "100",
                  placeholder: "例如：第一批 · 一号考场"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "场次编号" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: sessionForm.sessionNo,
                  "onUpdate:modelValue": _cache[39] || (_cache[39] = $event => ((sessionForm.sessionNo) = $event)),
                  disabled: !!sessionForm.sessionId,
                  placeholder: "留空自动生成"
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "开考时间" }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: sessionForm.startAt,
                  "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((sessionForm.startAt) = $event)),
                  type: "datetime",
                  "value-format": "YYYY-MM-DD HH:mm:ss",
                  format: "YYYY-MM-DD HH:mm",
                  placeholder: "开考时间",
                  class: "jf-fill"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "结束时间" }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: sessionForm.endAt,
                  "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((sessionForm.endAt) = $event)),
                  type: "datetime",
                  "value-format": "YYYY-MM-DD HH:mm:ss",
                  format: "YYYY-MM-DD HH:mm",
                  placeholder: "结束时间",
                  class: "jf-fill"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "考场" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: sessionForm.roomName,
                  "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((sessionForm.roomName) = $event)),
                  maxlength: "100",
                  placeholder: "例如：一号考场"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "考场容量" }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: sessionForm.capacity,
                  "onUpdate:modelValue": _cache[43] || (_cache[43] = $event => ((sessionForm.capacity) = $event)),
                  min: 0,
                  step: 5,
                  "controls-position": "right"
                }, null, 8, ["modelValue"]),
                createElementVNode("span", _hoisted_80, "参考人数 " + toDisplayString(num(signupCnt.value)) + "，容量合计需 ≥ 该数", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (sessionError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_81, [
              _cache[108] || (_cache[108] = createElementVNode("span", { class: "jf-ico" }, "!", -1)),
              createElementVNode("span", null, toDisplayString(sessionError.value), 1)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: modal.publish,
      "onUpdate:modelValue": _cache[47] || (_cache[47] = $event => ((modal.publish) = $event)),
      title: "确认发布这场考试",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[46] || (_cache[46] = $event => (modal.publish = false))
        }, {
          default: withCtx(() => [...(_cache[117] || (_cache[117] = [
            createTextVNode("再想想", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: busy.publish,
          onClick: doPublish
        }, {
          default: withCtx(() => [...(_cache[118] || (_cache[118] = [
            createTextVNode("确认发布", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_82, [
          createElementVNode("div", _hoisted_83, [
            _cache[111] || (_cache[111] = createElementVNode("span", null, "计划", -1)),
            createElementVNode("b", null, toDisplayString(plan.value.title), 1)
          ]),
          createElementVNode("div", _hoisted_84, [
            _cache[112] || (_cache[112] = createElementVNode("span", null, "编号", -1)),
            createElementVNode("b", null, toDisplayString(planNo.value || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_85, [
            _cache[113] || (_cache[113] = createElementVNode("span", null, "考试窗", -1)),
            createElementVNode("b", null, toDisplayString(shortTime(plan.value.exam_start)) + " ~ " + toDisplayString(shortTime(plan.value.exam_end)), 1)
          ]),
          createElementVNode("div", _hoisted_86, [
            _cache[114] || (_cache[114] = createElementVNode("span", null, "场次 / 容量", -1)),
            createElementVNode("b", null, toDisplayString(num(sessionCnt.value)) + " 场 / " + toDisplayString(num(capSum.value)) + " 座", 1)
          ]),
          createElementVNode("div", _hoisted_87, [
            _cache[115] || (_cache[115] = createElementVNode("span", null, "试卷 / 及格线", -1)),
            createElementVNode("b", null, toDisplayString(plan.value.paper_title || '—') + " / " + toDisplayString(num(form.passScore)) + " 分", 1)
          ]),
          createElementVNode("div", _hoisted_88, [
            _cache[116] || (_cache[116] = createElementVNode("span", null, "受影响报名", -1)),
            createElementVNode("b", null, toDisplayString(num(signupTotal.value)) + " 条", 1)
          ])
        ]),
        _cache[119] || (_cache[119] = createElementVNode("p", { class: "jf-confirm-warn" }, "发布后计划转「已发布」，考生可在我的考试计划里看到；要改场次需先回第 3 步，发布本身不可在此撤销。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: modal.terminate,
      "onUpdate:modelValue": _cache[50] || (_cache[50] = $event => ((modal.terminate) = $event)),
      title: "终止这场考试",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[49] || (_cache[49] = $event => (modal.terminate = false))
        }, {
          default: withCtx(() => [...(_cache[120] || (_cache[120] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "danger",
          loading: busy.terminate,
          disabled: terminateReason.value.trim().length < 10,
          onClick: doTerminate
        }, {
          default: withCtx(() => [...(_cache[121] || (_cache[121] = [
            createTextVNode(" 确认终止 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        _cache[122] || (_cache[122] = createElementVNode("p", { class: "jf-confirm-warn" }, "终止后计划转「已终止」，四步全部只读；原因会追加到计划说明末尾，至少 10 个字。", -1)),
        createVNode(_component_el_input, {
          modelValue: terminateReason.value,
          "onUpdate:modelValue": _cache[48] || (_cache[48] = $event => ((terminateReason).value = $event)),
          type: "textarea",
          rows: 3,
          maxlength: "200",
          "show-word-limit": "",
          placeholder: "例如：设备检修停机，本批次推迟到下月"
        }, null, 8, ["modelValue"]),
        createElementVNode("div", {
          class: normalizeClass(["jf-term-count", terminateReason.value.length >= 10 ? 'is-ok' : 'is-bad'])
        }, " 已填 " + toDisplayString(terminateReason.value.length) + " 字（至少 10 字） ", 3)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: modal.signups,
      "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((modal.signups) = $event)),
      title: '报名名单 · ' + signupState.value,
      size: "640px",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: signups.value,
          size: "small",
          height: "560",
          class: "jf-table",
          "empty-text": "该状态暂无报名"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "apply_no",
              label: "报名编号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "title",
              label: "报名标题",
              "min-width": "180",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "team_name",
              label: "班组",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "category_name",
              label: "工种",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              prop: "state_name",
              label: "状态",
              width: "86"
            }),
            createVNode(_component_el_table_column, {
              prop: "submit_time",
              label: "提交",
              width: "130"
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.signups]
        ]),
        _cache[123] || (_cache[123] = createElementVNode("p", { class: "jf-dlg-tip" }, "最多显示前 50 条；完整名单在「报名审核页」查看。", -1))
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-45d9a6ed"]]);

export { Page, Page as default };
