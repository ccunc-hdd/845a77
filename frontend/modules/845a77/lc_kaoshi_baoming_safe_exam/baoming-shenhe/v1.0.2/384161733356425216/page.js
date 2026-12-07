const { ref, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createTextVNode, createCommentVNode, createBlock, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bs-root",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "bs-top" };
const _hoisted_3 = { class: "bs-id" };
const _hoisted_4 = ["title"];
const _hoisted_5 = {
  class: "bs-kpis",
  role: "group",
  "aria-label": "审核队列指标"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "bs-kpi-name" };
const _hoisted_8 = { class: "bs-kpi-num" };
const _hoisted_9 = { class: "bs-kpi-hint" };
const _hoisted_10 = { class: "bs-headacts" };
const _hoisted_11 = { class: "bs-export-cnt" };
const _hoisted_12 = { class: "bs-body" };
const _hoisted_13 = {
  class: "bs-queue",
  "aria-label": "待审队列"
};
const _hoisted_14 = { class: "bs-queue-head" };
const _hoisted_15 = { class: "bs-queue-row" };
const _hoisted_16 = { class: "bs-queue-cnt" };
const _hoisted_17 = {
  class: "bs-chips",
  role: "group",
  "aria-label": "班组筛选"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = {
  key: 0,
  class: "bs-quickline"
};
const _hoisted_20 = {
  key: 1,
  class: "bs-receipt"
};
const _hoisted_21 = {
  key: 0,
  class: "bs-skel",
  "aria-label": "加载中"
};
const _hoisted_22 = {
  key: 1,
  class: "bs-state is-error"
};
const _hoisted_23 = { class: "bs-state-sub" };
const _hoisted_24 = {
  key: 2,
  class: "bs-state is-empty"
};
const _hoisted_25 = { class: "bs-state-main" };
const _hoisted_26 = { class: "bs-state-acts" };
const _hoisted_27 = ["id", "aria-selected", "onClick"];
const _hoisted_28 = { class: "bs-card-main" };
const _hoisted_29 = { class: "bs-card-l1" };
const _hoisted_30 = { class: "bs-card-no" };
const _hoisted_31 = { class: "bs-card-team" };
const _hoisted_32 = {
  key: 0,
  class: "bs-mini is-over"
};
const _hoisted_33 = {
  key: 1,
  class: "bs-mini is-fresh"
};
const _hoisted_34 = { class: "bs-card-l2" };
const _hoisted_35 = { class: "bs-work" };
const _hoisted_36 = { class: "bs-card-time" };
const _hoisted_37 = {
  key: 0,
  class: "bs-card-l3"
};
const _hoisted_38 = { class: "bs-queue-foot" };
const _hoisted_39 = {
  class: "bs-sheet",
  "aria-label": "资格审核单"
};
const _hoisted_40 = { class: "bs-sheet-head" };
const _hoisted_41 = { class: "bs-sheet-id" };
const _hoisted_42 = { class: "bs-sheet-no" };
const _hoisted_43 = { class: "bs-step" };
const _hoisted_44 = { class: "bs-sheet-body" };
const _hoisted_45 = {
  key: 0,
  class: "bs-sheet-skel",
  "aria-label": "加载中"
};
const _hoisted_46 = {
  key: 1,
  class: "bs-state is-error"
};
const _hoisted_47 = { class: "bs-state-sub" };
const _hoisted_48 = {
  key: 2,
  class: "bs-state is-empty"
};
const _hoisted_49 = { class: "bs-block" };
const _hoisted_50 = { class: "bs-facts" };
const _hoisted_51 = { class: "bs-fact" };
const _hoisted_52 = ["title"];
const _hoisted_53 = { class: "bs-fact" };
const _hoisted_54 = { class: "bs-fact" };
const _hoisted_55 = { class: "bs-fact" };
const _hoisted_56 = { class: "bs-fact" };
const _hoisted_57 = ["title"];
const _hoisted_58 = { key: 0 };
const _hoisted_59 = { class: "bs-fact" };
const _hoisted_60 = ["title"];
const _hoisted_61 = { class: "bs-fact" };
const _hoisted_62 = { class: "bs-fact" };
const _hoisted_63 = {
  key: 0,
  class: "bs-fact"
};
const _hoisted_64 = {
  key: 1,
  class: "bs-fact"
};
const _hoisted_65 = {
  key: 0,
  class: "bs-reject-echo"
};
const _hoisted_66 = { class: "bs-block" };
const _hoisted_67 = { class: "bs-checks" };
const _hoisted_68 = { class: "bs-check-ico" };
const _hoisted_69 = { class: "bs-check-val" };
const _hoisted_70 = { class: "bs-check-ico" };
const _hoisted_71 = { class: "bs-check-val" };
const _hoisted_72 = { class: "bs-check-ico" };
const _hoisted_73 = { class: "bs-check-val" };
const _hoisted_74 = { class: "bs-block" };
const _hoisted_75 = { class: "bs-block-head" };
const _hoisted_76 = { class: "bs-block-cnt" };
const _hoisted_77 = {
  key: 0,
  class: "bs-files"
};
const _hoisted_78 = { class: "bs-file-body" };
const _hoisted_79 = { class: "bs-file-name" };
const _hoisted_80 = ["title"];
const _hoisted_81 = {
  key: 1,
  class: "bs-files-empty"
};
const _hoisted_82 = { class: "bs-actions" };
const _hoisted_83 = { class: "bs-reason" };
const _hoisted_84 = { class: "bs-actbox" };
const _hoisted_85 = ["title"];
const _hoisted_86 = { class: "bs-actbtns" };
const _hoisted_87 = { class: "bs-confirm" };
const _hoisted_88 = { class: "bs-confirm-line" };
const _hoisted_89 = { class: "bs-confirm-list" };
const _hoisted_90 = { class: "bs-confirm" };
const _hoisted_91 = { class: "bs-confirm-line" };
const _hoisted_92 = { class: "bs-confirm-reason" };
const _hoisted_93 = { class: "bs-confirm-warn" };
const _hoisted_94 = { class: "bs-export-head" };
const _hoisted_95 = {
  key: 0,
  class: "is-bad"
};
const _hoisted_96 = {
  key: 1,
  class: "is-ok"
};
const _hoisted_97 = {
  key: 0,
  class: "bs-skel",
  "aria-label": "加载中"
};
const _hoisted_98 = {
  key: 1,
  class: "bs-state is-error"
};
const _hoisted_99 = { class: "bs-state-sub" };
const _hoisted_100 = {
  key: 2,
  class: "bs-state is-empty"
};
const TABLE = 'lc_kaoshi_baoming_safe_exam';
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
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const SERVICE = {
  pending: 'kaoshi_baoming_shenhe_pending',
  detail: 'kaoshi_baoming_shenhe_detail',
  metrics: 'kaoshi_baoming_shenhe_metrics',
  teams: 'kaoshi_baoming_shenhe_team_stat',
  ready: 'kaoshi_baoming_shenhe_ready_list',
  pass: 'kaoshi_baoming_shenhe_pass',
  reject: 'kaoshi_baoming_shenhe_reject'
};
const AUDIT_USER_ID = (() => {
  const user = window.__HC_USER__ || {};
  const value = user.userId || user.id || window.__HC_USER_ID__;
  return value ? String(value) : '2'
})();

const callService = (code, body) =>
  request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const data = payloadOf(res);
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  if (data && data.data && Array.isArray(data.data.rows)) return data.data.rows
  return []
};
const totalOf = (res) => {
  const data = payloadOf(res);
  if (Array.isArray(data)) return data.length
  return Number(data && data.total) || rowsOf(res).length
};
const affectedOf = (res) => {
  const data = payloadOf(res);
  if (typeof data === 'number') return data
  if (Array.isArray(data)) return Number((data[0] && data[0].affected) || 0)
  return Number((data && data.affected) || 0)
};
const msgOf = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const n0 = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v) || 0);

const metrics = ref({});
const teams = ref([]);
const queueBody = ref(null);
const allRows = ref([]);
const queueTotal = ref(0);
const page = ref(1);
const queueLoading = ref(true);
const queueError = ref('');
const keyword = ref('');
const teamName = ref('');
const quick = ref('');
const lastKeyword = ref('');
const selectedId = ref('');
const detail = ref({});
const detailLoading = ref(false);
const detailError = ref('');
const rejectReason = ref('');
const writing = ref(false);
const refreshing = ref(false);
const notice = ref('');
const noticeTone = ref('ok');
const lastReceipt = ref('');
const formOpen = ref(false);
const passOpen = ref(false);
const rejectOpen = ref(false);
const exportOpen = ref(false);
const exportLoading = ref(false);
const exportError = ref('');
const readyRows = ref([]);
const readyTotal = ref(0);

let queueSeq = 0;
let detailSeq = 0;
let kwTimer = null;
let noticeTimer = null;

const formPath = computed(() => '/app/' + appId + '/dynamic/' + TABLE + '/form');

const pageRows = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return allRows.value.slice(start, start + PAGE_SIZE)
});
const currentIndex = computed(() =>
  allRows.value.findIndex((row) => String(row.id) === String(selectedId.value))
);
const hasPrev = computed(() => currentIndex.value > 0);
const hasNext = computed(
  () => currentIndex.value >= 0 && currentIndex.value < allRows.value.length - 1
);

const rejectLen = computed(() => rejectReason.value.trim().length);
const isPending = computed(() => String(detail.value.state_name || '') === '待审');
const canTypeReason = computed(() => !!detail.value.id && isPending.value && !writing.value);
const canPass = computed(
  () =>
    !!detail.value.id &&
    isPending.value &&
    String(detail.value.can_pass) === '1' &&
    !detailLoading.value &&
    !writing.value
);
const canReject = computed(
  () => !!detail.value.id && isPending.value && rejectLen.value >= 10 && !writing.value
);
const blockTip = computed(() => {
  if (!detail.value.id) return ''
  if (!isPending.value) return '该条已处置：' + (detail.value.state_name || '')
  if (String(detail.value.can_pass) === '1') return ''
  return detail.value.block_reason || '资格未通过'
});

const subText = computed(() => {
  const row = metrics.value;
  return '待审 ' + n0(row.pending_cnt) + ' 条 · 可放行 ' + n0(row.passable_cnt) + ' 条'
});
const asOfText = computed(() => '数据时间：' + (metrics.value.as_of || '加载中'));
const quickLabel = computed(() => {
  if (quick.value === 'passable') return '只看可放行'
  if (quick.value === 'blocked') return '只看缺佐证/不匹配'
  if (quick.value === 'overdue') return '只看超期'
  return '全部待审'
});
const kpis = computed(() => [
  {
    key: 'pending',
    label: '待审',
    value: n0(metrics.value.pending_cnt),
    tone: 'pending',
    hint: '这轮待核报名',
    on: !quick.value
  },
  {
    key: 'passable',
    label: '可放行',
    value: n0(metrics.value.passable_cnt),
    tone: 'pass',
    hint: '三检齐全',
    on: quick.value === 'passable'
  },
  {
    key: 'blocked',
    label: '缺佐证/不匹配',
    value: n0(metrics.value.blocked_cnt),
    tone: 'block',
    hint: '点开只看被挡',
    on: quick.value === 'blocked'
  },
  {
    key: 'passed',
    label: '已通过',
    value: n0(metrics.value.passed_cnt),
    tone: 'done',
    hint: '点开汇总可分配',
    on: exportOpen.value
  }
]);

const attachFiles = computed(() => {
  const raw = String(detail.value.attachment || '');
  if (!raw) return []
  return raw
    .split(/[,;]/)
    .map((item) => item.trim())
    .filter((item) => item)
});
const exportMismatch = computed(
  () =>
    !exportLoading.value &&
    !exportError.value &&
    readyTotal.value !== n0(metrics.value.passed_cnt)
);

const fileName = (path) => {
  const text = String(path || '');
  const index = text.lastIndexOf('/');
  return index >= 0 ? text.slice(index + 1) : text
};

const pushNotice = (message, tone) => {
  notice.value = message;
  noticeTone.value = tone || 'ok';
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.value = '';
  }, 4200);
};

const isSelected = (row) => String(row.id) === String(selectedId.value);

const loadMetrics = async () => {
  try {
    const res = await callService(SERVICE.metrics, {});
    const hit = rowsOf(res)[0];
    if (hit) metrics.value = hit;
  } catch (e) {
    pushNotice('指标取数失败：' + msgOf(e), 'bad');
  }
};

const loadTeams = async () => {
  try {
    const res = await callService(SERVICE.teams, {});
    teams.value = rowsOf(res);
  } catch (e) {
    teams.value = [];
  }
};

const selectRow = async (row) => {
  if (!row) return
  const index = allRows.value.findIndex((item) => String(item.id) === String(row.id));
  if (index >= 0) page.value = Math.floor(index / PAGE_SIZE) + 1;
  selectedId.value = String(row.id);
  const seq = ++detailSeq;
  detailLoading.value = true;
  detailError.value = '';
  detail.value = {};
  rejectReason.value = '';
  try {
    const res = await callService(SERVICE.detail, { rowId: row.id });
    if (seq !== detailSeq) return
    const hit = rowsOf(res)[0];
    if (!hit) {
      detailError.value = '未取到该条资格明细';
      return
    }
    detail.value = hit;
  } catch (e) {
    if (seq !== detailSeq) return
    detailError.value = msgOf(e);
  } finally {
    if (seq === detailSeq) detailLoading.value = false;
  }
  await nextTick();
  const el = document.getElementById('bs-card-' + row.id);
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
};

const loadQueue = async (options) => {
  const opts = options || {};
  const seq = ++queueSeq;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const res = await callService(SERVICE.pending, {
      keyword: keyword.value.trim() || null,
      teamName: teamName.value || null,
      quick: quick.value || null
    });
    if (seq !== queueSeq) return
    allRows.value = rowsOf(res);
    queueTotal.value = totalOf(res) || allRows.value.length;
    if (!allRows.value.length) {
      selectedId.value = '';
      detail.value = {};
      detailError.value = '';
      detailLoading.value = false;
      return
    }
    if (opts.nextIndex !== undefined && opts.nextIndex !== null) {
      const nextIndex = Math.min(Math.max(Number(opts.nextIndex) || 0, 0), allRows.value.length - 1);
      await selectRow(allRows.value[nextIndex]);
      return
    }
    if (opts.keepId) {
      const hit = allRows.value.find((item) => String(item.id) === String(opts.keepId));
      if (hit) {
        await selectRow(hit);
        return
      }
    }
    await selectRow(allRows.value[0]);
  } catch (e) {
    if (seq !== queueSeq) return
    queueError.value = msgOf(e);
  } finally {
    if (seq === queueSeq) queueLoading.value = false;
  }
};

const reloadAll = async (manual) => {
  if (refreshing.value) return
  refreshing.value = true;
  try {
    await Promise.all([loadMetrics(), loadTeams()]);
    await loadQueue({ keepId: selectedId.value });
    if (manual) pushNotice('已刷新：待审 ' + n0(metrics.value.pending_cnt) + ' 条', 'ok');
  } finally {
    refreshing.value = false;
  }
};

const retryQueue = () => loadQueue({ keepId: selectedId.value });
const retryDetail = () => {
  const row = allRows.value.find((item) => String(item.id) === String(selectedId.value));
  if (row) selectRow(row);
};

const applyFilter = () => {
  page.value = 1;
  loadQueue({});
};
const onTeam = (team) => {
  teamName.value = team;
  quick.value = '';
  applyFilter();
};
const onKpi = (key) => {
  if (key === 'passed') {
    openExport();
    return
  }
  quick.value = key === 'pending' ? '' : key;
  applyFilter();
};
const clearFilter = () => {
  teamName.value = '';
  quick.value = '';
  keyword.value = '';
  lastKeyword.value = '';
  applyFilter();
};
const onPage = (nextPage) => {
  page.value = nextPage;
  const rows = pageRows.value;
  if (rows.length) selectRow(rows[0]);
};
const goStep = (dir) => {
  const index = currentIndex.value;
  if (index < 0) return
  const next = allRows.value[index + dir];
  if (next) selectRow(next);
};
const onQueueKey = (event) => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    if (!allRows.value.length) return
    const index = currentIndex.value < 0 ? 0 : currentIndex.value;
    const nextIndex =
      event.key === 'ArrowDown'
        ? Math.min(index + 1, allRows.value.length - 1)
        : Math.max(index - 1, 0);
    selectRow(allRows.value[nextIndex]);
    return
  }
  if (event.key === 'Enter' && detail.value.id) {
    event.preventDefault();
    openForm();
  }
};

const openForm = () => {
  if (!detail.value.id) return
  formOpen.value = true;
};
const askPass = () => {
  if (!canPass.value) return
  passOpen.value = true;
};
const askReject = () => {
  if (!canReject.value) return
  rejectOpen.value = true;
};

const afterWrite = async (index, message) => {
  lastReceipt.value = message;
  pushNotice(message, 'ok');
  await Promise.all([loadMetrics(), loadTeams()]);
  await loadQueue({ nextIndex: Math.max(0, index) });
};

const doPass = async () => {
  if (!canPass.value || writing.value) return
  const row = detail.value;
  const index = currentIndex.value;
  const label = '已通过 ' + row.apply_no;
  writing.value = true;
  try {
    const res = await callService(SERVICE.pass, {
      pRowId: row.id,
      pAuditUserId: AUDIT_USER_ID
    });
    const affected = affectedOf(res);
    passOpen.value = false;
    if (affected === 1) {
      await afterWrite(index, label);
    } else {
      pushNotice('未写入：该条已被他人处置或资格已变，已重取队列', 'bad');
      await afterWrite(index, '未写入 ' + row.apply_no + '（状态已变）');
    }
  } catch (e) {
    pushNotice('通过失败：' + msgOf(e), 'bad');
  } finally {
    writing.value = false;
  }
};

const doReject = async () => {
  if (!canReject.value || writing.value) return
  const row = detail.value;
  const index = currentIndex.value;
  const reason = rejectReason.value.trim();
  const label = '已驳回 ' + row.apply_no;
  writing.value = true;
  try {
    const res = await callService(SERVICE.reject, {
      pRowId: row.id,
      pReason: reason,
      pAuditUserId: AUDIT_USER_ID
    });
    const affected = affectedOf(res);
    rejectOpen.value = false;
    if (affected === 1) {
      await afterWrite(index, label);
    } else {
      pushNotice('未写入：该条已被他人处置，已重取队列', 'bad');
      await afterWrite(index, '未写入 ' + row.apply_no + '（状态已变）');
    }
  } catch (e) {
    pushNotice('驳回失败：' + msgOf(e), 'bad');
  } finally {
    writing.value = false;
  }
};

const openExport = async () => {
  exportOpen.value = true;
  exportLoading.value = true;
  exportError.value = '';
  try {
    const res = await callService(SERVICE.ready, { page: 1, perPage: 300, keyword: null });
    readyRows.value = rowsOf(res);
    readyTotal.value = totalOf(res) || readyRows.value.length;
  } catch (e) {
    exportError.value = msgOf(e);
  } finally {
    exportLoading.value = false;
  }
};
const csvCell = (value) => {
  const text = String(value === null || value === undefined ? '' : value);
  return '"' + text.replace(/"/g, '""') + '"'
};
const downloadCsv = () => {
  if (exportMismatch.value || !readyRows.value.length) return
  const header = [
    '报名编号', '班组', '报名工种', '计划工种', '报考计划', '计划号', '场次',
    '提交时间', '审核人', '处置时间', '资格'
  ];
  const body = readyRows.value.map((row) => [
    row.apply_no, row.team_name, row.work_name, row.plan_work_name, row.plan_title,
    row.plan_no, row.session_name, row.submit_fmt, row.audit_user_name, row.audit_fmt,
    row.ready_state
  ]);
  const csv = '\ufeff' + [header].concat(body)
    .map((cols) => cols.map(csvCell).join(','))
    .join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '汇总可分配-已通过名单.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  ElMessage.success('已导出 ' + readyRows.value.length + ' 条已通过名单');
  pushNotice('已导出 ' + readyRows.value.length + ' 条已通过名单', 'ok');
};

watch(keyword, (value) => {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    const text = String(value || '').trim();
    if (text === lastKeyword.value) return
    lastKeyword.value = text;
    page.value = 1;
    loadQueue({});
  }, 300);
});

onMounted(() => {
  reloadAll(false);
});

onBeforeUnmount(() => {
  if (kwTimer) clearTimeout(kwTimer);
  if (noticeTimer) clearTimeout(noticeTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[17] || (_cache[17] = createElementVNode("h1", { class: "bs-title" }, "报名审核页", -1)),
        createElementVNode("p", {
          class: "bs-sub",
          title: asOfText.value
        }, toDisplayString(subText.value), 9, _hoisted_4)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: 'kpi-' + k.key,
            type: "button",
            class: normalizeClass(["bs-kpi", ['bs-kpi--' + k.tone, { 'is-on': k.on }]]),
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
        createVNode(_component_el_button, {
          class: "bs-export",
          type: "primary",
          size: "small",
          onClick: openExport
        }, {
          default: withCtx(() => [
            _cache[18] || (_cache[18] = createTextVNode(" 汇总可分配 ", -1)),
            createElementVNode("b", _hoisted_11, toDisplayString(n0(metrics.value.passed_cnt)), 1)
          ]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "bs-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[0] || (_cache[0] = $event => (reloadAll(true)))
        }, {
          default: withCtx(() => [...(_cache[19] || (_cache[19] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["bs-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_12, [
      createElementVNode("section", _hoisted_13, [
        createElementVNode("header", _hoisted_14, [
          createElementVNode("div", _hoisted_15, [
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "bs-queue-title" }, "待审队列", -1)),
            createElementVNode("span", _hoisted_16, toDisplayString(queueTotal.value) + " 条", 1)
          ]),
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            class: "bs-search",
            size: "small",
            clearable: "",
            placeholder: "报名编号 / 班组 / 工种"
          }, null, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_17, [
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["bs-chip", { 'is-on': !teamName.value && !quick.value }]),
              onClick: _cache[2] || (_cache[2] = $event => (onTeam('')))
            }, [
              _cache[21] || (_cache[21] = createTextVNode(" 全部 ", -1)),
              createElementVNode("b", null, toDisplayString(n0(metrics.value.pending_cnt)), 1)
            ], 2),
            (openBlock(true), createElementBlock(Fragment, null, renderList(teams.value, (t) => {
              return (openBlock(), createElementBlock("button", {
                key: 'team-' + t.team_name,
                type: "button",
                class: normalizeClass(["bs-chip", { 'is-on': teamName.value === t.team_name }]),
                onClick: $event => (onTeam(t.team_name))
              }, [
                createTextVNode(toDisplayString(t.team_name) + " ", 1),
                createElementVNode("b", null, toDisplayString(n0(t.cnt)), 1)
              ], 10, _hoisted_18))
            }), 128))
          ]),
          (quick.value || keyword.value)
            ? (openBlock(), createElementBlock("p", _hoisted_19, [
                createTextVNode(" 当前筛选：" + toDisplayString(quickLabel.value), 1),
                (keyword.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(" · 关键词「" + toDisplayString(keyword.value) + "」", 1)
                    ], 64))
                  : createCommentVNode("", true),
                createElementVNode("button", {
                  type: "button",
                  class: "bs-linkbtn",
                  onClick: clearFilter
                }, "清除筛选")
              ]))
            : createCommentVNode("", true),
          (lastReceipt.value)
            ? (openBlock(), createElementBlock("p", _hoisted_20, toDisplayString(lastReceipt.value), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", {
          ref_key: "queueBody",
          ref: queueBody,
          class: "bs-queue-body",
          role: "listbox",
          "aria-label": "待审报名卡片",
          tabindex: "0",
          onKeydown: onQueueKey
        }, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: 'sk-' + n,
                    class: "bs-skel-row"
                  })
                }), 64))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  _cache[23] || (_cache[23] = createElementVNode("span", { class: "bs-state-ico" }, "!", -1)),
                  _cache[24] || (_cache[24] = createElementVNode("p", { class: "bs-state-main" }, "待审队列取数失败", -1)),
                  createElementVNode("p", _hoisted_23, toDisplayString(queueError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "bs-retry",
                    onClick: retryQueue
                  }, {
                    default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!pageRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[27] || (_cache[27] = createElementVNode("span", { class: "bs-state-ico" }, "∅", -1)),
                    createElementVNode("p", _hoisted_25, toDisplayString(queueTotal.value ? '本页没有卡片' : '这轮没有待审报名'), 1),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "bs-state-sub" }, "可清除筛选或刷新队列；审核完成会显示在「已通过」名单里", -1)),
                    createElementVNode("div", _hoisted_26, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: clearFilter
                      }, {
                        default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        size: "small",
                        type: "primary",
                        class: "bs-btn-pass",
                        onClick: _cache[3] || (_cache[3] = $event => (reloadAll(true)))
                      }, {
                        default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
            return (openBlock(), createElementBlock("article", {
              id: 'bs-card-' + row.id,
              key: 'card-' + row.id,
              class: normalizeClass(["bs-card", {
              'is-active': isSelected(row),
              'is-blocked': String(row.can_pass) !== '1',
              'is-overdue': String(row.overdue_flag) === '1'
            }]),
              role: "option",
              "aria-selected": isSelected(row) ? 'true' : 'false',
              onClick: $event => (selectRow(row))
            }, [
              _cache[31] || (_cache[31] = createElementVNode("span", {
                class: "bs-card-bar",
                "aria-hidden": "true"
              }, null, -1)),
              createElementVNode("div", _hoisted_28, [
                createElementVNode("div", _hoisted_29, [
                  createElementVNode("span", _hoisted_30, toDisplayString(row.apply_no), 1),
                  createElementVNode("span", _hoisted_31, toDisplayString(row.team_name), 1),
                  (String(row.overdue_flag) === '1')
                    ? (openBlock(), createElementBlock("span", _hoisted_32, "超期 " + toDisplayString(n0(row.overdue_hours)) + "h", 1))
                    : (openBlock(), createElementBlock("span", _hoisted_33, "在期"))
                ]),
                createElementVNode("div", _hoisted_34, [
                  createElementVNode("span", _hoisted_35, toDisplayString(row.work_name), 1),
                  _cache[29] || (_cache[29] = createElementVNode("span", { class: "bs-sep" }, "·", -1)),
                  createElementVNode("span", {
                    class: normalizeClass(["bs-card-attach", { 'is-bad': n0(row.attach_cnt) === 0 }])
                  }, "佐证 " + toDisplayString(n0(row.attach_cnt)) + " 件", 3),
                  _cache[30] || (_cache[30] = createElementVNode("span", { class: "bs-sep" }, "·", -1)),
                  createElementVNode("span", _hoisted_36, toDisplayString(row.submit_fmt), 1)
                ]),
                (String(row.can_pass) !== '1')
                  ? (openBlock(), createElementBlock("p", _hoisted_37, toDisplayString(row.block_reason), 1))
                  : createCommentVNode("", true)
              ]),
              _cache[32] || (_cache[32] = createElementVNode("span", {
                class: "bs-card-arrow",
                "aria-hidden": "true"
              }, "›", -1))
            ], 10, _hoisted_27))
          }), 128))
        ], 544),
        createElementVNode("footer", _hoisted_38, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "current-page": page.value,
            "page-size": PAGE_SIZE,
            total: queueTotal.value,
            onCurrentChange: onPage
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_39, [
        createElementVNode("header", _hoisted_40, [
          createElementVNode("div", _hoisted_41, [
            _cache[33] || (_cache[33] = createElementVNode("span", { class: "bs-sheet-title" }, "资格审核单", -1)),
            createElementVNode("span", _hoisted_42, toDisplayString(detail.value.apply_no || '未选择报名'), 1),
            (detail.value.id)
              ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["bs-tag", detail.value.state_name === '待审' ? 'is-pending' : 'is-done'])
                }, toDisplayString(detail.value.state_name || '待审'), 3))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_43, [
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              disabled: !hasPrev.value,
              onClick: _cache[4] || (_cache[4] = $event => (goStep(-1)))
            }, {
              default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                createTextVNode("上一条", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              disabled: !hasNext.value,
              onClick: _cache[5] || (_cache[5] = $event => (goStep(1)))
            }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode("下一条", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              class: "bs-formbtn",
              disabled: !detail.value.id,
              onClick: openForm
            }, {
              default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                createTextVNode("原始表单", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_44, [
          (detailLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_45, [...(_cache[37] || (_cache[37] = [
                createElementVNode("div", { class: "bs-skel-row is-tall" }, null, -1),
                createElementVNode("div", { class: "bs-skel-row is-tall" }, null, -1),
                createElementVNode("div", { class: "bs-skel-row" }, null, -1)
              ]))]))
            : (detailError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_46, [
                  _cache[39] || (_cache[39] = createElementVNode("span", { class: "bs-state-ico" }, "!", -1)),
                  _cache[40] || (_cache[40] = createElementVNode("p", { class: "bs-state-main" }, "明细取数失败", -1)),
                  createElementVNode("p", _hoisted_47, toDisplayString(detailError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "bs-retry",
                    onClick: retryDetail
                  }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!detail.value.id)
                ? (openBlock(), createElementBlock("div", _hoisted_48, [
                    _cache[42] || (_cache[42] = createElementVNode("span", { class: "bs-state-ico" }, "‹", -1)),
                    _cache[43] || (_cache[43] = createElementVNode("p", { class: "bs-state-main" }, "先从左侧选一条待审报名", -1)),
                    _cache[44] || (_cache[44] = createElementVNode("p", { class: "bs-state-sub" }, "选中后这里显示工种、在岗与佐证三检结论", -1)),
                    (allRows.value.length)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          size: "small",
                          type: "primary",
                          class: "bs-btn-pass",
                          onClick: _cache[6] || (_cache[6] = $event => (selectRow(allRows.value[0])))
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode(" 选中首条 ", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("section", _hoisted_49, [
                      _cache[56] || (_cache[56] = createElementVNode("h3", { class: "bs-block-head" }, "报名信息", -1)),
                      createElementVNode("dl", _hoisted_50, [
                        createElementVNode("div", _hoisted_51, [
                          _cache[45] || (_cache[45] = createElementVNode("dt", null, "报名标题", -1)),
                          createElementVNode("dd", {
                            title: detail.value.title
                          }, toDisplayString(detail.value.title), 9, _hoisted_52)
                        ]),
                        createElementVNode("div", _hoisted_53, [
                          _cache[46] || (_cache[46] = createElementVNode("dt", null, "班组", -1)),
                          createElementVNode("dd", null, toDisplayString(detail.value.team_name), 1)
                        ]),
                        createElementVNode("div", _hoisted_54, [
                          _cache[47] || (_cache[47] = createElementVNode("dt", null, "报名工种", -1)),
                          createElementVNode("dd", null, toDisplayString(detail.value.work_name), 1)
                        ]),
                        createElementVNode("div", _hoisted_55, [
                          _cache[48] || (_cache[48] = createElementVNode("dt", null, "在岗状态", -1)),
                          createElementVNode("dd", {
                            class: normalizeClass(detail.value.duty_state === '在岗' ? 'is-ok' : 'is-bad')
                          }, toDisplayString(detail.value.duty_state), 3)
                        ]),
                        createElementVNode("div", _hoisted_56, [
                          _cache[49] || (_cache[49] = createElementVNode("dt", null, "报考计划", -1)),
                          createElementVNode("dd", {
                            title: detail.value.plan_title
                          }, [
                            createTextVNode(toDisplayString(detail.value.plan_title || '未关联计划'), 1),
                            (detail.value.plan_no)
                              ? (openBlock(), createElementBlock("em", _hoisted_58, " · " + toDisplayString(detail.value.plan_no), 1))
                              : createCommentVNode("", true)
                          ], 8, _hoisted_57)
                        ]),
                        createElementVNode("div", _hoisted_59, [
                          _cache[50] || (_cache[50] = createElementVNode("dt", null, "报考场次", -1)),
                          createElementVNode("dd", {
                            title: detail.value.session_name
                          }, toDisplayString(detail.value.session_name || '未关联场次'), 9, _hoisted_60)
                        ]),
                        createElementVNode("div", _hoisted_61, [
                          _cache[51] || (_cache[51] = createElementVNode("dt", null, "提交时间", -1)),
                          createElementVNode("dd", null, toDisplayString(detail.value.submit_fmt || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_62, [
                          _cache[53] || (_cache[53] = createElementVNode("dt", null, "报名人", -1)),
                          createElementVNode("dd", null, [
                            createTextVNode(toDisplayString(detail.value.user_name), 1),
                            _cache[52] || (_cache[52] = createElementVNode("em", { class: "bs-degrade" }, "（同一账号，按报名编号辨识）", -1))
                          ])
                        ]),
                        (detail.value.audit_user_name)
                          ? (openBlock(), createElementBlock("div", _hoisted_63, [
                              _cache[54] || (_cache[54] = createElementVNode("dt", null, "审核人", -1)),
                              createElementVNode("dd", null, toDisplayString(detail.value.audit_user_name), 1)
                            ]))
                          : createCommentVNode("", true),
                        (detail.value.audit_user_name)
                          ? (openBlock(), createElementBlock("div", _hoisted_64, [
                              _cache[55] || (_cache[55] = createElementVNode("dt", null, "处置时间", -1)),
                              createElementVNode("dd", null, toDisplayString(detail.value.audit_fmt || '—'), 1)
                            ]))
                          : createCommentVNode("", true)
                      ]),
                      (detail.value.reject_reason)
                        ? (openBlock(), createElementBlock("p", _hoisted_65, "驳回原因：" + toDisplayString(detail.value.reject_reason), 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("section", _hoisted_66, [
                      _cache[60] || (_cache[60] = createElementVNode("h3", { class: "bs-block-head" }, "资格三检", -1)),
                      createElementVNode("ul", _hoisted_67, [
                        createElementVNode("li", {
                          class: normalizeClass(["bs-check", String(detail.value.work_match) === '1' ? 'is-ok' : 'is-bad'])
                        }, [
                          createElementVNode("span", _hoisted_68, toDisplayString(String(detail.value.work_match) === '1' ? '✓' : '✕'), 1),
                          _cache[57] || (_cache[57] = createElementVNode("span", { class: "bs-check-name" }, "工种匹配", -1)),
                          createElementVNode("span", _hoisted_69, toDisplayString(detail.value.work_name) + " ／ 计划 " + toDisplayString(detail.value.plan_work_name || '未设工种'), 1)
                        ], 2),
                        createElementVNode("li", {
                          class: normalizeClass(["bs-check", String(detail.value.on_duty) === '1' ? 'is-ok' : 'is-bad'])
                        }, [
                          createElementVNode("span", _hoisted_70, toDisplayString(String(detail.value.on_duty) === '1' ? '✓' : '✕'), 1),
                          _cache[58] || (_cache[58] = createElementVNode("span", { class: "bs-check-name" }, "在岗", -1)),
                          createElementVNode("span", _hoisted_71, toDisplayString(detail.value.duty_state), 1)
                        ], 2),
                        createElementVNode("li", {
                          class: normalizeClass(["bs-check", String(detail.value.attach_ok) === '1' ? 'is-ok' : 'is-bad'])
                        }, [
                          createElementVNode("span", _hoisted_72, toDisplayString(String(detail.value.attach_ok) === '1' ? '✓' : '✕'), 1),
                          _cache[59] || (_cache[59] = createElementVNode("span", { class: "bs-check-name" }, "佐证", -1)),
                          createElementVNode("span", _hoisted_73, toDisplayString(n0(detail.value.attach_cnt)) + " 件", 1)
                        ], 2)
                      ]),
                      createElementVNode("p", {
                        class: normalizeClass(["bs-verdict", String(detail.value.can_pass) === '1' ? 'is-ok' : 'is-bad'])
                      }, [
                        createElementVNode("b", null, toDisplayString(String(detail.value.can_pass) === '1' ? '可放行' : '挡通过'), 1),
                        createElementVNode("span", null, toDisplayString(String(detail.value.can_pass) === '1' ? '三项齐全，可通过或驳回' : detail.value.block_reason), 1)
                      ], 2)
                    ]),
                    createElementVNode("section", _hoisted_74, [
                      createElementVNode("h3", _hoisted_75, [
                        _cache[61] || (_cache[61] = createTextVNode("佐证材料 ", -1)),
                        createElementVNode("em", _hoisted_76, toDisplayString(n0(detail.value.attach_cnt)) + " 件", 1)
                      ]),
                      (attachFiles.value.length)
                        ? (openBlock(), createElementBlock("ul", _hoisted_77, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(attachFiles.value, (f, i) => {
                              return (openBlock(), createElementBlock("li", {
                                key: 'file-' + i,
                                class: "bs-file"
                              }, [
                                _cache[62] || (_cache[62] = createElementVNode("span", { class: "bs-file-ico" }, "PDF", -1)),
                                createElementVNode("div", _hoisted_78, [
                                  createElementVNode("p", _hoisted_79, toDisplayString(fileName(f)), 1),
                                  createElementVNode("p", {
                                    class: "bs-file-path",
                                    title: f
                                  }, toDisplayString(f), 9, _hoisted_80)
                                ])
                              ]))
                            }), 128))
                          ]))
                        : (openBlock(), createElementBlock("p", _hoisted_81, "未上传佐证材料 · 通过被挡")),
                      _cache[63] || (_cache[63] = createElementVNode("p", { class: "bs-file-note" }, "演示数据为路径占位，本页不做文件预览", -1))
                    ])
                  ], 64))
        ]),
        createElementVNode("footer", _hoisted_82, [
          createElementVNode("div", _hoisted_83, [
            createVNode(_component_el_input, {
              modelValue: rejectReason.value,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((rejectReason).value = $event)),
              type: "textarea",
              rows: 2,
              maxlength: "180",
              "show-word-limit": "",
              disabled: !canTypeReason.value,
              placeholder: "驳回原因（不少于 10 个字，写清缺什么或哪项不匹配）"
            }, null, 8, ["modelValue", "disabled"]),
            createElementVNode("p", {
              class: normalizeClass(["bs-reason-hint", { 'is-ok': rejectLen.value >= 10 }])
            }, [
              createTextVNode(" 已写 " + toDisplayString(rejectLen.value) + " 字", 1),
              (rejectLen.value < 10)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode("，还差 " + toDisplayString(10 - rejectLen.value) + " 字", 1)
                  ], 64))
                : createCommentVNode("", true)
            ], 2)
          ]),
          createElementVNode("div", _hoisted_84, [
            (blockTip.value)
              ? (openBlock(), createElementBlock("p", {
                  key: 0,
                  class: "bs-blocktip",
                  title: blockTip.value
                }, toDisplayString(blockTip.value), 9, _hoisted_85))
              : createCommentVNode("", true),
            createElementVNode("div", _hoisted_86, [
              createVNode(_component_el_button, {
                class: "bs-btn-reject",
                size: "small",
                loading: writing.value,
                disabled: !canReject.value || writing.value,
                onClick: askReject
              }, {
                default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                  createTextVNode(" 驳回 ", -1)
                ]))]),
                _: 1
              }, 8, ["loading", "disabled"]),
              createVNode(_component_el_button, {
                class: "bs-btn-pass",
                type: "primary",
                size: "small",
                loading: writing.value,
                disabled: !canPass.value || writing.value,
                onClick: askPass
              }, {
                default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                  createTextVNode(" 通过 ", -1)
                ]))]),
                _: 1
              }, 8, ["loading", "disabled"])
            ])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: passOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((passOpen).value = $event)),
      title: "确认通过",
      width: "560px",
      class: "bs-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[8] || (_cache[8] = $event => (passOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[68] || (_cache[68] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          class: "bs-btn-pass",
          loading: writing.value,
          disabled: writing.value,
          onClick: doPass
        }, {
          default: withCtx(() => [...(_cache[69] || (_cache[69] = [
            createTextVNode(" 确认通过 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          createElementVNode("p", _hoisted_88, [
            _cache[66] || (_cache[66] = createTextVNode("报名 ", -1)),
            createElementVNode("b", null, toDisplayString(detail.value.apply_no), 1),
            createTextVNode(" · " + toDisplayString(detail.value.team_name) + " · " + toDisplayString(detail.value.work_name), 1)
          ]),
          createElementVNode("ul", _hoisted_89, [
            createElementVNode("li", null, "工种匹配：" + toDisplayString(detail.value.work_name) + " ＝ 计划 " + toDisplayString(detail.value.plan_work_name), 1),
            createElementVNode("li", null, "在岗：" + toDisplayString(detail.value.duty_state), 1),
            createElementVNode("li", null, "佐证：" + toDisplayString(n0(detail.value.attach_cnt)) + " 件", 1)
          ]),
          _cache[67] || (_cache[67] = createElementVNode("p", { class: "bs-confirm-warn" }, "通过后写入审核人（当前登录账号），该条转入已通过并计入「汇总可分配」。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: rejectOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((rejectOpen).value = $event)),
      title: "确认驳回",
      width: "560px",
      class: "bs-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[10] || (_cache[10] = $event => (rejectOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          class: "bs-btn-reject",
          loading: writing.value,
          disabled: writing.value || rejectLen.value < 10,
          onClick: doReject
        }, {
          default: withCtx(() => [...(_cache[72] || (_cache[72] = [
            createTextVNode(" 确认驳回 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_90, [
          createElementVNode("p", _hoisted_91, [
            _cache[70] || (_cache[70] = createTextVNode("报名 ", -1)),
            createElementVNode("b", null, toDisplayString(detail.value.apply_no), 1),
            createTextVNode(" · " + toDisplayString(detail.value.team_name) + " · " + toDisplayString(detail.value.work_name), 1)
          ]),
          createElementVNode("p", _hoisted_92, toDisplayString(rejectReason.value.trim()), 1),
          createElementVNode("p", _hoisted_93, "驳回原因会写入报名记录（" + toDisplayString(rejectLen.value) + " 字），审核人记为当前登录账号。", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((exportOpen).value = $event)),
      title: "汇总可分配 · 已通过名单",
      width: "90%",
      top: "5vh",
      class: "bs-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[12] || (_cache[12] = $event => (exportOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[80] || (_cache[80] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          class: "bs-btn-pass",
          disabled: exportLoading.value || !!exportError.value || exportMismatch.value || !readyRows.value.length,
          onClick: downloadCsv
        }, {
          default: withCtx(() => [
            createTextVNode(" 下载 CSV（" + toDisplayString(readyTotal.value) + " 条） ", 1)
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_94, [
          createElementVNode("p", null, [
            _cache[73] || (_cache[73] = createTextVNode("已通过 ", -1)),
            createElementVNode("b", null, toDisplayString(n0(metrics.value.passed_cnt)), 1),
            _cache[74] || (_cache[74] = createTextVNode(" 条 · 本次取回 ", -1)),
            createElementVNode("b", {
              class: normalizeClass({ 'is-bad': exportMismatch.value })
            }, toDisplayString(readyTotal.value), 3),
            _cache[75] || (_cache[75] = createTextVNode(" 条", -1))
          ]),
          (exportMismatch.value)
            ? (openBlock(), createElementBlock("p", _hoisted_95, "条数与顶栏「已通过」不一致，先刷新再下载"))
            : (openBlock(), createElementBlock("p", _hoisted_96, "条数校验通过：导出条数＝已通过数"))
        ]),
        (exportLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_97, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("div", {
                  key: 'ex-sk-' + n,
                  class: "bs-skel-row"
                })
              }), 64))
            ]))
          : (exportError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_98, [
                _cache[77] || (_cache[77] = createElementVNode("span", { class: "bs-state-ico" }, "!", -1)),
                _cache[78] || (_cache[78] = createElementVNode("p", { class: "bs-state-main" }, "已通过名单取数失败", -1)),
                createElementVNode("p", _hoisted_99, toDisplayString(exportError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  class: "bs-retry",
                  onClick: openExport
                }, {
                  default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!readyRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_100, [...(_cache[79] || (_cache[79] = [
                  createElementVNode("span", { class: "bs-state-ico" }, "∅", -1),
                  createElementVNode("p", { class: "bs-state-main" }, "还没有已通过报名", -1),
                  createElementVNode("p", { class: "bs-state-sub" }, "审核通过后会出现在这里，可导出交给分配环节", -1)
                ]))]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 3,
                  data: readyRows.value,
                  height: "460",
                  size: "small",
                  class: "bs-export-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "apply_no",
                      label: "报名编号",
                      width: "150",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "team_name",
                      label: "班组",
                      width: "90"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "work_name",
                      label: "报名工种",
                      width: "96"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "plan_work_name",
                      label: "计划工种",
                      width: "96"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "plan_title",
                      label: "报考计划",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "plan_no",
                      label: "计划号",
                      width: "130",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "session_name",
                      label: "场次",
                      "min-width": "160",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "submit_fmt",
                      label: "提交时间",
                      width: "132"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "audit_user_name",
                      label: "审核人",
                      width: "90"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "audit_fmt",
                      label: "处置时间",
                      width: "132"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "ready_state",
                      label: "资格",
                      width: "90"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", {
                          class: normalizeClass(["bs-cell-tag", row.ready_state === '可分配' ? 'is-ok' : 'is-warn'])
                        }, toDisplayString(row.ready_state), 3)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((formOpen).value = $event)),
      title: "报名原始表单",
      width: "80%",
      class: "bs-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "view",
              id: detail.value.id,
              onSuccess: _cache[14] || (_cache[14] = $event => (formOpen.value = false)),
              onSwitchMode: _cache[15] || (_cache[15] = $event => (formOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-56fab8cc"]]);

export { Page, Page as default };
