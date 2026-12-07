const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, withKeys, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bsx-desk",
  "data-page-archetype": "A7"
};
const _hoisted_2 = { class: "bsx-top" };
const _hoisted_3 = { class: "bsx-top-id" };
const _hoisted_4 = { class: "bsx-top-sub" };
const _hoisted_5 = {
  class: "bsx-kpis",
  role: "group",
  "aria-label": "勾对指标"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "bsx-kpi-name" };
const _hoisted_8 = { class: "bsx-kpi-num" };
const _hoisted_9 = { class: "bsx-kpi-hint" };
const _hoisted_10 = { class: "bsx-top-ops" };
const _hoisted_11 = { class: "bsx-body" };
const _hoisted_12 = {
  class: "bsx-col bsx-col--roster",
  "aria-label": "应报名册"
};
const _hoisted_13 = { class: "bsx-col-head" };
const _hoisted_14 = { class: "bsx-head-line" };
const _hoisted_15 = { class: "bsx-col-count" };
const _hoisted_16 = {
  class: "bsx-chips",
  role: "group",
  "aria-label": "名册状态筛选"
};
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "bsx-head-tools" };
const _hoisted_19 = ["disabled"];
const _hoisted_20 = ["title"];
const _hoisted_21 = {
  class: "bsx-col-body",
  tabindex: "0"
};
const _hoisted_22 = {
  key: 0,
  class: "bsx-skeleton"
};
const _hoisted_23 = {
  key: 1,
  class: "bsx-state bsx-state--error"
};
const _hoisted_24 = { class: "bsx-state-sub" };
const _hoisted_25 = {
  key: 2,
  class: "bsx-state"
};
const _hoisted_26 = { class: "bsx-state-sub" };
const _hoisted_27 = {
  key: 3,
  class: "bsx-cards"
};
const _hoisted_28 = ["onKeydown"];
const _hoisted_29 = { class: "bsx-card-pick" };
const _hoisted_30 = ["title"];
const _hoisted_31 = ["checked", "disabled", "onChange"];
const _hoisted_32 = { class: "bsx-card-main" };
const _hoisted_33 = { class: "bsx-card-line" };
const _hoisted_34 = ["title"];
const _hoisted_35 = {
  key: 0,
  class: "bsx-pair",
  title: "与右栏已报名单配对成功"
};
const _hoisted_36 = {
  key: 1,
  class: "bsx-src"
};
const _hoisted_37 = { class: "bsx-card-meta" };
const _hoisted_38 = { class: "bsx-meta-item" };
const _hoisted_39 = { class: "bsx-meta-item" };
const _hoisted_40 = ["title"];
const _hoisted_41 = ["title"];
const _hoisted_42 = { class: "bsx-card-foot" };
const _hoisted_43 = { class: "bsx-time" };
const _hoisted_44 = ["onClick"];
const _hoisted_45 = { class: "bsx-col-foot" };
const _hoisted_46 = {
  class: "bsx-col bsx-col--pair",
  "aria-label": "勾对结果"
};
const _hoisted_47 = { class: "bsx-col-head" };
const _hoisted_48 = { class: "bsx-head-line" };
const _hoisted_49 = { class: "bsx-col-count" };
const _hoisted_50 = {
  class: "bsx-pair-sum",
  "aria-label": "勾对摘要"
};
const _hoisted_51 = { class: "bsx-sum-item" };
const _hoisted_52 = { class: "bsx-sum-item" };
const _hoisted_53 = { class: "bsx-sum-item" };
const _hoisted_54 = { class: "bsx-head-tools" };
const _hoisted_55 = ["disabled"];
const _hoisted_56 = {
  class: "bsx-col-body",
  tabindex: "0"
};
const _hoisted_57 = {
  key: 0,
  class: "bsx-state bsx-state--pair"
};
const _hoisted_58 = {
  key: 1,
  class: "bsx-pairs"
};
const _hoisted_59 = { class: "bsx-pair-head" };
const _hoisted_60 = ["title"];
const _hoisted_61 = { class: "bsx-pair-src" };
const _hoisted_62 = ["onClick"];
const _hoisted_63 = { class: "bsx-pair-ops" };
const _hoisted_64 = {
  key: 0,
  class: "bsx-pair-warn"
};
const _hoisted_65 = { class: "bsx-col-foot bsx-col-foot--pair" };
const _hoisted_66 = {
  class: "bsx-col bsx-col--reported",
  "aria-label": "已报名单"
};
const _hoisted_67 = { class: "bsx-col-head" };
const _hoisted_68 = { class: "bsx-head-line" };
const _hoisted_69 = { class: "bsx-col-count" };
const _hoisted_70 = { class: "bsx-head-tools bsx-head-tools--col" };
const _hoisted_71 = { class: "bsx-chips bsx-chips--inline" };
const _hoisted_72 = ["onClick"];
const _hoisted_73 = {
  class: "bsx-col-body",
  tabindex: "0"
};
const _hoisted_74 = {
  key: 0,
  class: "bsx-skeleton"
};
const _hoisted_75 = {
  key: 1,
  class: "bsx-state bsx-state--error"
};
const _hoisted_76 = { class: "bsx-state-sub" };
const _hoisted_77 = {
  key: 2,
  class: "bsx-state"
};
const _hoisted_78 = {
  key: 3,
  class: "bsx-table"
};
const _hoisted_79 = { class: "bsx-td-name" };
const _hoisted_80 = { class: "bsx-cell-main" };
const _hoisted_81 = ["title"];
const _hoisted_82 = ["title"];
const _hoisted_83 = ["title"];
const _hoisted_84 = ["title"];
const _hoisted_85 = ["title"];
const _hoisted_86 = { class: "bsx-td-op" };
const _hoisted_87 = ["onClick"];
const _hoisted_88 = { class: "bsx-col-foot" };
const _hoisted_89 = { class: "bsx-diff" };
const _hoisted_90 = { class: "bsx-diff-line" };
const _hoisted_91 = { class: "bsx-diff-num bsx-diff-num--un" };
const _hoisted_92 = { class: "bsx-diff-num bsx-diff-num--off" };
const _hoisted_93 = { class: "bsx-diff-num bsx-diff-num--mute" };
const _hoisted_94 = {
  key: 0,
  class: "bsx-diff-ok"
};
const _hoisted_95 = ["disabled"];
const _hoisted_96 = {
  key: 0,
  class: "bsx-diff-panel"
};
const _hoisted_97 = {
  key: 0,
  class: "bsx-skeleton bsx-skeleton--panel"
};
const _hoisted_98 = {
  key: 1,
  class: "bsx-state bsx-state--error bsx-state--inline"
};
const _hoisted_99 = {
  key: 2,
  class: "bsx-state bsx-state--inline"
};
const _hoisted_100 = {
  key: 3,
  class: "bsx-diff-list"
};
const _hoisted_101 = {
  key: 0,
  class: "bsx-tag bsx-tag--pending"
};
const _hoisted_102 = ["title"];
const _hoisted_103 = { class: "bsx-diff-work" };
const _hoisted_104 = ["title"];
const _hoisted_105 = { class: "bsx-diff-time" };
const _hoisted_106 = ["disabled", "onClick"];
const _hoisted_107 = ["onClick"];
const _hoisted_108 = { class: "bsx-modal-body" };
const _hoisted_109 = {
  key: 1,
  class: "bsx-state-sub"
};
const _hoisted_110 = { class: "bsx-confirm-list" };
const _hoisted_111 = { class: "bsx-confirm-name" };
const _hoisted_112 = { class: "bsx-confirm-meta" };
const _hoisted_113 = { class: "bsx-confirm-src" };
const _hoisted_114 = { class: "bsx-confirm-tip" };
const PAGE_SIZE = 10;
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
  dims: 'kaoshi_bs_check_plan_team',
  roster: 'kaoshi_bs_check_roster',
  reported: 'kaoshi_bs_check_reported',
  metrics: 'kaoshi_bs_check_metrics',
  diff: 'kaoshi_bs_check_diff',
  options: 'kaoshi_bs_check_options',
  resubmit: 'kaoshi_bs_check_resubmit'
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
const pad2 = (n) => String(n).padStart(2, '0');
const clockStamp = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
    ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
};

const loadingTeam = ref(false);
const refreshing = ref(false);
const notice = ref('');
const noticeTone = ref('ok');
let noticeTimer = null;
const flash = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'ok';
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.value = ''; }, 5000);
};

const plans = ref([]);
const teams = ref([]);
const planId = ref('');
const teamName = ref('');

const emptyMetrics = () => ({
  plan_title: '', plan_no: '', team_name: '', dept_name: '', signup_end: '', hours_left: 0,
  deadline_state: 'none', roster_cnt: 0, reported_cnt: 0, unreported_cnt: 0, pending_cnt: 0,
  passed_cnt: 0, rejected_cnt: 0, canceled_cnt: 0, account_cnt: 0, offroster_cnt: 0,
  diff_cnt: 0, cover_rate: 0
});
const metrics = ref(emptyMetrics());

const rosterAll = ref([]);
const rosterState = ref('loading');
const rosterError = ref('');
const stateFilter = ref('all');
const keyword = ref('');
const leftPage = ref(1);

const reportedAll = ref([]);
const reportedState = ref('loading');
const reportedError = ref('');
const repKeyword = ref('');
const rosterFilter = ref('all');
const rightPage = ref(1);

const diffAll = ref([]);
const diffState = ref('loading');
const diffOpen = ref(false);
const suspended = ref({});

const picks = ref([]);
const pairKeyword = ref('');
const submitting = ref(false);
const detailOpen = ref(false);
const detailId = ref('');
const confirmOpen = ref(false);
const locatedKey = ref('');
let locatedTimer = null;

const options = ref({ work: [], state: [], session: [] });
const seq = { metrics: 0, roster: 0, reported: 0, diff: 0 };

const formPath = computed(() => '/app/' + appId + '/dynamic/' + TABLE + '/form');
const planLabelOf = (p) => {
  if (!p) return ''
  if (p.plan_label) return p.plan_label
  const title = p.plan_title || p.title || '未命名计划';
  return title + '（' + (p.plan_no || '无编号') + ' · 截止 ' + (p.signup_end || '—') + '）'
};
const currentPlan = computed(() => plans.value.find((p) => String(p.plan_id) === String(planId.value)) || null);
const currentPlanLabel = computed(() => {
  const p = currentPlan.value;
  return p ? (p.plan_title || '') + '（' + (p.plan_no || '无编号') + '）' : '未选计划'
});
const currentDeptId = computed(() => {
  const t = teams.value.find((x) => x.team_name === teamName.value);
  return t ? t.dept_id : ''
});
const deadlineText = computed(() => {
  const st = metrics.value.deadline_state;
  if (st === 'closed') return '报名已截止 · 截止后可补报'
  if (st === 'soon') return '报名 ' + metrics.value.hours_left + ' 小时后截止'
  if (st === 'open') return '报名进行中 · 截止 ' + (metrics.value.signup_end || '—')
  return '报名时间窗未设置'
});
const subText = computed(() => {
  const m = metrics.value;
  return (m.plan_title || '未选计划') + ' · ' + (m.team_name || teamName.value || '未选班组') +
    ' · ' + (m.dept_name || '—') + ' · ' + deadlineText.value
});

const kpis = computed(() => {
  const m = metrics.value;
  return [
    { key: 'roster', label: '应报', value: n0(m.roster_cnt), hint: '名册人口', tone: 'info', on: false },
    { key: 'reported', label: '已报', value: n0(m.reported_cnt), hint: '覆盖 ' + n0(m.cover_rate) + '%', tone: 'ok', on: false },
    { key: 'unreported', label: '未报', value: n0(m.unreported_cnt), hint: '驳回/取消/无行', tone: 'danger', on: stateFilter.value === 'todo' },
    { key: 'diff', label: '差异', value: n0(m.diff_cnt), hint: '未报 ' + n0(m.unreported_cnt) + ' · 未在册 ' + n0(m.offroster_cnt), tone: 'warn', on: diffOpen.value }
  ]
});

const chips = computed(() => {
  const all = rosterAll.value;
  const cnt = (fn) => all.filter(fn).length;
  return [
    { key: 'all', label: '全部', cnt: all.length },
    { key: 'todo', label: '待报', cnt: cnt((r) => r.card_state === 'rejected' || r.card_state === 'canceled' || r.card_state === 'unreported') },
    { key: 'pending', label: '待审', cnt: cnt((r) => r.card_state === 'pending') },
    { key: 'passed', label: '已通过', cnt: cnt((r) => r.card_state === 'passed') }
  ]
});

const rosterFilters = computed(() => {
  const all = reportedAll.value;
  return [
    { key: 'all', label: '全部', cnt: all.length },
    { key: 'in', label: '在册', cnt: all.filter((r) => r.roster_state === 'in').length },
    { key: 'off', label: '未在册', cnt: all.filter((r) => r.roster_state === 'off').length }
  ]
});

const leftFiltered = computed(() => {
  const kw = (keyword.value || '').trim().toLowerCase();
  return rosterAll.value.filter((r) => {
    if (stateFilter.value === 'todo') {
      if (!(r.card_state === 'rejected' || r.card_state === 'canceled' || r.card_state === 'unreported')) return false
    } else if (stateFilter.value !== 'all' && r.card_state !== stateFilter.value) {
      return false
    }
    if (!kw) return true
    return String(r.person_name || '').toLowerCase().includes(kw) || String(r.apply_no || '').toLowerCase().includes(kw)
  })
});
const leftTotal = computed(() => leftFiltered.value.length);
const leftPageSafe = computed(() => Math.min(leftPage.value, Math.max(1, Math.ceil(leftTotal.value / PAGE_SIZE))));
const leftPaged = computed(() => {
  const p = leftPageSafe.value;
  return leftFiltered.value.slice((p - 1) * PAGE_SIZE, p * PAGE_SIZE)
});
const leftEmptyTitle = computed(() => {
  if (!rosterAll.value.length) return '本计划本班组还没有名册人口'
  if (stateFilter.value === 'todo') return '本轮没有待报人员'
  return '没有命中的人'
});
const leftEmptySub = computed(() => {
  if (!rosterAll.value.length) return '该班组在本计划既无报送行，也没有未建行的在岗账号'
  if (stateFilter.value === 'todo') return '待报＝已驳回＋已取消＋在岗未建行，全部为 0 说明本轮已报齐'
  return '换个关键词或切回「全部」再试'
});

const rightFiltered = computed(() => {
  const kw = (repKeyword.value || '').trim().toLowerCase();
  return reportedAll.value.filter((r) => {
    if (rosterFilter.value !== 'all' && r.roster_state !== rosterFilter.value) return false
    if (!kw) return true
    return String(r.person_name || '').toLowerCase().includes(kw) || String(r.apply_no || '').toLowerCase().includes(kw)
  })
});
const rightTotal = computed(() => rightFiltered.value.length);
const rightPageSafe = computed(() => Math.min(rightPage.value, Math.max(1, Math.ceil(rightTotal.value / PAGE_SIZE))));
const rightPaged = computed(() => {
  const p = rightPageSafe.value;
  return rightFiltered.value.slice((p - 1) * PAGE_SIZE, p * PAGE_SIZE)
});

const pickMap = computed(() => {
  const map = {};
  picks.value.forEach((r) => { map[r.person_key] = true; });
  return map
});
const isPicked = (card) => !!pickMap.value[card.person_key];
const selectable = (card) => card.report_state !== 'reported';

const todoOnPage = computed(() => leftPaged.value.filter((c) => selectable(c)));
const crossPageTip = computed(() => {
  const onPage = {};
  leftPaged.value.forEach((c) => { onPage[c.person_key] = true; });
  const off = picks.value.filter((r) => !onPage[r.person_key]).length;
  return off ? '另有 ' + off + ' 人已勾选不在当前筛选' : ''
});
const pairRows = computed(() => {
  const kw = (pairKeyword.value || '').trim().toLowerCase();
  if (!kw) return picks.value
  return picks.value.filter((r) => String(r.person_name || '').toLowerCase().includes(kw))
});
const blockedRows = computed(() => picks.value.filter((r) => !r.workTypeId || !r.sessionId || !sessionInPool(r.sessionId)));
const readyCount = computed(() => picks.value.length - blockedRows.value.length);
const canSubmit = computed(() => picks.value.length > 0 && blockedRows.value.length === 0 && !submitting.value);
const gateHint = computed(() => {
  if (submitting.value) return '正在提交…'
  if (!picks.value.length) return '勾选左栏待报人员后可提交'
  if (blockedRows.value.length) return '有 ' + blockedRows.value.length + ' 行工种或场次待补齐（场次须在本计划内）'
  return '已可提交 ' + picks.value.length + ' 人'
});
const gateTone = computed(() => {
  if (submitting.value) return 'info'
  if (!picks.value.length) return 'mute'
  if (blockedRows.value.length) return 'warn'
  return 'ok'
});

const diffSorted = computed(() => diffAll.value.slice().sort((a, b) => {
  const oa = n0(a.order_no);
  const ob = n0(b.order_no);
  if (oa !== ob) return oa - ob
  return String(a.person_key).localeCompare(String(b.person_key))
}));
const isSuspended = (d) => !!suspended.value[d.diff_key];
const isPickedDiff = (d) => !!pickMap.value[d.person_key];
const diffCounts = computed(() => {
  let un = 0;
  let off = 0;
  let sus = 0;
  diffAll.value.forEach((d) => {
    if (isSuspended(d)) { sus += 1; return }
    if (d.diff_type === 'offroster') off += 1;
    else un += 1;
  });
  return { unreported: un, offroster: off, suspended: sus }
});

const setState = (key) => { stateFilter.value = key; leftPage.value = 1; };
const clearFilter = () => { stateFilter.value = 'all'; keyword.value = ''; leftPage.value = 1; };
const onKeyword = () => { leftPage.value = 1; };
const onLeftPage = (p) => { leftPage.value = p; };
const onRightPage = (p) => { rightPage.value = p; };
const onRepKeyword = () => { rightPage.value = 1; };
const setRosterFilter = (key) => { rosterFilter.value = key; rightPage.value = 1; };

const onKpi = (key) => {
  if (key === 'unreported') {
    setState(stateFilter.value === 'todo' ? 'all' : 'todo');
    return
  }
  if (key === 'diff') {
    diffOpen.value = !diffOpen.value;
    return
  }
  if (key === 'reported') {
    setState('passed');
    return
  }
  setState('all');
};

const togglePick = (card) => {
  if (!selectable(card)) {
    ElMessage.info('该人员已报（' + card.card_state_name + '），无需再报');
    return
  }
  const hit = picks.value.findIndex((r) => r.person_key === card.person_key);
  if (hit >= 0) {
    picks.value.splice(hit, 1);
    return
  }
  picks.value.push({
    person_key: card.person_key,
    row_id: card.row_id || '',
    user_id: card.user_id || '',
    person_name: card.person_name,
    apply_no: card.apply_no || '',
    card_source: card.card_source || 'row',
    workTypeId: card.work_type_id ? String(card.work_type_id) : '',
    sessionId: card.session_id ? String(card.session_id) : '',
    session_id: card.session_id ? String(card.session_id) : ''
  });
};

const checkAllTodo = () => {
  todoOnPage.value.forEach((card) => {
    if (!isPicked(card)) togglePick(card);
  });
};
const removePick = (row) => {
  const i = picks.value.findIndex((r) => r.person_key === row.person_key);
  if (i >= 0) picks.value.splice(i, 1);
};
const clearPicks = () => { picks.value = []; };
const onPickWork = () => {};
const onPickSession = () => {};
const sessionInPool = (id) => options.value.session.some((s) => String(s.id) === String(id));
const workNameOf = (id) => {
  const hit = options.value.work.find((w) => String(w.id) === String(id));
  return hit ? hit.name : '未选工种'
};
const sessionNameOf = (id) => {
  const hit = options.value.session.find((s) => String(s.id) === String(id));
  return hit ? hit.name : (id ? '非本计划场次' : '未选场次')
};
const stateId = (name) => {
  const hit = options.value.state.find((s) => s.name === name);
  return hit ? String(hit.id) : ''
};

const openDetail = (row) => {
  if (!row.row_id) {
    ElMessage.info('该人员还没有报送行，提交后才有报名详情');
    return
  }
  detailId.value = String(row.row_id);
  detailOpen.value = true;
};
const toggleDiff = () => {
  diffOpen.value = !diffOpen.value;
  if (diffOpen.value && diffState.value !== 'ok') loadDiff();
};
const suspendDiff = (d) => {
  const next = Object.assign({}, suspended.value);
  if (next[d.diff_key]) delete next[d.diff_key];
  else next[d.diff_key] = true;
  suspended.value = next;
};
const locate = (key) => {
  locatedKey.value = key;
  if (locatedTimer) clearTimeout(locatedTimer);
  locatedTimer = setTimeout(() => { locatedKey.value = ''; }, 2000);
};
const locateDiff = (d) => {
  diffOpen.value = false;
  if (d.diff_type === 'offroster') {
    rosterFilter.value = 'all';
    repKeyword.value = '';
    const idx = rightFiltered.value.findIndex((r) => r.person_key === d.person_key);
    if (idx >= 0) rightPage.value = Math.floor(idx / PAGE_SIZE) + 1;
    locate(d.person_key);
    return
  }
  stateFilter.value = 'all';
  keyword.value = '';
  const idx = leftFiltered.value.findIndex((r) => r.person_key === d.person_key);
  if (idx >= 0) leftPage.value = Math.floor(idx / PAGE_SIZE) + 1;
  locate(d.person_key);
};

const loadOptions = async () => {
  if (!planId.value) return
  try {
    const res = await callService(SERVICE.options, { planId: String(planId.value) });
    const rows = rowsOf(res);
    options.value = {
      work: rows.filter((r) => r.row_type === 'work'),
      state: rows.filter((r) => r.row_type === 'state'),
      session: rows.filter((r) => r.row_type === 'session')
    };
  } catch (e) {
    options.value = { work: [], state: [], session: [] };
    flash('候选池加载失败：' + msgOf(e), 'err');
  }
};

const loadDims = async () => {
  loadingTeam.value = true;
  try {
    const res = await callService(SERVICE.dims, { teamName: teamName.value || '' });
    const rows = rowsOf(res);
    const teamRows = rows.filter((r) => r.row_type === 'team');
    const planRows = rows.filter((r) => r.row_type === 'plan');
    teams.value = teamRows;
    plans.value = planRows;
    return { teamRows, planRows }
  } catch (e) {
    teams.value = [];
    plans.value = [];
    flash('计划与班组加载失败：' + msgOf(e), 'err');
    return { teamRows: [], planRows: [] }
  } finally {
    loadingTeam.value = false;
  }
};

const planScore = (p) => {
  const rows = n0(p.team_row_cnt);
  const un = n0(p.team_unreport_total);
  const time = p.signup_end ? Date.parse(String(p.signup_end).replace(/-/g, '/')) : 0;
  return [rows > 0 ? 1 : 0, rows, un, time || 0]
};
const betterPlan = (a, b) => {
  const sa = planScore(a);
  const sb = planScore(b);
  for (let i = 0; i < sa.length; i += 1) {
    if (sa[i] !== sb[i]) return sa[i] > sb[i]
  }
  return false
};
const chooseDefaults = async (preferTeam) => {
  const first = await loadDims();
  if (!first.teamRows.length) return
  let team = preferTeam || teamName.value;
  if (!team || !first.teamRows.some((t) => t.team_name === team)) {
    team = first.teamRows.slice().sort((a, b) => n0(b.row_cnt) - n0(a.row_cnt))[0].team_name;
  }
  teamName.value = team;
  const second = await loadDims();
  const list = second.planRows.slice();
  if (!list.length) return
  let best = list[0];
  list.forEach((p) => { if (betterPlan(p, best)) best = p; });
  planId.value = String(best.plan_id);
};

const loadMetrics = async () => {
  const my = ++seq.metrics;
  try {
    const res = await callService(SERVICE.metrics, { planId: String(planId.value), teamName: teamName.value });
    if (my !== seq.metrics) return
    const row = firstOf(res);
    if (row) metrics.value = Object.assign(emptyMetrics(), row);
  } catch (e) {
    if (my === seq.metrics) flash('指标加载失败：' + msgOf(e), 'err');
  }
};

const loadRoster = async () => {
  if (!planId.value || !teamName.value) return
  const my = ++seq.roster;
  rosterState.value = 'loading';
  rosterError.value = '';
  try {
    const res = await callService(SERVICE.roster, { planId: String(planId.value), teamName: teamName.value });
    if (my !== seq.roster) return
    rosterAll.value = rowsOf(res);
    rosterState.value = rosterAll.value.length ? 'ok' : 'empty';
  } catch (e) {
    if (my !== seq.roster) return
    rosterError.value = msgOf(e);
    rosterState.value = 'error';
  }
};

const loadReported = async () => {
  if (!planId.value || !teamName.value) return
  const my = ++seq.reported;
  reportedState.value = 'loading';
  reportedError.value = '';
  try {
    const res = await callService(SERVICE.reported, { planId: String(planId.value), teamName: teamName.value });
    if (my !== seq.reported) return
    reportedAll.value = rowsOf(res);
    reportedState.value = reportedAll.value.length ? 'ok' : 'empty';
    rightPage.value = 1;
  } catch (e) {
    if (my !== seq.reported) return
    reportedError.value = msgOf(e);
    reportedState.value = 'error';
  }
};

const loadDiff = async () => {
  if (!planId.value || !teamName.value) return
  const my = ++seq.diff;
  diffState.value = 'loading';
  try {
    const res = await callService(SERVICE.diff, { planId: String(planId.value), teamName: teamName.value });
    if (my !== seq.diff) return
    diffAll.value = rowsOf(res);
    diffState.value = 'ok';
  } catch (e) {
    if (my !== seq.diff) return
    diffState.value = 'error';
  }
};

const reloadAll = async (withDims) => {
  if (!planId.value || !teamName.value) return
  await Promise.all([loadOptions(), loadMetrics(), loadRoster(), loadReported(), loadDiff()]);
};

const reload = async (manual) => {
  refreshing.value = true;
  try {
    await reloadAll(false);
    if (manual) flash('已刷新：名册、已报名单、勾对指标与差异', 'ok');
  } finally {
    refreshing.value = false;
  }
};

const beginRound = () => {
  metrics.value = emptyMetrics();
  rosterAll.value = [];
  rosterState.value = 'loading';
  reportedAll.value = [];
  reportedState.value = 'loading';
  diffAll.value = [];
  diffState.value = 'loading';
};

const resetRound = () => {
  picks.value = [];
  pairKeyword.value = '';
  diffOpen.value = false;
  suspended.value = {};
  setState('all');
  rosterFilter.value = 'all';
  keyword.value = '';
  repKeyword.value = '';
  leftPage.value = 1;
  rightPage.value = 1;
};

const onPlanChange = async () => {
  resetRound();
  beginRound();
  await reloadAll();
};
const onTeamChange = async () => {
  resetRound();
  beginRound();
  await chooseDefaults(teamName.value);
  beginRound();
  await reloadAll();
};

const makeApplyNo = (row, teamIdx) => {
  const planNo = String((currentPlan.value && currentPlan.value.plan_no) || 'PLAN');
  const tail = planNo.replace(/[^A-Za-z0-9]/g, '').slice(-6) || 'PLAN';
  const uid = String(row.user_id || '0').replace(/[^0-9]/g, '') || '0';
  const no = 'BS' + tail + 'T' + teamIdx + 'U' + uid;
  return no.slice(0, 30)
};

const findRowIdByApplyNo = async (applyNo) => {
  const hit = rosterAll.value.find((r) => String(r.apply_no || '') === String(applyNo));
  if (hit && hit.row_id) return String(hit.row_id)
  try {
    const res = await callService(SERVICE.roster, { planId: String(planId.value), teamName: teamName.value, keyword: applyNo });
    const rows = rowsOf(res);
    const found = rows.find((r) => String(r.apply_no || '') === String(applyNo) && r.row_id);
    return found ? String(found.row_id) : ''
  } catch (e) {
    return ''
  }
};

const bindSession = async (rowId, sessionId) => {
  try {
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: TABLE,
        mainId: String(rowId),
        fieldName: 'session_id',
        relateTable: 'lc_kaoshi_changci_safe_exam',
        relateIds: [String(sessionId)]
      }
    });
    return true
  } catch (e) {
    return false
  }
};

const askSubmit = () => {
  if (!canSubmit.value) {
    ElMessage.warning(gateHint.value);
    return
  }
  confirmOpen.value = true;
};

const doSubmit = async () => {
  if (submitting.value) return
  confirmOpen.value = false;
  submitting.value = true;
  const rows = picks.value.slice();
  const teamIdx = Math.max(1, teams.value.findIndex((t) => t.team_name === teamName.value) + 1);
  let ok = 0;
  let skip = 0;
  const fails = [];
  try {
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      try {
        if (row.row_id) {
          const res = await callService(SERVICE.resubmit, { pRowId: String(row.row_id), pWorkTypeId: String(row.workTypeId) });
          const affected = affectedOf(res);
          if (affected > 0) {
            if (row.sessionId && String(row.sessionId) !== String(row.session_id || '')) {
              await bindSession(row.row_id, row.sessionId);
            }
            ok += 1;
          } else {
            skip += 1;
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
                summary: '名单勾对报送 · ' + currentPlanLabel.value,
                category_id: String(row.workTypeId),
                user_id: String(row.user_id || ''),
                dept_id: String(currentDeptId.value || '') || null,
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
            if (payloadOf(created)) ok += 1;
            else skip += 1;
          }
        }
      } catch (e) {
        fails.push(row.person_name + '：' + msgOf(e));
      }
    }
    picks.value = [];
    await reloadAll(false);
    if (ok || skip) {
      flash('已报送 ' + ok + ' 人 · 跳过 ' + skip + ' 人' + (skip ? '（报名编号已存在，幂等跳过）' : ''), ok ? 'ok' : 'warn');
    }
    if (fails.length) flash('报送失败 ' + fails.length + ' 人：' + fails.slice(0, 2).join('；'), 'err');
  } finally {
    submitting.value = false;
  }
};

onMounted(async () => {
  await chooseDefaults('');
  await reloadAll();
});

onBeforeUnmount(() => {
  if (noticeTimer) clearTimeout(noticeTimer);
  if (locatedTimer) clearTimeout(locatedTimer);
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
        _cache[15] || (_cache[15] = createElementVNode("h2", { class: "bsx-top-title" }, "报名名单报送页", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(subText.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (kpi) => {
          return (openBlock(), createElementBlock("button", {
            key: 'kpi-' + kpi.key,
            class: normalizeClass(["bsx-kpi", ['bsx-kpi--' + kpi.tone, { 'is-on': kpi.on }]]),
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
          class: "bsx-pick bsx-pick--plan",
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
                label: planLabelOf(p),
                value: String(p.plan_id)
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_select, {
          modelValue: teamName.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((teamName).value = $event)),
          class: "bsx-pick bsx-pick--team",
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
          class: "bsx-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[2] || (_cache[2] = $event => (reload(true)))
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["bsx-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          createElementVNode("div", _hoisted_14, [
            _cache[17] || (_cache[17] = createElementVNode("h3", { class: "bsx-col-title" }, "应报名册", -1)),
            createElementVNode("span", _hoisted_15, toDisplayString(leftTotal.value) + " 条 · 应报 " + toDisplayString(metrics.value.roster_cnt), 1)
          ]),
          createElementVNode("div", _hoisted_16, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: 'chip-' + chip.key,
                class: normalizeClass(["bsx-chip", ['bsx-chip--' + chip.key, { 'is-on': stateFilter.value === chip.key }]]),
                onClick: $event => (setState(chip.key))
              }, [
                createTextVNode(toDisplayString(chip.label), 1),
                createElementVNode("b", null, toDisplayString(chip.cnt), 1)
              ], 10, _hoisted_17))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_18, [
            createVNode(_component_el_input, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
              class: "bsx-search",
              size: "small",
              placeholder: "搜姓名 / 报名编号",
              clearable: "",
              onInput: onKeyword,
              onClear: onKeyword
            }, null, 8, ["modelValue"]),
            createElementVNode("button", {
              class: "bsx-link bsx-link--strong",
              disabled: !todoOnPage.value.length,
              onClick: checkAllTodo
            }, " 全选待报" + toDisplayString(todoOnPage.value.length ? '（' + todoOnPage.value.length + '）' : ''), 9, _hoisted_19)
          ]),
          (crossPageTip.value)
            ? (openBlock(), createElementBlock("p", {
                key: 0,
                class: "bsx-cross",
                title: crossPageTip.value
              }, toDisplayString(crossPageTip.value), 9, _hoisted_20))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_21, [
          (rosterState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
                  return createElementVNode("span", {
                    key: 'sk-' + i,
                    class: "bsx-skeleton-row"
                  })
                }), 64))
              ]))
            : (rosterState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  _cache[18] || (_cache[18] = createElementVNode("span", { class: "bsx-state-icon" }, "!", -1)),
                  _cache[19] || (_cache[19] = createElementVNode("p", null, "名册加载失败", -1)),
                  createElementVNode("span", _hoisted_24, toDisplayString(rosterError.value), 1),
                  createElementVNode("button", {
                    class: "bsx-link",
                    onClick: _cache[4] || (_cache[4] = $event => (loadRoster()))
                  }, "重试")
                ]))
              : (rosterState.value === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_25, [
                    _cache[20] || (_cache[20] = createElementVNode("span", { class: "bsx-state-icon" }, "∅", -1)),
                    createElementVNode("p", null, toDisplayString(leftEmptyTitle.value), 1),
                    createElementVNode("span", _hoisted_26, toDisplayString(leftEmptySub.value), 1),
                    (keyword.value || stateFilter.value !== 'all')
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "bsx-link",
                          onClick: clearFilter
                        }, "清除筛选"))
                      : (openBlock(), createElementBlock("button", {
                          key: 1,
                          class: "bsx-link",
                          onClick: _cache[5] || (_cache[5] = $event => (reload(true)))
                        }, "重新取数"))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(leftPaged.value, (card) => {
                      return (openBlock(), createElementBlock("article", {
                        key: card.person_key,
                        class: normalizeClass(["bsx-card", [
                'bsx-card--' + card.card_state,
                {
                  'is-on': card.user_id && isPicked(card),
                  'is-locked': !selectable(card),
                  'is-located': locatedKey.value === card.person_key
                }
              ]]),
                        tabindex: "0",
                        onKeydown: [
                          withKeys(withModifiers($event => (togglePick(card)), ["prevent"]), ["space"]),
                          withKeys(withModifiers($event => (openDetail(card)), ["prevent"]), ["enter"])
                        ]
                      }, [
                        createElementVNode("div", _hoisted_29, [
                          createElementVNode("label", {
                            class: "bsx-check",
                            title: selectable(card) ? '勾选后在中栏生成待报送行' : '已报（' + card.card_state_name + '），无需再报'
                          }, [
                            createElementVNode("input", {
                              type: "checkbox",
                              class: "bsx-check-input",
                              checked: card.user_id ? isPicked(card) : false,
                              disabled: !selectable(card),
                              onChange: $event => (togglePick(card))
                            }, null, 40, _hoisted_31),
                            _cache[21] || (_cache[21] = createElementVNode("span", { class: "bsx-check-box" }, null, -1))
                          ], 8, _hoisted_30)
                        ]),
                        createElementVNode("div", _hoisted_32, [
                          createElementVNode("div", _hoisted_33, [
                            createElementVNode("span", {
                              class: "bsx-card-name",
                              title: card.person_name
                            }, toDisplayString(card.person_name), 9, _hoisted_34),
                            createElementVNode("span", {
                              class: normalizeClass(["bsx-tag", 'bsx-tag--' + card.card_state])
                            }, toDisplayString(card.card_state_name), 3),
                            (card.card_state === 'passed')
                              ? (openBlock(), createElementBlock("span", _hoisted_35, "已配对"))
                              : createCommentVNode("", true),
                            (card.card_source === 'account')
                              ? (openBlock(), createElementBlock("span", _hoisted_36, "在岗未建行"))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("div", _hoisted_37, [
                            createElementVNode("span", _hoisted_38, toDisplayString(card.work_type_name), 1),
                            createElementVNode("span", _hoisted_39, toDisplayString(card.apply_no || '无报名编号'), 1),
                            createElementVNode("span", {
                              class: "bsx-meta-item",
                              title: card.session_name
                            }, toDisplayString(card.session_name || '未选场次'), 9, _hoisted_40)
                          ]),
                          (card.reject_reason)
                            ? (openBlock(), createElementBlock("p", {
                                key: 0,
                                class: "bsx-card-reason",
                                title: card.reject_reason
                              }, toDisplayString(card.reject_reason), 9, _hoisted_41))
                            : createCommentVNode("", true),
                          createElementVNode("div", _hoisted_42, [
                            createElementVNode("span", _hoisted_43, toDisplayString(card.submit_time || '未提交'), 1),
                            createElementVNode("button", {
                              class: "bsx-link bsx-link--mini",
                              onClick: $event => (openDetail(card))
                            }, "详情", 8, _hoisted_44)
                          ])
                        ])
                      ], 42, _hoisted_28))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_45, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            total: leftTotal.value,
            "page-size": PAGE_SIZE,
            "current-page": leftPageSafe.value,
            onCurrentChange: onLeftPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_46, [
        createElementVNode("div", _hoisted_47, [
          createElementVNode("div", _hoisted_48, [
            _cache[22] || (_cache[22] = createElementVNode("h3", { class: "bsx-col-title" }, "勾对结果", -1)),
            createElementVNode("span", _hoisted_49, "勾选 " + toDisplayString(picks.value.length) + " 行", 1)
          ]),
          createElementVNode("div", _hoisted_50, [
            createElementVNode("span", _hoisted_51, [
              _cache[23] || (_cache[23] = createElementVNode("i", { class: "bsx-dot bsx-dot--pick" }, null, -1)),
              _cache[24] || (_cache[24] = createTextVNode("已勾选 ", -1)),
              createElementVNode("b", null, toDisplayString(picks.value.length), 1)
            ]),
            createElementVNode("span", _hoisted_52, [
              _cache[25] || (_cache[25] = createElementVNode("i", { class: "bsx-dot bsx-dot--ok" }, null, -1)),
              _cache[26] || (_cache[26] = createTextVNode("可提交 ", -1)),
              createElementVNode("b", null, toDisplayString(readyCount.value), 1)
            ]),
            createElementVNode("span", _hoisted_53, [
              _cache[27] || (_cache[27] = createElementVNode("i", { class: "bsx-dot bsx-dot--warn" }, null, -1)),
              _cache[28] || (_cache[28] = createTextVNode("拦截 ", -1)),
              createElementVNode("b", null, toDisplayString(blockedRows.value.length), 1)
            ])
          ]),
          createElementVNode("div", _hoisted_54, [
            createVNode(_component_el_input, {
              modelValue: pairKeyword.value,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((pairKeyword).value = $event)),
              class: "bsx-search",
              size: "small",
              placeholder: "搜已勾选人员",
              clearable: ""
            }, null, 8, ["modelValue"]),
            createElementVNode("button", {
              class: "bsx-link",
              disabled: !picks.value.length,
              onClick: clearPicks
            }, "清空勾选", 8, _hoisted_55)
          ])
        ]),
        createElementVNode("div", _hoisted_56, [
          (!picks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_57, [
                _cache[29] || (_cache[29] = createElementVNode("span", { class: "bsx-state-icon" }, "⇄", -1)),
                _cache[30] || (_cache[30] = createElementVNode("p", null, "还没有勾选待报人员", -1)),
                _cache[31] || (_cache[31] = createElementVNode("span", { class: "bsx-state-sub" }, "勾选左栏「待报」人员，这里会即时生成待报送行并默认带出工种与场次", -1)),
                createElementVNode("button", {
                  class: "bsx-link",
                  onClick: _cache[7] || (_cache[7] = $event => (setState('todo')))
                }, "只看待报")
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_58, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pairRows.value, (row) => {
                  return (openBlock(), createElementBlock("article", {
                    key: 'pair-' + row.person_key,
                    class: normalizeClass(["bsx-pair-row", { 'is-blocked': !row.workTypeId || !row.sessionId }])
                  }, [
                    createElementVNode("div", _hoisted_59, [
                      createElementVNode("span", {
                        class: "bsx-pair-key",
                        title: row.person_name
                      }, toDisplayString(row.person_name), 9, _hoisted_60),
                      createElementVNode("span", _hoisted_61, toDisplayString(row.card_source === 'account' ? '在岗未建行' : '已有报送行'), 1),
                      createElementVNode("button", {
                        class: "bsx-link bsx-link--mini",
                        onClick: $event => (removePick(row))
                      }, "移除", 8, _hoisted_62)
                    ]),
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_select, {
                        modelValue: row.workTypeId,
                        "onUpdate:modelValue": $event => ((row.workTypeId) = $event),
                        class: "bsx-mini bsx-mini--work",
                        size: "small",
                        placeholder: "选工种",
                        disabled: submitting.value,
                        onChange: $event => (onPickWork())
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(options.value.work, (w) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 'w-' + w.id,
                              label: w.name,
                              value: String(w.id)
                            }, null, 8, ["label", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"]),
                      createVNode(_component_el_select, {
                        modelValue: row.sessionId,
                        "onUpdate:modelValue": $event => ((row.sessionId) = $event),
                        class: "bsx-mini bsx-mini--sess",
                        size: "small",
                        placeholder: "选场次",
                        disabled: submitting.value,
                        onChange: $event => (onPickSession())
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(options.value.session, (s) => {
                            return (openBlock(), createBlock(_component_el_option, {
                              key: 's-' + s.id,
                              label: s.name + '（余 ' + s.left_cnt + '）',
                              value: String(s.id)
                            }, null, 8, ["label", "value"]))
                          }), 128)),
                          (row.sessionId && !sessionInPool(row.sessionId))
                            ? (openBlock(), createBlock(_component_el_option, {
                                key: 's-non',
                                label: '（非本计划场次）',
                                value: String(row.sessionId)
                              }, null, 8, ["value"]))
                            : createCommentVNode("", true)
                        ]),
                        _: 2
                      }, 1032, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])
                    ]),
                    (!row.workTypeId || !row.sessionId || !sessionInPool(row.sessionId))
                      ? (openBlock(), createElementBlock("p", _hoisted_64, toDisplayString(!row.workTypeId ? '未选工种' : '') + toDisplayString(!row.workTypeId && (!row.sessionId || !sessionInPool(row.sessionId)) ? ' · ' : '') + toDisplayString(!row.sessionId ? '未选场次' : (!sessionInPool(row.sessionId) ? '场次不在本计划，需重选' : '')), 1))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128))
              ]))
        ]),
        createElementVNode("div", _hoisted_65, [
          createElementVNode("span", {
            class: normalizeClass(["bsx-gate", 'is-' + gateTone.value])
          }, toDisplayString(gateHint.value), 3),
          createVNode(_component_el_button, {
            class: "bsx-submit",
            type: "primary",
            size: "small",
            loading: submitting.value,
            disabled: !canSubmit.value,
            onClick: askSubmit
          }, {
            default: withCtx(() => [
              createTextVNode(" 提交报送" + toDisplayString(picks.value.length ? '（' + picks.value.length + '）' : ''), 1)
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_66, [
        createElementVNode("div", _hoisted_67, [
          createElementVNode("div", _hoisted_68, [
            _cache[32] || (_cache[32] = createElementVNode("h3", { class: "bsx-col-title" }, "已报名单", -1)),
            createElementVNode("span", _hoisted_69, toDisplayString(rightTotal.value) + " 条 · 已报 " + toDisplayString(metrics.value.reported_cnt), 1)
          ]),
          createElementVNode("div", _hoisted_70, [
            createVNode(_component_el_input, {
              modelValue: repKeyword.value,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((repKeyword).value = $event)),
              class: "bsx-search",
              size: "small",
              placeholder: "搜姓名 / 报名编号",
              clearable: "",
              onInput: onRepKeyword,
              onClear: onRepKeyword
            }, null, 8, ["modelValue"]),
            createElementVNode("div", _hoisted_71, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(rosterFilters.value, (rf) => {
                return (openBlock(), createElementBlock("button", {
                  key: 'rf-' + rf.key,
                  class: normalizeClass(["bsx-chip bsx-chip--mini", { 'is-on': rosterFilter.value === rf.key }]),
                  onClick: $event => (setRosterFilter(rf.key))
                }, [
                  createTextVNode(toDisplayString(rf.label), 1),
                  createElementVNode("b", null, toDisplayString(rf.cnt), 1)
                ], 10, _hoisted_72))
              }), 128))
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_73, [
          (reportedState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_74, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
                  return createElementVNode("span", {
                    key: 'rsk-' + i,
                    class: "bsx-skeleton-row"
                  })
                }), 64))
              ]))
            : (reportedState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_75, [
                  _cache[33] || (_cache[33] = createElementVNode("span", { class: "bsx-state-icon" }, "!", -1)),
                  _cache[34] || (_cache[34] = createElementVNode("p", null, "已报名单加载失败", -1)),
                  createElementVNode("span", _hoisted_76, toDisplayString(reportedError.value), 1),
                  createElementVNode("button", {
                    class: "bsx-link",
                    onClick: _cache[9] || (_cache[9] = $event => (loadReported()))
                  }, "重试")
                ]))
              : (!rightTotal.value)
                ? (openBlock(), createElementBlock("div", _hoisted_77, [
                    _cache[35] || (_cache[35] = createElementVNode("span", { class: "bsx-state-icon" }, "∅", -1)),
                    _cache[36] || (_cache[36] = createElementVNode("p", null, "本计划本班组还没有已报人员", -1)),
                    _cache[37] || (_cache[37] = createElementVNode("span", { class: "bsx-state-sub" }, "勾选左栏待报人员并提交后，这里会出现已报名单", -1)),
                    createElementVNode("button", {
                      class: "bsx-link",
                      onClick: _cache[10] || (_cache[10] = $event => (setState('todo')))
                    }, "去看待报人员")
                  ]))
                : (openBlock(), createElementBlock("table", _hoisted_78, [
                    _cache[38] || (_cache[38] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "bsx-th-name" }, "姓名 / 提交时间"),
                        createElementVNode("th", { class: "bsx-th-work" }, "工种"),
                        createElementVNode("th", { class: "bsx-th-state" }, "状态"),
                        createElementVNode("th", { class: "bsx-th-sess" }, "场次"),
                        createElementVNode("th", { class: "bsx-th-op" }, "操作")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(rightPaged.value, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: 'rep-' + row.person_key,
                          class: normalizeClass({ 'is-off': row.roster_state === 'off', 'is-located': locatedKey.value === row.person_key })
                        }, [
                          createElementVNode("td", _hoisted_79, [
                            createElementVNode("div", _hoisted_80, [
                              createElementVNode("span", {
                                class: "bsx-cell-text",
                                title: row.person_name
                              }, toDisplayString(row.person_name), 9, _hoisted_81),
                              (row.roster_state === 'off')
                                ? (openBlock(), createElementBlock("i", {
                                    key: 0,
                                    class: "bsx-off-dot",
                                    title: row.roster_state_name
                                  }, null, 8, _hoisted_82))
                                : createCommentVNode("", true)
                            ]),
                            createElementVNode("span", {
                              class: "bsx-cell-sub",
                              title: row.submit_time
                            }, toDisplayString(row.submit_time || '未提交'), 9, _hoisted_83)
                          ]),
                          createElementVNode("td", {
                            title: row.work_type_name
                          }, toDisplayString(row.work_type_name), 9, _hoisted_84),
                          createElementVNode("td", null, [
                            createElementVNode("span", {
                              class: normalizeClass(["bsx-tag", 'bsx-tag--' + row.card_state])
                            }, toDisplayString(row.card_state_name), 3)
                          ]),
                          createElementVNode("td", {
                            title: row.session_name
                          }, toDisplayString(row.session_name || '未选场次'), 9, _hoisted_85),
                          createElementVNode("td", _hoisted_86, [
                            createElementVNode("button", {
                              class: "bsx-link bsx-link--mini",
                              onClick: $event => (openDetail(row))
                            }, "详情", 8, _hoisted_87)
                          ])
                        ], 2))
                      }), 128))
                    ])
                  ]))
        ]),
        createElementVNode("div", _hoisted_88, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            total: rightTotal.value,
            "page-size": PAGE_SIZE,
            "current-page": rightPageSafe.value,
            onCurrentChange: onRightPage
          }, null, 8, ["total", "current-page"])
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_89, [
      createElementVNode("div", _hoisted_90, [
        createElementVNode("span", _hoisted_91, [
          _cache[39] || (_cache[39] = createElementVNode("i", { class: "bsx-dot bsx-dot--danger" }, null, -1)),
          _cache[40] || (_cache[40] = createTextVNode("应报未报 ", -1)),
          createElementVNode("b", null, toDisplayString(diffCounts.value.unreported), 1)
        ]),
        createElementVNode("span", _hoisted_92, [
          _cache[41] || (_cache[41] = createElementVNode("i", { class: "bsx-dot bsx-dot--warn" }, null, -1)),
          _cache[42] || (_cache[42] = createTextVNode("已报未在册 ", -1)),
          createElementVNode("b", null, toDisplayString(diffCounts.value.offroster), 1)
        ]),
        createElementVNode("span", _hoisted_93, [
          _cache[43] || (_cache[43] = createTextVNode("已挂起 ", -1)),
          createElementVNode("b", null, toDisplayString(diffCounts.value.suspended), 1)
        ]),
        (!diffCounts.value.unreported && !diffCounts.value.offroster)
          ? (openBlock(), createElementBlock("span", _hoisted_94, "本轮勾对无差异"))
          : createCommentVNode("", true),
        createElementVNode("button", {
          class: "bsx-link bsx-link--strong",
          disabled: !diffAll.value.length,
          onClick: toggleDiff
        }, toDisplayString(diffOpen.value ? '收起差异清单' : '展开差异清单'), 9, _hoisted_95)
      ]),
      (diffOpen.value)
        ? (openBlock(), createElementBlock("div", _hoisted_96, [
            (diffState.value === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_97, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                    return createElementVNode("span", {
                      key: 'dsk-' + i,
                      class: "bsx-skeleton-row"
                    })
                  }), 64))
                ]))
              : (diffState.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_98, [
                    _cache[44] || (_cache[44] = createElementVNode("p", null, "差异清单加载失败", -1)),
                    createElementVNode("button", {
                      class: "bsx-link",
                      onClick: _cache[11] || (_cache[11] = $event => (loadDiff()))
                    }, "重试")
                  ]))
                : (!diffAll.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_99, [...(_cache[45] || (_cache[45] = [
                      createElementVNode("p", null, "本轮勾对无差异", -1),
                      createElementVNode("span", { class: "bsx-state-sub" }, "应报未报与已报未在册都为 0", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("ul", _hoisted_100, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(diffSorted.value, (d) => {
                        return (openBlock(), createElementBlock("li", {
                          key: d.diff_key,
                          class: normalizeClass(["bsx-diff-row", { 'is-suspended': isSuspended(d) }])
                        }, [
                          createElementVNode("span", {
                            class: normalizeClass(["bsx-tag", d.diff_type === 'offroster' ? 'bsx-tag--rejected' : 'bsx-tag--canceled'])
                          }, toDisplayString(d.diff_type_name), 3),
                          (isPickedDiff(d))
                            ? (openBlock(), createElementBlock("span", _hoisted_101, "已勾选"))
                            : createCommentVNode("", true),
                          createElementVNode("span", {
                            class: "bsx-diff-name",
                            title: d.person_name
                          }, toDisplayString(d.person_name), 9, _hoisted_102),
                          createElementVNode("span", _hoisted_103, toDisplayString(d.work_type_name), 1),
                          createElementVNode("span", {
                            class: "bsx-diff-reason",
                            title: d.reason
                          }, toDisplayString(d.reason), 9, _hoisted_104),
                          createElementVNode("span", _hoisted_105, toDisplayString(d.submit_time || '—'), 1),
                          createElementVNode("button", {
                            class: "bsx-link bsx-link--mini",
                            disabled: isSuspended(d),
                            onClick: $event => (locateDiff(d))
                          }, "定位", 8, _hoisted_106),
                          createElementVNode("button", {
                            class: "bsx-link bsx-link--mini",
                            onClick: $event => (suspendDiff(d))
                          }, toDisplayString(isSuspended(d) ? '恢复' : '挂起'), 9, _hoisted_107)
                        ], 2))
                      }), 128))
                    ])),
            _cache[46] || (_cache[46] = createElementVNode("p", { class: "bsx-diff-note" }, "挂起仅本页会话内生效、不写库；刷新或切换计划后恢复。", -1))
          ]))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((detailOpen).value = $event)),
      title: "报名详情",
      class: "bsx-dialog",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_108, [
          (detailId.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formPath.value,
                mode: "view",
                id: detailId.value
              }, null, 8, ["path", "id"]))
            : (openBlock(), createElementBlock("p", _hoisted_109, "该人员还没有报送行，提交后才能查看报名详情。"))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((confirmOpen).value = $event)),
      title: "确认提交报送",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: submitting.value,
          onClick: _cache[13] || (_cache[13] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: submitting.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [
            createTextVNode("确认提交 " + toDisplayString(picks.value.length) + " 人", 1)
          ]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("ul", _hoisted_110, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(picks.value, (row) => {
            return (openBlock(), createElementBlock("li", {
              key: 'cf-' + row.person_key
            }, [
              createElementVNode("span", _hoisted_111, toDisplayString(row.person_name), 1),
              createElementVNode("span", _hoisted_112, toDisplayString(workNameOf(row.workTypeId)) + " · " + toDisplayString(sessionNameOf(row.sessionId)), 1),
              createElementVNode("span", _hoisted_113, toDisplayString(row.card_source === 'account' ? '新建报送行' : '重报回待审'), 1)
            ]))
          }), 128))
        ]),
        createElementVNode("p", _hoisted_114, "提交后这些人员进入待审（" + toDisplayString(teamName.value) + " · " + toDisplayString(currentPlanLabel.value) + "），重复人员按报名编号幂等跳过。", 1)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-bf4d27b8"]]);

export { Page, Page as default };
