const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, withDirectives, withKeys, vModelText, createCommentVNode, withModifiers, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "fhz-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "fhz-head" };
const _hoisted_3 = {
  class: "fhz-chips",
  role: "group",
  "aria-label": "复核单口径 chip"
};
const _hoisted_4 = ["aria-pressed", "title", "onClick"];
const _hoisted_5 = { class: "fhz-chip-num" };
const _hoisted_6 = { class: "fhz-chip-label" };
const _hoisted_7 = { class: "fhz-head-side" };
const _hoisted_8 = ["title"];
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "fhz-desk" };
const _hoisted_11 = {
  class: "fhz-pane fhz-pane-queue",
  "aria-label": "复核单队列"
};
const _hoisted_12 = { class: "fhz-pane-head" };
const _hoisted_13 = {
  class: "fhz-tabs",
  role: "tablist",
  "aria-label": "复核状态分组"
};
const _hoisted_14 = ["aria-selected", "title", "onClick"];
const _hoisted_15 = {
  class: "fhz-tab-dot",
  "aria-hidden": "true"
};
const _hoisted_16 = { class: "fhz-search" };
const _hoisted_17 = { class: "fhz-batchbar" };
const _hoisted_18 = ["disabled"];
const _hoisted_19 = {
  key: 0,
  class: "fhz-batch-count"
};
const _hoisted_20 = ["disabled"];
const _hoisted_21 = {
  key: 0,
  class: "fhz-skeleton",
  "aria-label": "加载中"
};
const _hoisted_22 = {
  key: 1,
  class: "fhz-error",
  role: "alert"
};
const _hoisted_23 = { class: "fhz-error-msg" };
const _hoisted_24 = {
  key: 2,
  class: "fhz-empty"
};
const _hoisted_25 = {
  key: 3,
  class: "fhz-cards",
  role: "listbox",
  "aria-label": "复核单"
};
const _hoisted_26 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_27 = ["checked", "disabled", "title", "onChange"];
const _hoisted_28 = { class: "fhz-card-main" };
const _hoisted_29 = { class: "fhz-card-top" };
const _hoisted_30 = { class: "fhz-card-no" };
const _hoisted_31 = { class: "fhz-card-mid" };
const _hoisted_32 = ["title"];
const _hoisted_33 = ["title"];
const _hoisted_34 = { class: "fhz-card-foot" };
const _hoisted_35 = {
  key: 0,
  class: "fhz-card-who"
};
const _hoisted_36 = {
  key: 1,
  class: "fhz-card-who is-quiet"
};
const _hoisted_37 = { class: "fhz-pane-foot" };
const _hoisted_38 = {
  class: "fhz-pane fhz-pane-evidence",
  "aria-label": "复核证据与办理"
};
const _hoisted_39 = { class: "fhz-pane-head is-wide" };
const _hoisted_40 = {
  key: 0,
  class: "fhz-ev-head"
};
const _hoisted_41 = { class: "fhz-ev-no" };
const _hoisted_42 = { class: "fhz-ev-meta" };
const _hoisted_43 = { class: "fhz-ev-meta" };
const _hoisted_44 = {
  key: 0,
  class: "fhz-ev-off"
};
const _hoisted_45 = {
  key: 1,
  class: "fhz-ev-head is-quiet"
};
const _hoisted_46 = { class: "fhz-ev-actions" };
const _hoisted_47 = ["disabled"];
const _hoisted_48 = ["disabled"];
const _hoisted_49 = ["disabled"];
const _hoisted_50 = {
  key: 0,
  class: "fhz-skeleton is-right",
  "aria-label": "加载中"
};
const _hoisted_51 = {
  key: 1,
  class: "fhz-error",
  role: "alert"
};
const _hoisted_52 = { class: "fhz-error-msg" };
const _hoisted_53 = { class: "fhz-error-hint" };
const _hoisted_54 = {
  key: 2,
  class: "fhz-empty"
};
const _hoisted_55 = {
  class: "fhz-block fhz-score",
  "aria-label": "关联成绩"
};
const _hoisted_56 = { class: "fhz-block-head" };
const _hoisted_57 = { class: "fhz-block-note" };
const _hoisted_58 = {
  key: 0,
  class: "fhz-inline-empty"
};
const _hoisted_59 = {
  key: 1,
  class: "fhz-score-grid"
};
const _hoisted_60 = { class: "fhz-score-cell is-strong" };
const _hoisted_61 = { class: "fhz-score-num" };
const _hoisted_62 = { class: "fhz-score-cell" };
const _hoisted_63 = { class: "fhz-score-num" };
const _hoisted_64 = { class: "fhz-score-cell" };
const _hoisted_65 = { class: "fhz-score-cell" };
const _hoisted_66 = { class: "fhz-score-cell" };
const _hoisted_67 = { class: "fhz-score-state" };
const _hoisted_68 = { class: "fhz-score-cell" };
const _hoisted_69 = { class: "fhz-score-state" };
const _hoisted_70 = {
  key: 2,
  class: "fhz-note-line"
};
const _hoisted_71 = {
  class: "fhz-block fhz-items",
  "aria-label": "答卷明细"
};
const _hoisted_72 = { class: "fhz-block-head" };
const _hoisted_73 = {
  key: 0,
  class: "fhz-skeleton is-inline",
  "aria-label": "明细加载中"
};
const _hoisted_74 = {
  key: 1,
  class: "fhz-error is-inline",
  role: "alert"
};
const _hoisted_75 = { class: "fhz-error-msg" };
const _hoisted_76 = {
  key: 2,
  class: "fhz-inline-empty"
};
const _hoisted_77 = {
  key: 0,
  class: "fhz-ghost",
  role: "status"
};
const _hoisted_78 = { class: "fhz-table-wrap" };
const _hoisted_79 = { class: "fhz-table" };
const _hoisted_80 = { class: "is-no" };
const _hoisted_81 = {
  key: 0,
  class: "fhz-hit-flag"
};
const _hoisted_82 = { class: "is-type" };
const _hoisted_83 = ["title"];
const _hoisted_84 = ["title"];
const _hoisted_85 = { class: "is-flag" };
const _hoisted_86 = { class: "is-score" };
const _hoisted_87 = { class: "is-act" };
const _hoisted_88 = ["onClick"];
const _hoisted_89 = {
  class: "fhz-block fhz-verdict",
  "aria-label": "复核结论"
};
const _hoisted_90 = { class: "fhz-block-head" };
const _hoisted_91 = { class: "fhz-block-note" };
const _hoisted_92 = {
  key: 0,
  class: "fhz-note-line"
};
const _hoisted_93 = ["disabled"];
const _hoisted_94 = { class: "fhz-form-foot" };
const _hoisted_95 = ["disabled"];
const _hoisted_96 = {
  class: "fhz-block fhz-adjust",
  "aria-label": "改判"
};
const _hoisted_97 = { class: "fhz-block-head" };
const _hoisted_98 = { class: "fhz-block-note" };
const _hoisted_99 = { class: "fhz-adjust-row" };
const _hoisted_100 = { class: "fhz-field" };
const _hoisted_101 = { class: "fhz-score-input" };
const _hoisted_102 = { class: "fhz-score-old" };
const _hoisted_103 = ["max", "disabled"];
const _hoisted_104 = { class: "fhz-field is-grow" };
const _hoisted_105 = ["disabled"];
const _hoisted_106 = { class: "fhz-field" };
const _hoisted_107 = ["disabled"];
const _hoisted_108 = { class: "fhz-checks" };
const _hoisted_109 = { class: "fhz-form-foot" };
const _hoisted_110 = ["disabled"];
const _hoisted_111 = {
  class: "fhz-block fhz-confirm",
  "aria-label": "确认"
};
const _hoisted_112 = { class: "fhz-confirm-dl" };
const _hoisted_113 = { class: "fhz-confirm-row" };
const _hoisted_114 = { class: "fhz-confirm-row" };
const _hoisted_115 = { class: "fhz-confirm-row" };
const _hoisted_116 = { class: "fhz-form-foot is-right" };
const _hoisted_117 = ["disabled"];
const _hoisted_118 = { class: "fhz-dialog-body" };
const _hoisted_119 = { class: "fhz-dialog-lead" };
const _hoisted_120 = { class: "fhz-dialog-text" };
const _hoisted_121 = { class: "fhz-dialog-hint" };
const _hoisted_122 = ["disabled"];
const _hoisted_123 = { class: "fhz-dialog-body" };
const _hoisted_124 = { class: "fhz-dialog-lead" };
const _hoisted_125 = { class: "fhz-dialog-compare" };
const _hoisted_126 = { class: "fhz-dialog-side" };
const _hoisted_127 = { class: "fhz-dialog-side is-new" };
const _hoisted_128 = { class: "fhz-dialog-side" };
const _hoisted_129 = { class: "fhz-dialog-hint" };
const _hoisted_130 = { class: "fhz-dialog-text" };
const _hoisted_131 = ["disabled"];
const _hoisted_132 = { class: "fhz-dialog-body" };
const _hoisted_133 = { class: "fhz-dialog-lead" };
const _hoisted_134 = { class: "fhz-confirm-dl is-dialog" };
const _hoisted_135 = { class: "fhz-confirm-row" };
const _hoisted_136 = { class: "fhz-confirm-row" };
const _hoisted_137 = ["disabled"];
const _hoisted_138 = { class: "fhz-dialog-body" };
const _hoisted_139 = { class: "fhz-dialog-lead" };
const _hoisted_140 = { class: "fhz-form-foot" };
const _hoisted_141 = ["disabled"];
const _hoisted_142 = {
  key: 0,
  class: "fhz-table is-batch"
};
const _hoisted_143 = { class: "is-no" };
const _hoisted_144 = { class: "is-fail-reason" };
const _hoisted_145 = { class: "fhz-checks is-batch-list" };
const _hoisted_146 = { class: "fhz-dialog-body" };
const _hoisted_147 = { class: "fhz-dialog-lead" };
const _hoisted_148 = { class: "fhz-confirm-dl is-dialog" };
const _hoisted_149 = { class: "fhz-confirm-row" };
const _hoisted_150 = { class: "fhz-confirm-row" };
const _hoisted_151 = { class: "fhz-confirm-row" };
const _hoisted_152 = { class: "fhz-confirm-row" };
const _hoisted_153 = { class: "fhz-confirm-row" };
const _hoisted_154 = { class: "fhz-form-body" };
const TBL_REVIEW = 'lc_chengji_fuhe_safe_exam';
const TBL_SCORE = 'lc_kaoshi_chengji_safe_exam';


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


const SERVICE = {
  metrics: 'chengji_review_metrics',
  list: 'chengji_review_list',
  detail: 'chengji_review_detail',
  evidence: 'chengji_review_evidence',
  submit: 'chengji_review_submit',
  confirm: 'chengji_review_confirm'
};

const GROUPS = [
  { key: 'all', label: '全部', hint: '全部复核单，按状态序后提交时间升序' },
  { key: '待审', label: '待审', hint: '等待复核受理的单据' },
  { key: '复核中', label: '复核中', hint: '已登记结论、等待确认' },
  { key: '已完成', label: '已完成', hint: '已确认完成，只读' },
  { key: '已驳回', label: '已驳回', hint: '驳回单据，只读' }
];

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
const firstOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d[0] || null
  if (d && Array.isArray(d.rows)) return d.rows[0] || null
  return d && typeof d === 'object' && !Array.isArray(d) ? d : null
};
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const str = (v) => String(v === null || v === undefined ? '' : v);
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n * 10) / 10 : 0
};
const fmtScore = (v) => {
  if (v === null || v === undefined || v === '') return '—'
  const n = Number(v);
  if (!Number.isFinite(n)) return '—'
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
};
const stampOf = (v) => {
  const s = str(v);
  if (!s || s.length < 16) return ''
  return s.slice(5, 10) + ' ' + s.slice(11, 16)
};
const clockOf = (v) => {
  const s = str(v);
  if (!s) return '—'
  return s.length >= 19 ? s.slice(11, 19) : s.slice(-8)
};

const meId = ref('2');
const meName = ref('惠点点');
new Date().getFullYear();

const busy = ref(false);
const writing = ref(false);
const chip = ref('');

const metrics = reactive({ row: {}, loading: false, error: '', stale: false });
const list = reactive({ rows: [], total: 0, page: 1, perPage: 20, loading: false, error: '' });
const detail = reactive({ row: null, loading: false, error: '' });
const evidence = reactive({ rows: [], loading: false, error: '' });

const state = ref('待审');
const keyword = ref('');
const selectedId = ref('');
const selectedNo = computed(() => {
  const hit = list.rows.find((r) => String(r.review_id) === String(selectedId.value));
  if (hit) return hit.review_no
  return detail.row ? detail.row.review_no : ''
});
const overdueOnly = ref(false);
const batchOn = ref(false);
const picked = ref([]);

const verdictText = ref('');
const adjust = reactive({ score: '', basis: '', itemNos: '' });
const batchText = ref('');
const batchRows = ref([]);
const batchRunning = ref(false);

const verdictDlg = reactive({ open: false });
const adjustDlg = reactive({ open: false });
const confirmDlg = reactive({ open: false });
const batchDlg = reactive({ open: false });
const analysisDlg = reactive({ open: false, row: {} });
const formDlg = reactive({ open: false, title: '', path: '', mode: 'view', id: '' });

const queueBody = ref(null);
const evidenceBody = ref(null);
let seqRight = 0;

const groups = computed(() => GROUPS.map((g) => {
  let count = 0;
  if (g.key === 'all') count = num(metrics.row.all_cnt);
  if (g.key === '待审') count = num(metrics.row.pending_cnt);
  if (g.key === '复核中') count = num(metrics.row.reviewing_cnt);
  if (g.key === '已完成') count = num(metrics.row.done_cnt);
  if (g.key === '已驳回') count = num(metrics.row.rejected_cnt);
  return { ...g, count }
}));

const chips = computed(() => [
  { key: '待审', label: '待审', value: num(metrics.row.pending_cnt), tone: 'todo', hint: '点此只看待审复核单' },
  { key: '复核中', label: '复核中', value: num(metrics.row.reviewing_cnt), tone: 'doing', hint: '点此只看复核中复核单' },
  { key: '已完成', label: '已完成', value: num(metrics.row.done_cnt), tone: 'done', hint: '点此只看已完成复核单' },
  { key: '超期', label: '超期>3天', value: num(metrics.row.overdue_cnt), tone: 'warn', hint: '点此只看超期未受理（待审且超过 3 天）' }
]);

const chipOn = (key) => (key === '超期' ? overdueOnly.value : state.value === key && !overdueOnly.value);

const outOfFilter = computed(() => {
  if (!selectedId.value) return false
  return !list.rows.some((r) => String(r.review_id) === String(selectedId.value))
});

const emptyText = computed(() => {
  if (overdueOnly.value) return '没有超期的待审复核单'
  if (keyword.value) return '没有匹配的复核单'
  return '该分组没有复核单'
});

const hitCount = computed(() => evidence.rows.filter((r) => Number(r.hit_flag) === 1).length);
const itemNoRange = computed(() => {
  const nos = evidence.rows.map((r) => Number(r.item_no)).filter((n) => Number.isFinite(n));
  if (!nos.length) return '—'
  return Math.min.apply(null, nos) + '~' + Math.max.apply(null, nos)
});

const canEdit = computed(() => {
  const s = detail.row ? detail.row.state_name : '';
  return s === '待审' || s === '复核中'
});
const verdictLen = computed(() => verdictText.value.trim().length);

const gapText = computed(() => {
  if (!detail.row || detail.row.total_score === null || detail.row.total_score === undefined) return '—'
  const gap = num(detail.row.total_score) - num(detail.row.pass_score);
  return (gap > 0 ? '+' : '') + fmtScore(gap)
});
const gapClass = computed(() => {
  if (!detail.row) return ''
  return num(detail.row.total_score) >= num(detail.row.pass_score) ? 'is-pass' : 'is-fail'
});
const passText = computed(() => {
  if (!detail.row) return '—'
  return str(detail.row.pass_flag) === '1' ? '合格' : '不合格'
});
const passClass = computed(() => (detail.row && str(detail.row.pass_flag) === '1' ? 'is-pass' : 'is-fail'));

const adjustValue = computed(() => {
  const raw = str(adjust.score).trim();
  if (!raw) return null
  const n = Number(raw);
  return Number.isFinite(n) ? n : null
});
const adjustInRange = computed(() => {
  const v = adjustValue.value;
  if (v === null) return false
  const cap = detail.row ? num(detail.row.paper_total) || 100 : 100;
  return v >= 0 && v <= cap
});
const adjustPreview = computed(() => {
  if (!detail.row) return ''
  const v = adjustValue.value;
  if (v === null) return '填入新分后显示判定'
  return '原分 ' + fmtScore(detail.row.total_score) + ' → 新分 ' + fmtScore(v) + '（' + (v >= num(detail.row.pass_score) ? '合格' : '不合格') + '）'
});
const adjustVerdict = computed(() => {
  const v = adjustValue.value;
  if (v === null || !detail.row) return '—'
  return v >= num(detail.row.pass_score) ? '合格' : '不合格'
});
const basisHasItem = computed(() => {
  const basis = adjust.basis;
  const nos = str(adjust.itemNos || (detail.row ? detail.row.item_nos : '')).match(/\d+/g) || [];
  if (!nos.length) return /\d/.test(basis)
  return nos.some((n) => basis.indexOf(n) >= 0)
});
const capText = computed(() => {
  const cap = detail.row ? num(detail.row.paper_total) : 100;
  return fmtScore(cap || 100)
});
const adjustChecks = computed(() => [
  { key: 'cap', ok: adjustInRange.value, text: '新分在 0 ~ ' + capText.value + ' 之间' },
  { key: 'basis', ok: adjust.basis.trim().length >= 10, text: '依据 ≥10 字（当前 ' + adjust.basis.trim().length + '）' },
  { key: 'nos', ok: basisHasItem.value, text: '依据里写到涉及题号' }
]);
const adjustValid = computed(() => adjustChecks.value.every((c) => c.ok));

const canConfirm = computed(() => {
  if (!detail.row) return false
  if (str(detail.row.state_name) === '已完成') return false
  if (str(detail.row.state_name) !== '复核中') return false
  if (verdictLen.value < 10 && str(detail.row.review_result).length < 1) return false
  if (str(detail.row.review_user_id) && str(detail.row.review_user_id) === str(meId.value)) return false
  return true
});
const confirmHint = computed(() => {
  if (!detail.row) return '先从左栏选一条复核单'
  const s = str(detail.row.state_name);
  if (s === '已完成') return '已完成的复核单不可再确认（确认人 ' + (detail.row.confirm_user_name || '—') + '）'
  if (s !== '复核中') return '当前状态「' + s + '」不可确认：需先登记复核结论转 复核中'
  if (str(detail.row.review_result).length < 1) return '复核结论为空，不能确认'
  if (str(detail.row.review_user_id) && str(detail.row.review_user_id) === str(meId.value)) {
    return '确认人不得与复核人同一人：本单复核人就是你（' + meName.value + '）'
  }
  return '可确认：复核人 ' + (detail.row.review_user_name || '未指定') + '，确认人将记为你（' + meName.value + '）'
});

const pickedRows = computed(() => list.rows.filter((r) => picked.value.indexOf(String(r.review_id)) >= 0));

const batchLead = computed(() => {
  if (pickedRows.value.length) {
    return '已选 ' + pickedRows.value.length + ' 条（只允许 待审/复核中 入批），逐条留痕、失败逐条给原因'
  }
  const done = batchRows.value.length;
  if (done) return '本次提交 ' + done + ' 条，逐条留痕、失败逐条给原因'
  return '先在左栏勾选待审/复核中的复核单'
});

const toneOf = (s) => {
  if (s === '待审') return 'todo'
  if (s === '复核中') return 'doing'
  if (s === '已完成') return 'done'
  if (s === '已驳回') return 'reject'
  return 'todo'
};

async function loadMe() {
  const cached = window.__HC_USER__ || {};
  const cachedId = cached.userId || cached.id || window.__HC_USER_ID__;
  if (cachedId) {
    meId.value = str(cachedId);
    meName.value = cached.nickName || cached.userName || meName.value;
    return
  }
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    if (user.userId || user.id) {
      meId.value = str(user.userId || user.id);
      meName.value = user.nickName || user.userName || meName.value;
    }
  } catch (err) {
    meId.value = '2';
  }
}

async function loadMetrics() {
  metrics.loading = true;
  try {
    const row = firstOf(await callService(SERVICE.metrics, {}));
    metrics.row = row || {};
    metrics.error = '';
    metrics.stale = false;
  } catch (err) {
    metrics.error = msgOf(err);
    metrics.stale = true;
  } finally {
    metrics.loading = false;
  }
}

async function loadList(opts) {
  const keep = !!(opts && opts.keep);
  list.loading = true;
  list.error = '';
  try {
    const res = await callService(SERVICE.list, {
      pState: overdueOnly.value ? '待审' : state.value === 'all' ? '' : state.value,
      pKeyword: keyword.value.trim(),
      pOverdue: overdueOnly.value ? '1' : '',
      page: list.page,
      perPage: list.perPage
    });
    const data = payloadOf(res) || {};
    const rows = (data.rows || rowsOf(res) || []).map((r) => ({ ...r, batchable: r.state_name === '待审' || r.state_name === '复核中' }));
    list.rows = rows;
    list.total = num(data.total !== undefined ? data.total : rows.length);
    const still = keep && rows.some((r) => String(r.review_id) === String(selectedId.value));
    const preserve = !!(opts && opts.preserve);
    if (still) {
      syncPickedFromRows();
    } else if (preserve && selectedId.value) {
      // 写库后单据可能已移出当前分组：保留右栏选中，不清空证据
      syncPickedFromRows();
    } else if (rows.length) {
      selectReview(rows[0], { silent: !!selectedId.value });
    } else {
      selectedId.value = '';
      detail.row = null;
      evidence.rows = [];
      picked.value = [];
    }
  } catch (err) {
    list.error = msgOf(err);
  } finally {
    list.loading = false;
  }
}

function syncPickedFromRows() {
  const ids = list.rows.map((r) => String(r.review_id));
  picked.value = picked.value.filter((id) => ids.indexOf(id) >= 0);
}

function selectFirst() {
  if (list.rows.length) selectReview(list.rows[0]);
}

async function selectReview(row, opts) {
  if (!row) return
  if (batchOn.value && opts && opts.keepPick) ;
  const changed = String(row.review_id) !== String(selectedId.value);
  selectedId.value = String(row.review_id);
  if (opts && opts.silent && !changed) return
  seqRight += 1;
  const token = seqRight;
  detail.row = null;
  detail.error = '';
  evidence.rows = [];
  evidence.error = '';
  verdictText.value = '';
  adjust.score = '';
  adjust.basis = '';
  adjust.itemNos = str(row.item_nos);
  if (changed && opts && opts.silent) {
    ElMessage.info('原选中单已不在当前分组，已切到 ' + row.review_no);
  }
  await loadRight(token);
}

async function loadRight(token) {
  const rid = selectedId.value;
  if (!rid) return
  const my = token || seqRight;
  detail.loading = true;
  detail.error = '';
  evidence.loading = true;
  evidence.error = '';
  try {
    const res = await callService(SERVICE.detail, { pReviewId: rid, pCurrentUserId: str(meId.value) });
    if (my !== seqRight) return
    const row = firstOf(res);
    if (!row) {
      detail.row = null;
      detail.error = '该复核单不存在或已删除';
      evidence.rows = [];
      return
    }
    detail.row = row;
    if (!verdictText.value) verdictText.value = str(row.review_result);
    if (!adjust.itemNos) adjust.itemNos = str(row.item_nos);
    detail.loading = false;
    await loadEvidence(my);
  } catch (err) {
    if (my !== seqRight) return
    detail.error = msgOf(err);
    evidence.rows = [];
  } finally {
    if (my === seqRight) {
      detail.loading = false;
      evidence.loading = false;
    }
  }
}

async function loadEvidence(token) {
  const rid = selectedId.value;
  if (!rid) return
  const my = token || seqRight;
  evidence.loading = true;
  evidence.error = '';
  try {
    const rows = rowsOf(await callService(SERVICE.evidence, { pReviewId: rid }));
    if (my !== seqRight) return
    evidence.rows = rows;
  } catch (err) {
    if (my !== seqRight) return
    evidence.error = msgOf(err);
    evidence.rows = [];
  } finally {
    if (my === seqRight) evidence.loading = false;
  }
}

async function reloadRight() {
  seqRight += 1;
  await loadRight(seqRight);
}

async function refreshAll(opts) {
  if (busy.value) return
  busy.value = true;
  try {
    await loadMetrics();
    await loadList({ keep: true, preserve: !!(opts && opts.preserve) });
    if (selectedId.value) await reloadRight();
  } finally {
    busy.value = false;
  }
}

function pickState(key) {
  if (state.value === key && !overdueOnly.value) return
  state.value = key;
  if (key !== '待审') overdueOnly.value = false;
  chip.value = key;
  list.page = 1;
  picked.value = [];
  loadList({});
}

function pickChip(key) {
  if (key === '超期') {
    overdueOnly.value = !overdueOnly.value;
    if (overdueOnly.value) state.value = '待审';
  } else {
    overdueOnly.value = false;
    state.value = key;
  }
  chip.value = key;
  list.page = 1;
  picked.value = [];
  loadList({});
}

function applyFilter() {
  list.page = 1;
  picked.value = [];
  loadList({});
}

function clearFilter() {
  keyword.value = '';
  overdueOnly.value = false;
  state.value = '待审';
  list.page = 1;
  picked.value = [];
  loadList({});
}

function gotoPage(page) {
  if (list.page === page) return
  list.page = page;
  picked.value = [];
  loadList({ keep: true });
}

let searchTimer = null;
function onKeywordInput() {
  if (searchTimer) clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    applyFilter();
  }, 300);
}

function toggleBatch() {
  batchOn.value = !batchOn.value;
  if (!batchOn.value) picked.value = [];
}

function isPicked(row) {
  return picked.value.indexOf(String(row.review_id)) >= 0
}

function togglePick(row) {
  if (!row.batchable) {
    ElMessage.warning('已完成/已驳回的复核单不入批');
    return
  }
  const id = String(row.review_id);
  if (isPicked(row)) picked.value = picked.value.filter((x) => x !== id);
  else picked.value = picked.value.concat([id]);
}

function onCardKey(evt, row) {
  if (evt.key === 'ArrowDown' || evt.key === 'ArrowUp') {
    evt.preventDefault();
    const idx = list.rows.findIndex((r) => String(r.review_id) === String(row.review_id));
    const next = list.rows[idx + (evt.key === 'ArrowDown' ? 1 : -1)];
    if (next) {
      selectReview(next);
      const el = evt.target && evt.target.closest ? evt.target.closest('.fhz-card') : null;
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }
    return
  }
  if (evt.key === 'Enter') {
    evt.preventDefault();
    openOriginal();
  }
}

function onAdjustInput() {
  const v = adjustValue.value;
  if (v === null) return
  const cap = detail.row ? num(detail.row.paper_total) || 100 : 100;
  if (v > cap) ElMessage.warning('新分不能超过卷面总分 ' + fmtScore(cap));
  if (v < 0) ElMessage.warning('新分不能小于 0');
}

function askVerdict() {
  if (verdictLen.value < 10) {
    ElMessage.warning('复核结论至少 10 字');
    return
  }
  verdictDlg.open = true;
}

async function doVerdict() {
  if (writing.value) return
  writing.value = true;
  try {
    const rid = selectedId.value;
    const affected = await submitOne(rid, verdictText.value.trim());
    if (!affected) {
      ElMessage.warning('未写入：单据状态已变化或结论不足 10 字，已为你刷新');
      await refreshAll();
      return
    }
    await bindUser(rid, 'review_user', detail.row ? str(detail.row.review_user_id) : '');
    verdictDlg.open = false;
    ElMessage.success('结论已登记，单据转 复核中');
    await refreshAll({ preserve: true });
  } catch (err) {
    ElMessage.error('登记结论失败：' + msgOf(err));
  } finally {
    writing.value = false;
  }
}

function askAdjust() {
  if (!adjustValid.value) {
    ElMessage.warning('请先补齐改判分、依据与涉及题号');
    return
  }
  adjustDlg.open = true;
}

async function doAdjust() {
  if (writing.value || !adjustValid.value) return
  writing.value = true;
  try {
    const rid = selectedId.value;
    const before = detail.row ? fmtScore(detail.row.total_score) : '—';
    const after = fmtScore(adjustValue.value);
    const basis = adjust.basis.trim();
    const note = '原分 ' + before + ' → 新分 ' + after + '；依据：' + basis;
    const resultText = verdictLen.value >= 10 ? verdictText.value.trim() : '改判登记：' + basis;
    const affected = await submitOne(rid, resultText, {
      pAdjustScore: str(adjustValue.value),
      pAdjustBasis: basis,
      pItemNos: adjust.itemNos.trim() || str(detail.row ? detail.row.item_nos : ''),
      pAdjustNote: note
    });
    if (!affected) {
      ElMessage.warning('未写入：改判分越界或依据不足，已为你刷新');
      await refreshAll();
      return
    }
    await bindUser(rid, 'review_user', detail.row ? str(detail.row.review_user_id) : '');
    const scoreId = detail.row ? detail.row.score_id : '';
    await verifyScore(scoreId, adjustValue.value);
    adjustDlg.open = false;
    ElMessage.success('已改判并回写成绩单：' + before + ' → ' + after);
    await refreshAll({ preserve: true });
  } catch (err) {
    ElMessage.error('改判失败：' + msgOf(err));
  } finally {
    writing.value = false;
  }
}

async function verifyScore(scoreId, expect) {
  if (!scoreId) return
  try {
    const back = payloadOf(await request({ url: '/lowCode/data/' + TBL_SCORE + '/' + scoreId, method: 'get' })) || {};
    const got = back.total_score !== undefined ? back.total_score : (back.data ? back.data.total_score : null);
    if (got === null || num(got) !== num(expect)) {
      ElMessage.warning('回写已提交，但回读得分与预期不一致，请核对改判说明');
    }
  } catch (err) {
    ElMessage.warning('回写已提交，成绩单回读失败（可稍后刷新核对）');
  }
}

function askConfirm() {
  if (!canConfirm.value) {
    ElMessage.warning(confirmHint.value);
    return
  }
  confirmDlg.open = true;
}

async function doConfirm() {
  if (writing.value || !canConfirm.value) return
  writing.value = true;
  try {
    const rid = selectedId.value;
    const res = await callService(SERVICE.confirm, { pReviewId: rid, pConfirmUserId: str(meId.value) });
    const affected = num(payloadOf(res));
    if (!affected) {
      ElMessage.warning('未写入：确认人与复核人相同、结论为空或状态已变化，已为你刷新');
      await refreshAll();
      return
    }
    await bindUser(rid, 'confirm_user', detail.row ? str(detail.row.confirm_user_id) : '');
    confirmDlg.open = false;
    ElMessage.success('已确认，复核单转 已完成');
    await refreshAll({ preserve: true });
  } catch (err) {
    ElMessage.error('确认失败：' + msgOf(err));
  } finally {
    writing.value = false;
  }
}

function openBatch() {
  if (!pickedRows.value.length) {
    ElMessage.warning('先勾选待审/复核中的复核单');
    return
  }
  batchRows.value = [];
  batchDlg.open = true;
}

async function doBatch() {
  if (batchRunning.value) return
  const text = batchText.value.trim();
  if (text.length < 10) {
    ElMessage.warning('批量结论至少 10 字');
    return
  }
  batchRunning.value = true;
  const results = [];
  try {
    for (const row of pickedRows.value.slice()) {
      try {
        const affected = await submitOne(row.review_id, text);
        if (affected) {
          await bindUser(String(row.review_id), 'review_user', row.review_user_name ? '1' : '');
          results.push({ review_id: row.review_id, review_no: row.review_no, state_name: row.state_name, ok: true, reason: '已登记，转 复核中' });
        } else {
          results.push({ review_id: row.review_id, review_no: row.review_no, state_name: row.state_name, ok: false, reason: '状态已变化或不在 待审/复核中' });
        }
      } catch (err) {
        results.push({ review_id: row.review_id, review_no: row.review_no, state_name: row.state_name, ok: false, reason: msgOf(err) });
      }
      batchRows.value = results.slice();
    }
    const ok = results.filter((r) => r.ok).length;
    ElMessage[ok === results.length ? 'success' : 'warning']('批量结论完成：成功 ' + ok + ' / ' + results.length);
    picked.value = [];
    batchOn.value = false;
    await refreshAll();
  } finally {
    batchRunning.value = false;
  }
}

function baseBody(reviewId, resultText) {
  return {
    pReviewId: str(reviewId),
    pReviewResult: str(resultText),
    pReviewUserId: str(meId.value),
    pAdjustScore: '',
    pAdjustBasis: '',
    pItemNos: '',
    pAdjustNote: ''
  }
}

async function submitOne(reviewId, resultText, extra) {
  const body = Object.assign(baseBody(reviewId, resultText), extra || {});
  const res = await callService(SERVICE.submit, body);
  return num(payloadOf(res))
}

async function bindUser(reviewId, field, existed) {
  const row = detail.row || {};
  const existedId = existed !== undefined
    ? existed
    : field === 'review_user' ? str(row.review_user_id) : str(row.confirm_user_id);
  if (existedId) return
  try {
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: TBL_REVIEW,
        mainId: str(reviewId),
        fieldName: field,
        relateTable: 'sys_user',
        relateIds: [str(meId.value)]
      }
    });
  } catch (err) {
    ElMessage.warning('业务字段已写入，' + field + ' 关联待重试恢复');
  }
}

function openOriginal() {
  if (!detail.row) return
  formDlg.title = '复核单原件（只读）';
  formDlg.path = '/app/' + appId() + '/dynamic/' + TBL_REVIEW + '/form';
  formDlg.mode = 'view';
  formDlg.id = detail.row.review_id;
  formDlg.open = true;
}

function openScoreForm() {
  if (!detail.row || !detail.row.score_id) return
  formDlg.title = '成绩单（只读）';
  formDlg.path = '/app/' + appId() + '/dynamic/' + TBL_SCORE + '/form';
  formDlg.mode = 'view';
  formDlg.id = detail.row.score_id;
  formDlg.open = true;
}

function openAnalysis(row) {
  analysisDlg.row = row || {};
  analysisDlg.open = true;
}

function onFormSuccess() {
  formDlg.open = false;
  refreshAll();
}

function appId() {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
}

onMounted(async () => {
  await loadMe();
  await loadMetrics();
  await loadList({});
});

onBeforeUnmount(() => {
  if (searchTimer) clearTimeout(searchTimer);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[21] || (_cache[21] = createStaticVNode("<div class=\"fhz-head-id\" data-v-a17f4a3b><span class=\"fhz-stamp\" aria-hidden=\"true\" data-v-a17f4a3b>复核</span><div class=\"fhz-head-text\" data-v-a17f4a3b><h1 class=\"fhz-title\" data-v-a17f4a3b>成绩复核处置台</h1><p class=\"fhz-sub\" data-v-a17f4a3b>复核单 → 关联成绩 → 答卷明细（命中题号高亮）· 结论 / 改判 / 确认三段就地办理</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (c) => {
          return (openBlock(), createElementBlock("button", {
            key: c.key,
            type: "button",
            class: normalizeClass(["fhz-chip", ['is-' + c.tone, { 'is-active': chipOn(c.key) }]]),
            "aria-pressed": chipOn(c.key),
            title: c.hint,
            onClick: $event => (pickChip(c.key))
          }, [
            createElementVNode("b", _hoisted_5, toDisplayString(c.value), 1),
            createElementVNode("span", _hoisted_6, toDisplayString(c.label), 1)
          ], 10, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", {
          class: normalizeClass(["fhz-clock", { 'is-stale': metrics.stale }]),
          title: metrics.stale ? '指标为上次成功取数' : '指标刷新时间'
        }, toDisplayString(metrics.stale ? '上次成功 ' : '更新 ') + toDisplayString(clockOf(metrics.row.refresh_at)), 11, _hoisted_8),
        createElementVNode("button", {
          class: "fhz-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[20] || (_cache[20] = createElementVNode("span", {
            class: "fhz-btn-ico",
            "aria-hidden": "true"
          }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(busy.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (g) => {
              return (openBlock(), createElementBlock("button", {
                key: g.key,
                type: "button",
                role: "tab",
                class: normalizeClass(["fhz-tab", { 'is-active': state.value === g.key }]),
                "aria-selected": state.value === g.key,
                title: g.hint,
                onClick: $event => (pickState(g.key))
              }, [
                createTextVNode(toDisplayString(g.label), 1),
                createElementVNode("i", _hoisted_15, toDisplayString(g.count), 1)
              ], 10, _hoisted_14))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_16, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
              class: "fhz-input is-search",
              type: "search",
              placeholder: "复核编号 / 成绩编号 / 题号",
              "aria-label": "检索复核单",
              onKeyup: withKeys(applyFilter, ["enter"]),
              onInput: onKeywordInput
            }, null, 544), [
              [vModelText, keyword.value]
            ]),
            createElementVNode("button", {
              class: "fhz-btn is-mini",
              type: "button",
              onClick: applyFilter
            }, "查"),
            (keyword.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "fhz-btn is-mini is-quiet",
                  type: "button",
                  onClick: clearFilter
                }, "清"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_17, [
            createElementVNode("button", {
              class: normalizeClass(["fhz-btn is-mini", { 'is-on': batchOn.value }]),
              type: "button",
              disabled: list.loading,
              title: "勾选待审/复核中的单据，批量登记同一结论",
              onClick: toggleBatch
            }, toDisplayString(batchOn.value ? '退出批量' : '批量'), 11, _hoisted_18),
            (batchOn.value)
              ? (openBlock(), createElementBlock("span", _hoisted_19, "已选 " + toDisplayString(picked.value.length) + " 条", 1))
              : createCommentVNode("", true),
            (batchOn.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  class: "fhz-btn is-mini is-primary",
                  type: "button",
                  disabled: !picked.value.length,
                  onClick: openBatch
                }, " 批量结论 ", 8, _hoisted_20))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "queueBody",
          ref: queueBody,
          class: "fhz-pane-body"
        }, [
          (list.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'sk' + n,
                    class: "fhz-skeleton-row"
                  })
                }), 64))
              ]))
            : (list.error)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  _cache[22] || (_cache[22] = createElementVNode("b", null, "左栏取数失败", -1)),
                  createElementVNode("p", _hoisted_23, toDisplayString(list.error), 1),
                  createElementVNode("button", {
                    class: "fhz-btn is-mini is-primary",
                    type: "button",
                    onClick: _cache[1] || (_cache[1] = $event => (loadList({ keep: true })))
                  }, "重试")
                ]))
              : (!list.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    createElementVNode("b", null, toDisplayString(emptyText.value), 1),
                    _cache[23] || (_cache[23] = createElementVNode("p", { class: "fhz-empty-sub" }, "换个分组，或清掉关键字再试", -1)),
                    createElementVNode("button", {
                      class: "fhz-btn is-mini",
                      type: "button",
                      onClick: clearFilter
                    }, "清除筛选")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(list.rows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.review_id,
                        class: normalizeClass(["fhz-card", { 'is-active': String(row.review_id) === String(selectedId.value), 'is-picked': isPicked(row) }]),
                        "aria-selected": String(row.review_id) === String(selectedId.value),
                        role: "option",
                        tabindex: "0",
                        onClick: $event => (selectReview(row)),
                        onKeydown: $event => (onCardKey($event, row))
                      }, [
                        (batchOn.value)
                          ? (openBlock(), createElementBlock("label", {
                              key: 0,
                              class: "fhz-card-check",
                              onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
                            }, [
                              createElementVNode("input", {
                                type: "checkbox",
                                checked: isPicked(row),
                                disabled: !row.batchable,
                                title: row.batchable ? '加入批量' : '已完成/已驳回不可入批',
                                onChange: $event => (togglePick(row))
                              }, null, 40, _hoisted_27)
                            ]))
                          : createCommentVNode("", true),
                        createElementVNode("div", _hoisted_28, [
                          createElementVNode("div", _hoisted_29, [
                            createElementVNode("b", _hoisted_30, toDisplayString(row.review_no), 1),
                            createElementVNode("span", {
                              class: normalizeClass(["fhz-tag", 'is-' + toneOf(row.state_name)])
                            }, toDisplayString(row.state_name), 3)
                          ]),
                          createElementVNode("div", _hoisted_31, [
                            createElementVNode("span", {
                              class: "fhz-card-nos",
                              title: '涉及题号 ' + (row.item_nos || '—')
                            }, "题号 " + toDisplayString(row.item_nos || '—'), 9, _hoisted_32),
                            createElementVNode("span", {
                              class: "fhz-card-score",
                              title: '关联成绩 ' + (row.score_no || '—')
                            }, toDisplayString(row.score_no || '无关联成绩'), 9, _hoisted_33)
                          ]),
                          createElementVNode("div", _hoisted_34, [
                            createElementVNode("span", {
                              class: normalizeClass(["fhz-card-wait", { 'is-over': Number(row.wait_days) >= 3 }])
                            }, "等待 " + toDisplayString(row.wait_days) + " 天", 3),
                            (row.review_user_name)
                              ? (openBlock(), createElementBlock("span", _hoisted_35, "复核 " + toDisplayString(row.review_user_name), 1))
                              : (openBlock(), createElementBlock("span", _hoisted_36, "未指复核人"))
                          ])
                        ])
                      ], 42, _hoisted_26))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_37, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "total, prev, pager, next",
            "current-page": list.page,
            "page-size": list.perPage,
            total: list.total,
            onCurrentChange: gotoPage
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_38, [
        createElementVNode("div", _hoisted_39, [
          (detail.row)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                createElementVNode("b", _hoisted_41, toDisplayString(detail.row.review_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["fhz-tag", 'is-' + toneOf(detail.row.state_name)])
                }, toDisplayString(detail.row.state_name), 3),
                createElementVNode("span", _hoisted_42, "成绩 " + toDisplayString(detail.row.score_no || '—'), 1),
                createElementVNode("span", _hoisted_43, "题号 " + toDisplayString(detail.row.item_nos || '—'), 1),
                createElementVNode("span", {
                  class: normalizeClass(["fhz-ev-meta", { 'is-over': Number(detail.row.wait_days) >= 3 }])
                }, "等待 " + toDisplayString(detail.row.wait_days) + " 天", 3),
                (outOfFilter.value)
                  ? (openBlock(), createElementBlock("span", _hoisted_44, "已不在当前分组"))
                  : createCommentVNode("", true)
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_45, "未选中复核单")),
          createElementVNode("div", _hoisted_46, [
            createElementVNode("button", {
              class: "fhz-btn is-mini",
              type: "button",
              disabled: !detail.row,
              title: "打开复核单生成表单（只读）",
              onClick: openOriginal
            }, "原件", 8, _hoisted_47),
            createElementVNode("button", {
              class: "fhz-btn is-mini",
              type: "button",
              disabled: !detail.row || !detail.row.score_id,
              title: "打开成绩单生成表单（只读）",
              onClick: openScoreForm
            }, "成绩单", 8, _hoisted_48),
            createElementVNode("button", {
              class: "fhz-btn is-mini is-ghost",
              type: "button",
              disabled: detail.loading,
              title: "只重取右栏证据",
              onClick: reloadRight
            }, "刷新本栏", 8, _hoisted_49)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "evidenceBody",
          ref: evidenceBody,
          class: "fhz-pane-body is-evidence"
        }, [
          (detail.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_50, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: 'rs' + n,
                    class: "fhz-skeleton-row"
                  })
                }), 64))
              ]))
            : (detail.error)
              ? (openBlock(), createElementBlock("div", _hoisted_51, [
                  _cache[24] || (_cache[24] = createElementVNode("b", null, "右栏证据取数失败", -1)),
                  createElementVNode("p", _hoisted_52, toDisplayString(detail.error), 1),
                  createElementVNode("button", {
                    class: "fhz-btn is-mini is-primary",
                    type: "button",
                    onClick: reloadRight
                  }, "重试"),
                  createElementVNode("p", _hoisted_53, "左栏选中未丢失：" + toDisplayString(selectedNo.value || '—'), 1)
                ]))
              : (!detail.row)
                ? (openBlock(), createElementBlock("div", _hoisted_54, [
                    _cache[25] || (_cache[25] = createElementVNode("b", null, "请从左栏选一条复核单", -1)),
                    _cache[26] || (_cache[26] = createElementVNode("p", { class: "fhz-empty-sub" }, "选中后这里显示关联成绩、答卷明细与办理区", -1)),
                    createElementVNode("button", {
                      class: "fhz-btn is-mini",
                      type: "button",
                      onClick: selectFirst
                    }, "选第一条")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("section", _hoisted_55, [
                      createElementVNode("div", _hoisted_56, [
                        _cache[27] || (_cache[27] = createElementVNode("h2", { class: "fhz-block-title" }, "关联成绩", -1)),
                        createElementVNode("span", _hoisted_57, toDisplayString(detail.row.paper_no || '卷面未登记') + " · 卷面 " + toDisplayString(fmtScore(detail.row.paper_total)) + " 分", 1)
                      ]),
                      (!detail.row.score_id)
                        ? (openBlock(), createElementBlock("div", _hoisted_58, [...(_cache[28] || (_cache[28] = [
                            createElementVNode("b", null, "该复核单未关联成绩", -1),
                            createElementVNode("p", null, "结论与改判不可提交，先在复核单表单里补关联成绩", -1)
                          ]))]))
                        : (openBlock(), createElementBlock("div", _hoisted_59, [
                            createElementVNode("div", _hoisted_60, [
                              _cache[29] || (_cache[29] = createElementVNode("span", { class: "fhz-score-label" }, "得分", -1)),
                              createElementVNode("b", _hoisted_61, toDisplayString(fmtScore(detail.row.total_score)), 1)
                            ]),
                            createElementVNode("div", _hoisted_62, [
                              _cache[30] || (_cache[30] = createElementVNode("span", { class: "fhz-score-label" }, "及格线", -1)),
                              createElementVNode("b", _hoisted_63, toDisplayString(fmtScore(detail.row.pass_score)), 1)
                            ]),
                            createElementVNode("div", _hoisted_64, [
                              _cache[31] || (_cache[31] = createElementVNode("span", { class: "fhz-score-label" }, "差额", -1)),
                              createElementVNode("b", {
                                class: normalizeClass(["fhz-score-num", gapClass.value])
                              }, toDisplayString(gapText.value), 3)
                            ]),
                            createElementVNode("div", _hoisted_65, [
                              _cache[32] || (_cache[32] = createElementVNode("span", { class: "fhz-score-label" }, "合格标记", -1)),
                              createElementVNode("b", {
                                class: normalizeClass(["fhz-score-num", passClass.value])
                              }, toDisplayString(passText.value), 3)
                            ]),
                            createElementVNode("div", _hoisted_66, [
                              _cache[33] || (_cache[33] = createElementVNode("span", { class: "fhz-score-label" }, "成绩状态", -1)),
                              createElementVNode("b", _hoisted_67, toDisplayString(detail.row.score_state_name || '—'), 1)
                            ]),
                            createElementVNode("div", _hoisted_68, [
                              _cache[34] || (_cache[34] = createElementVNode("span", { class: "fhz-score-label" }, "发布时间", -1)),
                              createElementVNode("b", _hoisted_69, toDisplayString(stampOf(detail.row.publish_time) || '未发布'), 1)
                            ])
                          ])),
                      (detail.row.adjust_note)
                        ? (openBlock(), createElementBlock("p", _hoisted_70, [
                            _cache[35] || (_cache[35] = createElementVNode("span", { class: "fhz-note-key" }, "已有改判说明", -1)),
                            createTextVNode(toDisplayString(detail.row.adjust_note), 1)
                          ]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("section", _hoisted_71, [
                      createElementVNode("div", _hoisted_72, [
                        _cache[36] || (_cache[36] = createElementVNode("h2", { class: "fhz-block-title" }, "答卷明细", -1)),
                        createElementVNode("span", {
                          class: normalizeClass(["fhz-hit", { 'is-zero': !hitCount.value }])
                        }, " 命中 " + toDisplayString(hitCount.value) + " / 涉及 " + toDisplayString(detail.row.requested_cnt) + " 题 · 本答卷 " + toDisplayString(detail.row.detail_cnt) + " 条 ", 3)
                      ]),
                      (evidence.loading)
                        ? (openBlock(), createElementBlock("div", _hoisted_73, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("span", {
                                key: 'es' + n,
                                class: "fhz-skeleton-row"
                              })
                            }), 64))
                          ]))
                        : (evidence.error)
                          ? (openBlock(), createElementBlock("div", _hoisted_74, [
                              _cache[37] || (_cache[37] = createElementVNode("b", null, "答卷明细取数失败", -1)),
                              createElementVNode("p", _hoisted_75, toDisplayString(evidence.error), 1),
                              createElementVNode("button", {
                                class: "fhz-btn is-mini is-primary",
                                type: "button",
                                onClick: loadEvidence
                              }, "重试")
                            ]))
                          : (!evidence.rows.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_76, [
                                _cache[38] || (_cache[38] = createElementVNode("b", null, "该成绩无关联答卷明细", -1)),
                                _cache[39] || (_cache[39] = createElementVNode("p", null, "未找到该成绩的答卷（M13）或答卷没有明细（M14），可继续登记结论", -1)),
                                createElementVNode("button", {
                                  class: "fhz-btn is-mini",
                                  type: "button",
                                  onClick: loadEvidence
                                }, "重试")
                              ]))
                            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                (!hitCount.value)
                                  ? (openBlock(), createElementBlock("p", _hoisted_77, [
                                      _cache[40] || (_cache[40] = createElementVNode("b", null, "该题号无答卷明细", -1)),
                                      createElementVNode("span", null, "涉及题号 " + toDisplayString(detail.row.item_nos) + "，本答卷实有 " + toDisplayString(detail.row.detail_cnt) + " 条明细（题号 " + toDisplayString(itemNoRange.value) + "）；不改判也可登记结论。", 1)
                                    ]))
                                  : createCommentVNode("", true),
                                createElementVNode("div", _hoisted_78, [
                                  createElementVNode("table", _hoisted_79, [
                                    _cache[41] || (_cache[41] = createElementVNode("thead", null, [
                                      createElementVNode("tr", null, [
                                        createElementVNode("th", { class: "is-no" }, "题号"),
                                        createElementVNode("th", { class: "is-type" }, "题型"),
                                        createElementVNode("th", { class: "is-stem" }, "题干"),
                                        createElementVNode("th", { class: "is-ans" }, "答卷"),
                                        createElementVNode("th", { class: "is-flag" }, "判定"),
                                        createElementVNode("th", { class: "is-score" }, "得分"),
                                        createElementVNode("th", { class: "is-act" }, "解析")
                                      ])
                                    ], -1)),
                                    createElementVNode("tbody", null, [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(evidence.rows, (r) => {
                                        return (openBlock(), createElementBlock("tr", {
                                          key: r.item_id,
                                          class: normalizeClass({ 'is-hit': Number(r.hit_flag) === 1 })
                                        }, [
                                          createElementVNode("td", _hoisted_80, [
                                            createElementVNode("b", null, toDisplayString(r.item_no), 1),
                                            (Number(r.hit_flag) === 1)
                                              ? (openBlock(), createElementBlock("span", _hoisted_81, "命中"))
                                              : createCommentVNode("", true)
                                          ]),
                                          createElementVNode("td", _hoisted_82, toDisplayString(r.question_type || '—'), 1),
                                          createElementVNode("td", {
                                            class: "is-stem",
                                            title: r.stem
                                          }, toDisplayString(r.stem || '（题干缺失）'), 9, _hoisted_83),
                                          createElementVNode("td", {
                                            class: "is-ans",
                                            title: r.answer_content
                                          }, toDisplayString(r.answer_content || '未答'), 9, _hoisted_84),
                                          createElementVNode("td", _hoisted_85, [
                                            createElementVNode("span", {
                                              class: normalizeClass(["fhz-tag", String(r.correct_flag) === '1' ? 'is-done' : 'is-reject'])
                                            }, toDisplayString(String(r.correct_flag) === '1' ? '对' : '错'), 3)
                                          ]),
                                          createElementVNode("td", _hoisted_86, toDisplayString(fmtScore(r.item_score)), 1),
                                          createElementVNode("td", _hoisted_87, [
                                            createElementVNode("button", {
                                              class: "fhz-link",
                                              type: "button",
                                              onClick: $event => (openAnalysis(r))
                                            }, "解析", 8, _hoisted_88)
                                          ])
                                        ], 2))
                                      }), 128))
                                    ])
                                  ])
                                ])
                              ], 64))
                    ]),
                    createElementVNode("section", _hoisted_89, [
                      createElementVNode("div", _hoisted_90, [
                        _cache[42] || (_cache[42] = createElementVNode("h2", { class: "fhz-block-title" }, "复核结论", -1)),
                        createElementVNode("span", _hoisted_91, toDisplayString(canEdit.value ? '结论 ≥10 字，提交后单据转 复核中' : '当前状态只读'), 1)
                      ]),
                      (detail.row.review_result)
                        ? (openBlock(), createElementBlock("p", _hoisted_92, [
                            _cache[43] || (_cache[43] = createElementVNode("span", { class: "fhz-note-key" }, "已有结论", -1)),
                            createTextVNode(toDisplayString(detail.row.review_result), 1)
                          ]))
                        : createCommentVNode("", true),
                      withDirectives(createElementVNode("textarea", {
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((verdictText).value = $event)),
                        class: "fhz-textarea",
                        rows: "3",
                        maxlength: "200",
                        disabled: !canEdit.value,
                        placeholder: "写清核对过程与判定依据，例如：已核对第 16 题答卷与标准答案，原判无误，维持原分。"
                      }, null, 8, _hoisted_93), [
                        [vModelText, verdictText.value]
                      ]),
                      createElementVNode("div", _hoisted_94, [
                        createElementVNode("span", {
                          class: normalizeClass(["fhz-count", { 'is-bad': verdictLen.value < 10 }])
                        }, "结论 " + toDisplayString(verdictLen.value) + "/10 字", 3),
                        createElementVNode("button", {
                          class: "fhz-btn is-primary",
                          type: "button",
                          disabled: !canEdit.value || verdictLen.value < 10 || writing.value,
                          onClick: askVerdict
                        }, toDisplayString(writing.value ? '提交中' : '登记结论'), 9, _hoisted_95)
                      ])
                    ]),
                    createElementVNode("section", _hoisted_96, [
                      createElementVNode("div", _hoisted_97, [
                        _cache[44] || (_cache[44] = createElementVNode("h2", { class: "fhz-block-title" }, "改判与回写", -1)),
                        createElementVNode("span", _hoisted_98, "新分 0~" + toDisplayString(fmtScore(detail.row.paper_total)) + "；依据 ≥10 字且含涉及题号", 1)
                      ]),
                      createElementVNode("div", _hoisted_99, [
                        createElementVNode("div", _hoisted_100, [
                          _cache[46] || (_cache[46] = createElementVNode("label", {
                            class: "fhz-field-label",
                            for: "fhz-new-score"
                          }, "原分 → 新分", -1)),
                          createElementVNode("div", _hoisted_101, [
                            createElementVNode("span", _hoisted_102, toDisplayString(fmtScore(detail.row.total_score)), 1),
                            _cache[45] || (_cache[45] = createElementVNode("span", {
                              class: "fhz-score-arrow",
                              "aria-hidden": "true"
                            }, "→", -1)),
                            withDirectives(createElementVNode("input", {
                              id: "fhz-new-score",
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((adjust.score) = $event)),
                              class: "fhz-input is-num",
                              type: "number",
                              min: "0",
                              max: Number(detail.row.paper_total) || 100,
                              step: "0.5",
                              disabled: !canEdit.value,
                              onInput: onAdjustInput
                            }, null, 40, _hoisted_103), [
                              [vModelText, adjust.score]
                            ])
                          ])
                        ]),
                        createElementVNode("div", _hoisted_104, [
                          _cache[47] || (_cache[47] = createElementVNode("label", {
                            class: "fhz-field-label",
                            for: "fhz-item-nos"
                          }, "涉及题号", -1)),
                          withDirectives(createElementVNode("input", {
                            id: "fhz-item-nos",
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((adjust.itemNos) = $event)),
                            class: "fhz-input",
                            type: "text",
                            disabled: !canEdit.value,
                            placeholder: "如 16 或 13、11"
                          }, null, 8, _hoisted_105), [
                            [vModelText, adjust.itemNos]
                          ])
                        ])
                      ]),
                      createElementVNode("div", _hoisted_106, [
                        _cache[48] || (_cache[48] = createElementVNode("label", {
                          class: "fhz-field-label",
                          for: "fhz-basis"
                        }, "改判依据", -1)),
                        withDirectives(createElementVNode("textarea", {
                          id: "fhz-basis",
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((adjust.basis) = $event)),
                          class: "fhz-textarea",
                          rows: "3",
                          maxlength: "200",
                          disabled: !canEdit.value,
                          placeholder: "写清为何改判：标准答案口径、漏判/错判点与涉及题号，例如：第 16 题多选少选按半分计，原判 0 分改为 4 分。"
                        }, null, 8, _hoisted_107), [
                          [vModelText, adjust.basis]
                        ])
                      ]),
                      createElementVNode("ul", _hoisted_108, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(adjustChecks.value, (c) => {
                          return (openBlock(), createElementBlock("li", {
                            key: c.key,
                            class: normalizeClass({ 'is-bad': !c.ok })
                          }, [
                            _cache[49] || (_cache[49] = createElementVNode("span", {
                              class: "fhz-check-dot",
                              "aria-hidden": "true"
                            }, null, -1)),
                            createTextVNode(toDisplayString(c.text), 1)
                          ], 2))
                        }), 128))
                      ]),
                      createElementVNode("div", _hoisted_109, [
                        createElementVNode("span", {
                          class: normalizeClass(["fhz-adjust-preview", { 'is-bad': !adjustInRange.value }])
                        }, toDisplayString(adjustPreview.value), 3),
                        createElementVNode("button", {
                          class: "fhz-btn is-primary",
                          type: "button",
                          disabled: !canEdit.value || !adjustValid.value || writing.value,
                          title: "同一次提交写复核单改判字段并回写成绩单得分",
                          onClick: askAdjust
                        }, toDisplayString(writing.value ? '提交中' : '改判并回写'), 9, _hoisted_110)
                      ])
                    ]),
                    createElementVNode("section", _hoisted_111, [
                      _cache[53] || (_cache[53] = createElementVNode("div", { class: "fhz-block-head" }, [
                        createElementVNode("h2", { class: "fhz-block-title" }, "复核确认"),
                        createElementVNode("span", { class: "fhz-block-note" }, "结论不对考生可见，确认后转 已完成")
                      ], -1)),
                      createElementVNode("dl", _hoisted_112, [
                        createElementVNode("div", _hoisted_113, [
                          _cache[50] || (_cache[50] = createElementVNode("dt", null, "复核人", -1)),
                          createElementVNode("dd", null, toDisplayString(detail.row.review_user_name || '未指定'), 1)
                        ]),
                        createElementVNode("div", _hoisted_114, [
                          _cache[51] || (_cache[51] = createElementVNode("dt", null, "确认人", -1)),
                          createElementVNode("dd", null, toDisplayString(detail.row.confirm_user_name || '待确认'), 1)
                        ]),
                        createElementVNode("div", _hoisted_115, [
                          _cache[52] || (_cache[52] = createElementVNode("dt", null, "当前登录人", -1)),
                          createElementVNode("dd", null, toDisplayString(meName.value) + "（" + toDisplayString(meId.value) + "）", 1)
                        ])
                      ]),
                      createElementVNode("p", {
                        class: normalizeClass(["fhz-gate", { 'is-bad': !canConfirm.value }]),
                        role: "status"
                      }, toDisplayString(confirmHint.value), 3),
                      createElementVNode("div", _hoisted_116, [
                        createElementVNode("button", {
                          class: "fhz-btn is-primary",
                          type: "button",
                          disabled: !canConfirm.value || writing.value,
                          onClick: askConfirm
                        }, toDisplayString(writing.value ? '提交中' : '确认结论'), 9, _hoisted_117)
                      ])
                    ])
                  ], 64))
        ], 512)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: verdictDlg.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((verdictDlg.open) = $event)),
      title: "登记复核结论",
      width: "520px",
      top: "18vh",
      "append-to-body": "",
      class: "fhz-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fhz-btn is-ghost",
          type: "button",
          onClick: _cache[7] || (_cache[7] = $event => (verdictDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "fhz-btn is-primary",
          type: "button",
          disabled: writing.value,
          onClick: doVerdict
        }, toDisplayString(writing.value ? '提交中' : '确认登记'), 9, _hoisted_122)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_118, [
          createElementVNode("p", _hoisted_119, toDisplayString(detail.row ? detail.row.review_no : '') + " · 状态 待审/复核中 → 复核中", 1),
          createElementVNode("p", _hoisted_120, toDisplayString(verdictText.value), 1),
          createElementVNode("p", _hoisted_121, "提交后复核人记为你（" + toDisplayString(meName.value) + "），结论在确认前不对考生可见。", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: adjustDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((adjustDlg.open) = $event)),
      title: "改判并回写成绩单",
      width: "560px",
      top: "16vh",
      "append-to-body": "",
      class: "fhz-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fhz-btn is-ghost",
          type: "button",
          onClick: _cache[9] || (_cache[9] = $event => (adjustDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "fhz-btn is-primary",
          type: "button",
          disabled: writing.value || !adjustValid.value,
          onClick: doAdjust
        }, toDisplayString(writing.value ? '提交中' : '确认改判'), 9, _hoisted_131)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_123, [
          createElementVNode("p", _hoisted_124, toDisplayString(detail.row ? detail.row.review_no : '') + " · 改判后成绩单转 已复核", 1),
          createElementVNode("div", _hoisted_125, [
            createElementVNode("div", _hoisted_126, [
              _cache[54] || (_cache[54] = createElementVNode("span", { class: "fhz-dialog-key" }, "原分", -1)),
              createElementVNode("b", null, toDisplayString(fmtScore(detail.row ? detail.row.total_score : '')), 1)
            ]),
            _cache[57] || (_cache[57] = createElementVNode("span", {
              class: "fhz-dialog-arrow",
              "aria-hidden": "true"
            }, "→", -1)),
            createElementVNode("div", _hoisted_127, [
              _cache[55] || (_cache[55] = createElementVNode("span", { class: "fhz-dialog-key" }, "新分", -1)),
              createElementVNode("b", null, toDisplayString(fmtScore(adjust.score)), 1)
            ]),
            createElementVNode("div", _hoisted_128, [
              _cache[56] || (_cache[56] = createElementVNode("span", { class: "fhz-dialog-key" }, "判定", -1)),
              createElementVNode("b", {
                class: normalizeClass(adjustInRange.value ? 'is-pass' : 'is-fail')
              }, toDisplayString(adjustVerdict.value), 3)
            ])
          ]),
          createElementVNode("p", _hoisted_129, "涉及题号 " + toDisplayString(adjust.itemNos || '—') + "；回写成绩单得分并按及格线重算合格标记，原分写入改判说明。", 1),
          createElementVNode("p", _hoisted_130, toDisplayString(adjust.basis), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: confirmDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((confirmDlg.open) = $event)),
      title: "确认复核结论",
      width: "520px",
      top: "18vh",
      "append-to-body": "",
      class: "fhz-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fhz-btn is-ghost",
          type: "button",
          onClick: _cache[11] || (_cache[11] = $event => (confirmDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "fhz-btn is-primary",
          type: "button",
          disabled: writing.value || !canConfirm.value,
          onClick: doConfirm
        }, toDisplayString(writing.value ? '提交中' : '确认并完成'), 9, _hoisted_137)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_132, [
          createElementVNode("p", _hoisted_133, toDisplayString(detail.row ? detail.row.review_no : '') + " · 复核中 → 已完成", 1),
          createElementVNode("dl", _hoisted_134, [
            createElementVNode("div", _hoisted_135, [
              _cache[58] || (_cache[58] = createElementVNode("dt", null, "复核人", -1)),
              createElementVNode("dd", null, toDisplayString(detail.row ? detail.row.review_user_name || '未指定' : '—'), 1)
            ]),
            createElementVNode("div", _hoisted_136, [
              _cache[59] || (_cache[59] = createElementVNode("dt", null, "确认人", -1)),
              createElementVNode("dd", null, toDisplayString(meName.value) + "（本人）", 1)
            ])
          ]),
          _cache[60] || (_cache[60] = createElementVNode("p", { class: "fhz-dialog-hint" }, "确认后结论与改判结果对考生可见，且不可回退到 复核中。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: batchDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((batchDlg.open) = $event)),
      title: "批量登记复核结论",
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      class: "fhz-dialog is-wide"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fhz-btn is-ghost",
          type: "button",
          onClick: _cache[14] || (_cache[14] = $event => (batchDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_138, [
          createElementVNode("p", _hoisted_139, toDisplayString(batchLead.value), 1),
          withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((batchText).value = $event)),
            class: "fhz-textarea",
            rows: "3",
            maxlength: "200",
            placeholder: "写这批单据的共同结论（≥10 字），例如：本批为同一题型判分口径问题，逐单核对后维持原分。"
          }, null, 512), [
            [vModelText, batchText.value]
          ]),
          createElementVNode("div", _hoisted_140, [
            createElementVNode("span", {
              class: normalizeClass(["fhz-count", { 'is-bad': batchText.value.trim().length < 10 }])
            }, "结论 " + toDisplayString(batchText.value.trim().length) + "/10 字", 3),
            createElementVNode("button", {
              class: "fhz-btn is-primary",
              type: "button",
              disabled: batchText.value.trim().length < 10 || batchRunning.value,
              onClick: doBatch
            }, toDisplayString(batchRunning.value ? '逐条提交中' : '逐条提交'), 9, _hoisted_141)
          ]),
          (batchRows.value.length)
            ? (openBlock(), createElementBlock("table", _hoisted_142, [
                _cache[61] || (_cache[61] = createElementVNode("thead", null, [
                  createElementVNode("tr", null, [
                    createElementVNode("th", { class: "is-no" }, "复核编号"),
                    createElementVNode("th", null, "原状态"),
                    createElementVNode("th", null, "结果"),
                    createElementVNode("th", null, "说明")
                  ])
                ], -1)),
                createElementVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(batchRows.value, (b) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: b.review_id,
                      class: normalizeClass({ 'is-fail': !b.ok })
                    }, [
                      createElementVNode("td", _hoisted_143, toDisplayString(b.review_no), 1),
                      createElementVNode("td", null, toDisplayString(b.state_name), 1),
                      createElementVNode("td", null, [
                        createElementVNode("span", {
                          class: normalizeClass(["fhz-tag", b.ok ? 'is-done' : 'is-reject'])
                        }, toDisplayString(b.ok ? '成功' : '失败'), 3)
                      ]),
                      createElementVNode("td", _hoisted_144, toDisplayString(b.reason), 1)
                    ], 2))
                  }), 128))
                ])
              ]))
            : createCommentVNode("", true),
          createElementVNode("ul", _hoisted_145, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(pickedRows.value, (p) => {
              return (openBlock(), createElementBlock("li", {
                key: 'p' + p.review_id
              }, [
                _cache[62] || (_cache[62] = createElementVNode("span", {
                  class: "fhz-check-dot",
                  "aria-hidden": "true"
                }, null, -1)),
                createTextVNode(toDisplayString(p.review_no) + " · " + toDisplayString(p.state_name) + " · 题号 " + toDisplayString(p.item_nos || '—'), 1)
              ]))
            }), 128))
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: analysisDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((analysisDlg.open) = $event)),
      title: "本题题干与判定（只读）",
      width: "90%",
      top: "6vh",
      "append-to-body": "",
      class: "fhz-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "fhz-btn is-ghost",
          type: "button",
          onClick: _cache[16] || (_cache[16] = $event => (analysisDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_146, [
          createElementVNode("p", _hoisted_147, "第 " + toDisplayString(analysisDlg.row.item_no) + " 题 · " + toDisplayString(analysisDlg.row.question_type || '题型未登记'), 1),
          createElementVNode("dl", _hoisted_148, [
            createElementVNode("div", _hoisted_149, [
              _cache[63] || (_cache[63] = createElementVNode("dt", null, "题干", -1)),
              createElementVNode("dd", null, toDisplayString(analysisDlg.row.stem || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_150, [
              _cache[64] || (_cache[64] = createElementVNode("dt", null, "标准答案", -1)),
              createElementVNode("dd", null, toDisplayString(analysisDlg.row.std_answer || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_151, [
              _cache[65] || (_cache[65] = createElementVNode("dt", null, "考生答卷", -1)),
              createElementVNode("dd", null, toDisplayString(analysisDlg.row.answer_content || '未答'), 1)
            ]),
            createElementVNode("div", _hoisted_152, [
              _cache[66] || (_cache[66] = createElementVNode("dt", null, "判定 / 得分", -1)),
              createElementVNode("dd", null, toDisplayString(String(analysisDlg.row.correct_flag) === '1' ? '对' : '错') + " · " + toDisplayString(fmtScore(analysisDlg.row.item_score)) + " 分", 1)
            ]),
            createElementVNode("div", _hoisted_153, [
              _cache[67] || (_cache[67] = createElementVNode("dt", null, "解析", -1)),
              createElementVNode("dd", null, toDisplayString(analysisDlg.row.analysis || '未登记解析'), 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "fhz-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_154, [
          (formDlg.open && formDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formDlg.path,
                mode: formDlg.mode,
                id: formDlg.id,
                onSuccess: onFormSuccess,
                onSwitchMode: _cache[18] || (_cache[18] = $event => (formDlg.open = false))
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a17f4a3b"]]);

export { Page, Page as default };
