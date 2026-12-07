const { ref, computed, reactive, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sh-desk",
  "data-page-archetype": "A5"
};
const _hoisted_2 = { class: "sh-top" };
const _hoisted_3 = { class: "sh-id" };
const _hoisted_4 = { class: "sh-sub" };
const _hoisted_5 = {
  class: "sh-kpis",
  role: "group",
  "aria-label": "本部门审核指标"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "sh-kpi-name" };
const _hoisted_8 = { class: "sh-kpi-num" };
const _hoisted_9 = { class: "sh-kpi-hint" };
const _hoisted_10 = { class: "sh-picks" };
const _hoisted_11 = { class: "sh-tool" };
const _hoisted_12 = { class: "sh-over-toggle" };
const _hoisted_13 = { class: "sh-picked" };
const _hoisted_14 = { class: "is-bad" };
const _hoisted_15 = { class: "sh-acts" };
const _hoisted_16 = {
  class: "sh-board",
  role: "group",
  "aria-label": "报名审核泳道"
};
const _hoisted_17 = ["data-lane"];
const _hoisted_18 = { class: "sh-lane-head" };
const _hoisted_19 = { class: "sh-lane-name" };
const _hoisted_20 = { class: "sh-lane-cnt" };
const _hoisted_21 = {
  key: 0,
  class: "sh-lane-sub"
};
const _hoisted_22 = { class: "is-over" };
const _hoisted_23 = {
  key: 1,
  class: "sh-lane-sub"
};
const _hoisted_24 = {
  key: 2,
  class: "sh-lane-sub"
};
const _hoisted_25 = { class: "sh-lane-body" };
const _hoisted_26 = {
  key: 0,
  class: "sh-skeleton",
  "aria-label": "加载中"
};
const _hoisted_27 = {
  key: 1,
  class: "sh-state sh-state--error"
};
const _hoisted_28 = { class: "sh-state-sub" };
const _hoisted_29 = {
  key: 2,
  class: "sh-state"
};
const _hoisted_30 = { class: "sh-state-main" };
const _hoisted_31 = { class: "sh-state-sub" };
const _hoisted_32 = ["aria-label", "onMousedown", "onKeydown"];
const _hoisted_33 = { class: "sh-card-main" };
const _hoisted_34 = { class: "sh-card-line1" };
const _hoisted_35 = { class: "sh-card-name" };
const _hoisted_36 = { class: "sh-tag sh-tag--work" };
const _hoisted_37 = { class: "sh-card-line2" };
const _hoisted_38 = ["title"];
const _hoisted_39 = { class: "sh-card-no" };
const _hoisted_40 = { class: "sh-card-line3" };
const _hoisted_41 = { class: "sh-card-time" };
const _hoisted_42 = {
  key: 0,
  class: "sh-over"
};
const _hoisted_43 = {
  key: 1,
  class: "sh-miss"
};
const _hoisted_44 = ["title"];
const _hoisted_45 = ["title"];
const _hoisted_46 = {
  key: 1,
  class: "sh-card-meta"
};
const _hoisted_47 = ["onClick"];
const _hoisted_48 = ["title", "onClick"];
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "sh-lane-foot" };
const _hoisted_51 = { class: "sh-lane-total" };
const _hoisted_52 = { class: "sh-foot" };
const _hoisted_53 = { class: "sh-foot-item" };
const _hoisted_54 = { class: "sh-foot-item" };
const _hoisted_55 = { class: "is-over" };
const _hoisted_56 = { class: "sh-foot-item" };
const _hoisted_57 = { class: "sh-foot-item" };
const _hoisted_58 = {
  key: 0,
  class: "sh-foot-warn"
};
const _hoisted_59 = { class: "sh-ghost-name" };
const _hoisted_60 = { class: "sh-ghost-work" };
const _hoisted_61 = {
  key: 0,
  class: "sh-state"
};
const _hoisted_62 = {
  key: 1,
  class: "sh-state sh-state--error"
};
const _hoisted_63 = { class: "sh-state-sub" };
const _hoisted_64 = { class: "sh-detail" };
const _hoisted_65 = { class: "sh-detail-row" };
const _hoisted_66 = { class: "sh-detail-row" };
const _hoisted_67 = { class: "sh-detail-row" };
const _hoisted_68 = { class: "sh-detail-row" };
const _hoisted_69 = { class: "sh-detail-row" };
const _hoisted_70 = { class: "sh-checks" };
const _hoisted_71 = { class: "sh-check-val" };
const _hoisted_72 = { class: "sh-check-val" };
const _hoisted_73 = { class: "sh-check-val" };
const _hoisted_74 = {
  key: 0,
  class: "sh-detail-block"
};
const _hoisted_75 = {
  key: 1,
  class: "sh-detail-block"
};
const _hoisted_76 = { class: "sh-reject-tip" };
const _hoisted_77 = {
  key: 0,
  class: "sh-reject-rows"
};
const _hoisted_78 = { class: "sh-batch-tip" };
const _hoisted_79 = { class: "is-bad" };
const _hoisted_80 = { class: "sh-batch-list" };
const TABLE = 'lc_kaoshi_baoming_safe_exam';
const LANE_SIZE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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

const LANE_KEYS = ['待审', '已通过', '已驳回'];
const SERVICE = {
  metrics: 'kaoshi_baoming_audit_metrics',
  cards: 'kaoshi_baoming_audit_lane_cards',
  cols: 'kaoshi_baoming_audit_column_stat',
  scope: 'kaoshi_baoming_audit_scope_options',
  detail: 'kaoshi_baoming_audit_row_detail',
  pass: 'kaoshi_baoming_audit_pass',
  reject: 'kaoshi_baoming_audit_reject'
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

const deptId = ref('105');
const deptName = ref('');
const auditUserId = ref('2');
const formPath = computed(() => '/app/' + appId + '/dynamic/' + TABLE + '/form');

const scopeLoading = ref(false);
const refreshing = ref(false);
const writing = ref(false);
const plans = ref([]);
const teams = ref([]);
const planId = ref('');
const teamName = ref('');

const metrics = ref({
  dept_name: '',
  total_cnt: 0,
  pending_cnt: 0,
  passed_cnt: 0,
  rejected_cnt: 0,
  cancel_cnt: 0,
  lane_sum: 0,
  overdue_cnt: 0,
  no_attach_cnt: 0,
  mismatch_cnt: 0
});
const colStat = ref({});

const laneState = reactive({
  待审: { loading: true, error: '', rows: [] },
  已通过: { loading: true, error: '', rows: [] },
  已驳回: { loading: true, error: '', rows: [] }
});
const lanePage = reactive({ 待审: 1, 已通过: 1, 已驳回: 1 });
const laneSeq = { 待审: 0, 已通过: 0, 已驳回: 0 };

const checked = ref({});
const keyword = ref('');
const onlyOverdue = ref(false);
const notice = ref('');
const noticeTone = ref('ok');
let noticeTimer = null;

const detailOpen = ref(false);
const detailRow = ref(null);
const detailState = ref('idle');
const detailError = ref('');
const detailData = ref({
  user_name: '',
  apply_no: '',
  work_name: '',
  plan_work_name: '',
  duty_state: '',
  attachment: '',
  attach_cnt: 0,
  plan_no: '',
  session_name: '',
  submit_fmt: '',
  reject_reason: '',
  audit_user_name: '',
  can_pass: '0',
  block_reason: ''
});

const formOpen = ref(false);
const formId = ref('');

const rejectOpen = ref(false);
const rejectRows = ref([]);
const rejectReason = ref('');
const rejectLen = computed(() => String(rejectReason.value || '').trim().length);

const batchOpen = ref(false);
const batchRows = ref([]);
const batchBlocked = ref([]);

const drag = reactive({ active: false, row: null, x: 0, y: 0, lane: '' });
let press = null;

const lanes = [
  { key: '待审', title: '待审', cls: 'sh-lane--pending' },
  { key: '已通过', title: '已通过', cls: 'sh-lane--passed' },
  { key: '已驳回', title: '已驳回', cls: 'sh-lane--rejected' }
];

const stateOf = (key) => laneState[key];
const statOf = (key) => colStat.value[key] || { cnt: 0, overdue_cnt: 0, no_attach_cnt: 0 };
const laneCount = (key) => n0(statOf(key).cnt);
const laneSum = computed(() => LANE_KEYS.reduce((sum, key) => sum + laneCount(key), 0));
const identityOk = computed(() => laneSum.value === n0(metrics.value.total_cnt));
const hasLocalFilter = computed(() => !!String(keyword.value || '').trim() || onlyOverdue.value);

const subText = computed(() => {
  const dept = metrics.value.dept_name || deptName.value || '本部门';
  const plan = plans.value.find((p) => String(p.id) === String(planId.value));
  const team = teamName.value || '全部班组';
  return dept + ' · ' + (plan ? plan.name : '全部计划') + ' · ' + team
});

const kpis = computed(() => [
  {
    key: 'pending',
    label: '待审',
    value: n0(metrics.value.pending_cnt),
    hint: '超期 ' + n0(metrics.value.overdue_cnt) + ' 条',
    tone: 'pending',
    on: !onlyOverdue.value && !String(keyword.value || '').trim()
  },
  {
    key: 'overdue',
    label: '超期',
    value: n0(metrics.value.overdue_cnt),
    hint: '超 24h 未处理',
    tone: 'over',
    on: onlyOverdue.value
  },
  {
    key: 'passed',
    label: '已通过',
    value: n0(metrics.value.passed_cnt),
    hint: '审核完成',
    tone: 'pass',
    on: false
  },
  {
    key: 'rejected',
    label: '已驳回',
    value: n0(metrics.value.rejected_cnt),
    hint: '取消 ' + n0(metrics.value.cancel_cnt) + ' 条',
    tone: 'reject',
    on: false
  }
]);

const checkedRows = computed(() => {
  const out = [];
  LANE_KEYS.forEach((key) => {
    laneState[key].rows.forEach((row) => {
      if (checked.value[row.id]) out.push(row);
    });
  });
  return out
});
const checkedPendingRows = computed(() => checkedRows.value.filter((row) => row.lane_key === '待审'));
const checkedPassableCount = computed(
  () => checkedPendingRows.value.filter((row) => String(row.can_pass) === '1').length
);
const checkedBlockedCount = computed(() => checkedPendingRows.value.length - checkedPassableCount.value);
const checkedCount = computed(() => checkedRows.value.length);
const checkedPendingCount = computed(() => checkedPendingRows.value.length);

const isOverdue = (row) => String(row.lane_key) === '待审' && String(row.overdue_flag) === '1';
const overdueText = (row) => {
  const hours = n0(row.overdue_hours);
  if (hours < 48) return hours + ' 小时'
  const days = Math.floor(hours / 24);
  const rest = hours % 24;
  return days + ' 天' + (rest ? ' ' + rest + ' 小时' : '')
};
const cardTone = (row) => {
  if (row.lane_key === '已通过') return 'passed'
  if (row.lane_key === '已驳回') return String(row.state_name) === '已取消' ? 'cancel' : 'rejected'
  return isOverdue(row) ? 'over' : 'pending'
};
const cardAria = (row) =>
  [row.user_name, row.work_name, row.state_name, isOverdue(row) ? '超期' : '', row.block_reason || '']
    .filter(Boolean)
    .join('，');
const checkTone = (ok) => (ok ? 'is-ok' : 'is-bad');

const laneEmptyTitle = (key) => {
  if (hasLocalFilter.value) return '当前筛选没有命中'
  if (!n0(metrics.value.total_cnt)) return '本部门还没有报名记录'
  return key === '待审' ? '本部门暂时没有待审报名' : '这一列还没有记录'
};
const laneEmptySub = (key) => {
  if (hasLocalFilter.value) return '换个关键词或关掉「仅看超期」再试'
  if (!n0(metrics.value.total_cnt)) return '等班组长报送后，这里会自动出现待审报名'
  return key === '待审' ? '等班组长提交新的报名后，卡片会出现在这一列' : '处理过的报名会落到这一列'
};
const laneDropClass = (key) => {
  if (!drag.active || !drag.lane || drag.lane !== key) return ''
  if (key === '待审') return 'is-drop-idle'
  if (key === '已通过') return String(drag.row && drag.row.can_pass) === '1' ? 'is-drop-ok' : 'is-drop-block'
  return 'is-drop-reject'
};

const visibleRows = (key) => {
  const rows = filterRows(key);
  return rows.slice((lanePage[key] - 1) * LANE_SIZE, lanePage[key] * LANE_SIZE)
};
const laneTotal = (key) => filterRows(key).length;
const filterRows = (key) => {
  const kw = String(keyword.value || '').trim();
  const onlyOver = onlyOverdue.value;
  return laneState[key].rows.filter((row) => {
    if (onlyOver && !isOverdue(row)) return false
    if (!kw) return true
    return (
      String(row.user_name || '').indexOf(kw) >= 0 ||
      String(row.apply_no || '').toUpperCase().indexOf(kw.toUpperCase()) >= 0
    )
  })
};

const flash = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'ok';
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.value = '';
  }, 6000);
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    const id = String(user.userId || user.id || '');
    if (id) auditUserId.value = id;
    const dept = String(user.deptId || user.dept_id || '');
    if (dept) deptId.value = dept;
    deptName.value = String(user.deptName || user.dept_name || '');
    if (user.nickName || user.nick_name) deptName.value = deptName.value || String(user.nickName || user.nick_name);
  } catch (e) {
    // 取不到账号时保留默认部门与审核人，页面仍可只读浏览
  }
};

const loadScope = async () => {
  scopeLoading.value = true;
  try {
    const res = await callService(SERVICE.scope, { deptId: deptId.value });
    const rows = rowsOf(res);
    plans.value = rows
      .filter((row) => row.row_type === 'plan')
      .map((row) => ({ id: String(row.id), name: row.name + (row.sub ? ' · ' + row.sub : '') }));
    teams.value = rows
      .filter((row) => row.row_type === 'team')
      .map((row) => ({ id: String(row.name), name: row.name + '（待审 ' + n0(row.pending_cnt) + '）' }));
    if (!planId.value && plans.value.length === 1) planId.value = plans.value[0].id;
  } catch (e) {
    flash('范围候选取数失败：' + msgOf(e), 'bad');
  } finally {
    scopeLoading.value = false;
  }
};

const loadMetrics = async () => {
  try {
    const res = await callService(SERVICE.metrics, {
      deptId: deptId.value,
      planId: planId.value,
      teamName: teamName.value
    });
    const row = firstOf(res) || {};
    metrics.value = {
      dept_name: row.dept_name || '',
      total_cnt: n0(row.total_cnt),
      pending_cnt: n0(row.pending_cnt),
      passed_cnt: n0(row.passed_cnt),
      rejected_cnt: n0(row.rejected_cnt),
      cancel_cnt: n0(row.cancel_cnt),
      lane_sum: n0(row.lane_sum),
      overdue_cnt: n0(row.overdue_cnt),
      no_attach_cnt: n0(row.no_attach_cnt),
      mismatch_cnt: n0(row.mismatch_cnt)
    };
  } catch (e) {
    flash('指标取数失败：' + msgOf(e), 'bad');
  }
};

const loadColStat = async () => {
  try {
    const res = await callService(SERVICE.cols, {
      deptId: deptId.value,
      planId: planId.value,
      teamName: teamName.value
    });
    const map = {};
    rowsOf(res).forEach((row) => {
      map[row.lane_key] = {
        cnt: n0(row.cnt),
        overdue_cnt: n0(row.overdue_cnt),
        no_attach_cnt: n0(row.no_attach_cnt)
      };
    });
    colStat.value = map;
  } catch (e) {
    flash('列头计数取数失败：' + msgOf(e), 'bad');
  }
};

const loadLane = async (key) => {
  const seq = ++laneSeq[key];
  laneState[key].loading = true;
  laneState[key].error = '';
  try {
    const res = await callService(SERVICE.cards, {
      deptId: deptId.value,
      planId: planId.value,
      teamName: teamName.value,
      lane: key
    });
    if (seq !== laneSeq[key]) return
    laneState[key].rows = rowsOf(res);
    laneState[key].loading = false;
    const maxPage = Math.max(1, Math.ceil(filterRows(key).length / LANE_SIZE));
    if (lanePage[key] > maxPage) lanePage[key] = maxPage;
  } catch (e) {
    if (seq !== laneSeq[key]) return
    laneState[key].loading = false;
    laneState[key].error = msgOf(e);
  }
};

const reload = async (fromUser) => {
  if (fromUser) refreshing.value = true;
  await Promise.all([loadMetrics(), loadColStat()].concat(LANE_KEYS.map((key) => loadLane(key))));
  if (fromUser) refreshing.value = false;
};

const onScopeChange = () => {
  checked.value = {};
  LANE_KEYS.forEach((key) => {
    lanePage[key] = 1;
  });
  reload(false);
};

const resetLocal = () => {
  keyword.value = '';
  onlyOverdue.value = false;
  LANE_KEYS.forEach((key) => {
    lanePage[key] = 1;
  });
};

const onKpi = (key) => {
  if (key === 'overdue') {
    onlyOverdue.value = !onlyOverdue.value;
  } else if (key === 'pending') {
    keyword.value = '';
    onlyOverdue.value = false;
  }
  LANE_KEYS.forEach((k) => {
    lanePage[k] = 1;
  });
};

const toggleCheck = (row) => {
  const next = Object.assign({}, checked.value);
  if (next[row.id]) delete next[row.id];
  else next[row.id] = true;
  checked.value = next;
};
const clearChecked = () => {
  checked.value = {};
};

const onCardDown = (event, row) => {
  if (event.button !== 0) return
  if (event.target && event.target.closest && event.target.closest('.sh-card-check')) return
  if (event.target && event.target.closest && event.target.closest('.sh-card-ops')) return
  press = { row: row, x: event.clientX, y: event.clientY, movable: String(row.lane_key) === '待审' };
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
};

const onMove = (event) => {
  if (!press || !press.movable) return
  if (!drag.active) {
    if (Math.abs(event.clientX - press.x) < 6 && Math.abs(event.clientY - press.y) < 6) return
    drag.active = true;
    drag.row = press.row;
  }
  drag.x = event.clientX;
  drag.y = event.clientY;
  const el = document.elementFromPoint(event.clientX, event.clientY);
  const laneEl = el && el.closest ? el.closest('.sh-lane') : null;
  drag.lane = laneEl ? laneEl.getAttribute('data-lane') : '';
};

const onUp = () => {
  window.removeEventListener('mousemove', onMove);
  window.removeEventListener('mouseup', onUp);
  const start = press;
  press = null;
  if (!start) return
  if (!drag.active) {
    openDetail(start.row);
    return
  }
  const target = drag.lane;
  const row = drag.row;
  drag.active = false;
  drag.row = null;
  drag.lane = '';
  drag.x = 0;
  drag.y = 0;
  if (!target || target === row.lane_key) return
  if (target === '已通过') dropPass(row);
  else if (target === '已驳回') openReject([row]);
};

const onDragEsc = (event) => {
  if (event.key !== 'Escape' || !drag.active) return
  drag.active = false;
  drag.row = null;
  drag.lane = '';
  press = null;
  window.removeEventListener('mousemove', onMove);
  window.removeEventListener('mouseup', onUp);
};

const onCardKey = (event, row) => {
  const key = String(event.key || '').toLowerCase();
  if (key === 'p') {
    event.preventDefault();
    dropPass(row);
  } else if (key === 'r') {
    event.preventDefault();
    openReject([row]);
  } else if (key === 'enter') {
    event.preventDefault();
    openDetail(row);
  }
};

const dropPass = async (row) => {
  if (String(row.lane_key) !== '待审') return
  if (String(row.can_pass) !== '1') {
    flash(row.user_name + ' 不可通过：' + (row.block_reason || '条件不满足'), 'bad');
    return
  }
  await submitPass([row.id]);
};

const submitPass = async (ids) => {
  if (!ids.length || writing.value) return
  writing.value = true;
  try {
    const res = await callService(SERVICE.pass, { ids: ids.join(','), auditUserId: auditUserId.value });
    const affected = affectedOf(res);
    flash('已通过 ' + affected + ' 条' + (affected < ids.length ? '，' + (ids.length - affected) + ' 条已被他人处理' : ''), affected ? 'ok' : 'bad');
    checked.value = {};
    await reload(false);
  } catch (e) {
    flash('通过失败：' + msgOf(e), 'bad');
  } finally {
    writing.value = false;
  }
};

const openBatchPass = () => {
  const rows = checkedPendingRows.value;
  batchRows.value = rows.filter((row) => String(row.can_pass) === '1');
  batchBlocked.value = rows.filter((row) => String(row.can_pass) !== '1');
  batchOpen.value = true;
};
const confirmBatchPass = async () => {
  const ids = batchRows.value.map((row) => row.id);
  batchOpen.value = false;
  await submitPass(ids);
};

const openBatchReject = () => {
  const rows = checkedPendingRows.value;
  if (!rows.length) return
  openReject(rows);
};

const openReject = (rows) => {
  detailOpen.value = false;
  rejectRows.value = rows.slice();
  rejectReason.value = '';
  rejectOpen.value = true;
};
const closeReject = () => {
  rejectOpen.value = false;
  rejectReason.value = '';
  rejectRows.value = [];
};
const confirmReject = async () => {
  if (rejectLen.value < 10 || writing.value) return
  writing.value = true;
  let ok = 0;
  try {
    for (const row of rejectRows.value) {
      const res = await callService(SERVICE.reject, {
        rowId: row.id,
        reason: String(rejectReason.value || '').trim(),
        auditUserId: auditUserId.value
      });
      if (affectedOf(res) > 0) ok += 1;
    }
    flash('已驳回 ' + ok + ' 条' + (ok < rejectRows.value.length ? '，' + (rejectRows.value.length - ok) + ' 条未变动' : ''), ok ? 'ok' : 'bad');
    closeReject();
    checked.value = {};
    await reload(false);
  } catch (e) {
    flash('驳回失败：' + msgOf(e), 'bad');
  } finally {
    writing.value = false;
  }
};

const openDetail = (row) => {
  detailRow.value = row;
  detailOpen.value = true;
  loadDetail(row);
};
const loadDetail = async (row) => {
  if (!row) return
  detailState.value = 'loading';
  detailError.value = '';
  try {
    const res = await callService(SERVICE.detail, { rowId: row.id, deptId: deptId.value });
    const data = firstOf(res);
    if (!data) {
      detailState.value = 'error';
      detailError.value = '没有取到这条报名的明细';
      return
    }
    detailData.value = Object.assign({}, detailData.value, data);
    detailState.value = 'ok';
  } catch (e) {
    detailState.value = 'error';
    detailError.value = msgOf(e);
  }
};
const passFromDetail = async () => {
  const row = detailRow.value;
  if (!row) return
  detailOpen.value = false;
  await dropPass(row);
};
const rejectFromDetail = () => {
  const row = detailRow.value;
  if (!row) return
  openReject([row]);
};
const openForm = () => {
  if (!detailRow.value) return
  detailOpen.value = false;
  formId.value = String(detailRow.value.id);
  formOpen.value = true;
};

onMounted(() => {
  loadUser();
  loadScope();
  reload(false);
  window.addEventListener('keydown', onDragEsc);
});

onBeforeUnmount(() => {
  if (noticeTimer) clearTimeout(noticeTimer);
  window.removeEventListener('keydown', onDragEsc);
  window.removeEventListener('mousemove', onMove);
  window.removeEventListener('mouseup', onUp);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[19] || (_cache[19] = createElementVNode("h2", { class: "sh-title" }, "部门负责人报名审核工作台", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(subText.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: 'kpi-' + k.key,
            class: normalizeClass(["sh-kpi", ['sh-kpi--' + k.tone, { 'is-on': k.on }]]),
            title: k.hint,
            onClick: $event => (onKpi(k.key))
          }, [
            createElementVNode("span", _hoisted_7, toDisplayString(k.label), 1),
            createElementVNode("strong", _hoisted_8, toDisplayString(k.value), 1),
            createElementVNode("span", _hoisted_9, toDisplayString(k.hint), 1)
          ], 10, _hoisted_6))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_select, {
          modelValue: planId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((planId).value = $event)),
          class: "sh-pick sh-pick--plan",
          size: "small",
          filterable: "",
          clearable: "",
          placeholder: "全部计划",
          disabled: !plans.value.length || scopeLoading.value,
          onChange: onScopeChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (p) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: 'plan-' + p.id,
                label: p.name,
                value: String(p.id)
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_select, {
          modelValue: teamName.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((teamName).value = $event)),
          class: "sh-pick sh-pick--team",
          size: "small",
          clearable: "",
          placeholder: "全部班组",
          disabled: !teams.value.length || scopeLoading.value,
          onChange: onScopeChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (t) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: 'team-' + t.id,
                label: t.name,
                value: t.id
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_button, {
          class: "sh-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[2] || (_cache[2] = $event => (reload(true)))
        }, {
          default: withCtx(() => [...(_cache[20] || (_cache[20] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["sh-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_11, [
      createVNode(_component_el_input, {
        modelValue: keyword.value,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
        class: "sh-search",
        size: "small",
        clearable: "",
        placeholder: "姓名 / 报名编号"
      }, null, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_12, [
        createVNode(_component_el_switch, {
          modelValue: onlyOverdue.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((onlyOverdue).value = $event)),
          size: "small"
        }, null, 8, ["modelValue"]),
        _cache[21] || (_cache[21] = createElementVNode("span", null, "仅看超期", -1))
      ]),
      createElementVNode("span", _hoisted_13, [
        _cache[22] || (_cache[22] = createTextVNode(" 已选 ", -1)),
        createElementVNode("b", null, toDisplayString(checkedCount.value), 1),
        _cache[23] || (_cache[23] = createTextVNode(" · 可过 ", -1)),
        createElementVNode("b", null, toDisplayString(checkedPassableCount.value), 1),
        _cache[24] || (_cache[24] = createTextVNode(" · 被挡 ", -1)),
        createElementVNode("b", _hoisted_14, toDisplayString(checkedBlockedCount.value), 1)
      ]),
      createElementVNode("div", _hoisted_15, [
        createVNode(_component_el_button, {
          class: "sh-btn-pass",
          size: "small",
          type: "primary",
          loading: writing.value,
          disabled: !checkedPassableCount.value || writing.value,
          title: checkedPassableCount.value ? '把已选可过卡批量推进到已通过' : '先勾选可放行的待审卡',
          onClick: openBatchPass
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode(" 批量通过 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled", "title"]),
        createVNode(_component_el_button, {
          class: "sh-btn-reject",
          size: "small",
          loading: writing.value,
          disabled: !checkedPendingCount.value || writing.value,
          title: checkedPendingCount.value ? '给已选待审卡填驳回原因' : '先勾选待审卡',
          onClick: openBatchReject
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode(" 批量驳回 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled", "title"]),
        createVNode(_component_el_button, {
          class: "sh-btn-clear",
          size: "small",
          text: "",
          disabled: !checkedCount.value,
          onClick: clearChecked
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode(" 清除选择 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]),
    createElementVNode("div", _hoisted_16, [
      (openBlock(), createElementBlock(Fragment, null, renderList(lanes, (lane) => {
        return createElementVNode("section", {
          key: 'lane-' + lane.key,
          class: normalizeClass(["sh-lane", [lane.cls, laneDropClass(lane.key)]]),
          "data-lane": lane.key
        }, [
          createElementVNode("header", _hoisted_18, [
            _cache[33] || (_cache[33] = createElementVNode("span", {
              class: "sh-lane-dot",
              "aria-hidden": "true"
            }, null, -1)),
            createElementVNode("span", _hoisted_19, toDisplayString(lane.title), 1),
            createElementVNode("span", _hoisted_20, toDisplayString(laneCount(lane.key)), 1),
            (lane.key === '待审')
              ? (openBlock(), createElementBlock("span", _hoisted_21, [
                  _cache[28] || (_cache[28] = createTextVNode(" 超期 ", -1)),
                  createElementVNode("b", _hoisted_22, toDisplayString(statOf('待审').overdue_cnt), 1),
                  _cache[29] || (_cache[29] = createTextVNode(" · 缺佐证 ", -1)),
                  createElementVNode("b", null, toDisplayString(statOf('待审').no_attach_cnt), 1)
                ]))
              : (lane.key === '已驳回')
                ? (openBlock(), createElementBlock("span", _hoisted_23, [
                    _cache[30] || (_cache[30] = createTextVNode(" 驳回 ", -1)),
                    createElementVNode("b", null, toDisplayString(metrics.value.rejected_cnt), 1),
                    _cache[31] || (_cache[31] = createTextVNode(" · 取消 ", -1)),
                    createElementVNode("b", null, toDisplayString(metrics.value.cancel_cnt), 1)
                  ]))
                : (openBlock(), createElementBlock("span", _hoisted_24, [
                    _cache[32] || (_cache[32] = createTextVNode("审核完成 ", -1)),
                    createElementVNode("b", null, toDisplayString(metrics.value.passed_cnt), 1)
                  ]))
          ]),
          createElementVNode("div", _hoisted_25, [
            (stateOf(lane.key).loading)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("span", {
                      key: 'sk-' + lane.key + n,
                      class: "sh-skeleton-row"
                    })
                  }), 64))
                ]))
              : (stateOf(lane.key).error)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    _cache[35] || (_cache[35] = createElementVNode("p", { class: "sh-state-main" }, "这一列取数失败", -1)),
                    createElementVNode("p", _hoisted_28, toDisplayString(stateOf(lane.key).error), 1),
                    createVNode(_component_el_button, {
                      class: "sh-retry",
                      size: "small",
                      onClick: $event => (loadLane(lane.key))
                    }, {
                      default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"])
                  ]))
                : (!laneTotal(lane.key))
                  ? (openBlock(), createElementBlock("div", _hoisted_29, [
                      createElementVNode("p", _hoisted_30, toDisplayString(laneEmptyTitle(lane.key)), 1),
                      createElementVNode("p", _hoisted_31, toDisplayString(laneEmptySub(lane.key)), 1),
                      (hasLocalFilter.value)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            class: "sh-state-act",
                            size: "small",
                            text: "",
                            onClick: resetLocal
                          }, {
                            default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                              createTextVNode("清除筛选", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(visibleRows(lane.key), (row) => {
                      return (openBlock(), createElementBlock("article", {
                        key: 'card-' + row.id,
                        class: normalizeClass(["sh-card", [cardTone(row), { 'is-checked': !!checked.value[row.id], 'is-over': isOverdue(row) }]]),
                        draggable: false,
                        tabindex: 0,
                        "aria-label": cardAria(row),
                        onMousedown: $event => (onCardDown($event, row)),
                        onKeydown: withModifiers($event => (onCardKey($event, row)), ["self"])
                      }, [
                        (row.lane_key === '待审')
                          ? (openBlock(), createElementBlock("div", {
                              key: 0,
                              class: "sh-card-check",
                              onMousedown: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"])),
                              onClick: _cache[6] || (_cache[6] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createVNode(_component_el_checkbox, {
                                "model-value": !!checked.value[row.id],
                                onChange: $event => (toggleCheck(row))
                              }, null, 8, ["model-value", "onChange"])
                            ], 32))
                          : createCommentVNode("", true),
                        createElementVNode("div", _hoisted_33, [
                          createElementVNode("p", _hoisted_34, [
                            createElementVNode("span", _hoisted_35, toDisplayString(row.user_name), 1),
                            createElementVNode("span", _hoisted_36, toDisplayString(row.work_name), 1),
                            (row.lane_key !== '待审')
                              ? (openBlock(), createElementBlock("span", {
                                  key: 0,
                                  class: normalizeClass(["sh-tag", 'sh-tag--' + cardTone(row)])
                                }, toDisplayString(row.state_name), 3))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("p", _hoisted_37, [
                            createElementVNode("span", {
                              class: "sh-card-plan",
                              title: row.plan_title
                            }, toDisplayString(row.plan_no || '未关联计划'), 9, _hoisted_38),
                            createElementVNode("span", _hoisted_39, toDisplayString(row.apply_no), 1)
                          ]),
                          createElementVNode("p", _hoisted_40, [
                            createElementVNode("span", _hoisted_41, toDisplayString(row.submit_fmt || '未记录提交时间'), 1),
                            (isOverdue(row))
                              ? (openBlock(), createElementBlock("span", _hoisted_42, "超期 " + toDisplayString(overdueText(row)), 1))
                              : createCommentVNode("", true),
                            (row.lane_key === '待审' && (!row.attach_flag || row.attach_flag === '0'))
                              ? (openBlock(), createElementBlock("span", _hoisted_43, "缺佐证"))
                              : (row.can_pass !== '1' && row.lane_key === '待审')
                                ? (openBlock(), createElementBlock("span", {
                                    key: 2,
                                    class: "sh-miss",
                                    title: row.block_reason
                                  }, " 不可放行 ", 8, _hoisted_44))
                                : createCommentVNode("", true)
                          ]),
                          (row.lane_key === '已驳回' && row.reject_reason)
                            ? (openBlock(), createElementBlock("p", {
                                key: 0,
                                class: "sh-card-reason",
                                title: row.reject_reason
                              }, toDisplayString(row.reject_reason), 9, _hoisted_45))
                            : (row.lane_key !== '待审')
                              ? (openBlock(), createElementBlock("p", _hoisted_46, " 工种 " + toDisplayString(row.work_name) + " / 计划 " + toDisplayString(row.plan_work_name || '未设') + " · 审核人 " + toDisplayString(row.audit_user_name || '—'), 1))
                              : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", {
                          class: "sh-card-ops",
                          onMousedown: _cache[7] || (_cache[7] = withModifiers(() => {}, ["stop"])),
                          onClick: _cache[8] || (_cache[8] = withModifiers(() => {}, ["stop"]))
                        }, [
                          createElementVNode("button", {
                            class: "sh-mini",
                            type: "button",
                            onClick: $event => (openDetail(row))
                          }, "详情", 8, _hoisted_47),
                          (row.lane_key === '待审')
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                class: "sh-mini sh-mini--pass",
                                type: "button",
                                title: row.can_pass === '1' ? '通过这一条' : row.block_reason,
                                onClick: $event => (dropPass(row))
                              }, " 通过 ", 8, _hoisted_48))
                            : createCommentVNode("", true),
                          (row.lane_key === '待审')
                            ? (openBlock(), createElementBlock("button", {
                                key: 1,
                                class: "sh-mini sh-mini--reject",
                                type: "button",
                                onClick: $event => (openReject([row]))
                              }, " 驳回 ", 8, _hoisted_49))
                            : createCommentVNode("", true)
                        ], 32)
                      ], 42, _hoisted_32))
                    }), 128))
          ]),
          createElementVNode("footer", _hoisted_50, [
            createElementVNode("span", _hoisted_51, "共 " + toDisplayString(laneTotal(lane.key)) + " 条", 1),
            createVNode(_component_el_pagination, {
              "current-page": lanePage[lane.key],
              "onUpdate:currentPage": $event => ((lanePage[lane.key]) = $event),
              class: "sh-pager",
              small: "",
              background: "",
              layout: "prev, pager, next",
              "page-size": LANE_SIZE,
              total: laneTotal(lane.key)
            }, null, 8, ["current-page", "onUpdate:currentPage", "total"])
          ])
        ], 10, _hoisted_17)
      }), 64))
    ]),
    createElementVNode("footer", _hoisted_52, [
      createElementVNode("span", _hoisted_53, [
        _cache[37] || (_cache[37] = createTextVNode("待审 ", -1)),
        createElementVNode("b", null, toDisplayString(metrics.value.pending_cnt), 1)
      ]),
      createElementVNode("span", _hoisted_54, [
        _cache[38] || (_cache[38] = createTextVNode("超期 ", -1)),
        createElementVNode("b", _hoisted_55, toDisplayString(metrics.value.overdue_cnt), 1)
      ]),
      createElementVNode("span", _hoisted_56, [
        _cache[39] || (_cache[39] = createTextVNode("已通过 ", -1)),
        createElementVNode("b", null, toDisplayString(metrics.value.passed_cnt), 1)
      ]),
      createElementVNode("span", _hoisted_57, [
        _cache[40] || (_cache[40] = createTextVNode("已驳回 ", -1)),
        createElementVNode("b", null, toDisplayString(metrics.value.rejected_cnt), 1)
      ]),
      createElementVNode("span", {
        class: normalizeClass(["sh-foot-eq", { 'is-bad': !identityOk.value }])
      }, [
        _cache[41] || (_cache[41] = createTextVNode(" 三列合计 ", -1)),
        createElementVNode("b", null, toDisplayString(laneSum.value), 1),
        _cache[42] || (_cache[42] = createTextVNode(" ＝ 部门报名 ", -1)),
        createElementVNode("b", null, toDisplayString(metrics.value.total_cnt), 1),
        (Number(metrics.value.cancel_cnt))
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode("（已驳回列含取消 " + toDisplayString(metrics.value.cancel_cnt) + "）", 1)
            ], 64))
          : createCommentVNode("", true)
      ], 2),
      (!identityOk.value)
        ? (openBlock(), createElementBlock("span", _hoisted_58, "数不一致，请刷新"))
        : createCommentVNode("", true)
    ]),
    (drag.active)
      ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: "sh-ghost",
          style: normalizeStyle({ left: drag.x + 'px', top: drag.y + 'px' })
        }, [
          createElementVNode("span", _hoisted_59, toDisplayString(drag.row && drag.row.user_name), 1),
          createElementVNode("span", _hoisted_60, toDisplayString(drag.row && drag.row.work_name), 1)
        ], 4))
      : createCommentVNode("", true),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((detailOpen).value = $event)),
      title: "报名审核详情",
      width: "720px",
      class: "sh-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[10] || (_cache[10] = $event => (detailOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          onClick: openForm
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode("完整表单", -1)
          ]))]),
          _: 1
        }),
        (detailRow.value && detailRow.value.lane_key === '待审')
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              size: "small",
              disabled: writing.value,
              onClick: rejectFromDetail
            }, {
              default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                createTextVNode(" 驳回 ", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]))
          : createCommentVNode("", true),
        (detailRow.value && detailRow.value.lane_key === '待审')
          ? (openBlock(), createBlock(_component_el_button, {
              key: 1,
              size: "small",
              type: "primary",
              loading: writing.value,
              disabled: detailData.value.can_pass !== '1' || writing.value,
              title: detailData.value.can_pass === '1' ? '通过这一条' : detailData.value.block_reason,
              onClick: passFromDetail
            }, {
              default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                createTextVNode(" 通过 ", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled", "title"]))
          : createCommentVNode("", true)
      ]),
      default: withCtx(() => [
        (detailState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_61, [...(_cache[43] || (_cache[43] = [
              createElementVNode("p", { class: "sh-state-main" }, "加载中…", -1)
            ]))]))
          : (detailState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_62, [
                _cache[45] || (_cache[45] = createElementVNode("p", { class: "sh-state-main" }, "详情取数失败", -1)),
                createElementVNode("p", _hoisted_63, toDisplayString(detailError.value), 1),
                createVNode(_component_el_button, {
                  class: "sh-retry",
                  size: "small",
                  onClick: _cache[9] || (_cache[9] = $event => (loadDetail(detailRow.value)))
                }, {
                  default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("dl", _hoisted_64, [
                  createElementVNode("div", _hoisted_65, [
                    _cache[46] || (_cache[46] = createElementVNode("dt", null, "报名人 / 账号", -1)),
                    createElementVNode("dd", null, toDisplayString(detailData.value.user_name) + " · " + toDisplayString(detailData.value.duty_state), 1)
                  ]),
                  createElementVNode("div", _hoisted_66, [
                    _cache[47] || (_cache[47] = createElementVNode("dt", null, "报名编号", -1)),
                    createElementVNode("dd", null, toDisplayString(detailData.value.apply_no), 1)
                  ]),
                  createElementVNode("div", _hoisted_67, [
                    _cache[48] || (_cache[48] = createElementVNode("dt", null, "计划 / 场次", -1)),
                    createElementVNode("dd", null, toDisplayString(detailData.value.plan_no || '未关联计划') + " · " + toDisplayString(detailData.value.session_name || '未排场次'), 1)
                  ]),
                  createElementVNode("div", _hoisted_68, [
                    _cache[49] || (_cache[49] = createElementVNode("dt", null, "提交时间", -1)),
                    createElementVNode("dd", null, toDisplayString(detailData.value.submit_fmt || '未记录'), 1)
                  ]),
                  createElementVNode("div", _hoisted_69, [
                    _cache[50] || (_cache[50] = createElementVNode("dt", null, "审核人", -1)),
                    createElementVNode("dd", null, toDisplayString(detailData.value.audit_user_name || '未审核'), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_70, [
                  _cache[54] || (_cache[54] = createElementVNode("p", { class: "sh-checks-title" }, "三检（不通过则挡通过）", -1)),
                  createElementVNode("div", {
                    class: normalizeClass(["sh-check-row", checkTone(detailData.value.work_name === detailData.value.plan_work_name)])
                  }, [
                    _cache[51] || (_cache[51] = createElementVNode("span", { class: "sh-check-name" }, "工种对得上", -1)),
                    createElementVNode("span", _hoisted_71, "报名 " + toDisplayString(detailData.value.work_name) + " / 计划 " + toDisplayString(detailData.value.plan_work_name || '未设'), 1)
                  ], 2),
                  createElementVNode("div", {
                    class: normalizeClass(["sh-check-row", checkTone(detailData.value.duty_state === '在岗')])
                  }, [
                    _cache[52] || (_cache[52] = createElementVNode("span", { class: "sh-check-name" }, "在岗", -1)),
                    createElementVNode("span", _hoisted_72, toDisplayString(detailData.value.duty_state), 1)
                  ], 2),
                  createElementVNode("div", {
                    class: normalizeClass(["sh-check-row", checkTone(Number(detailData.value.attach_cnt) > 0)])
                  }, [
                    _cache[53] || (_cache[53] = createElementVNode("span", { class: "sh-check-name" }, "佐证", -1)),
                    createElementVNode("span", _hoisted_73, toDisplayString(Number(detailData.value.attach_cnt) > 0 ? detailData.value.attachment : '缺佐证'), 1)
                  ], 2)
                ]),
                (detailData.value.block_reason)
                  ? (openBlock(), createElementBlock("p", _hoisted_74, "拦截原因：" + toDisplayString(detailData.value.block_reason), 1))
                  : createCommentVNode("", true),
                (detailData.value.reject_reason)
                  ? (openBlock(), createElementBlock("p", _hoisted_75, "上次驳回原因：" + toDisplayString(detailData.value.reject_reason), 1))
                  : createCommentVNode("", true)
              ], 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formOpen).value = $event)),
      title: "报名原始表单",
      width: "80%",
      class: "sh-dialog",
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
              onSuccess: _cache[12] || (_cache[12] = $event => (formOpen.value = false)),
              onSwitchMode: _cache[13] || (_cache[13] = $event => (formOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: rejectOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((rejectOpen).value = $event)),
      title: "驳回报名",
      width: "520px",
      class: "sh-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: closeReject
        }, {
          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          class: "sh-reject-ok",
          loading: writing.value,
          disabled: rejectLen.value < 10 || writing.value,
          onClick: confirmReject
        }, {
          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
            createTextVNode(" 确认驳回 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_76, [
          _cache[59] || (_cache[59] = createTextVNode(" 将对 ", -1)),
          createElementVNode("b", null, toDisplayString(rejectRows.value.length), 1),
          _cache[60] || (_cache[60] = createTextVNode(" 条待审报名写驳回原因；原因不少于 ", -1)),
          _cache[61] || (_cache[61] = createElementVNode("b", null, "10", -1)),
          _cache[62] || (_cache[62] = createTextVNode(" 个字，取消不写库。 ", -1))
        ]),
        (rejectRows.value.length)
          ? (openBlock(), createElementBlock("p", _hoisted_77, toDisplayString(rejectRows.value.map((r) => r.user_name).join('、')), 1))
          : createCommentVNode("", true),
        createVNode(_component_el_input, {
          modelValue: rejectReason.value,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((rejectReason).value = $event)),
          class: "sh-reject-input",
          type: "textarea",
          rows: 4,
          maxlength: "180",
          "show-word-limit": "",
          placeholder: "写清缺什么（例：缺电工作业证扫描件，请补交后再报）"
        }, null, 8, ["modelValue"]),
        createElementVNode("p", {
          class: normalizeClass(["sh-reject-count", { 'is-ok': rejectLen.value >= 10 }])
        }, [
          createTextVNode(" 已写 " + toDisplayString(rejectLen.value) + " 字", 1),
          (rejectLen.value < 10)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createTextVNode("，还差 " + toDisplayString(10 - rejectLen.value) + " 字", 1)
              ], 64))
            : createCommentVNode("", true)
        ], 2)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: batchOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((batchOpen).value = $event)),
      title: "批量通过确认",
      width: "600px",
      class: "sh-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[17] || (_cache[17] = $event => (batchOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[68] || (_cache[68] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          class: "sh-batch-ok",
          loading: writing.value,
          disabled: !batchRows.value.length || writing.value,
          onClick: confirmBatchPass
        }, {
          default: withCtx(() => [
            createTextVNode(" 确认通过 " + toDisplayString(batchRows.value.length) + " 条 ", 1)
          ]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_78, [
          _cache[65] || (_cache[65] = createTextVNode(" 本次提交 ", -1)),
          createElementVNode("b", null, toDisplayString(batchRows.value.length), 1),
          _cache[66] || (_cache[66] = createTextVNode(" 条，被挡 ", -1)),
          createElementVNode("b", _hoisted_79, toDisplayString(batchBlocked.value.length), 1),
          _cache[67] || (_cache[67] = createTextVNode(" 条（被挡不写库）。 ", -1))
        ]),
        createElementVNode("ul", _hoisted_80, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(batchRows.value, (row) => {
            return (openBlock(), createElementBlock("li", {
              key: 'bp-' + row.id,
              class: "sh-batch-item is-ok"
            }, toDisplayString(row.user_name) + " · " + toDisplayString(row.work_name) + " · " + toDisplayString(row.apply_no), 1))
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(batchBlocked.value, (row) => {
            return (openBlock(), createElementBlock("li", {
              key: 'bb-' + row.id,
              class: "sh-batch-item is-bad"
            }, toDisplayString(row.user_name) + " · " + toDisplayString(row.block_reason), 1))
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-69537d81"]]);

export { Page, Page as default };
