const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createTextVNode, createCommentVNode, withKeys, withModifiers, createBlock, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ks-desk",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "ks-top" };
const _hoisted_3 = { class: "ks-top-id" };
const _hoisted_4 = { class: "ks-top-sub" };
const _hoisted_5 = {
  class: "ks-kpis",
  role: "group",
  "aria-label": "考试组织指标"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "ks-kpi-name" };
const _hoisted_8 = { class: "ks-kpi-num" };
const _hoisted_9 = { class: "ks-kpi-hint" };
const _hoisted_10 = { class: "ks-top-ops" };
const _hoisted_11 = {
  class: "ks-scope",
  role: "group",
  "aria-label": "数据范围"
};
const _hoisted_12 = { class: "ks-body" };
const _hoisted_13 = {
  class: "ks-col ks-col--plan",
  "aria-label": "计划队列"
};
const _hoisted_14 = { class: "ks-col-head" };
const _hoisted_15 = { class: "ks-col-extra" };
const _hoisted_16 = { class: "ks-plan-filter" };
const _hoisted_17 = { class: "ks-chips" };
const _hoisted_18 = ["onClick"];
const _hoisted_19 = ["onKeydown"];
const _hoisted_20 = {
  key: 0,
  class: "ks-skeleton"
};
const _hoisted_21 = {
  key: 1,
  class: "ks-state ks-state--error"
};
const _hoisted_22 = { class: "ks-state-sub" };
const _hoisted_23 = {
  key: 2,
  class: "ks-state"
};
const _hoisted_24 = { class: "ks-state-sub" };
const _hoisted_25 = {
  key: 3,
  class: "ks-plan-list"
};
const _hoisted_26 = ["aria-selected", "onClick"];
const _hoisted_27 = { class: "ks-plan-line1" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "ks-plan-line2" };
const _hoisted_30 = { class: "ks-plan-no" };
const _hoisted_31 = ["title"];
const _hoisted_32 = { class: "ks-plan-line3" };
const _hoisted_33 = { class: "ks-plan-count" };
const _hoisted_34 = ["onClick"];
const _hoisted_35 = { class: "ks-col-foot" };
const _hoisted_36 = {
  key: 1,
  class: "ks-foot-hint"
};
const _hoisted_37 = {
  class: "ks-col ks-col--session",
  "aria-label": "场次与容量"
};
const _hoisted_38 = { class: "ks-col-head" };
const _hoisted_39 = ["title"];
const _hoisted_40 = { class: "ks-col-body ks-session-body" };
const _hoisted_41 = {
  key: 0,
  class: "ks-state"
};
const _hoisted_42 = { class: "ks-summary" };
const _hoisted_43 = ["title"];
const _hoisted_44 = { class: "ks-sum-val" };
const _hoisted_45 = ["title"];
const _hoisted_46 = { class: "ks-sum-val" };
const _hoisted_47 = { class: "ks-sum-cell" };
const _hoisted_48 = { class: "ks-sum-val" };
const _hoisted_49 = { class: "ks-sum-cell" };
const _hoisted_50 = { class: "ks-sum-val" };
const _hoisted_51 = { class: "ks-sum-cell" };
const _hoisted_52 = { class: "ks-sum-val" };
const _hoisted_53 = { class: "ks-sum-val" };
const _hoisted_54 = {
  key: 0,
  class: "ks-warn-line"
};
const _hoisted_55 = {
  key: 1,
  class: "ks-filter-note"
};
const _hoisted_56 = {
  key: 2,
  class: "ks-skeleton"
};
const _hoisted_57 = {
  key: 3,
  class: "ks-state ks-state--error"
};
const _hoisted_58 = { class: "ks-state-sub" };
const _hoisted_59 = {
  key: 4,
  class: "ks-state"
};
const _hoisted_60 = {
  key: 5,
  class: "ks-state"
};
const _hoisted_61 = {
  key: 6,
  class: "ks-table"
};
const _hoisted_62 = ["title", "onClick"];
const _hoisted_63 = ["title", "onClick"];
const _hoisted_64 = ["title"];
const _hoisted_65 = ["title"];
const _hoisted_66 = { class: "ks-col-foot" };
const _hoisted_67 = { class: "ks-foot-hint" };
const _hoisted_68 = { class: "ks-foot-ops" };
const _hoisted_69 = ["disabled"];
const _hoisted_70 = ["disabled"];
const _hoisted_71 = {
  class: "ks-col ks-col--signup",
  "aria-label": "报名到数与催办"
};
const _hoisted_72 = { class: "ks-col-head" };
const _hoisted_73 = { class: "ks-col-extra" };
const _hoisted_74 = { class: "ks-col-body" };
const _hoisted_75 = {
  key: 0,
  class: "ks-state"
};
const _hoisted_76 = { class: "ks-block" };
const _hoisted_77 = { class: "ks-block-head" };
const _hoisted_78 = {
  key: 0,
  class: "ks-skeleton ks-skeleton--tight"
};
const _hoisted_79 = {
  key: 1,
  class: "ks-state ks-state--error ks-state--mini"
};
const _hoisted_80 = { class: "ks-progress-total" };
const _hoisted_81 = { class: "ks-progress-bar" };
const _hoisted_82 = { class: "ks-triple" };
const _hoisted_83 = {
  key: 0,
  class: "ks-warn-line"
};
const _hoisted_84 = { class: "ks-block" };
const _hoisted_85 = { class: "ks-block-head" };
const _hoisted_86 = { class: "ks-block-extra" };
const _hoisted_87 = { class: "ks-urge-row" };
const _hoisted_88 = { class: "ks-btn-row" };
const _hoisted_89 = {
  key: 0,
  class: "ks-hint-line"
};
const _hoisted_90 = { class: "ks-block ks-block--gate" };
const _hoisted_91 = { class: "ks-block-head" };
const _hoisted_92 = { class: "ks-gate-list" };
const _hoisted_93 = { class: "ks-gate-name" };
const _hoisted_94 = { class: "ks-gate-val" };
const _hoisted_95 = {
  key: 0,
  class: "ks-warn-line"
};
const _hoisted_96 = { class: "ks-actions" };
const _hoisted_97 = { class: "ks-btn-row" };
const _hoisted_98 = { class: "ks-hint-line" };
const _hoisted_99 = { class: "ks-dlg-plan" };
const _hoisted_100 = { class: "ks-gate-list ks-gate-list--dlg" };
const _hoisted_101 = { class: "ks-gate-name" };
const _hoisted_102 = { class: "ks-gate-val" };
const _hoisted_103 = {
  key: 0,
  class: "ks-warn-line"
};
const _hoisted_104 = {
  key: 1,
  class: "ks-ok-line"
};
const _hoisted_105 = {
  key: 2,
  class: "ks-steps"
};
const _hoisted_106 = { class: "ks-dlg-sub" };
const _hoisted_107 = {
  key: 0,
  class: "ks-skeleton"
};
const _hoisted_108 = {
  key: 1,
  class: "ks-state ks-state--mini ks-state--error"
};
const _hoisted_109 = {
  key: 2,
  class: "ks-state ks-state--mini"
};
const _hoisted_110 = {
  key: 3,
  class: "ks-table ks-table--urge"
};
const PLAN_PER_PAGE = 10;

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

const TABLES = {
  plan: 'lc_kaoshi_jihua_safe_exam',
  session: 'lc_kaoshi_changci_safe_exam',
  signup: 'lc_kaoshi_baoming_safe_exam'
};

const callService = (code, body) =>
  request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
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
const numOf = (res) => {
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
const pad2 = (n) => String(n).padStart(2, '0');
const clockText = (d) => pad2(d.getHours()) + ':' + pad2(d.getMinutes());
const parseTs = (text) => {
  if (!text) return null
  const ms = Date.parse(String(text).replace(/-/g, '/'));
  return Number.isNaN(ms) ? null : ms
};
const number0 = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v) || 0);
const monthDay = (value) => {
  const text = String(value || '');
  const full = text.match(/^\d{4}-(\d{2})-(\d{2})/);
  if (full) return full[1] + '-' + full[2]
  const short = text.match(/^(\d{2})-(\d{2})/);
  return short ? short[1] + '-' + short[2] : ''
};
const windowText = (start, end) => {
  const a = monthDay(start);
  const b = monthDay(end);
  if (!a && !b) return '—'
  return (a || '—') + ' → ' + (b || '—')
};

const currentUser = ref({ id: '1', name: '', deptId: '' });
const scope = ref('unit');
const notice = ref('');
const noticeTone = ref('ok');
const refreshing = ref(false);
const nowTick = ref(Date.now());
const lastRefresh = ref('');

const metrics = ref({ plan_total: 0, draft_cnt: 0, pending_cnt: 0, tight_cnt: 0, unit_total: 0 });
const stateRows = ref([]);
const stateFilter = ref('');
const keyword = ref('');
const planPage = ref(1);
const planTotal = ref(0);
const planRows = ref([]);
const planState = ref('loading');
const planError = ref('');
const selectedId = ref('');
const planSeq = ref(0);
const metricSeq = ref(0);

const sessions = ref([]);
const sessionState = ref('idle');
const sessionError = ref('');
const sessionSeq = ref(0);
const tightOnly = ref(false);

const progress = ref({ signup_total: 0, pending_cnt: 0, passed_cnt: 0, rejected_cnt: 0, pass_rate: 0 });
const progressState = ref('idle');
const progressSeq = ref(0);

const gate = ref({ pass_flag: '', block_reason: '', session_cnt: 0, capacity_sum: 0, alloc_sum: 0, over_cnt: 0, signup_cnt: 0, paper_ready: 0, paper_title: '', state_name: '' });
const gateSeq = ref(0);

const urgeRows = ref([]);
const urgeState = ref('idle');
const urgeSeq = ref(0);
const urgeFilter = ref('');
const urgeOpen = ref(false);

const publishOpen = ref(false);
const publishing = ref(false);
const publishSteps = ref([]);

const planOpen = ref(false);
const sessionOpen = ref(false);
const sessionListOpen = ref(false);
const formId = ref('');
const sessionFormId = ref('');

const selected = computed(
  () => planRows.value.find((row) => String(row.id) === String(selectedId.value)) || null
);
const selectedStateName = computed(() => (selected.value ? selected.value.state_name : ''));

const kpis = computed(() => [
  {
    key: 'total',
    label: '计划总数',
    value: metrics.value.plan_total,
    hint: scope.value === 'unit' ? '本单位（含下级）' : '全部单位',
    tone: 'total',
    on: !stateFilter.value && !keyword.value
  },
  { key: 'draft', label: '草稿待发', value: metrics.value.draft_cnt, hint: '点它只看草稿', tone: 'draft', on: stateFilter.value === '草稿' },
  { key: 'pending', label: '待审报名', value: metrics.value.pending_cnt, hint: '点它开催办清单', tone: 'pending', on: false },
  { key: 'tight', label: '容量吃紧', value: metrics.value.tight_cnt, hint: '已分配≥85% 的场次', tone: 'tight', on: tightOnly.value }
]);

const chips = computed(() => {
  const total = stateRows.value.reduce((sum, row) => sum + number0(row.cnt), 0);
  const head = [{ label: '全部', value: '', count: total }];
  return head.concat(
    stateRows.value.map((row) => ({ label: row.state_name, value: row.state_name, count: number0(row.cnt) }))
  )
});

const headSub = computed(() => {
  const who = currentUser.value.name ? currentUser.value.name + ' · ' : '';
  const unit = scope.value === 'unit' ? '本单位' : '全部单位';
  return who + unit + ' · 选计划 → 看场次容量 → 看报名到数 → 发布或催办 · 回读 ' + (lastRefresh.value || '--:--')
});

const emptyPlanText = computed(() =>
  scope.value === 'unit' ? '本单位暂无考试计划' : '还没有考试计划'
);

const gapSum = computed(() => number0(gate.value.capacity_sum) - number0(gate.value.alloc_sum));
const gapNegative = computed(() => gapSum.value < 0);

const sessionFoot = computed(() => {
  if (!selected.value) return '未选计划'
  const over = sessions.value.filter((row) => Number(row.gap_cnt) < 0).length;
  const tight = sessions.value.filter((row) => isTight(row)).length;
  return '共 ' + sessions.value.length + ' 场 · 吃紧 ' + tight + ' · 超容 ' + over
});

const visibleSessions = computed(() => {
  if (!tightOnly.value) return sessions.value
  return sessions.value.filter((row) => isTight(row) || Number(row.gap_cnt) < 0)
});

const barWidth = computed(() => {
  const rate = number0(progress.value.pass_rate);
  return Math.max(0, Math.min(100, rate)) + '%'
});

const tallyGap = computed(() => {
  const total = number0(progress.value.signup_total);
  const sum =
    number0(progress.value.pending_cnt) +
    number0(progress.value.passed_cnt) +
    number0(progress.value.rejected_cnt) +
    number0(progress.value.canceled_cnt);
  if (!total || total === sum) return ''
  return '四态合计 ' + sum + ' 与报名数 ' + total + ' 差 ' + (total - sum) + '，按待审/通过/驳回/取消口径核对'
});

const hoursLeft = computed(() => {
  const end = parseTs(progress.value.signup_end || (selected.value && selected.value.signup_end));
  if (!end) return null
  return Math.round((end - nowTick.value) / 3600000)
});

const deadlineLabel = computed(() => {
  const state = progress.value.deadline_state || (selected.value && selected.value.deadline_state) || 'open';
  if (state === 'closed') return '报名已截止'
  if (state === 'none') return '未设报名截止'
  const hours = hoursLeft.value;
  if (hours === null) return '待定'
  if (hours < 0) return '报名已截止'
  if (hours < 1) return '剩不到 1 小时'
  return '剩 ' + hours + ' 小时'
});

const canUrge = computed(() => {
  if (!selected.value) return false
  const state = progress.value.deadline_state || selected.value.deadline_state;
  return state !== 'closed' || number0(progress.value.pending_cnt) > 0
});
const urgeStats = computed(() => ({ teams: urgeRows.value.length || 0 }));
const urgeSummary = computed(() => (selected.value ? '待审 ' + number0(progress.value.pending_cnt) + ' 条' : '未选计划'));
const urgeTitle = computed(() => {
  const plan = selected.value ? selected.value.title : '';
  const filter = urgeFilter.value ? '（' + urgeFilter.value + '）' : '';
  return plan + filter + ' · 按班组看报送与审核进度'
});

const gateBlocked = computed(() => {
  if (!gate.value || gate.value.pass_flag === '') return true
  return gate.value.pass_flag !== '1'
});
const publishDisabled = computed(() => {
  if (!selected.value) return true
  if (publishing.value) return true
  return selectedStateName.value !== '草稿'
});
const publishLabel = computed(() => {
  if (publishing.value) return '发布中…'
  if (!selected.value) return '发布'
  return selectedStateName.value === '草稿' ? '发布' : '已发布 · 只读'
});
const publishHint = computed(() => {
  if (!selected.value) return '左栏选一个计划后可发布'
  if (selectedStateName.value !== '草稿') return '当前状态「' + selectedStateName.value + '」，发布不可再点'
  if (gateBlocked.value) return '闸门未过：' + (gate.value.block_reason || '先排场次并绑定已发布试卷')
  return '四项已过，可发布'
});

const gateItems = computed(() => [
  {
    key: 'session',
    name: '场次非空',
    pass: number0(gate.value.session_cnt) > 0,
    value: number0(gate.value.session_cnt) + ' 场'
  },
  {
    key: 'paper',
    name: '试卷已发布',
    pass: String(gate.value.paper_ready) === '1',
    value: gate.value.paper_title || '未绑定试卷'
  },
  {
    key: 'capacity',
    name: '容量≥报名数',
    pass: gapSum.value >= 0 && number0(gate.value.capacity_sum) >= number0(gate.value.signup_cnt),
    value: gapSum.value + ' 个余量'
  },
  {
    key: 'over',
    name: '超容场次为 0',
    pass: number0(gate.value.over_cnt) === 0,
    value: number0(gate.value.over_cnt) + ' 场'
  }
]);

const planPath = computed(() => '/app/' + appId + '/dynamic/' + TABLES.plan + '/form');
const sessionPath = computed(() => '/app/' + appId + '/dynamic/' + TABLES.session + '/form');
const sessionListPath = computed(() => '/app/' + appId + '/dynamic/' + TABLES.session + '/list');
const sessionListPreset = computed(() => ({
  relateMainTable: TABLES.plan,
  relateMainId: selectedId.value,
  relateFieldName: 'sessions'
}));
const planTitle = computed(() => (selected.value ? '计划详情 · ' + selected.value.plan_no : '计划详情'));
const sessionTitle = ref('场次详情');

const stateClass = (name) => {
  if (name === '草稿') return 'is-draft'
  if (name === '已发布') return 'is-published'
  if (name === '进行中') return 'is-running'
  if (name === '已结束') return 'is-done'
  if (name === '已终止') return 'is-stopped'
  return 'is-plain'
};
const isTight = (row) => number0(row.capacity) > 0 && number0(row.alloc_count) >= number0(row.capacity) * 0.85 && Number(row.gap_cnt) >= 0;
const useRateText = (row) => (isTight(row) ? '吃紧' : number0(row.gap_cnt) < 0 ? '超容' : '正常');
const useRateClass = (row) => (isTight(row) ? 'is-warn' : number0(row.gap_cnt) < 0 ? 'is-danger' : 'is-ok');

const deadlineText = (row) => {
  if (row.deadline_state === 'closed') return '报名已截止'
  if (row.deadline_state === 'none') return '未设截止'
  const end = parseTs(row.signup_end);
  if (!end) return '待定'
  const hours = Math.round((end - nowTick.value) / 3600000);
  if (hours < 0) return '报名已截止'
  if (hours < 48) return '剩 ' + hours + ' 小时截止'
  return '截止 ' + String(row.signup_end).slice(5, 16)
};

const scopeDeptId = () => (scope.value === 'unit' ? currentUser.value.deptId : '');

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    currentUser.value = {
      id: String(user.userId || user.id || '1'),
      name: String(user.nickName || user.nick_name || user.userName || ''),
      deptId: String(user.deptId || user.dept_id || '')
    };
  } catch (e) {
    currentUser.value = { id: '1', name: '', deptId: '' };
  }
};

const loadMetrics = async () => {
  const seq = ++metricSeq.value;
  try {
    const res = await callService('kaoshi_desk_metrics', { scope: scope.value, deptId: scopeDeptId() });
    if (seq !== metricSeq.value) return
    const row = firstOf(res) || {};
    metrics.value = {
      plan_total: number0(row.plan_total),
      draft_cnt: number0(row.draft_cnt),
      pending_cnt: number0(row.pending_cnt),
      tight_cnt: number0(row.tight_cnt),
      unit_total: number0(row.unit_total)
    };
  } catch (e) {
    if (seq === metricSeq.value) notice.value = '指标取数失败：' + msgOf(e);
  }
};

const loadStates = async () => {
  try {
    const res = await callService('kaoshi_desk_state_stat', { scope: scope.value, deptId: scopeDeptId() });
    stateRows.value = rowsOf(res);
  } catch (e) {
    stateRows.value = [];
  }
};

const loadPlans = async (wanted) => {
  const seq = ++planSeq.value;
  planState.value = 'loading';
  planError.value = '';
  try {
    const res = await callService('kaoshi_desk_plan_list', {
      scope: scope.value,
      deptId: scopeDeptId(),
      state: stateFilter.value,
      keyword: (keyword.value || '').trim(),
      page: planPage.value,
      perPage: PLAN_PER_PAGE
    });
    if (seq !== planSeq.value) return
    const fetched = rowsOf(res);
    planTotal.value = totalOf(res) || fetched.length;
    const size = PLAN_PER_PAGE;
    if (fetched.length > size) {
      const start = (planPage.value - 1) * size;
      planRows.value = fetched.slice(start, start + size);
    } else {
      planRows.value = fetched;
    }
    planState.value = planRows.value.length ? 'ready' : 'empty';
    if (!planRows.value.length) {
      selectedId.value = '';
      sessions.value = [];
      sessionState.value = 'idle';
      progressState.value = 'idle';
      return
    }
    const target = wanted || selectedId.value;
    const hit = planRows.value.find((row) => String(row.id) === String(target));
    await selectPlan(hit || planRows.value[0], true);
  } catch (e) {
    if (seq !== planSeq.value) return
    planRows.value = [];
    planState.value = 'error';
    planError.value = msgOf(e);
  }
};

const selectPlan = async (row, silent) => {
  if (!row) return
  selectedId.value = String(row.id);
  if (!silent && notice.value) notice.value = '';
  tightOnly.value = false;
  await Promise.all([
    loadSessions(selectedId.value),
    loadProgress(selectedId.value),
    loadGate(selectedId.value),
    loadUrge(selectedId.value)
  ]);
};

const loadUrge = async (planId) => {
  const seq = ++urgeSeq.value;
  if (!planId) {
    urgeRows.value = [];
    return
  }
  try {
    const res = await callService('kaoshi_desk_urge_list', { planId: String(planId) });
    if (seq !== urgeSeq.value) return
    urgeRows.value = rowsOf(res);
  } catch (e) {
    if (seq === urgeSeq.value) urgeRows.value = [];
  }
};

const loadSessions = async (planId) => {
  const seq = ++sessionSeq.value;
  if (!planId) {
    sessions.value = [];
    sessionState.value = 'idle';
    return
  }
  sessionState.value = 'loading';
  sessionError.value = '';
  try {
    const res = await callService('kaoshi_desk_session_list', { planId: String(planId) });
    if (seq !== sessionSeq.value) return
    sessions.value = rowsOf(res);
    sessionState.value = sessions.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== sessionSeq.value) return
    sessions.value = [];
    sessionState.value = 'error';
    sessionError.value = msgOf(e);
  }
};

const loadProgress = async (planId) => {
  const seq = ++progressSeq.value;
  if (!planId) {
    progressState.value = 'idle';
    return
  }
  progressState.value = 'loading';
  try {
    const res = await callService('kaoshi_desk_signup_progress', { planId: String(planId) });
    if (seq !== progressSeq.value) return
    const row = firstOf(res) || {};
    progress.value = {
      signup_total: number0(row.signup_total),
      pending_cnt: number0(row.pending_cnt),
      passed_cnt: number0(row.passed_cnt),
      rejected_cnt: number0(row.rejected_cnt),
      canceled_cnt: number0(row.canceled_cnt),
      pass_rate: number0(row.pass_rate),
      signup_end: row.signup_end || '',
      deadline_state: row.deadline_state || '',
      last_submit: row.last_submit || ''
    };
    progressState.value = 'ready';
  } catch (e) {
    if (seq !== progressSeq.value) return
    progressState.value = 'error';
  }
};

const loadGate = async (planId) => {
  const seq = ++gateSeq.value;
  if (!planId) return null
  try {
    const res = await callService('kaoshi_desk_publish_gate', { planId: String(planId) });
    if (seq !== gateSeq.value) return null
    const row = firstOf(res) || {};
    gate.value = {
      pass_flag: row.pass_flag === undefined ? '' : String(row.pass_flag),
      block_reason: row.block_reason || '',
      session_cnt: number0(row.session_cnt),
      capacity_sum: number0(row.capacity_sum),
      alloc_sum: number0(row.alloc_sum),
      over_cnt: number0(row.over_cnt),
      signup_cnt: number0(row.signup_cnt),
      paper_ready: number0(row.paper_ready),
      paper_title: row.paper_title || '',
      state_name: row.state_name || ''
    };
    return gate.value
  } catch (e) {
    return null
  }
};

const onKpi = (key) => {
  if (key === 'total') {
    stateFilter.value = '';
    keyword.value = '';
    planPage.value = 1;
    tightOnly.value = false;
    loadPlans();
    return
  }
  if (key === 'draft') {
    setState(stateFilter.value === '草稿' ? '' : '草稿');
    return
  }
  if (key === 'pending') {
    if (!selected.value) {
      ElMessage.info('先从左栏选一个计划');
      return
    }
    openUrge('待审');
    return
  }
  tightOnly.value = !tightOnly.value;
};

const setState = (value) => {
  stateFilter.value = value;
  planPage.value = 1;
  loadPlans();
};

const setScope = (value) => {
  if (scope.value === value) return
  scope.value = value;
  planPage.value = 1;
  loadMetrics();
  loadStates();
  loadPlans();
};

const onKeyword = () => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    planPage.value = 1;
    loadPlans();
  }, 300);
};
let keywordTimer = null;

const clearKeyword = () => {
  keyword.value = '';
  planPage.value = 1;
  loadPlans();
};

const onPlanPage = (page) => {
  planPage.value = page;
  loadPlans();
};

const movePlan = (step) => {
  if (!planRows.value.length) return
  const idx = planRows.value.findIndex((row) => String(row.id) === String(selectedId.value));
  const next = Math.max(0, Math.min(planRows.value.length - 1, (idx < 0 ? 0 : idx) + step));
  const row = planRows.value[next];
  if (!row || String(row.id) === String(selectedId.value)) return
  selectPlan(row);
  const box = document.querySelector('.ks-plan-body');
  if (box) {
    const el = box.querySelectorAll('.ks-plan-card')[next];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }
};

const openPlanDetail = (row) => {
  const target = row || selected.value;
  if (!target) return
  formId.value = String(target.id);
  planOpen.value = true;
};

const openSessionDetail = (row) => {
  if (!row) return
  sessionFormId.value = String(row.id);
  sessionTitle.value = '场次详情 · ' + row.session_no;
  sessionOpen.value = true;
};

const openSessionList = () => {
  if (!selected.value) return
  sessionListOpen.value = true;
};

const onSwitchMode = () => {
  ElMessage.info('本页按查看口径打开，编辑请用左侧菜单的生成页');
};

const openUrge = async (filter) => {
  if (!selected.value) {
    ElMessage.info('先从左栏选一个计划');
    return
  }
  urgeFilter.value = filter || '';
  urgeOpen.value = true;
  urgeState.value = urgeRows.value.length ? 'ready' : 'loading';
  try {
    const res = await callService('kaoshi_desk_urge_list', { planId: String(selected.value.id) });
    urgeRows.value = rowsOf(res);
    urgeState.value = urgeRows.value.length ? 'ready' : 'empty';
  } catch (e) {
    urgeRows.value = [];
    urgeState.value = 'error';
  }
};

const urgeText = computed(() => {
  const plan = selected.value ? selected.value.title : '';
  const pending = number0(progress.value.pending_cnt);
  return '【催办】' + plan + '：还有 ' + pending + ' 条报名待审核，请班组长今天内到报名审核页处理。'
});

const copyUrgeText = async () => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(urgeText.value);
      ElMessage.success('催办话术已复制');
      return
    }
    ElMessage.info(urgeText.value);
  } catch (e) {
    ElMessage.info(urgeText.value);
  }
};

const openPublish = async () => {
  if (!selected.value) {
    ElMessage.info('先从左栏选一个计划');
    return
  }
  if (selectedStateName.value !== '草稿') {
    ElMessage.warning('当前状态「' + selectedStateName.value + '」，只有草稿能发布');
    return
  }
  publishSteps.value = [];
  publishOpen.value = true;
  await loadGate(selectedId.value);
};

const stepText = { check: '校验闸门四项', write: '写状态 草稿 → 已发布', readback: '回读状态与三栏' };
const markStep = (list, key, state) => {
  const hit = list.find((item) => item.key === key);
  if (hit) hit.state = state;
  else list.push({ key, text: stepText[key], state });
};

const confirmPublish = async () => {
  if (!selected.value || publishing.value) return
  const planId = String(selected.value.id);
  const planNo = selected.value.plan_no;
  const steps = [];
  publishing.value = true;
  try {
    markStep(steps, 'check', 'running');
    publishSteps.value = steps.slice();
    const snapshot = await loadGate(planId);
    if (!snapshot || snapshot.pass_flag !== '1') {
      markStep(steps, 'check', 'fail');
      publishSteps.value = steps.slice();
      ElMessage.error('闸门未通过：' + ((snapshot && snapshot.block_reason) || '先排场次并绑定已发布试卷'));
      return
    }
    markStep(steps, 'check', 'done');

    markStep(steps, 'write', 'running');
    publishSteps.value = steps.slice();
    const res = await callService('kaoshi_desk_publish', { planId });
    const affected = numOf(res);
    if (affected < 1) {
      markStep(steps, 'write', 'fail');
      publishSteps.value = steps.slice();
      ElMessage.warning('该计划已不是草稿（或被他人先发布），请刷新后重看');
      await refreshAll(planId);
      return
    }
    markStep(steps, 'write', 'done');

    markStep(steps, 'readback', 'running');
    publishSteps.value = steps.slice();
    await refreshAll(planId);
    markStep(steps, 'readback', 'done');
    publishSteps.value = steps.slice();
    notice.value = '已发布 · ' + clockText(new Date()) + ' · ' + planNo;
    noticeTone.value = 'ok';
    setTimeout(() => {
      publishOpen.value = false;
    }, 600);
  } catch (e) {
    const running = steps.find((item) => item.state === 'running');
    if (running) running.state = 'fail';
    publishSteps.value = steps.slice();
    ElMessage.error('发布失败：' + msgOf(e));
  } finally {
    publishing.value = false;
  }
};

const refreshAll = async (keepPlanId) => {
  refreshing.value = true;
  try {
    await loadMetrics();
    await loadStates();
    await loadPlans(keepPlanId || selectedId.value);
    lastRefresh.value = clockText(new Date());
  } catch (e) {
    notice.value = '刷新失败：' + msgOf(e);
    noticeTone.value = 'warn';
  } finally {
    refreshing.value = false;
  }
};

const goWithPlan = (table, pageCode) => {
  if (!selected.value) return
  location.href = '/app/' + appId + '/dynamic/' + table + '/' + pageCode + '?planId=' + selectedId.value;
};
const goAllocate = () => goWithPlan('lc_shijuan_safe_exam', 'zyfp-sygzt');
const goReview = () => goWithPlan(TABLES.signup, 'baoming-shenhe');

let tickTimer = null;
onMounted(async () => {
  const params = new URLSearchParams(location.search);
  const wanted = params.get('planId') || '';
  await loadUser();
  await loadMetrics();
  await loadStates();
  if (wanted) selectedId.value = String(wanted);
  await loadPlans(wanted);
  lastRefresh.value = clockText(new Date());
  tickTimer = setInterval(() => {
    nowTick.value = Date.now();
  }, 30000);
});

onBeforeUnmount(() => {
  if (tickTimer) clearInterval(tickTimer);
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[32] || (_cache[32] = createElementVNode("h2", { class: "ks-top-title" }, "培训管理员考试组织工作台", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(headSub.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (kpi) => {
          return (openBlock(), createElementBlock("button", {
            key: kpi.key,
            class: normalizeClass(["ks-kpi", ['ks-kpi--' + kpi.tone, { 'is-on': kpi.on }]]),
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
        createElementVNode("div", _hoisted_11, [
          createElementVNode("button", {
            class: normalizeClass(["ks-scope-btn", { 'is-on': scope.value === 'unit' }]),
            onClick: _cache[0] || (_cache[0] = $event => (setScope('unit')))
          }, "本单位", 2),
          createElementVNode("button", {
            class: normalizeClass(["ks-scope-btn", { 'is-on': scope.value === 'all' }]),
            onClick: _cache[1] || (_cache[1] = $event => (setScope('all')))
          }, "全部", 2)
        ]),
        createVNode(_component_el_button, {
          class: "ks-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[2] || (_cache[2] = $event => (refreshAll()))
        }, {
          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["ks-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_12, [
      createElementVNode("section", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "ks-col-title" }, "计划队列", -1)),
          createElementVNode("span", _hoisted_15, "共 " + toDisplayString(planTotal.value) + " 条", 1)
        ]),
        createElementVNode("div", _hoisted_16, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
            class: "ks-search",
            size: "small",
            placeholder: "搜计划名 / 编号",
            clearable: "",
            onInput: onKeyword,
            onClear: onKeyword
          }, null, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_17, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: 'chip-' + chip.value,
                class: normalizeClass(["ks-chip", { 'is-on': stateFilter.value === chip.value }]),
                onClick: $event => (setState(chip.value))
              }, [
                createTextVNode(toDisplayString(chip.label), 1),
                createElementVNode("b", null, toDisplayString(chip.count), 1)
              ], 10, _hoisted_18))
            }), 128))
          ])
        ]),
        createElementVNode("div", {
          class: "ks-col-body ks-plan-body",
          tabindex: "0",
          onKeydown: [
            _cache[6] || (_cache[6] = withKeys(withModifiers($event => (movePlan(-1)), ["prevent"]), ["up"])),
            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (movePlan(1)), ["prevent"]), ["down"])),
            _cache[8] || (_cache[8] = withKeys(withModifiers($event => (openPlanDetail()), ["prevent"]), ["enter"])),
            withKeys(withModifiers(openPublish, ["ctrl","prevent"]), ["p"])
          ]
        }, [
          (planState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_20, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("span", {
                    key: 'sk-' + i,
                    class: "ks-skeleton-row"
                  })
                }), 64))
              ]))
            : (planState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  _cache[35] || (_cache[35] = createElementVNode("span", { class: "ks-state-icon" }, "!", -1)),
                  _cache[36] || (_cache[36] = createElementVNode("p", null, "计划队列加载失败", -1)),
                  createElementVNode("span", _hoisted_22, toDisplayString(planError.value), 1),
                  createElementVNode("button", {
                    class: "ks-link",
                    onClick: _cache[4] || (_cache[4] = $event => (loadPlans()))
                  }, "重试")
                ]))
              : (planState.value === 'empty')
                ? (openBlock(), createElementBlock("div", _hoisted_23, [
                    _cache[37] || (_cache[37] = createElementVNode("span", { class: "ks-state-icon" }, "∅", -1)),
                    createElementVNode("p", null, toDisplayString(keyword.value ? '没有命中的计划' : emptyPlanText.value), 1),
                    createElementVNode("span", _hoisted_24, toDisplayString(keyword.value ? '换个关键词或清除筛选' : '报名窗口未开的计划也要先建计划'), 1),
                    (keyword.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "ks-link",
                          onClick: clearKeyword
                        }, "清除关键词"))
                      : (scope.value === 'unit')
                        ? (openBlock(), createElementBlock("button", {
                            key: 1,
                            class: "ks-link",
                            onClick: _cache[5] || (_cache[5] = $event => (setScope('all')))
                          }, "查看全部单位"))
                        : createCommentVNode("", true)
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(planRows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.id,
                        class: normalizeClass(["ks-plan-card", { 'is-active': String(row.id) === String(selectedId.value), 'is-closed': row.deadline_state === 'closed' }]),
                        "aria-selected": String(row.id) === String(selectedId.value) ? 'true' : 'false',
                        onClick: $event => (selectPlan(row))
                      }, [
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("span", {
                            class: "ks-plan-title",
                            title: row.title
                          }, toDisplayString(row.title), 9, _hoisted_28),
                          createElementVNode("span", {
                            class: normalizeClass(["ks-tag", stateClass(row.state_name)])
                          }, toDisplayString(row.state_name), 3)
                        ]),
                        createElementVNode("div", _hoisted_29, [
                          createElementVNode("span", _hoisted_30, toDisplayString(row.plan_no), 1),
                          createElementVNode("span", null, toDisplayString(row.work_name || '未设工种'), 1),
                          createElementVNode("span", {
                            class: "ks-plan-dept",
                            title: row.dept_name
                          }, toDisplayString(row.dept_name || '未设单位'), 9, _hoisted_31)
                        ]),
                        createElementVNode("div", _hoisted_32, [
                          createElementVNode("span", {
                            class: normalizeClass(["ks-deadline", 'is-' + row.deadline_state])
                          }, toDisplayString(deadlineText(row)), 3),
                          createElementVNode("span", _hoisted_33, toDisplayString(row.session_cnt) + " 场 / " + toDisplayString(row.signup_cnt) + " 报", 1),
                          createElementVNode("button", {
                            class: "ks-link",
                            onClick: withModifiers($event => (openPlanDetail(row)), ["stop"])
                          }, "详情", 8, _hoisted_34)
                        ])
                      ], 10, _hoisted_26))
                    }), 128))
                  ]))
        ], 40, _hoisted_19),
        createElementVNode("div", _hoisted_35, [
          (planTotal.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": planPage.value,
                "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((planPage).value = $event)),
                small: "",
                background: "",
                layout: "total, prev, pager, next",
                total: planTotal.value,
                "page-size": 10,
                onCurrentChange: onPlanPage
              }, null, 8, ["current-page", "total"]))
            : (openBlock(), createElementBlock("span", _hoisted_36, "共 " + toDisplayString(planTotal.value) + " 条计划", 1))
        ])
      ]),
      createElementVNode("section", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          _cache[38] || (_cache[38] = createElementVNode("span", { class: "ks-col-title" }, "场次与容量", -1)),
          createElementVNode("span", {
            class: "ks-col-extra",
            title: selected.value ? selected.value.title : ''
          }, toDisplayString(selected.value ? selected.value.plan_no : '未选计划'), 9, _hoisted_39)
        ]),
        createElementVNode("div", _hoisted_40, [
          (!selected.value)
            ? (openBlock(), createElementBlock("div", _hoisted_41, [
                _cache[39] || (_cache[39] = createElementVNode("span", { class: "ks-state-icon" }, "←", -1)),
                _cache[40] || (_cache[40] = createElementVNode("p", null, "从左栏选一个计划", -1)),
                _cache[41] || (_cache[41] = createElementVNode("span", { class: "ks-state-sub" }, "选中后这里显示它的场次与容量", -1)),
                createElementVNode("button", {
                  class: "ks-link",
                  onClick: _cache[10] || (_cache[10] = $event => (loadPlans()))
                }, "刷新队列")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_42, [
                  createElementVNode("div", {
                    class: "ks-sum-cell",
                    title: '报名 ' + (selected.value.signup_start || '—') + ' 起'
                  }, [
                    _cache[42] || (_cache[42] = createElementVNode("span", { class: "ks-sum-name" }, "报名窗口", -1)),
                    createElementVNode("b", _hoisted_44, toDisplayString(windowText(selected.value.signup_start, selected.value.signup_end)), 1)
                  ], 8, _hoisted_43),
                  createElementVNode("div", {
                    class: "ks-sum-cell",
                    title: '考试 ' + (selected.value.exam_start || '—') + ' 起'
                  }, [
                    _cache[43] || (_cache[43] = createElementVNode("span", { class: "ks-sum-name" }, "考试窗口", -1)),
                    createElementVNode("b", _hoisted_46, toDisplayString(windowText(selected.value.exam_start, selected.value.exam_end)), 1)
                  ], 8, _hoisted_45),
                  createElementVNode("div", _hoisted_47, [
                    _cache[44] || (_cache[44] = createElementVNode("span", { class: "ks-sum-name" }, "场次", -1)),
                    createElementVNode("b", _hoisted_48, toDisplayString(gate.value.session_cnt || 0) + " 场", 1)
                  ]),
                  createElementVNode("div", _hoisted_49, [
                    _cache[45] || (_cache[45] = createElementVNode("span", { class: "ks-sum-name" }, "容量合计", -1)),
                    createElementVNode("b", _hoisted_50, toDisplayString(gate.value.capacity_sum || 0), 1)
                  ]),
                  createElementVNode("div", _hoisted_51, [
                    _cache[46] || (_cache[46] = createElementVNode("span", { class: "ks-sum-name" }, "已分配合计", -1)),
                    createElementVNode("b", _hoisted_52, toDisplayString(gate.value.alloc_sum || 0), 1)
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["ks-sum-cell", { 'is-danger': gapNegative.value }])
                  }, [
                    _cache[47] || (_cache[47] = createElementVNode("span", { class: "ks-sum-name" }, "容量缺口", -1)),
                    createElementVNode("b", _hoisted_53, toDisplayString(gapSum.value), 1)
                  ], 2)
                ]),
                (gapNegative.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_54, "容量合计小于已分配合计，超容 " + toDisplayString(Math.abs(gapSum.value)) + " 人；本页只提示，改容量请到编排台", 1))
                  : createCommentVNode("", true),
                (tightOnly.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_55, [
                      _cache[48] || (_cache[48] = createElementVNode("span", null, "只看容量吃紧 / 超容场次", -1)),
                      createElementVNode("button", {
                        class: "ks-link",
                        onClick: _cache[11] || (_cache[11] = $event => (tightOnly.value = false))
                      }, "显示全部")
                    ]))
                  : createCommentVNode("", true),
                (sessionState.value === 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_56, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                        return createElementVNode("span", {
                          key: 'ssk-' + i,
                          class: "ks-skeleton-row"
                        })
                      }), 64))
                    ]))
                  : (sessionState.value === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_57, [
                        _cache[49] || (_cache[49] = createElementVNode("span", { class: "ks-state-icon" }, "!", -1)),
                        _cache[50] || (_cache[50] = createElementVNode("p", null, "场次加载失败", -1)),
                        createElementVNode("span", _hoisted_58, toDisplayString(sessionError.value), 1),
                        createElementVNode("button", {
                          class: "ks-link",
                          onClick: _cache[12] || (_cache[12] = $event => (loadSessions(selectedId.value)))
                        }, "重试")
                      ]))
                    : (sessionState.value === 'empty')
                      ? (openBlock(), createElementBlock("div", _hoisted_59, [
                          _cache[51] || (_cache[51] = createElementVNode("span", { class: "ks-state-icon" }, "∅", -1)),
                          _cache[52] || (_cache[52] = createElementVNode("p", null, "该计划还没排场次", -1)),
                          _cache[53] || (_cache[53] = createElementVNode("span", { class: "ks-state-sub" }, "发布放行要求至少一场，先去编排场次", -1)),
                          createElementVNode("button", {
                            class: "ks-link",
                            onClick: _cache[13] || (_cache[13] = (...args) => (_ctx.openOrchestrate && _ctx.openOrchestrate(...args)))
                          }, "编排场次")
                        ]))
                      : (!visibleSessions.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_60, [
                            _cache[54] || (_cache[54] = createElementVNode("span", { class: "ks-state-icon" }, "✓", -1)),
                            _cache[55] || (_cache[55] = createElementVNode("p", null, "没有吃紧或超容的场次", -1)),
                            _cache[56] || (_cache[56] = createElementVNode("span", { class: "ks-state-sub" }, "容量都还宽裕", -1)),
                            createElementVNode("button", {
                              class: "ks-link",
                              onClick: _cache[14] || (_cache[14] = $event => (tightOnly.value = false))
                            }, "显示全部场次")
                          ]))
                        : (openBlock(), createElementBlock("table", _hoisted_61, [
                            _cache[57] || (_cache[57] = createElementVNode("colgroup", null, [
                              createElementVNode("col", { style: {"width":"37%"} }),
                              createElementVNode("col", { style: {"width":"23%"} }),
                              createElementVNode("col", { style: {"width":"16%"} }),
                              createElementVNode("col", { style: {"width":"24%"} })
                            ], -1)),
                            _cache[58] || (_cache[58] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", null, "场次 / 考场"),
                                createElementVNode("th", null, "开考"),
                                createElementVNode("th", null, "分配 / 容量"),
                                createElementVNode("th", null, "缺口 / 状态")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(visibleSessions.value, (row) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: row.id,
                                  class: normalizeClass({ 'is-over': Number(row.gap_cnt) < 0, 'is-tight': isTight(row) }),
                                  title: '结束 ' + (row.end_time || '—') + ' · 监考 ' + (row.invigilator_name || '未设'),
                                  onClick: $event => (openSessionDetail(row))
                                }, [
                                  createElementVNode("td", null, [
                                    createElementVNode("button", {
                                      class: "ks-cell-link",
                                      title: row.title,
                                      onClick: withModifiers($event => (openSessionDetail(row)), ["stop"])
                                    }, toDisplayString(row.title), 9, _hoisted_63),
                                    createElementVNode("span", {
                                      class: "ks-td-sub",
                                      title: row.session_no + ' · ' + row.room_name + ' · 报名 ' + row.signup_cnt + ' 人'
                                    }, toDisplayString(row.session_no) + " · " + toDisplayString(row.room_name) + " · 报 " + toDisplayString(row.signup_cnt), 9, _hoisted_64)
                                  ]),
                                  createElementVNode("td", null, toDisplayString(row.start_time || '—'), 1),
                                  createElementVNode("td", {
                                    title: '已分配 ' + row.alloc_count + ' / 容量 ' + row.capacity
                                  }, toDisplayString(row.alloc_count) + " / " + toDisplayString(row.capacity), 9, _hoisted_65),
                                  createElementVNode("td", null, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["ks-gap", { 'is-over': Number(row.gap_cnt) < 0, 'is-tight': isTight(row) }])
                                    }, toDisplayString(row.gap_cnt), 3),
                                    createElementVNode("span", {
                                      class: normalizeClass(["ks-tag ks-tag--mini", useRateClass(row)])
                                    }, toDisplayString(useRateText(row)), 3)
                                  ])
                                ], 10, _hoisted_62))
                              }), 128))
                            ])
                          ]))
              ], 64))
        ]),
        createElementVNode("div", _hoisted_66, [
          createElementVNode("span", _hoisted_67, toDisplayString(sessionFoot.value), 1),
          createElementVNode("div", _hoisted_68, [
            createElementVNode("button", {
              class: "ks-link",
              disabled: !selected.value,
              onClick: openSessionList
            }, "全部场次", 8, _hoisted_69),
            createElementVNode("button", {
              class: "ks-btn-line",
              disabled: !selected.value,
              onClick: _cache[15] || (_cache[15] = (...args) => (_ctx.openOrchestrate && _ctx.openOrchestrate(...args)))
            }, "编排场次", 8, _hoisted_70)
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_71, [
        createElementVNode("div", _hoisted_72, [
          _cache[59] || (_cache[59] = createElementVNode("span", { class: "ks-col-title" }, "报名到数与催办", -1)),
          createElementVNode("span", _hoisted_73, toDisplayString(progressState.value === 'loading' ? '取数中' : '实时'), 1)
        ]),
        createElementVNode("div", _hoisted_74, [
          (!selected.value)
            ? (openBlock(), createElementBlock("div", _hoisted_75, [...(_cache[60] || (_cache[60] = [
                createElementVNode("span", { class: "ks-state-icon" }, "←", -1),
                createElementVNode("p", null, "选中计划后看报名到数", -1),
                createElementVNode("span", { class: "ks-state-sub" }, "三态计数与发布闸门都会在这里", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_76, [
                  createElementVNode("div", _hoisted_77, [
                    _cache[61] || (_cache[61] = createElementVNode("span", null, "报名到数", -1)),
                    createElementVNode("span", {
                      class: normalizeClass(["ks-deadline", 'is-' + (progress.value.deadline_state || 'open')])
                    }, toDisplayString(deadlineLabel.value), 3)
                  ]),
                  (progressState.value === 'loading')
                    ? (openBlock(), createElementBlock("div", _hoisted_78, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                          return createElementVNode("span", {
                            key: 'psk-' + i,
                            class: "ks-skeleton-row"
                          })
                        }), 64))
                      ]))
                    : (progressState.value === 'error')
                      ? (openBlock(), createElementBlock("div", _hoisted_79, [
                          _cache[62] || (_cache[62] = createElementVNode("p", null, "报名到数加载失败", -1)),
                          createElementVNode("button", {
                            class: "ks-link",
                            onClick: _cache[16] || (_cache[16] = $event => (loadProgress(selectedId.value)))
                          }, "重试")
                        ]))
                      : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                          createElementVNode("div", _hoisted_80, [
                            createElementVNode("strong", null, toDisplayString(progress.value.signup_total || 0), 1),
                            createElementVNode("span", null, "条报名 · 通过率 " + toDisplayString(progress.value.pass_rate || 0) + "%", 1)
                          ]),
                          createElementVNode("div", _hoisted_81, [
                            createElementVNode("i", {
                              style: normalizeStyle({ width: barWidth.value })
                            }, null, 4)
                          ]),
                          createElementVNode("div", _hoisted_82, [
                            createElementVNode("button", {
                              class: "ks-triple-btn is-pending",
                              onClick: _cache[17] || (_cache[17] = $event => (openUrge('待审')))
                            }, [
                              createElementVNode("b", null, toDisplayString(progress.value.pending_cnt || 0), 1),
                              _cache[63] || (_cache[63] = createElementVNode("span", null, "待审", -1))
                            ]),
                            createElementVNode("button", {
                              class: "ks-triple-btn is-passed",
                              onClick: _cache[18] || (_cache[18] = $event => (openUrge('已通过')))
                            }, [
                              createElementVNode("b", null, toDisplayString(progress.value.passed_cnt || 0), 1),
                              _cache[64] || (_cache[64] = createElementVNode("span", null, "已通过", -1))
                            ]),
                            createElementVNode("button", {
                              class: "ks-triple-btn is-rejected",
                              onClick: _cache[19] || (_cache[19] = $event => (openUrge('已驳回')))
                            }, [
                              createElementVNode("b", null, toDisplayString(progress.value.rejected_cnt || 0), 1),
                              _cache[65] || (_cache[65] = createElementVNode("span", null, "已驳回", -1))
                            ])
                          ]),
                          (tallyGap.value)
                            ? (openBlock(), createElementBlock("p", _hoisted_83, toDisplayString(tallyGap.value), 1))
                            : createCommentVNode("", true)
                        ], 64))
                ]),
                createElementVNode("div", _hoisted_84, [
                  createElementVNode("div", _hoisted_85, [
                    _cache[66] || (_cache[66] = createElementVNode("span", null, "催办", -1)),
                    createElementVNode("span", _hoisted_86, toDisplayString(urgeSummary.value), 1)
                  ]),
                  createElementVNode("div", _hoisted_87, [
                    createElementVNode("span", null, [
                      _cache[67] || (_cache[67] = createTextVNode("班组 ", -1)),
                      createElementVNode("b", null, toDisplayString(urgeStats.value.teams), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[68] || (_cache[68] = createTextVNode("已报 ", -1)),
                      createElementVNode("b", null, toDisplayString(progress.value.signup_total || 0), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[69] || (_cache[69] = createTextVNode("待审 ", -1)),
                      createElementVNode("b", null, toDisplayString(progress.value.pending_cnt || 0), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[70] || (_cache[70] = createTextVNode("最近提交 ", -1)),
                      createElementVNode("b", null, toDisplayString(progress.value.last_submit || '—'), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_88, [
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      plain: "",
                      disabled: !canUrge.value,
                      onClick: _cache[20] || (_cache[20] = $event => (openUrge('')))
                    }, {
                      default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                        createTextVNode("催办", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !selected.value,
                      onClick: goReview
                    }, {
                      default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                        createTextVNode("去审核页", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"])
                  ]),
                  (!canUrge.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_89, "报名已截止且无待审，催办按钮置灰"))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_90, [
                  createElementVNode("div", _hoisted_91, [
                    _cache[73] || (_cache[73] = createElementVNode("span", null, "发布放行闸门", -1)),
                    createElementVNode("span", {
                      class: normalizeClass(["ks-gate-verdict", gateBlocked.value ? 'is-block' : 'is-pass'])
                    }, toDisplayString(gateBlocked.value ? '未通过' : '可发布'), 3)
                  ]),
                  createElementVNode("ul", _hoisted_92, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(gateItems.value, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: 'gate-' + item.key,
                        class: normalizeClass(item.pass ? 'is-pass' : 'is-block')
                      }, [
                        _cache[74] || (_cache[74] = createElementVNode("span", { class: "ks-gate-dot" }, null, -1)),
                        createElementVNode("span", _hoisted_93, toDisplayString(item.name), 1),
                        createElementVNode("span", _hoisted_94, toDisplayString(item.value), 1)
                      ], 2))
                    }), 128))
                  ]),
                  (gate.value.block_reason)
                    ? (openBlock(), createElementBlock("p", _hoisted_95, toDisplayString(gate.value.block_reason), 1))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_96, [
                  createVNode(_component_el_button, {
                    class: "ks-btn-publish",
                    type: "primary",
                    loading: publishing.value,
                    disabled: publishDisabled.value,
                    onClick: openPublish
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(publishLabel.value), 1)
                    ]),
                    _: 1
                  }, 8, ["loading", "disabled"]),
                  createElementVNode("div", _hoisted_97, [
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !selected.value,
                      onClick: goAllocate
                    }, {
                      default: withCtx(() => [...(_cache[75] || (_cache[75] = [
                        createTextVNode("去分配", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !selected.value,
                      onClick: _ctx.openOrchestrate
                    }, {
                      default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                        createTextVNode("编排场次", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "onClick"])
                  ]),
                  createElementVNode("p", _hoisted_98, toDisplayString(publishHint.value), 1)
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: publishOpen.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((publishOpen).value = $event)),
      title: "发布这场考试计划",
      width: "520px",
      class: "ks-dialog",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: publishing.value,
          onClick: _cache[21] || (_cache[21] = $event => (publishOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[78] || (_cache[78] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: publishing.value,
          disabled: publishing.value || gateBlocked.value,
          onClick: confirmPublish
        }, {
          default: withCtx(() => [...(_cache[79] || (_cache[79] = [
            createTextVNode("确认发布", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        (selected.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createElementVNode("p", _hoisted_99, toDisplayString(selected.value.title), 1),
              createElementVNode("ul", _hoisted_100, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(gateItems.value, (item) => {
                  return (openBlock(), createElementBlock("li", {
                    key: 'dg-' + item.key,
                    class: normalizeClass(item.pass ? 'is-pass' : 'is-block')
                  }, [
                    _cache[77] || (_cache[77] = createElementVNode("span", { class: "ks-gate-dot" }, null, -1)),
                    createElementVNode("span", _hoisted_101, toDisplayString(item.name), 1),
                    createElementVNode("span", _hoisted_102, toDisplayString(item.value), 1)
                  ], 2))
                }), 128))
              ]),
              (gate.value.block_reason)
                ? (openBlock(), createElementBlock("p", _hoisted_103, "未通过：" + toDisplayString(gate.value.block_reason), 1))
                : (openBlock(), createElementBlock("p", _hoisted_104, "四项全过，发布后状态变为「已发布」，本页动作只读。")),
              (publishSteps.value.length)
                ? (openBlock(), createElementBlock("ol", _hoisted_105, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(publishSteps.value, (step) => {
                      return (openBlock(), createElementBlock("li", {
                        key: step.key,
                        class: normalizeClass('is-' + step.state)
                      }, toDisplayString(step.text), 3))
                    }), 128))
                  ]))
                : createCommentVNode("", true)
            ], 64))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: urgeOpen.value,
      "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((urgeOpen).value = $event)),
      title: "催办清单",
      width: "640px",
      class: "ks-dialog",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: copyUrgeText
        }, {
          default: withCtx(() => [...(_cache[83] || (_cache[83] = [
            createTextVNode("复制话术", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          plain: "",
          onClick: goReview
        }, {
          default: withCtx(() => [...(_cache[84] || (_cache[84] = [
            createTextVNode("去审核页", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[24] || (_cache[24] = $event => (urgeOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[85] || (_cache[85] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_106, toDisplayString(urgeTitle.value), 1),
        (urgeState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_107, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'usk-' + i,
                  class: "ks-skeleton-row"
                })
              }), 64))
            ]))
          : (urgeState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_108, [
                _cache[80] || (_cache[80] = createElementVNode("p", null, "催办清单加载失败", -1)),
                createElementVNode("button", {
                  class: "ks-link",
                  onClick: _cache[23] || (_cache[23] = $event => (openUrge(urgeFilter.value)))
                }, "重试")
              ]))
            : (urgeState.value === 'empty')
              ? (openBlock(), createElementBlock("div", _hoisted_109, [...(_cache[81] || (_cache[81] = [
                  createElementVNode("p", null, "该计划还没有班组报名", -1),
                  createElementVNode("span", { class: "ks-state-sub" }, "先让班组长到报送页报送", -1)
                ]))]))
              : (openBlock(), createElementBlock("table", _hoisted_110, [
                  _cache[82] || (_cache[82] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", null, "班组"),
                      createElementVNode("th", null, "已报"),
                      createElementVNode("th", null, "待审"),
                      createElementVNode("th", null, "已通过"),
                      createElementVNode("th", null, "已驳回"),
                      createElementVNode("th", null, "最近提交")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(urgeRows.value, (row) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: 'u-' + row.team_name
                      }, [
                        createElementVNode("td", null, toDisplayString(row.team_name), 1),
                        createElementVNode("td", null, toDisplayString(row.reported_cnt), 1),
                        createElementVNode("td", {
                          class: normalizeClass({ 'is-warn': Number(row.pending_cnt) > 0 })
                        }, toDisplayString(row.pending_cnt), 3),
                        createElementVNode("td", null, toDisplayString(row.passed_cnt), 1),
                        createElementVNode("td", {
                          class: normalizeClass({ 'is-danger-text': Number(row.rejected_cnt) > 0 })
                        }, toDisplayString(row.rejected_cnt), 3),
                        createElementVNode("td", null, toDisplayString(row.last_submit || '—'), 1)
                      ]))
                    }), 128))
                  ])
                ]))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: planOpen.value,
      "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((planOpen).value = $event)),
      title: planTitle.value,
      width: "80%",
      class: "ks-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (planOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: planPath.value,
              mode: "view",
              id: formId.value,
              onSuccess: _cache[26] || (_cache[26] = $event => (planOpen.value = false)),
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: sessionOpen.value,
      "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((sessionOpen).value = $event)),
      title: sessionTitle.value,
      width: "80%",
      class: "ks-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (sessionOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: sessionPath.value,
              mode: "view",
              id: sessionFormId.value,
              onSuccess: _cache[28] || (_cache[28] = $event => (sessionOpen.value = false)),
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: sessionListOpen.value,
      "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((sessionListOpen).value = $event)),
      title: "该计划的全部场次",
      width: "90%",
      class: "ks-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (sessionListOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: sessionListPath.value,
              mode: "view",
              preset: sessionListPreset.value,
              onSuccess: _cache[30] || (_cache[30] = $event => (sessionListOpen.value = false))
            }, null, 8, ["path", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a7f98ecc"]]);

export { Page, Page as default };
