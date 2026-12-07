const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, withKeys, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bm-desk",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "bm-top" };
const _hoisted_3 = { class: "bm-top-id" };
const _hoisted_4 = { class: "bm-top-sub" };
const _hoisted_5 = {
  class: "bm-kpis",
  role: "group",
  "aria-label": "本班组报送指标"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "bm-kpi-name" };
const _hoisted_8 = { class: "bm-kpi-num" };
const _hoisted_9 = { class: "bm-kpi-hint" };
const _hoisted_10 = { class: "bm-top-ops" };
const _hoisted_11 = { class: "bm-filter" };
const _hoisted_12 = {
  class: "bm-chips",
  role: "group",
  "aria-label": "报送状态筛选"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "bm-filter-ops" };
const _hoisted_15 = ["disabled"];
const _hoisted_16 = ["title"];
const _hoisted_17 = {
  class: "bm-stream",
  tabindex: "0",
  "aria-label": "本班组报送对象卡片流"
};
const _hoisted_18 = {
  key: 0,
  class: "bm-skeleton"
};
const _hoisted_19 = {
  key: 1,
  class: "bm-state bm-state--error"
};
const _hoisted_20 = { class: "bm-state-sub" };
const _hoisted_21 = {
  key: 2,
  class: "bm-state"
};
const _hoisted_22 = { class: "bm-state-sub" };
const _hoisted_23 = {
  key: 3,
  class: "bm-cards"
};
const _hoisted_24 = ["onKeydown"];
const _hoisted_25 = { class: "bm-card-pick" };
const _hoisted_26 = ["title"];
const _hoisted_27 = ["checked", "disabled", "onChange"];
const _hoisted_28 = { class: "bm-card-main" };
const _hoisted_29 = { class: "bm-card-line1" };
const _hoisted_30 = ["title"];
const _hoisted_31 = { class: "bm-tag bm-tag--work" };
const _hoisted_32 = {
  key: 0,
  class: "bm-tag bm-tag--new"
};
const _hoisted_33 = {
  key: 1,
  class: "bm-tag bm-tag--need"
};
const _hoisted_34 = { class: "bm-card-line2" };
const _hoisted_35 = ["title"];
const _hoisted_36 = { class: "bm-time" };
const _hoisted_37 = ["title"];
const _hoisted_38 = { class: "bm-card-ops" };
const _hoisted_39 = ["disabled", "onClick"];
const _hoisted_40 = { class: "bm-stream-foot" };
const _hoisted_41 = {
  key: 1,
  class: "bm-stream-hint"
};
const _hoisted_42 = { class: "bm-foot" };
const _hoisted_43 = { class: "bm-foot-nums" };
const _hoisted_44 = { class: "bm-foot-num" };
const _hoisted_45 = { class: "bm-foot-num is-reported" };
const _hoisted_46 = { class: "bm-foot-num is-todo" };
const _hoisted_47 = ["title"];
const _hoisted_48 = { key: 0 };
const _hoisted_49 = { class: "bm-confirm-lead" };
const _hoisted_50 = { class: "bm-confirm-list" };
const _hoisted_51 = { class: "bm-cf-name" };
const _hoisted_52 = { class: "bm-cf-work" };
const _hoisted_53 = ["title"];
const _hoisted_54 = {
  key: 0,
  class: "bm-confirm-warn"
};
const PAGE_SIZE = 12;
const TABLE = 'lc_kaoshi_baoming_safe_exam';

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

const SERVICE = {
  team: 'kaoshi_team_report_my_team_list',
  cards: 'kaoshi_team_report_member_candidates',
  progress: 'kaoshi_team_report_report_progress',
  metrics: 'kaoshi_team_report_metrics',
  stat: 'kaoshi_team_report_state_stat',
  options: 'kaoshi_team_report_work_options',
  resubmit: 'kaoshi_team_report_resubmit'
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
  if (d && typeof d.total === 'number') return d.total
  if (d && d.data && typeof d.data.total === 'number') return d.data.total
  return rowsOf(res).length
};
const firstOf = (res) => rowsOf(res)[0] || null;
const affectedOf = (res) => {
  const d = payloadOf(res);
  if (typeof d === 'number') return d
  if (Array.isArray(d)) return Number((d[0] && d[0].affected) || 0)
  return Number((d && d.affected) || 0)
};
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const n0 = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v) || 0);

const loadingTeam = ref(false);
const refreshing = ref(false);
const notice = ref('');
const noticeTone = ref('ok');
const noticeTimer = ref(null);
const nowTick = ref(Date.now());
let tickTimer = null;

const plans = ref([]);
const teams = ref([]);
const planId = ref('');
const teamName = ref('');

const metrics = ref({ plan_title: '', plan_no: '', report_total: 0, reported_cnt: 0, unreported_cnt: 0, rejected_cnt: 0, cover_rate: 0, hours_left: 0, deadline_state: 'none', signup_end: '' });
const progress = ref({ report_total: 0, reported_cnt: 0, unreported_cnt: 0, pending_cnt: 0, passed_cnt: 0, rejected_cnt: 0, canceled_cnt: 0, row_cnt: 0, roster_unreported: 0, last_submit: '' });
const stateRows = ref([]);
const stateFilter = ref('all');
const keyword = ref('');
const page = ref(1);
const total = ref(0);
const cards = ref([]);
const cardState = ref('loading');
const cardError = ref('');
const cardSeq = ref(0);
const metricSeq = ref(0);
const progressSeq = ref(0);

const works = ref([]);
const states = ref([]);
const sessions = ref([]);
const picked = ref({});
const todoSeen = ref({});
const submitting = ref(false);
const detailOpen = ref(false);
const detailId = ref('');
const detailTitle = ref('报名详情');
const confirmOpen = ref(false);

const formPath = computed(() => '/app/' + appId + '/dynamic/' + TABLE + '/form');

const currentPlan = computed(() => plans.value.find((p) => String(p.plan_id) === String(planId.value)) || null);
const currentPlanLabel = computed(() => {
  const p = currentPlan.value;
  return p ? (p.plan_title || '') + '（' + (p.plan_no || '无编号') + '）' : '未选计划'
});
const coverPct = computed(() => {
  const t = n0(progress.value.report_total);
  const r = n0(progress.value.reported_cnt);
  if (!t) return 0
  return Math.min(100, Math.round((r * 100) / t))
});

const kpis = computed(() => [
  { key: 'total', label: '应报', value: n0(metrics.value.report_total), tone: 'total', hint: '本班组在岗人数（报送行 + 未建行账号）', on: false },
  { key: 'reported', label: '已报', value: n0(metrics.value.reported_cnt), tone: 'reported', hint: '待审 + 已通过', on: false },
  { key: 'todo', label: '未报', value: n0(metrics.value.unreported_cnt), tone: 'todo', hint: '驳回 + 取消 + 未建报送，点这里只看未报', on: stateFilter.value === 'todo' },
  { key: 'rejected', label: '驳回', value: n0(metrics.value.rejected_cnt), tone: 'rejected', hint: '被部门负责人驳回，需核原因后重报', on: stateFilter.value === 'rejected' }
]);

const stateMap = computed(() => {
  const map = {};
  stateRows.value.forEach((r) => { map[String(r.state_key || '')] = n0(r.cnt); });
  return map
});
const chips = computed(() => {
  const all = stateMap.value.all || 0;
  const todo = stateMap.value.todo || 0;
  return [
    { key: 'all', label: '全部', cnt: all },
    { key: 'todo', label: '未报', cnt: todo },
    { key: 'pending', label: '待审', cnt: stateMap.value.pending || 0 },
    { key: 'passed', label: '已通过', cnt: stateMap.value.passed || 0 },
    { key: 'rejected', label: '已驳回', cnt: stateMap.value.rejected || 0 },
    { key: 'canceled', label: '已取消', cnt: stateMap.value.canceled || 0 }
  ]
});

const deadlineText = computed(() => {
  const end = metrics.value.signup_end;
  if (!end) return '报名截止待定'
  const ms = Date.parse(String(end).replace(/-/g, '/'));
  if (Number.isNaN(ms)) return '报名截止 ' + end
  const hours = Math.round((ms - nowTick.value) / 3600000);
  if (hours < 0) return '报名已截止 · 可补报'
  if (hours < 48) return '剩 ' + hours + ' 小时截止 · ' + end
  return '截止 ' + end
});
computed(() => {
  const st = metrics.value.deadline_state;
  if (st === 'closed') return 'closed'
  if (st === 'soon') return 'soon'
  return 'open'
});
const subText = computed(() => {
  const who = teamName.value ? teamName.value + ' · ' : '';
  const plan = currentPlan.value ? currentPlanLabel.value : '未选考试计划';
  return who + plan + ' · ' + deadlineText.value
});

const selectable = (card) => card && ['rejected', 'canceled', 'unreported'].indexOf(String(card.card_state)) >= 0;
const pickOf = (card) => picked.value[card.card_key] || { checked: false, workTypeId: '', sessionId: '' };
const isChecked = (card) => !!pickOf(card).checked && selectable(card);

const todoOnPage = computed(() => cards.value.filter((c) => selectable(c)));
const todoSeenList = computed(() => Object.keys(todoSeen.value).map((k) => todoSeen.value[k]));
const checkedTodo = computed(() => todoSeenList.value.filter((c) => pickOf(c).checked));
const checkedCount = computed(() => checkedTodo.value.length);
const todoLeftCount = computed(() => {
  const remain = n0(progress.value.unreported_cnt) - checkedCount.value;
  return remain > 0 ? remain : 0
});
const missingSelect = computed(() => checkedTodo.value.filter((c) => {
  const p = pickOf(c);
  return !p.workTypeId || !p.sessionId
}));
const gateHint = computed(() => {
  if (submitting.value) return '正在提交，请勿重复点击'
  if (!progress.value.report_total) return '本计划本班组还没有可报送对象'
  if (progress.value.unreported_cnt === 0) return '未报 0，本班组已全部报送'
  if (!checkedCount.value) return '勾选未报人员并选好工种与场次'
  if (missingSelect.value.length) return missingSelect.value.length + ' 张卡还没选工种或场次'
  if (todoLeftCount.value > 0) return '还差 ' + todoLeftCount.value + ' 人未勾选，未报＝0 才能报送'
  return '未报已清零，可整批报送'
});
const gateTone = computed(() => {
  if (!progress.value.report_total) return 'muted'
  if (progress.value.unreported_cnt === 0) return 'ok'
  return missingSelect.value.length || todoLeftCount.value > 0 ? 'warn' : 'ready'
});
const canSubmit = computed(() => {
  if (submitting.value) return false
  if (!n0(progress.value.report_total)) return false
  if (!checkedCount.value) return false
  if (missingSelect.value.length) return false
  return todoLeftCount.value === 0
});
const submitRows = computed(() => checkedTodo.value.map((c) => {
  const p = pickOf(c);
  return {
    card_key: c.card_key,
    row_id: c.row_id,
    user_id: c.user_id,
    user_name: c.user_name,
    workTypeId: p.workTypeId,
    sessionId: p.sessionId,
    session_id: c.session_id || '',
    session_name: c.session_name || ''
  }
}));
const crossPageChecked = computed(() => checkedTodo.value.length > cards.value.filter((c) => pickOf(c).checked && selectable(c)).length);
const crossPageTip = computed(() => '另有 ' + (checkedCount.value - cards.value.filter((c) => pickOf(c).checked && selectable(c)).length) + ' 张已勾选不在当前筛选');
const emptyTitle = computed(() => (keyword.value || stateFilter.value !== 'all' ? '没有命中的报送对象' : '本班组这轮还没报送记录'));
const emptySub = computed(() => (keyword.value || stateFilter.value !== 'all'
  ? '换个条件或清除筛选再看'
  : '未报人员会出现在这里，勾选后选工种与场次即可报送'));

const sessionOptions = (card) => {
  const list = sessions.value.map((s) => ({ id: s.id, name: s.name, tail: '｜余 ' + s.left_cnt }));
  const cur = String(pickOf(card).sessionId || card.session_id || '');
  if (cur && !list.some((s) => String(s.id) === cur)) {
    list.unshift({ id: cur, name: card.session_name || '原场次', tail: '（非本计划场次）' });
  }
  return list
};
const workName = (id) => (works.value.find((w) => String(w.id) === String(id)) || {}).name || '未选工种';
const sessionName = (id) => (sessions.value.find((s) => String(s.id) === String(id)) || {}).name || '';

const flash = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'ok';
  if (noticeTimer.value) clearTimeout(noticeTimer.value);
  noticeTimer.value = setTimeout(() => { notice.value = ''; }, tone === 'err' ? 8000 : 4500);
};

const loadTeamAndPlans = async () => {
  loadingTeam.value = true;
  try {
    const res = await callService(SERVICE.team, {});
    const rows = rowsOf(res);
    const teamRows = rows.filter((r) => String(r.row_type) === 'team');
    const planRows = rows.filter((r) => String(r.row_type) === 'plan');
    teams.value = teamRows.map((r) => ({
      team_name: String(r.team_name || ''),
      row_cnt: n0(r.row_cnt),
      dept_id: String(r.dept_id || ''),
      team_label: (r.team_name || '未填班组') + '（' + n0(r.row_cnt) + ' 条报送）'
    }));
    plans.value = planRows.map((r) => ({
      plan_id: String(r.plan_id || ''),
      plan_title: String(r.plan_title || ''),
      plan_no: String(r.plan_no || ''),
      signup_end: String(r.signup_end || ''),
      hours_left: n0(r.hours_left),
      team_names: String(r.team_names || ''),
      plan_label: (r.plan_title || '') + '｜' + (r.plan_no || '无编号') + '｜' + (r.signup_end || '截止待定')
    }));
    if (!teamName.value) {
      const maxRow = Math.max.apply(null, teams.value.map((t) => t.row_cnt).concat([0]));
      const first = teams.value.find((t) => t.row_cnt === maxRow) || teams.value[0];
      teamName.value = first ? first.team_name : '';
    }
    if (!planId.value) {
      const byEnd = plans.value.slice().sort((a, b) => {
        const ax = Date.parse(String(a.signup_end).replace(/-/g, '/')) || 0;
        const bx = Date.parse(String(b.signup_end).replace(/-/g, '/')) || 0;
        return bx - ax
      });
      const owned = byEnd.filter((row) => String(row.team_names || '').split(',').indexOf(teamName.value) >= 0);
      planId.value = (owned[0] || byEnd[0] || {}).plan_id || '';
    }
  } catch (e) {
    teams.value = [];
    plans.value = [];
    flash('班组与计划加载失败：' + msgOf(e), 'err');
  } finally {
    loadingTeam.value = false;
  }
};

const loadMetrics = async () => {
  if (!planId.value || !teamName.value) return
  const seq = ++metricSeq.value;
  try {
    const res = await callService(SERVICE.metrics, { planId: planId.value, teamName: teamName.value });
    if (seq !== metricSeq.value) return
    const row = firstOf(res) || {};
    metrics.value = {
      plan_title: String(row.plan_title || ''),
      plan_no: String(row.plan_no || ''),
      report_total: n0(row.report_total),
      reported_cnt: n0(row.reported_cnt),
      unreported_cnt: n0(row.unreported_cnt),
      rejected_cnt: n0(row.rejected_cnt),
      cover_rate: n0(row.cover_rate),
      hours_left: n0(row.hours_left),
      deadline_state: String(row.deadline_state || 'none'),
      signup_end: String(row.signup_end || '')
    };
  } catch (e) {
    if (seq === metricSeq.value) flash('指标取数失败：' + msgOf(e), 'err');
  }
};

const loadProgress = async () => {
  if (!planId.value || !teamName.value) return
  const seq = ++progressSeq.value;
  try {
    const res = await callService(SERVICE.progress, { planId: planId.value, teamName: teamName.value });
    if (seq !== progressSeq.value) return
    const row = firstOf(res) || {};
    progress.value = {
      report_total: n0(row.report_total),
      reported_cnt: n0(row.reported_cnt),
      unreported_cnt: n0(row.unreported_cnt),
      pending_cnt: n0(row.pending_cnt),
      passed_cnt: n0(row.passed_cnt),
      rejected_cnt: n0(row.rejected_cnt),
      canceled_cnt: n0(row.canceled_cnt),
      row_cnt: n0(row.row_cnt),
      roster_unreported: n0(row.roster_unreported),
      last_submit: String(row.last_submit || '')
    };
  } catch (e) {
    if (seq === progressSeq.value) flash('报文条取数失败：' + msgOf(e), 'err');
  }
};

const loadStates = async () => {
  if (!planId.value || !teamName.value) {
    stateRows.value = [];
    return
  }
  try {
    const res = await callService(SERVICE.stat, { planId: planId.value, teamName: teamName.value });
    stateRows.value = rowsOf(res);
  } catch (e) {
    stateRows.value = [];
  }
};

const loadOptions = async () => {
  if (!planId.value) {
    works.value = [];
    sessions.value = [];
    return
  }
  try {
    const res = await callService(SERVICE.options, { planId: planId.value });
    const rows = rowsOf(res);
    works.value = rows.filter((r) => String(r.row_type) === 'work').map((r) => ({ id: String(r.id), name: String(r.name || '') }));
    states.value = rows.filter((r) => String(r.row_type) === 'state').map((r) => ({ id: String(r.id), name: String(r.name || '') }));
    sessions.value = rows.filter((r) => String(r.row_type) === 'session').map((r) => ({
      id: String(r.id),
      name: String(r.name || ''),
      sub: String(r.sub || ''),
      left_cnt: n0(r.left_cnt)
    }));
  } catch (e) {
    works.value = [];
    sessions.value = [];
    flash('工种与场次候选池加载失败：' + msgOf(e), 'err');
  }
};

const prunePicked = () => {
  const keep = {};
  Object.keys(picked.value).forEach((k) => {
    if (k.startsWith('u-') || String(k).length) keep[k] = picked.value[k];
  });
  picked.value = keep;
};

const loadCards = async () => {
  if (!planId.value || !teamName.value) {
    cards.value = [];
    cardState.value = 'empty';
    return
  }
  const seq = ++cardSeq.value;
  cardState.value = 'loading';
  cardError.value = '';
  try {
    const res = await callService(SERVICE.cards, {
      teamName: teamName.value,
      planId: planId.value,
      state: stateFilter.value,
      keyword: (keyword.value || '').trim(),
      page: page.value,
      perPage: PAGE_SIZE
    });
    if (seq !== cardSeq.value) return
    const fetched = rowsOf(res);
    total.value = totalOf(res) || fetched.length;
    if (fetched.length > PAGE_SIZE) {
      const start = (page.value - 1) * PAGE_SIZE;
      cards.value = fetched.slice(start, start + PAGE_SIZE);
    } else {
      cards.value = fetched;
    }
    cards.value.forEach((card) => {
      const old = picked.value[card.card_key];
      const base = {
        checked: old ? !!old.checked && selectable(card) : false,
        workTypeId: old && old.workTypeId ? old.workTypeId : String(card.work_type_id || ''),
        sessionId: old && old.sessionId ? old.sessionId : String(card.session_id || '')
      };
      picked.value[card.card_key] = base;
      if (selectable(card)) todoSeen.value[card.card_key] = card;
    });
    prunePicked();
    cardState.value = cards.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== cardSeq.value) return
    cardError.value = msgOf(e);
    cardState.value = 'error';
  }
};

const reloadAll = async () => {
  await Promise.all([loadMetrics(), loadProgress(), loadStates()]);
  await loadCards();
};

const reload = async (withOptions) => {
  refreshing.value = true;
  try {
    if (withOptions) await loadOptions();
    await reloadAll();
    if (withOptions && planId.value && teamName.value) {
      flash('已刷新：' + teamName.value + ' · ' + currentPlanLabel.value, 'ok');
    }
  } finally {
    refreshing.value = false;
  }
};

const resetRound = () => {
  picked.value = {};
  todoSeen.value = {};
  page.value = 1;
  keyword.value = '';
  stateFilter.value = 'all';
};

const onPlanChange = async () => {
  resetRound();
  await loadOptions();
  await reloadAll();
};

const onTeamChange = async () => {
  resetRound();
  await reloadAll();
};

const onPage = async (next) => {
  page.value = next;
  await loadCards();
};

let keywordTimer = null;
const onKeyword = () => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    loadCards();
  }, 300);
};

const setState = (key) => {
  stateFilter.value = key;
  page.value = 1;
  loadCards();
};

const clearFilter = () => {
  keyword.value = '';
  stateFilter.value = 'all';
  page.value = 1;
  loadCards();
};

const onKpi = (key) => {
  if (key === 'todo') setState('todo');
  else if (key === 'rejected') setState('rejected');
  else setState('all');
};

const toggleCheck = (card) => {
  if (!selectable(card)) {
    ElMessage.info('该卡已报送（' + card.card_state_name + '），无需再报');
    return
  }
  const cur = pickOf(card);
  picked.value[card.card_key] = {
    checked: !cur.checked,
    workTypeId: cur.workTypeId || String(card.work_type_id || ''),
    sessionId: cur.sessionId || String(card.session_id || '')
  };
  todoSeen.value[card.card_key] = card;
};

const checkAllTodo = () => {
  todoOnPage.value.forEach((card) => {
    const cur = pickOf(card);
    picked.value[card.card_key] = {
      checked: true,
      workTypeId: cur.workTypeId || String(card.work_type_id || ''),
      sessionId: cur.sessionId || String(card.session_id || '')
    };
    todoSeen.value[card.card_key] = card;
  });
};

const setPick = (card, field, value) => {
  const cur = pickOf(card);
  const next = { checked: cur.checked, workTypeId: cur.workTypeId, sessionId: cur.sessionId };
  next[field] = value === null || value === undefined ? '' : String(value);
  picked.value[card.card_key] = next;
  if (field === 'sessionId' && !cur.checked) picked.value[card.card_key].checked = true;
};

const openDetail = (card) => {
  if (!card.row_id) {
    ElMessage.info('该卡还没建报送行，报送后才有详情');
    return
  }
  detailId.value = String(card.row_id);
  detailTitle.value = '报名详情 · ' + (card.apply_no || card.user_name || '');
  detailOpen.value = true;
};

const openConfirm = () => {
  if (!canSubmit.value) {
    ElMessage.warning(gateHint.value);
    return
  }
  confirmOpen.value = true;
};

const makeApplyNo = (card, teamIdx) => {
  const plan = currentPlan.value || {};
  const tail = String(plan.plan_no || plan.plan_id || '').replace(/[^0-9A-Za-z]/g, '').slice(-6);
  return ('BS' + tail + 'T' + teamIdx + 'U' + String(card.user_id || '')).slice(0, 30)
};

const findRowIdByApplyNo = async (applyNo) => {
  try {
    const res = await callService(SERVICE.cards, {
      teamName: teamName.value,
      planId: planId.value,
      state: 'all',
      keyword: applyNo,
      page: 1,
      perPage: PAGE_SIZE
    });
    const hit = rowsOf(res).find((r) => String(r.apply_no) === String(applyNo));
    return hit ? String(hit.row_id || '') : ''
  } catch (e) {
    return ''
  }
};

const pad2 = (v) => String(v).padStart(2, '0');
const clockStamp = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' '
    + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
};
const stateId = (name) => (states.value.find((s) => s.name === name) || {}).id || '';

const bindRelation = async (rowId, fieldName, relateTable, relateId) => {
  try {
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: TABLE,
        mainId: String(rowId),
        fieldName,
        relateTable,
        relateIds: [String(relateId)]
      }
    });
    return true
  } catch (e) {
    return false
  }
};

const doSubmit = async () => {
  if (submitting.value) return
  submitting.value = true;
  confirmOpen.value = false;
  const rows = submitRows.value.slice();
  const teamIdx = Math.max(1, teams.value.findIndex((t) => t.team_name === teamName.value) + 1);
  let ok = 0;
  let skip = 0;
  const fails = [];
  try {
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      try {
        let affected = 0;
        if (row.row_id) {
          const res = await callService(SERVICE.resubmit, { rowId: row.row_id, workTypeId: row.workTypeId });
          affected = affectedOf(res);
          if (affected > 0 && row.sessionId && String(row.sessionId) !== String(row.session_id || '')) {
            await bindRelation(row.row_id, 'session_id', 'lc_kaoshi_changci_safe_exam', row.sessionId);
          }
        } else {
          const applyNo = makeApplyNo(row, teamIdx);
          const existed = await findRowIdByApplyNo(applyNo);
          if (existed) {
            skip += 1;
          } else {
            const created = await request({
              url: '/lowCode/data/' + TABLE,
              method: 'post',
              data: {
                title: '【报送】' + teamName.value + ' · ' + clockStamp(),
                summary: '班组长报送 · ' + currentPlanLabel.value,
                category_id: row.workTypeId,
                user_id: String(row.user_id || ''),
                dept_id: String((teams.value.find((t) => t.team_name === teamName.value) || {}).dept_id || '') || null,
                apply_no: applyNo,
                team_name: teamName.value,
                biz_state: stateId('待审'),
                submit_time: clockStamp(),
                audit_status: '0',
                del_flag: '0',
                plan_id: String(planId.value),
                session_id: row.sessionId ? String(row.sessionId) : null
              }
            });
            affected = payloadOf(created) ? 1 : 0;
          }
        }
        if (affected > 0) ok += 1;
        else skip += 1;
      } catch (e) {
        fails.push(row.user_name + '：' + msgOf(e));
      }
    }
    picked.value = {};
    todoSeen.value = {};
    await reloadAll();
    if (ok || skip) {
      flash('已报送 ' + ok + ' 人 · 跳过 ' + skip + ' 人' + (skip ? '（报送编号已存在，幂等跳过）' : ''), 'ok');
    }
    if (fails.length) {
      noticeTone.value = 'err';
      notice.value = '报送失败 ' + fails.length + ' 人：' + fails.slice(0, 2).join('；');
    }
  } finally {
    submitting.value = false;
  }
};

onMounted(async () => {
  tickTimer = setInterval(() => { nowTick.value = Date.now(); }, 30000);
  await loadTeamAndPlans();
  await loadOptions();
  await reloadAll();
});

onBeforeUnmount(() => {
  if (tickTimer) clearInterval(tickTimer);
  if (noticeTimer.value) clearTimeout(noticeTimer.value);
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[12] || (_cache[12] = createElementVNode("h2", { class: "bm-top-title" }, "班组长报名报送工作台", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(subText.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (kpi) => {
          return (openBlock(), createElementBlock("button", {
            key: 'kpi-' + kpi.key,
            class: normalizeClass(["bm-kpi", ['bm-kpi--' + kpi.tone, { 'is-on': kpi.on }]]),
            title: kpi.hint,
            onClick: $event => (onKpi(kpi.key))
          }, [
            createElementVNode("span", _hoisted_7, toDisplayString(kpi.label), 1),
            createElementVNode("strong", _hoisted_8, toDisplayString(kpi.value), 1),
            createElementVNode("span", _hoisted_9, toDisplayString(kpi.hint), 1)
          ], 10, _hoisted_6))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_select, {
          modelValue: planId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((planId).value = $event)),
          class: "bm-pick bm-pick--plan",
          size: "small",
          filterable: "",
          placeholder: "选择考试计划",
          disabled: !plans.value.length || loadingTeam.value,
          onChange: onPlanChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (p) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: 'plan-' + p.plan_id,
                label: p.plan_label,
                value: String(p.plan_id)
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_select, {
          modelValue: teamName.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((teamName).value = $event)),
          class: "bm-pick bm-pick--team",
          size: "small",
          placeholder: "选择班组",
          disabled: teams.value.length < 2 || loadingTeam.value,
          onChange: onTeamChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (t) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: 'team-' + t.team_name,
                label: t.team_label,
                value: t.team_name
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_button, {
          class: "bm-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[2] || (_cache[2] = $event => (reload(true)))
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["bm-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("div", _hoisted_12, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
          return (openBlock(), createElementBlock("button", {
            key: 'chip-' + chip.key,
            class: normalizeClass(["bm-chip", ['bm-chip--' + chip.key, { 'is-on': stateFilter.value === chip.key }]]),
            onClick: $event => (setState(chip.key))
          }, [
            createTextVNode(toDisplayString(chip.label), 1),
            createElementVNode("b", null, toDisplayString(chip.cnt), 1)
          ], 10, _hoisted_13))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_14, [
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
          class: "bm-search",
          size: "small",
          placeholder: "搜姓名 / 报送编号",
          clearable: "",
          onInput: onKeyword,
          onClear: onKeyword
        }, null, 8, ["modelValue"]),
        createElementVNode("button", {
          class: "bm-link bm-link--strong",
          disabled: !todoOnPage.value.length,
          onClick: checkAllTodo
        }, " 全选未报" + toDisplayString(todoOnPage.value.length ? '（' + todoOnPage.value.length + '）' : ''), 9, _hoisted_15),
        (crossPageChecked.value)
          ? (openBlock(), createElementBlock("span", {
              key: 0,
              class: "bm-cross",
              title: crossPageTip.value
            }, toDisplayString(crossPageTip.value), 9, _hoisted_16))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("main", _hoisted_17, [
      (cardState.value === 'loading')
        ? (openBlock(), createElementBlock("div", _hoisted_18, [
            (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
              return createElementVNode("span", {
                key: 'sk-' + i,
                class: "bm-skeleton-row"
              })
            }), 64))
          ]))
        : (cardState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              _cache[14] || (_cache[14] = createElementVNode("span", { class: "bm-state-icon" }, "!", -1)),
              _cache[15] || (_cache[15] = createElementVNode("p", null, "卡片流加载失败", -1)),
              createElementVNode("span", _hoisted_20, toDisplayString(cardError.value), 1),
              createElementVNode("button", {
                class: "bm-link",
                onClick: _cache[4] || (_cache[4] = $event => (loadCards()))
              }, "重试")
            ]))
          : (cardState.value === 'empty')
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                _cache[16] || (_cache[16] = createElementVNode("span", { class: "bm-state-icon" }, "∅", -1)),
                createElementVNode("p", null, toDisplayString(emptyTitle.value), 1),
                createElementVNode("span", _hoisted_22, toDisplayString(emptySub.value), 1),
                (keyword.value || stateFilter.value !== 'all')
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "bm-link",
                      onClick: clearFilter
                    }, "清除筛选"))
                  : (openBlock(), createElementBlock("button", {
                      key: 1,
                      class: "bm-link",
                      onClick: _cache[5] || (_cache[5] = $event => (reload(true)))
                    }, "重新取数"))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_23, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (card) => {
                  return (openBlock(), createElementBlock("article", {
                    key: card.card_key,
                    class: normalizeClass(["bm-card", [
            'bm-card--' + card.card_state,
            { 'is-on': isChecked(card), 'is-locked': !selectable(card), 'is-open': isChecked(card) }
          ]]),
                    tabindex: "0",
                    onKeydown: [
                      withKeys(withModifiers($event => (toggleCheck(card)), ["prevent"]), ["space"]),
                      withKeys(withModifiers($event => (openDetail(card)), ["prevent"]), ["enter"])
                    ]
                  }, [
                    createElementVNode("div", _hoisted_25, [
                      createElementVNode("label", {
                        class: "bm-check",
                        title: selectable(card) ? '勾选后选择工种与场次' : '该卡已报送，无需再报'
                      }, [
                        createElementVNode("input", {
                          type: "checkbox",
                          class: "bm-check-input",
                          checked: isChecked(card),
                          disabled: !selectable(card),
                          onChange: $event => (toggleCheck(card))
                        }, null, 40, _hoisted_27),
                        _cache[17] || (_cache[17] = createElementVNode("span", { class: "bm-check-box" }, null, -1))
                      ], 8, _hoisted_26)
                    ]),
                    createElementVNode("div", _hoisted_28, [
                      createElementVNode("div", _hoisted_29, [
                        createElementVNode("span", {
                          class: "bm-name",
                          title: card.user_name
                        }, toDisplayString(card.user_name), 9, _hoisted_30),
                        createElementVNode("span", _hoisted_31, toDisplayString(card.work_type_name || '未选工种'), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["bm-tag", 'bm-tag--' + card.card_state])
                        }, toDisplayString(card.card_state_name), 3),
                        (card.card_source === 'user')
                          ? (openBlock(), createElementBlock("span", _hoisted_32, "未建报送"))
                          : createCommentVNode("", true),
                        (!isChecked(card) && selectable(card))
                          ? (openBlock(), createElementBlock("span", _hoisted_33, "待报送"))
                          : createCommentVNode("", true)
                      ]),
                      createElementVNode("div", _hoisted_34, [
                        createElementVNode("span", {
                          class: "bm-no",
                          title: card.apply_no || '尚未生成报送编号'
                        }, toDisplayString(card.apply_no || '未生成报送编号'), 9, _hoisted_35),
                        createElementVNode("span", {
                          class: normalizeClass(["bm-sess", { 'is-none': !card.session_name }])
                        }, toDisplayString(card.session_name || '未选场次'), 3),
                        createElementVNode("span", _hoisted_36, toDisplayString(card.submit_time || '未提交'), 1)
                      ]),
                      (card.reject_reason)
                        ? (openBlock(), createElementBlock("p", {
                            key: 0,
                            class: "bm-reason",
                            title: card.reject_reason
                          }, [
                            _cache[18] || (_cache[18] = createElementVNode("i", { class: "bm-reason-mark" }, "驳回", -1)),
                            createTextVNode(toDisplayString(card.reject_reason), 1)
                          ], 8, _hoisted_37))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_38, [
                      createVNode(_component_el_select, {
                        "model-value": pickOf(card).workTypeId,
                        class: "bm-mini bm-mini--work",
                        size: "small",
                        placeholder: "选工种",
                        disabled: !isChecked(card),
                        "onUpdate:modelValue": (v) => setPick(card, 'workTypeId', v)
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(works.value, (w) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 'w-' + w.id,
                              label: w.name,
                              value: String(w.id)
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["model-value", "disabled", "onUpdate:modelValue"]),
                      createVNode(_component_el_select, {
                        "model-value": pickOf(card).sessionId,
                        class: "bm-mini bm-mini--sess",
                        size: "small",
                        placeholder: "选场次",
                        disabled: !isChecked(card) || !sessions.value.length,
                        "onUpdate:modelValue": (v) => setPick(card, 'sessionId', v)
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(sessionOptions(card), (opt) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 's-' + opt.id,
                              label: opt.name + (opt.tail ? opt.tail : ''),
                              value: String(opt.id)
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 2
                      }, 1032, ["model-value", "disabled", "onUpdate:modelValue"]),
                      createElementVNode("button", {
                        class: "bm-link bm-detail",
                        disabled: !card.row_id,
                        onClick: withModifiers($event => (openDetail(card)), ["stop"])
                      }, "详情", 8, _hoisted_39)
                    ])
                  ], 42, _hoisted_24))
                }), 128))
              ])),
      createElementVNode("div", _hoisted_40, [
        (total.value > 0)
          ? (openBlock(), createBlock(_component_el_pagination, {
              key: 0,
              "current-page": page.value,
              "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((page).value = $event)),
              small: "",
              background: "",
              layout: "total, prev, pager, next",
              total: total.value,
              "page-size": PAGE_SIZE,
              onCurrentChange: onPage
            }, null, 8, ["current-page", "total"]))
          : (openBlock(), createElementBlock("span", _hoisted_41, "暂无可报送对象"))
      ])
    ]),
    createElementVNode("footer", _hoisted_42, [
      createElementVNode("div", _hoisted_43, [
        createElementVNode("span", _hoisted_44, [
          _cache[19] || (_cache[19] = createElementVNode("i", null, "应报", -1)),
          createElementVNode("b", null, toDisplayString(progress.value.report_total), 1)
        ]),
        createElementVNode("span", _hoisted_45, [
          _cache[20] || (_cache[20] = createElementVNode("i", null, "已报", -1)),
          createElementVNode("b", null, toDisplayString(progress.value.reported_cnt), 1)
        ]),
        createElementVNode("span", _hoisted_46, [
          _cache[21] || (_cache[21] = createElementVNode("i", null, "未报", -1)),
          createElementVNode("b", null, toDisplayString(progress.value.unreported_cnt), 1)
        ])
      ]),
      createElementVNode("div", {
        class: "bm-foot-bar",
        title: '已报 ' + progress.value.reported_cnt + ' / 应报 ' + progress.value.report_total
      }, [
        createElementVNode("span", {
          class: "bm-foot-bar-in",
          style: normalizeStyle({ width: coverPct.value + '%' })
        }, null, 4)
      ], 8, _hoisted_47),
      createElementVNode("div", {
        class: normalizeClass(["bm-foot-hint", 'is-' + gateTone.value])
      }, [
        (checkedCount.value)
          ? (openBlock(), createElementBlock("b", _hoisted_48, toDisplayString(checkedCount.value) + " 人待报送", 1))
          : createCommentVNode("", true),
        createElementVNode("span", null, toDisplayString(gateHint.value), 1)
      ], 2),
      createVNode(_component_el_button, {
        class: "bm-submit",
        type: "primary",
        disabled: !canSubmit.value,
        loading: submitting.value,
        onClick: openConfirm
      }, {
        default: withCtx(() => [...(_cache[22] || (_cache[22] = [
          createTextVNode(" 提交报送 ", -1)
        ]))]),
        _: 1
      }, 8, ["disabled", "loading"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((detailOpen).value = $event)),
      title: detailTitle.value,
      width: "80%",
      class: "bm-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (detailOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "view",
              id: detailId.value,
              onSuccess: _cache[7] || (_cache[7] = $event => (detailOpen.value = false)),
              onSwitchMode: _cache[8] || (_cache[8] = $event => (detailOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((confirmOpen).value = $event)),
      title: "确认提交本班组报送",
      width: "560px",
      class: "bm-dialog bm-dialog--confirm",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[10] || (_cache[10] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: submitting.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("确认报送", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_49, [
          _cache[23] || (_cache[23] = createTextVNode(" 将报送 ", -1)),
          createElementVNode("b", null, toDisplayString(submitRows.value.length), 1),
          _cache[24] || (_cache[24] = createTextVNode(" 人到 ", -1)),
          createElementVNode("b", null, toDisplayString(currentPlanLabel.value), 1),
          _cache[25] || (_cache[25] = createTextVNode("，提交后记录进入「待审」。 ", -1))
        ]),
        createElementVNode("ul", _hoisted_50, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(submitRows.value, (row) => {
            return (openBlock(), createElementBlock("li", {
              key: 'cf-' + row.card_key
            }, [
              createElementVNode("span", _hoisted_51, toDisplayString(row.user_name), 1),
              createElementVNode("span", _hoisted_52, toDisplayString(workName(row.workTypeId)), 1),
              createElementVNode("span", {
                class: "bm-cf-sess",
                title: sessionName(row.sessionId) || row.session_name || '未选场次'
              }, toDisplayString(sessionName(row.sessionId) || row.session_name || '未选场次'), 9, _hoisted_53)
            ]))
          }), 128))
        ]),
        (todoLeftCount.value)
          ? (openBlock(), createElementBlock("p", _hoisted_54, "还差 " + toDisplayString(todoLeftCount.value) + " 人未报，未报＝0 才能整批报送。", 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f5c76fdd"]]);

export { Page, Page as default };
