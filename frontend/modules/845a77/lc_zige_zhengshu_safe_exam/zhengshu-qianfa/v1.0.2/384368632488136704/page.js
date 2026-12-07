const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, normalizeStyle, createTextVNode, toDisplayString, normalizeClass, withDirectives, withKeys, vModelText, createCommentVNode, Fragment, renderList, createVNode, vModelSelect, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "qf-page",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "qf-head" };
const _hoisted_3 = {
  class: "qf-prog",
  role: "group",
  "aria-label": "本批签发进度"
};
const _hoisted_4 = ["title"];
const _hoisted_5 = { class: "qf-prog-text" };
const _hoisted_6 = { class: "is-ok" };
const _hoisted_7 = { class: "is-pending" };
const _hoisted_8 = {
  class: "qf-chips",
  role: "group",
  "aria-label": "签发口径"
};
const _hoisted_9 = { class: "qf-chip is-pending" };
const _hoisted_10 = { class: "qf-chip is-ok" };
const _hoisted_11 = ["disabled", "title"];
const _hoisted_12 = {
  class: "qf-chip is-info",
  title: "发证日期（issue_date）为今天的证书条数；本批签发用历史发证日期时这里不计"
};
const _hoisted_13 = { class: "qf-head-side" };
const _hoisted_14 = ["title"];
const _hoisted_15 = ["disabled"];
const _hoisted_16 = { class: "qf-desk" };
const _hoisted_17 = {
  class: "qf-pane qf-pane-score",
  "aria-label": "合格未发证成绩"
};
const _hoisted_18 = { class: "qf-pane-head" };
const _hoisted_19 = { class: "qf-pane-count" };
const _hoisted_20 = { class: "qf-search" };
const _hoisted_21 = {
  key: 0,
  class: "qf-skeleton",
  "aria-label": "加载中"
};
const _hoisted_22 = {
  key: 1,
  class: "qf-error",
  role: "alert"
};
const _hoisted_23 = { class: "qf-error-msg" };
const _hoisted_24 = {
  key: 2,
  class: "qf-empty"
};
const _hoisted_25 = { class: "qf-empty-sub" };
const _hoisted_26 = {
  key: 3,
  class: "qf-cards",
  role: "listbox",
  "aria-label": "候选成绩卡"
};
const _hoisted_27 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_28 = { class: "qf-card-top" };
const _hoisted_29 = { class: "qf-card-no" };
const _hoisted_30 = { class: "qf-tag is-info" };
const _hoisted_31 = { class: "qf-card-mid" };
const _hoisted_32 = { class: "qf-card-score" };
const _hoisted_33 = { class: "qf-card-line" };
const _hoisted_34 = { class: "qf-card-time" };
const _hoisted_35 = { class: "qf-card-foot" };
const _hoisted_36 = { class: "qf-pane-foot" };
const _hoisted_37 = {
  class: "qf-pane qf-pane-review",
  "aria-label": "该成绩复核单"
};
const _hoisted_38 = { class: "qf-pane-head" };
const _hoisted_39 = { class: "qf-pane-count" };
const _hoisted_40 = { class: "qf-pane-tools" };
const _hoisted_41 = ["disabled"];
const _hoisted_42 = ["disabled"];
const _hoisted_43 = {
  key: 0,
  class: "qf-skeleton",
  "aria-label": "加载中"
};
const _hoisted_44 = {
  key: 1,
  class: "qf-error",
  role: "alert"
};
const _hoisted_45 = { class: "qf-error-msg" };
const _hoisted_46 = { class: "qf-error-hint" };
const _hoisted_47 = {
  key: 3,
  class: "qf-reviews",
  role: "listbox",
  "aria-label": "复核单"
};
const _hoisted_48 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_49 = { class: "qf-review-top" };
const _hoisted_50 = { class: "qf-review-result" };
const _hoisted_51 = { class: "qf-review-meta" };
const _hoisted_52 = { class: "qf-review-foot" };
const _hoisted_53 = {
  key: 0,
  class: "qf-review-adj"
};
const _hoisted_54 = { class: "qf-review-who" };
const _hoisted_55 = {
  key: 0,
  class: "qf-review-warn"
};
const _hoisted_56 = {
  class: "qf-pane qf-pane-cert",
  "aria-label": "证书登记与既有证书"
};
const _hoisted_57 = { class: "qf-pane-head" };
const _hoisted_58 = { class: "qf-pane-count" };
const _hoisted_59 = { class: "qf-pane-tools" };
const _hoisted_60 = ["disabled"];
const _hoisted_61 = ["disabled"];
const _hoisted_62 = {
  key: 0,
  class: "qf-skeleton is-right",
  "aria-label": "加载中"
};
const _hoisted_63 = {
  key: 1,
  class: "qf-error",
  role: "alert"
};
const _hoisted_64 = { class: "qf-error-msg" };
const _hoisted_65 = { class: "qf-error-hint" };
const _hoisted_66 = {
  key: 2,
  class: "qf-empty"
};
const _hoisted_67 = { class: "qf-score-strip" };
const _hoisted_68 = { class: "qf-score-no" };
const _hoisted_69 = { class: "qf-score-num" };
const _hoisted_70 = { class: "qf-tag is-info" };
const _hoisted_71 = { class: "qf-gate-head" };
const _hoisted_72 = { class: "qf-gate-text" };
const _hoisted_73 = {
  class: "qf-block qf-existing",
  "aria-label": "既有证书"
};
const _hoisted_74 = { class: "qf-block-head" };
const _hoisted_75 = {
  key: 0,
  class: "qf-inline-empty"
};
const _hoisted_76 = {
  key: 1,
  class: "qf-dl"
};
const _hoisted_77 = { class: "qf-dl-row" };
const _hoisted_78 = { class: "qf-dl-row" };
const _hoisted_79 = { class: "qf-dl-row" };
const _hoisted_80 = { class: "qf-dl-row" };
const _hoisted_81 = { class: "qf-dl-row" };
const _hoisted_82 = { class: "qf-dl-extra" };
const _hoisted_83 = { class: "qf-dl-row" };
const _hoisted_84 = {
  key: 0,
  class: "qf-dl-row"
};
const _hoisted_85 = {
  class: "qf-block qf-form",
  "aria-label": "证书登记表单"
};
const _hoisted_86 = { class: "qf-block-head" };
const _hoisted_87 = { class: "qf-block-note" };
const _hoisted_88 = { class: "qf-field" };
const _hoisted_89 = { class: "qf-field-line" };
const _hoisted_90 = ["disabled"];
const _hoisted_91 = ["disabled"];
const _hoisted_92 = {
  key: 0,
  class: "qf-field-hint"
};
const _hoisted_93 = {
  key: 1,
  class: "qf-field-hint is-danger"
};
const _hoisted_94 = { class: "qf-field" };
const _hoisted_95 = ["disabled"];
const _hoisted_96 = ["value"];
const _hoisted_97 = { class: "qf-field" };
const _hoisted_98 = ["disabled"];
const _hoisted_99 = { class: "qf-field" };
const _hoisted_100 = ["disabled"];
const _hoisted_101 = { class: "qf-field is-pair" };
const _hoisted_102 = ["disabled"];
const _hoisted_103 = ["disabled"];
const _hoisted_104 = { class: "qf-field-hint" };
const _hoisted_105 = ["disabled"];
const _hoisted_106 = {
  class: "qf-checks",
  "aria-label": "签发前校验"
};
const _hoisted_107 = {
  class: "qf-check-dot",
  "aria-hidden": "true"
};
const _hoisted_108 = { class: "qf-form-foot" };
const _hoisted_109 = ["disabled", "title"];
const _hoisted_110 = { class: "qf-form-hint" };
const _hoisted_111 = { class: "qf-dialog-body" };
const _hoisted_112 = { class: "qf-dialog-lead" };
const _hoisted_113 = { class: "qf-dl is-dialog" };
const _hoisted_114 = { class: "qf-dl-row" };
const _hoisted_115 = { class: "qf-dl-row" };
const _hoisted_116 = { class: "qf-dl-row" };
const _hoisted_117 = { class: "qf-dl-row" };
const _hoisted_118 = { class: "qf-dl-row" };
const _hoisted_119 = { class: "qf-dl-row" };
const _hoisted_120 = ["disabled"];
const _hoisted_121 = ["disabled"];
const _hoisted_122 = { class: "qf-dialog-body" };
const _hoisted_123 = { class: "qf-dialog-lead" };
const _hoisted_124 = { class: "qf-table" };
const _hoisted_125 = { class: "is-danger" };
const _hoisted_126 = { class: "qf-form-body" };
const TBL_SCORE = 'lc_kaoshi_chengji_safe_exam';
const TBL_REVIEW = 'lc_chengji_fuhe_safe_exam';
const TBL_CERT = 'lc_zige_zhengshu_safe_exam';

const PAGE_SIZE = 8;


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
  load: 'chengji_issue_load',
  candidate: 'chengji_issue_candidate',
  review: 'chengji_issue_review',
  cert: 'chengji_issue_cert',
  check: 'chengji_issue_valid_check',
  meta: 'chengji_issue_meta',
  sign: 'chengji_issue_sign',
  signNew: 'chengji_issue_sign_new'
};

const ABBR = { 电工: 'DG', 焊工: 'HG', 高处: 'GC', 叉车: 'CC', 危化: 'WH', 其他: 'QT' };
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
const dayOf = (v) => {
  const s = str(v);
  return s.length >= 10 ? s.slice(0, 10) : s
};
const stampOf = (v) => {
  const s = str(v);
  if (!s || s.length < 16) return '—'
  return s.slice(5, 10) + ' ' + s.slice(11, 16)
};
const clockOf = (v) => {
  const s = str(v);
  if (!s) return '—'
  return s.length >= 19 ? s.slice(11, 19) : s.slice(-8)
};
const todayStr = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
};
const addYears = (day, n) => {
  const s = str(day).slice(0, 10);
  if (s.length !== 10) return ''
  const d = new Date(s + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return ''
  d.setFullYear(d.getFullYear() + n);
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
};

const me = reactive({ id: '2', name: '' });
const busy = ref(false);
const writing = ref(false);
const keyword = ref('');
const score = ref('');
const scoreRow = ref(null);

const metrics = reactive({ row: {}, loading: false, error: '', stale: false });
const list = reactive({ rows: [], total: 0, page: 1, perPage: PAGE_SIZE, loading: false, error: '' });
const review = reactive({ rows: [], loading: false, error: '', selectedId: '', running: false });
const cert = reactive({ row: {}, loading: false, error: '' });
const meta = reactive({ cats: [], loading: false, error: '' });
const check = reactive({ loading: false, dup: 0, dupHolder: '', dupState: '', scoreOk: 1, undone: 0, undoneNo: '', error: '' });
const session = reactive({ signed: 0, batchTotal: 0, fails: [] });
const form = reactive({ certNo: '', categoryId: '', holder: '', issueDate: '', validStart: '', validEnd: '', autoEnd: false });

const confirmDlg = reactive({ open: false });
const failDlg = reactive({ open: false });
const formDlg = reactive({ open: false, title: '', path: '', mode: 'view', id: '', key: 0 });

const scoreBody = ref(null);
const reviewBody = ref(null);
const certBody = ref(null);
let seq2 = 0;
let seq3 = 0;
let kwTimer = null;
let noTimer = null;

const certRow = computed(() => cert.row || {});
const activeScoreNo = computed(() => (scoreRow.value ? scoreRow.value.score_no : (certRow.value.score_no || '')));
const activeReview = computed(() => review.rows.find((r) => String(r.review_id) === String(review.selectedId)) || null);

const progressPct = computed(() => {
  if (!session.batchTotal) return 0
  return Math.min(100, Math.round((session.signed * 100) / session.batchTotal))
});

const certStateText = computed(() => {
  if (!score.value) return '未选成绩'
  if (cert.loading) return '加载中'
  return certRow.value.cert_id ? (certRow.value.state_name || '证书') : '无证书'
});

const canEdit = computed(() => !writing.value && !!score.value && !cert.loading);

const gate = computed(() => {
  if (!score.value) return { ok: false, reason: '先在第 1 栏选一条合格成绩', reviewId: '' }
  if (cert.loading) return { ok: false, reason: '证书数据加载中…', reviewId: '' }
  if (!certRow.value.cert_id) return { ok: true, reason: '该成绩没有证书记录，签发将新建一条并置为「有效」', reviewId: '' }
  const st = str(certRow.value.state_name);
  if (st && st !== '待签发') {
    return { ok: false, reason: '该成绩证书已是「' + st + '」，本页只处理「待签发 → 有效」这一步，请到证书签发工作台办复审或补发', reviewId: '' }
  }
  const undone = review.rows.filter((r) => r.done_flag !== 1 && r.done_flag !== '1');
  if (undone.length) {
    const r0 = undone[0];
    return {
      ok: false,
      reason: '复核未完成：' + r0.review_no + ' 状态「' + (r0.state_name || '—') + '」，须先由复核处置台完成复核与确认',
      reviewId: r0.review_id
    }
  }
  if (str(certRow.value.pass_flag) === '0' || str(scoreRow.value && scoreRow.value.pass_flag) === '0') {
    return { ok: false, reason: '该成绩不合格（pass_flag=0），不能签发证书', reviewId: '' }
  }
  return { ok: true, reason: '复核已放行（无未完成复核单），成绩合格，可签发', reviewId: '' }
});

const spanYears = computed(() => {
  const s = str(form.validStart).slice(0, 10);
  const e = str(form.validEnd).slice(0, 10);
  if (s.length !== 10 || e.length !== 10) return ''
  const ds = new Date(s + 'T00:00:00');
  const de = new Date(e + 'T00:00:00');
  if (Number.isNaN(ds.getTime()) || Number.isNaN(de.getTime())) return ''
  const years = (de - ds) / (365.25 * 24 * 3600 * 1000);
  return years.toFixed(2)
});

const spanText = computed(() => {
  const y = spanYears.value;
  if (y === '') return '—'
  const expect = addYears(form.validStart, 3);
  return y + ' 年' + (expect && expect === str(form.validEnd).slice(0, 10) ? '（符合 3 年）' : '（应为 ' + expect + '）')
});

const checks = computed(() => {
  const out = [];
  const no = str(form.certNo).trim();
  const abbr = ABBR[catNameOf(form.categoryId)] || '';
  if (!no) {
    out.push({ key: 'no', ok: false, text: '证书编号必填：格式 CERT-工种缩写-YYYY-4 位' });
  } else if (!/^CERT-[A-Z]{2}-\d{4}-\d{4}$/.test(no)) {
    out.push({ key: 'no', ok: false, text: '编号格式不合规：「' + no + '」应为 CERT-{工种缩写}-{YYYY}-{4 位}，例 CERT-' + (abbr || 'DG') + '-' + new Date().getFullYear() + '-0001' });
  } else if (abbr && no.split('-')[1] !== abbr) {
    out.push({ key: 'no', ok: false, text: '编号里的工种缩写应为 ' + abbr + '（当前 ' + no.split('-')[1] + '），与所选工种不一致' });
  } else if (check.dup > 0) {
    out.push({ key: 'no', ok: false, text: '编号已被 ' + (check.dupHolder || '另一张证书') + ' 占用（' + (check.dupState || '—') + '），须全表唯一' });
  } else {
    out.push({ key: 'no', ok: true, text: '编号格式合规且全表唯一' });
  }
  if (!str(form.categoryId)) out.push({ key: 'cat', ok: false, text: '工种必填' });
  else out.push({ key: 'cat', ok: true, text: '工种：' + catNameOf(form.categoryId) });
  if (!str(form.holder).trim()) out.push({ key: 'holder', ok: false, text: '持证人必填' });
  else out.push({ key: 'holder', ok: true, text: '持证人：' + form.holder });
  if (!str(form.issueDate)) out.push({ key: 'issue', ok: false, text: '发证日期必填' });
  else out.push({ key: 'issue', ok: true, text: '发证日期：' + form.issueDate });
  const vs = str(form.validStart).slice(0, 10);
  const ve = str(form.validEnd).slice(0, 10);
  if (!vs || !ve) {
    out.push({ key: 'span', ok: false, text: '有效期起止必填' });
  } else if (!(ve > vs)) {
    out.push({ key: 'span', ok: false, text: '有效期止须晚于起（当前 ' + vs + ' ~ ' + ve + '）' });
  } else if (addYears(vs, 3) !== ve) {
    out.push({ key: 'span', ok: false, text: '有效期跨度须为 3 年：' + vs + ' 应止于 ' + addYears(vs, 3) + '，当前 ' + ve });
  } else {
    out.push({ key: 'span', ok: true, text: '有效期跨度 3 年（' + vs + ' ~ ' + ve + '）' });
  }
  return out
});

const allChecked = computed(() => checks.value.every((c) => c.ok));
const formReady = computed(() => !writing.value && allChecked.value && gate.value.ok && !!score.value);
const signHint = computed(() => {
  if (!score.value) return '先选一条成绩'
  if (!gate.value.ok) return gate.value.reason
  if (!allChecked.value) {
    const bad = checks.value.filter((c) => !c.ok);
    return bad.length ? bad[0].text : '校验未通过'
  }
  return certRow.value.cert_id ? '写 M18：待签发 → 有效，并记签发人' : '写 M18：新建证书并置为有效'
});

function catNameOf(id) {
  const hit = meta.cats.find((c) => String(c.category_id) === String(id));
  return hit ? hit.category_name : ''
}
function toneOfReview(s) {
  if (s === '已完成') return 'ok'
  if (s === '已驳回') return 'danger'
  if (s === '复核中') return 'info'
  return 'todo'
}
function toneOfCert(s) {
  if (s === '有效') return 'ok'
  if (s === '待签发') return 'pending'
  if (s === '已过期') return 'todo'
  if (s === '已注销') return 'danger'
  return 'quiet'
}
function reviewFlag(row) {
  const c = num(row.review_cnt);
  if (!c) return '无复核单'
  if (num(row.undone_cnt) > 0) return '复核未完成 ' + row.review_no
  return '复核已完成'
}

async function loadMe() {
  try {
    const cached = window.__HC_USER__ || {};
    const cachedId = cached.userId || cached.id || window.__HC_USER_ID__;
    if (cachedId) {
      me.id = str(cachedId);
      me.name = cached.nickName || cached.userName || '';
      return
    }
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    if (user.userId || user.id) {
      me.id = str(user.userId || user.id);
      me.name = user.nickName || user.userName || '';
    }
  } catch (err) {
    me.id = '2';
  }
}

async function loadMetrics() {
  metrics.loading = true;
  try {
    const row = firstOf(await callService(SERVICE.load, {}));
    metrics.row = row || {};
    metrics.stale = false;
    metrics.error = '';
  } catch (err) {
    metrics.error = msgOf(err);
    metrics.stale = true;
  } finally {
    metrics.loading = false;
  }
}

async function loadMeta() {
  meta.loading = true;
  try {
    meta.cats = rowsOf(await callService(SERVICE.meta, {}));
    meta.error = '';
  } catch (err) {
    meta.error = msgOf(err);
  } finally {
    meta.loading = false;
  }
}

async function loadList(opts) {
  const keep = !!(opts && opts.keep);
  const prevIndex = list.rows.findIndex((r) => String(r.score_id) === String(score.value));
  list.loading = true;
  list.error = '';
  try {
    const res = await callService(SERVICE.candidate, {
      pKeyword: keyword.value.trim(),
      page: list.page,
      perPage: list.perPage
    });
    const data = payloadOf(res) || {};
    const rows = data.rows || rowsOf(res) || [];
    list.rows = rows;
    list.total = num(data.total !== undefined ? data.total : rows.length);
    if (!session.batchTotal && !keyword.value.trim() && list.page === 1) session.batchTotal = list.total;
    const still = rows.some((r) => String(r.score_id) === String(score.value));
    if (still) {
      scoreRow.value = rows.find((r) => String(r.score_id) === String(score.value)) || scoreRow.value;
      return
    }
    if (!rows.length) {
      score.value = '';
      scoreRow.value = null;
      resetDownstream();
      return
    }
    const idx = keep && prevIndex >= 0 ? Math.min(prevIndex, rows.length - 1) : 0;
    selectScore(rows[idx], { silent: !!score.value });
  } catch (err) {
    list.error = msgOf(err);
  } finally {
    list.loading = false;
  }
}

function resetDownstream() {
  seq2 += 1;
  seq3 += 1;
  review.rows = [];
  review.selectedId = '';
  review.error = '';
  cert.row = {};
  cert.error = '';
  form.certNo = '';
  form.categoryId = '';
  form.holder = '';
}

async function selectScore(row, opts) {
  if (!row) return
  const changed = String(row.score_id) !== String(score.value);
  score.value = String(row.score_id);
  scoreRow.value = row;
  if (!changed && opts && opts.silent) return
  seq2 += 1;
  seq3 += 1;
  review.rows = [];
  review.selectedId = '';
  review.error = '';
  cert.row = {};
  cert.error = '';
  check.dup = 0;
  check.dupHolder = '';
  check.dupState = '';
  if (changed && opts && opts.silent) ElMessage.info('原选中成绩已不在候选内，已切到 ' + row.score_no);
  if (scoreBody.value) scoreBody.value.scrollTop = 0;
  await Promise.all([loadReview(seq2), loadCert(seq3)]);
}

async function loadReview(token) {
  const sid = score.value;
  if (!sid) return
  const my = token || seq2;
  review.loading = true;
  review.error = '';
  try {
    const rows = rowsOf(await callService(SERVICE.review, { pScoreId: str(sid) }));
    if (my !== seq2) return
    review.rows = rows;
    review.selectedId = rows.length ? String(rows[0].review_id) : '';
  } catch (err) {
    if (my !== seq2) return
    review.error = msgOf(err);
    review.rows = [];
    review.selectedId = '';
  } finally {
    if (my === seq2) review.loading = false;
  }
}

async function loadCert(token) {
  const sid = score.value;
  if (!sid) return
  const my = token || seq3;
  cert.loading = true;
  cert.error = '';
  try {
    const row = firstOf(await callService(SERVICE.cert, { pScoreId: str(sid) }));
    if (my !== seq3) return
    cert.row = row || {};
    prefill();
    if (certBody.value) certBody.value.scrollTop = 0;
  } catch (err) {
    if (my !== seq3) return
    cert.error = msgOf(err);
    cert.row = {};
  } finally {
    if (my === seq3) cert.loading = false;
  }
}

function prefill() {
  const r = certRow.value;
  if (r.cert_id) {
    form.certNo = str(r.cert_no);
    form.categoryId = str(r.category_id);
    form.holder = str(r.holder_name);
    form.issueDate = dayOf(r.issue_date) || todayStr();
    form.validStart = dayOf(r.valid_start) || todayStr();
    form.validEnd = dayOf(r.valid_end) || addYears(form.validStart, 3);
  } else {
    form.certNo = '';
    form.categoryId = '';
    form.holder = '';
    form.issueDate = todayStr();
    form.validStart = todayStr();
    form.validEnd = addYears(form.validStart, 3);
  }
  form.autoEnd = false;
  if (form.certNo) runCheck();
}

function onScoreKey(ev, row) {
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    ev.preventDefault();
    const i = list.rows.findIndex((r) => String(r.score_id) === String(row.score_id));
    const next = ev.key === 'ArrowDown' ? Math.min(i + 1, list.rows.length - 1) : Math.max(i - 1, 0);
    selectScore(list.rows[next]);
    return
  }
  if (ev.key === 'Enter') {
    ev.preventDefault();
    selectScore(row);
    focusFirstReview();
  }
}

function onReviewKey(ev, row) {
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    ev.preventDefault();
    const i = review.rows.findIndex((r) => String(r.review_id) === String(row.review_id));
    const next = ev.key === 'ArrowDown' ? Math.min(i + 1, review.rows.length - 1) : Math.max(i - 1, 0);
    selectReview(review.rows[next]);
  }
}

function focusFirstReview() {
  if (reviewBody.value) reviewBody.value.scrollTop = 0;
}

function selectReview(row) {
  if (!row) return
  review.selectedId = String(row.review_id);
  setTimeout(() => {
    if (!reviewBody.value) return
    const el = reviewBody.value.querySelector('.qf-review.is-active');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }, 0);
}

function selectFirst() {
  if (list.rows.length) selectScore(list.rows[0]);
}

function reloadReview() {
  seq2 += 1;
  loadReview(seq2);
}

function reloadCert() {
  seq3 += 1;
  loadCert(seq3);
}

function onKeyword() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => applyKeyword(), 300);
}

function applyKeyword() {
  list.page = 1;
  loadList({});
}

function clearKeyword() {
  keyword.value = '';
  list.page = 1;
  loadList({});
}

function gotoPage(p) {
  list.page = p;
  loadList({});
}

async function runCheck() {
  const no = str(form.certNo).trim();
  if (!no || !score.value) {
    check.dup = 0;
    check.dupHolder = '';
    check.dupState = '';
    return
  }
  check.loading = true;
  try {
    const row = firstOf(await callService(SERVICE.check, {
      pCertNo: no,
      pCertId: certRow.value.cert_id ? str(certRow.value.cert_id) : '',
      pScoreId: str(score.value)
    })) || {};
    check.dup = num(row.dup_cnt);
    check.dupHolder = str(row.dup_holder);
    check.dupState = str(row.dup_state);
    check.undone = num(row.undone_review_cnt);
    check.undoneNo = str(row.undone_review_no);
    check.scoreOk = num(row.score_ok);
    check.error = '';
  } catch (err) {
    check.error = msgOf(err);
  } finally {
    check.loading = false;
  }
}

function onCertNo() {
  check.dup = 0;
  if (noTimer) clearTimeout(noTimer);
  noTimer = setTimeout(() => runCheck(), 300);
}

function genCertNo() {
  const abbr = ABBR[catNameOf(form.categoryId)] || 'QT';
  const tail = (str(activeScoreNo.value).match(/(\d+)\s*$/) || [])[1] || '';
  const seq = (tail.slice(-4) || '').padStart(4, '0');
  form.certNo = 'CERT-' + abbr + '-' + new Date().getFullYear() + '-' + (seq || '0001');
  runCheck();
}

function onStartChange() {
  if (form.validStart) {
    form.validEnd = addYears(form.validStart, 3);
    form.autoEnd = true;
  }
}

function recalcSpan() {
  if (!form.validStart) {
    ElMessage.warning('先选有效期起');
    return
  }
  form.validEnd = addYears(form.validStart, 3);
  form.autoEnd = true;
}

function openConfirm() {
  if (!formReady.value) {
    ElMessage.warning(signHint.value);
    return
  }
  confirmDlg.open = true;
}

async function doSign() {
  if (writing.value) return
  writing.value = true;
  const snapshot = {
    score_no: activeScoreNo.value,
    cert_no: str(form.certNo).trim(),
    cert_id: str(certRow.value.cert_id),
    issue_bound: !!certRow.value.issue_user_name
  };
  try {
    await runCheck();
    if (check.dup > 0) {
      pushFail(snapshot, '证书编号已被 ' + (check.dupHolder || '另一张证书') + ' 占用');
      ElMessage.warning('未写入：证书编号重复');
      return
    }
    const body = {
      pCertNo: str(form.certNo).trim(),
      pCategoryId: str(form.categoryId),
      pHolderName: str(form.holder).trim(),
      pIssueDate: str(form.issueDate),
      pValidStart: str(form.validStart),
      pValidEnd: str(form.validEnd),
      pIssueUserId: str(me.id),
      pScoreId: str(score.value)
    };
    let res;
    if (snapshot.cert_id) {
      body.pCertId = snapshot.cert_id;
      res = await callService(SERVICE.sign, body);
    } else {
      res = await callService(SERVICE.signNew, body);
    }
    const affected = num(payloadOf(res));
    if (!affected) {
      pushFail(snapshot, '服务端前置未通过：状态已变化、编号同号或复核未完成');
      ElMessage.warning('未写入：该证书状态已变化或前置未通过，已为你刷新');
      confirmDlg.open = false;
      await refreshAll();
      return
    }
    confirmDlg.open = false;
    session.signed += 1;
    if (!snapshot.cert_id) {
      await bindNewCert(snapshot);
    } else if (!snapshot.issue_bound) {
      await bindRelation(snapshot.cert_id, 'issue_user', 'sys_user', me.id);
    }
    ElMessage.success('签发完成：' + snapshot.cert_no + ' 已转「有效」');
    await refreshAll({ keep: true });
  } catch (err) {
    pushFail(snapshot, msgOf(err));
    ElMessage.error('签发失败：' + msgOf(err));
  } finally {
    writing.value = false;
  }
}

async function bindNewCert(snapshot) {
  try {
    const row = firstOf(await callService(SERVICE.check, { pCertNo: snapshot.cert_no, pCertId: '', pScoreId: str(score.value) })) || {};
    const newId = str(row.own_cert_id);
    if (!newId) {
      ElMessage.warning('证书已写入，但未回读到证书 id，关联成绩需人工补绑');
      return
    }
    await bindRelation(newId, 'score_id', TBL_SCORE, score.value);
    await bindRelation(newId, 'issue_user', 'sys_user', me.id);
  } catch (err) {
    ElMessage.warning('业务字段已写入，关联关系待重试恢复');
  }
}

async function bindRelation(id, field, relateTable, relateId) {
  if (!id || !relateId) return
  try {
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: { mainTable: TBL_CERT, mainId: String(id), fieldName: field, relateTable, relateIds: [String(relateId)] }
    });
  } catch (err) {
    ElMessage.warning('业务字段已写入，' + field + ' 关联待重试恢复');
  }
}

function pushFail(snapshot, reason) {
  const hit = session.fails.findIndex((f) => f.cert_no === snapshot.cert_no && f.reason === reason);
  if (hit >= 0) return
  session.fails.unshift({
    score_no: snapshot.score_no,
    cert_no: snapshot.cert_no,
    reason,
    at: clockOf(new Date().toISOString().slice(0, 19).replace('T', ' '))
  });
}

function openFails() {
  if (!session.fails.length) return
  failDlg.open = true;
}

async function refreshAll(opts) {
  if (busy.value) return
  busy.value = true;
  try {
    await loadMetrics();
    await loadList({ keep: !!(opts && opts.keep) });
  } finally {
    busy.value = false;
  }
}

function appId() {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
}

function openForm(title, table, mode, id) {
  formDlg.title = title;
  formDlg.path = '/app/' + appId() + '/dynamic/' + table + '/form';
  formDlg.mode = mode;
  formDlg.id = str(id);
  formDlg.key += 1;
  formDlg.open = true;
}

function openReviewForm() {
  if (!activeReview.value) {
    ElMessage.warning('该成绩没有复核单');
    return
  }
  openForm('复核单（只读）', TBL_REVIEW, 'view', activeReview.value.review_id);
}

function openScoreForm() {
  if (!score.value) return
  openForm('成绩单（只读）', TBL_SCORE, 'view', score.value);
}

function openCertForm() {
  if (!certRow.value.cert_id) return
  openForm('证书原件（只读）', TBL_CERT, 'view', certRow.value.cert_id);
}

function goReview(reviewId) {
  const url = '/app/' + appId() + '/dynamic/' + TBL_REVIEW + '/fuhe-chuzhi-cz?reviewId=' + encodeURIComponent(str(reviewId));
  location.href = url;
}

onMounted(async () => {
  await loadMe();
  await loadMeta();
  await loadMetrics();
  await loadList({});
});

onBeforeUnmount(() => {
  if (kwTimer) clearTimeout(kwTimer);
  if (noTimer) clearTimeout(noTimer);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[26] || (_cache[26] = createStaticVNode("<div class=\"qf-head-id\" data-v-9326946f><span class=\"qf-stamp\" aria-hidden=\"true\" data-v-9326946f>签</span><div class=\"qf-head-text\" data-v-9326946f><h1 class=\"qf-title\" data-v-9326946f>证书签发页</h1><p class=\"qf-sub\" data-v-9326946f>合格成绩 → 复核结论 → 证书登记签发 · 编号唯一与 3 年有效期落库前逐条校验</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", {
          class: "qf-prog-bar",
          title: '本批候选 ' + session.batchTotal + ' 条，本次已签 ' + session.signed + ' 条'
        }, [
          createElementVNode("span", {
            class: "qf-prog-fill",
            style: normalizeStyle({ width: progressPct.value + '%' })
          }, null, 4)
        ], 8, _hoisted_4),
        createElementVNode("p", _hoisted_5, [
          _cache[18] || (_cache[18] = createTextVNode(" 本批 ", -1)),
          createElementVNode("b", null, toDisplayString(session.batchTotal), 1),
          _cache[19] || (_cache[19] = createTextVNode(" 条 · 本次已签 ", -1)),
          createElementVNode("b", _hoisted_6, toDisplayString(session.signed), 1),
          _cache[20] || (_cache[20] = createTextVNode(" · 待签 ", -1)),
          createElementVNode("b", _hoisted_7, toDisplayString(list.total), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, [
          createElementVNode("b", null, toDisplayString(num(metrics.row.pending_cnt)), 1),
          _cache[21] || (_cache[21] = createTextVNode("待签", -1))
        ]),
        createElementVNode("span", _hoisted_10, [
          createElementVNode("b", null, toDisplayString(session.signed), 1),
          _cache[22] || (_cache[22] = createTextVNode("本次已签", -1))
        ]),
        createElementVNode("button", {
          class: "qf-chip is-danger is-btn",
          type: "button",
          disabled: !session.fails.length,
          title: session.fails.length ? '查看本次失败逐条原因' : '本次没有失败',
          onClick: openFails
        }, [
          createElementVNode("b", null, toDisplayString(session.fails.length), 1),
          _cache[23] || (_cache[23] = createTextVNode("失败 ", -1))
        ], 8, _hoisted_11),
        createElementVNode("span", _hoisted_12, [
          createElementVNode("b", null, toDisplayString(num(metrics.row.signed_today)), 1),
          _cache[24] || (_cache[24] = createTextVNode("今日发证", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("span", {
          class: normalizeClass(["qf-clock", { 'is-stale': metrics.stale }]),
          title: metrics.stale ? '指标为上次成功取数' : '指标刷新时间'
        }, toDisplayString(metrics.stale ? '上次成功 ' : '更新 ') + toDisplayString(clockOf(metrics.row.refresh_at)), 11, _hoisted_14),
        createElementVNode("button", {
          class: "qf-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[25] || (_cache[25] = createElementVNode("span", { "aria-hidden": "true" }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(busy.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_15)
      ])
    ]),
    createElementVNode("div", _hoisted_16, [
      createElementVNode("section", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          _cache[27] || (_cache[27] = createElementVNode("b", { class: "qf-pane-title" }, "合格未发证成绩", -1)),
          createElementVNode("i", _hoisted_19, toDisplayString(list.total) + " 条", 1),
          createElementVNode("div", _hoisted_20, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
              class: "qf-input",
              type: "search",
              placeholder: "成绩号 / 标题",
              "aria-label": "检索成绩",
              onKeyup: withKeys(applyKeyword, ["enter"]),
              onInput: onKeyword
            }, null, 544), [
              [vModelText, keyword.value]
            ]),
            createElementVNode("button", {
              class: "qf-btn is-mini",
              type: "button",
              onClick: applyKeyword
            }, "查"),
            (keyword.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "qf-btn is-mini is-quiet",
                  type: "button",
                  onClick: clearKeyword
                }, "清"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "scoreBody",
          ref: scoreBody,
          class: "qf-pane-body"
        }, [
          (list.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: 'sk' + n,
                    class: "qf-skeleton-row"
                  })
                }), 64))
              ]))
            : (list.error)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  _cache[28] || (_cache[28] = createElementVNode("b", null, "候选成绩取数失败", -1)),
                  createElementVNode("p", _hoisted_23, toDisplayString(list.error), 1),
                  createElementVNode("button", {
                    class: "qf-btn is-mini is-primary",
                    type: "button",
                    onClick: _cache[1] || (_cache[1] = $event => (loadList({ keep: true })))
                  }, "重试")
                ]))
              : (!list.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [
                    createElementVNode("b", null, toDisplayString(keyword.value ? '没有匹配的合格成绩' : '本批合格成绩已全部发证'), 1),
                    createElementVNode("p", _hoisted_25, toDisplayString(keyword.value ? '换个关键字，或清掉检索条件' : '下一批成绩发布后会出现在这里'), 1),
                    createElementVNode("button", {
                      class: "qf-btn is-mini",
                      type: "button",
                      onClick: _cache[2] || (_cache[2] = $event => (keyword.value ? clearKeyword() : refreshAll()))
                    }, toDisplayString(keyword.value ? '清空关键字' : '刷新'), 1)
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_26, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(list.rows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.score_id,
                        class: normalizeClass(["qf-card", { 'is-active': String(row.score_id) === String(score.value), 'is-signed': row.signed_flash }]),
                        "aria-selected": String(row.score_id) === String(score.value),
                        role: "option",
                        tabindex: "0",
                        onClick: $event => (selectScore(row)),
                        onKeydown: $event => (onScoreKey($event, row))
                      }, [
                        createElementVNode("div", _hoisted_28, [
                          createElementVNode("b", _hoisted_29, toDisplayString(row.score_no), 1),
                          createElementVNode("span", _hoisted_30, toDisplayString(row.score_state), 1)
                        ]),
                        createElementVNode("div", _hoisted_31, [
                          createElementVNode("span", _hoisted_32, toDisplayString(fmtScore(row.total_score)) + " 分", 1),
                          createElementVNode("span", _hoisted_33, "及格线 " + toDisplayString(fmtScore(row.pass_score)), 1),
                          createElementVNode("span", _hoisted_34, toDisplayString(dayOf(row.publish_time)), 1)
                        ]),
                        createElementVNode("div", _hoisted_35, [
                          createElementVNode("span", {
                            class: normalizeClass(["qf-flag", row.gate_ok === 1 || row.gate_ok === '1' ? 'is-ok' : 'is-danger'])
                          }, toDisplayString(reviewFlag(row)), 3),
                          createElementVNode("span", {
                            class: normalizeClass(["qf-flag", row.cert_id ? 'is-pending' : 'is-quiet'])
                          }, toDisplayString(row.cert_id ? '待签发 ' + row.cert_no : '无证书'), 3)
                        ])
                      ], 42, _hoisted_27))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_36, [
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
      createElementVNode("section", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          _cache[29] || (_cache[29] = createElementVNode("b", { class: "qf-pane-title" }, "复核结论", -1)),
          createElementVNode("i", _hoisted_39, toDisplayString(review.rows.length) + " 条", 1),
          createElementVNode("div", _hoisted_40, [
            createElementVNode("button", {
              class: "qf-btn is-mini",
              type: "button",
              disabled: !activeReview.value,
              title: "打开复核单生成表单（只读）",
              onClick: openReviewForm
            }, "复核单", 8, _hoisted_41),
            createElementVNode("button", {
              class: "qf-btn is-mini is-ghost",
              type: "button",
              disabled: review.loading || !score.value,
              onClick: reloadReview
            }, "刷新本栏", 8, _hoisted_42)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "reviewBody",
          ref: reviewBody,
          class: "qf-pane-body"
        }, [
          (review.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                  return createElementVNode("span", {
                    key: 'rs' + n,
                    class: "qf-skeleton-row"
                  })
                }), 64))
              ]))
            : (review.error)
              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                  _cache[30] || (_cache[30] = createElementVNode("b", null, "复核单取数失败", -1)),
                  createElementVNode("p", _hoisted_45, toDisplayString(review.error), 1),
                  createElementVNode("button", {
                    class: "qf-btn is-mini is-primary",
                    type: "button",
                    onClick: reloadReview
                  }, "重试"),
                  createElementVNode("p", _hoisted_46, "成绩选中未丢失：" + toDisplayString(activeScoreNo.value || '—'), 1)
                ]))
              : (!review.rows.length)
                ? (openBlock(), createElementBlock("div", {
                    key: 2,
                    class: normalizeClass(["qf-placeholder", gate.value.ok ? 'is-ok' : 'is-danger'])
                  }, [...(_cache[31] || (_cache[31] = [
                    createElementVNode("b", { class: "qf-placeholder-title" }, "无需复核", -1),
                    createElementVNode("p", { class: "qf-placeholder-sub" }, "该成绩没有复核单，可直接签发；签发闸门只看成绩资格与编号合规。", -1),
                    createElementVNode("span", { class: "qf-gate-line is-ok" }, "放行判定：可直接签发", -1)
                  ]))], 2))
                : (openBlock(), createElementBlock("ul", _hoisted_47, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(review.rows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.review_id,
                        class: normalizeClass(["qf-review", { 'is-active': String(row.review_id) === String(review.selectedId), 'is-block': row.done_flag !== 1 && row.done_flag !== '1' }]),
                        "aria-selected": String(row.review_id) === String(review.selectedId),
                        role: "option",
                        tabindex: "0",
                        onClick: $event => (selectReview(row)),
                        onKeydown: $event => (onReviewKey($event, row))
                      }, [
                        createElementVNode("div", _hoisted_49, [
                          createElementVNode("b", null, toDisplayString(row.review_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["qf-tag", 'is-' + toneOfReview(row.state_name)])
                          }, toDisplayString(row.state_name), 3)
                        ]),
                        createElementVNode("p", _hoisted_50, toDisplayString(row.review_result || '结论未登记'), 1),
                        createElementVNode("div", _hoisted_51, [
                          createElementVNode("span", null, toDisplayString(stampOf(row.submit_time)), 1),
                          createElementVNode("span", null, "等待 " + toDisplayString(row.wait_days) + " 天", 1)
                        ]),
                        createElementVNode("div", _hoisted_52, [
                          (row.adjust_score !== null && row.adjust_score !== undefined)
                            ? (openBlock(), createElementBlock("span", _hoisted_53, "改判 " + toDisplayString(fmtScore(row.adjust_score)) + " 分", 1))
                            : createCommentVNode("", true),
                          createElementVNode("span", _hoisted_54, toDisplayString(row.confirm_user_name ? '确认 ' + row.confirm_user_name : (row.review_user_name ? '复核 ' + row.review_user_name : '未指人')), 1)
                        ]),
                        (row.done_flag !== 1 && row.done_flag !== '1')
                          ? (openBlock(), createElementBlock("span", _hoisted_55, "未完成复核 · 拦住签发"))
                          : createCommentVNode("", true)
                      ], 42, _hoisted_48))
                    }), 128))
                  ]))
        ], 512)
      ]),
      createElementVNode("section", _hoisted_56, [
        createElementVNode("div", _hoisted_57, [
          _cache[32] || (_cache[32] = createElementVNode("b", { class: "qf-pane-title" }, "证书登记", -1)),
          createElementVNode("i", _hoisted_58, toDisplayString(certStateText.value), 1),
          createElementVNode("div", _hoisted_59, [
            createElementVNode("button", {
              class: "qf-btn is-mini",
              type: "button",
              disabled: !certRow.value.cert_id,
              title: "打开证书生成表单（只读）",
              onClick: openCertForm
            }, "证书原件", 8, _hoisted_60),
            createElementVNode("button", {
              class: "qf-btn is-mini is-ghost",
              type: "button",
              disabled: cert.loading || !score.value,
              onClick: reloadCert
            }, "刷新本栏", 8, _hoisted_61)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "certBody",
          ref: certBody,
          class: "qf-pane-body"
        }, [
          (cert.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_62, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'cs' + n,
                    class: "qf-skeleton-row"
                  })
                }), 64))
              ]))
            : (cert.error)
              ? (openBlock(), createElementBlock("div", _hoisted_63, [
                  _cache[33] || (_cache[33] = createElementVNode("b", null, "证书取数失败", -1)),
                  createElementVNode("p", _hoisted_64, toDisplayString(cert.error), 1),
                  createElementVNode("button", {
                    class: "qf-btn is-mini is-primary",
                    type: "button",
                    onClick: reloadCert
                  }, "重试"),
                  createElementVNode("p", _hoisted_65, "前两栏选中未丢失：" + toDisplayString(activeScoreNo.value || '—'), 1)
                ]))
              : (!score.value)
                ? (openBlock(), createElementBlock("div", _hoisted_66, [
                    _cache[34] || (_cache[34] = createElementVNode("b", null, "请先在左栏选一条合格成绩", -1)),
                    _cache[35] || (_cache[35] = createElementVNode("p", { class: "qf-empty-sub" }, "选中后这里显示该成绩摘要、放行闸门与证书登记表单", -1)),
                    createElementVNode("button", {
                      class: "qf-btn is-mini",
                      type: "button",
                      onClick: selectFirst
                    }, "选第一条")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", _hoisted_67, [
                      createElementVNode("span", _hoisted_68, toDisplayString(certRow.value.score_no || activeScoreNo.value), 1),
                      createElementVNode("span", _hoisted_69, toDisplayString(fmtScore(certRow.value.total_score)) + " / 及格 " + toDisplayString(fmtScore(certRow.value.pass_score)), 1),
                      createElementVNode("span", _hoisted_70, toDisplayString(certRow.value.score_state || scoreRow.value && scoreRow.value.score_state || '—'), 1),
                      createElementVNode("button", {
                        class: "qf-btn is-mini is-quiet",
                        type: "button",
                        title: "打开成绩单生成表单（只读）",
                        onClick: openScoreForm
                      }, "成绩单")
                    ]),
                    createElementVNode("div", {
                      class: normalizeClass(["qf-gate", gate.value.ok ? 'is-ok' : 'is-danger'])
                    }, [
                      createElementVNode("div", _hoisted_71, [
                        _cache[36] || (_cache[36] = createElementVNode("b", null, "签发放行闸门", -1)),
                        createElementVNode("span", {
                          class: normalizeClass(["qf-tag", gate.value.ok ? 'is-ok' : 'is-danger'])
                        }, toDisplayString(gate.value.ok ? '可签发' : '已拦住'), 3)
                      ]),
                      createElementVNode("p", _hoisted_72, toDisplayString(gate.value.reason), 1),
                      (!gate.value.ok && gate.value.reviewId)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "qf-btn is-mini is-warn",
                            type: "button",
                            onClick: _cache[3] || (_cache[3] = $event => (goReview(gate.value.reviewId)))
                          }, " 去复核处置 "))
                        : createCommentVNode("", true)
                    ], 2),
                    createElementVNode("section", _hoisted_73, [
                      createElementVNode("div", _hoisted_74, [
                        _cache[37] || (_cache[37] = createElementVNode("h2", { class: "qf-block-title" }, "既有证书", -1)),
                        (certRow.value.cert_id)
                          ? (openBlock(), createElementBlock("span", {
                              key: 0,
                              class: normalizeClass(["qf-tag", 'is-' + toneOfCert(certRow.value.state_name)])
                            }, toDisplayString(certRow.value.state_name), 3))
                          : createCommentVNode("", true)
                      ]),
                      (!certRow.value.cert_id)
                        ? (openBlock(), createElementBlock("div", _hoisted_75, [...(_cache[38] || (_cache[38] = [
                            createElementVNode("b", null, "该成绩还没有证书记录", -1),
                            createElementVNode("p", null, "签发动作为它新建一条证书并直接置为「有效」，同时绑定成绩关系。", -1)
                          ]))]))
                        : (openBlock(), createElementBlock("dl", _hoisted_76, [
                            createElementVNode("div", _hoisted_77, [
                              _cache[39] || (_cache[39] = createElementVNode("dt", null, "证书编号", -1)),
                              createElementVNode("dd", null, toDisplayString(certRow.value.cert_no || '—'), 1)
                            ]),
                            createElementVNode("div", _hoisted_78, [
                              _cache[40] || (_cache[40] = createElementVNode("dt", null, "工种", -1)),
                              createElementVNode("dd", null, toDisplayString(certRow.value.category_name || '—'), 1)
                            ]),
                            createElementVNode("div", _hoisted_79, [
                              _cache[41] || (_cache[41] = createElementVNode("dt", null, "持证人", -1)),
                              createElementVNode("dd", null, toDisplayString(certRow.value.holder_name || '—'), 1)
                            ]),
                            createElementVNode("div", _hoisted_80, [
                              _cache[42] || (_cache[42] = createElementVNode("dt", null, "发证日期", -1)),
                              createElementVNode("dd", null, toDisplayString(dayOf(certRow.value.issue_date) || '—'), 1)
                            ]),
                            createElementVNode("div", _hoisted_81, [
                              _cache[43] || (_cache[43] = createElementVNode("dt", null, "有效期", -1)),
                              createElementVNode("dd", null, [
                                createTextVNode(toDisplayString(dayOf(certRow.value.valid_start)) + " ~ " + toDisplayString(dayOf(certRow.value.valid_end)), 1),
                                createElementVNode("span", _hoisted_82, "到期 " + toDisplayString(certRow.value.days_to_expire) + " 天", 1)
                              ])
                            ]),
                            createElementVNode("div", _hoisted_83, [
                              _cache[44] || (_cache[44] = createElementVNode("dt", null, "签发人", -1)),
                              createElementVNode("dd", null, toDisplayString(certRow.value.issue_user_name || '未签发'), 1)
                            ]),
                            (certRow.value.cancel_reason)
                              ? (openBlock(), createElementBlock("div", _hoisted_84, [
                                  _cache[45] || (_cache[45] = createElementVNode("dt", null, "注销原因", -1)),
                                  createElementVNode("dd", null, toDisplayString(certRow.value.cancel_reason), 1)
                                ]))
                              : createCommentVNode("", true)
                          ]))
                    ]),
                    createElementVNode("section", _hoisted_85, [
                      createElementVNode("div", _hoisted_86, [
                        _cache[46] || (_cache[46] = createElementVNode("h2", { class: "qf-block-title" }, "登记并签发", -1)),
                        createElementVNode("span", _hoisted_87, toDisplayString(certRow.value.cert_id ? '待签发 → 有效' : '新建证书 → 有效'), 1)
                      ]),
                      createElementVNode("div", _hoisted_88, [
                        _cache[47] || (_cache[47] = createElementVNode("label", {
                          class: "qf-label",
                          for: "qfCertNo"
                        }, [
                          createTextVNode("证书编号 "),
                          createElementVNode("i", null, "*")
                        ], -1)),
                        createElementVNode("div", _hoisted_89, [
                          withDirectives(createElementVNode("input", {
                            id: "qfCertNo",
                            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.certNo) = $event)),
                            class: "qf-input is-full",
                            type: "text",
                            placeholder: "CERT-工种缩写-YYYY-4位",
                            disabled: !canEdit.value,
                            onInput: onCertNo,
                            onBlur: _cache[5] || (_cache[5] = $event => (runCheck()))
                          }, null, 40, _hoisted_90), [
                            [vModelText, form.certNo]
                          ]),
                          createElementVNode("button", {
                            class: "qf-btn is-mini",
                            type: "button",
                            disabled: !canEdit.value,
                            title: "按工种缩写与年份生成合规编号",
                            onClick: genCertNo
                          }, "按规则生成", 8, _hoisted_91)
                        ]),
                        (check.loading)
                          ? (openBlock(), createElementBlock("p", _hoisted_92, "唯一性校验中…"))
                          : (check.dup > 0)
                            ? (openBlock(), createElementBlock("p", _hoisted_93, "已被 " + toDisplayString(check.dupHolder || '另一张证书') + " 的 " + toDisplayString(form.certNo) + " 占用（" + toDisplayString(check.dupState || '—') + "）", 1))
                            : createCommentVNode("", true)
                      ]),
                      createElementVNode("div", _hoisted_94, [
                        _cache[49] || (_cache[49] = createElementVNode("label", {
                          class: "qf-label",
                          for: "qfCategory"
                        }, [
                          createTextVNode("工种 "),
                          createElementVNode("i", null, "*")
                        ], -1)),
                        withDirectives(createElementVNode("select", {
                          id: "qfCategory",
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.categoryId) = $event)),
                          class: "qf-input is-full",
                          disabled: !canEdit.value
                        }, [
                          _cache[48] || (_cache[48] = createElementVNode("option", { value: "" }, "请选择工种", -1)),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(meta.cats, (c) => {
                            return (openBlock(), createElementBlock("option", {
                              key: c.category_id,
                              value: String(c.category_id)
                            }, toDisplayString(c.category_name), 9, _hoisted_96))
                          }), 128))
                        ], 8, _hoisted_95), [
                          [vModelSelect, form.categoryId]
                        ])
                      ]),
                      createElementVNode("div", _hoisted_97, [
                        _cache[50] || (_cache[50] = createElementVNode("label", {
                          class: "qf-label",
                          for: "qfHolder"
                        }, [
                          createTextVNode("持证人 "),
                          createElementVNode("i", null, "*")
                        ], -1)),
                        withDirectives(createElementVNode("input", {
                          id: "qfHolder",
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.holder) = $event)),
                          class: "qf-input is-full",
                          type: "text",
                          placeholder: "与成绩对应的持证人姓名",
                          disabled: !canEdit.value
                        }, null, 8, _hoisted_98), [
                          [vModelText, form.holder]
                        ])
                      ]),
                      createElementVNode("div", _hoisted_99, [
                        _cache[51] || (_cache[51] = createElementVNode("label", {
                          class: "qf-label",
                          for: "qfIssueDate"
                        }, [
                          createTextVNode("发证日期 "),
                          createElementVNode("i", null, "*")
                        ], -1)),
                        withDirectives(createElementVNode("input", {
                          id: "qfIssueDate",
                          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.issueDate) = $event)),
                          class: "qf-input is-full",
                          type: "date",
                          disabled: !canEdit.value
                        }, null, 8, _hoisted_100), [
                          [vModelText, form.issueDate]
                        ])
                      ]),
                      createElementVNode("div", _hoisted_101, [
                        createElementVNode("div", null, [
                          _cache[52] || (_cache[52] = createElementVNode("label", {
                            class: "qf-label",
                            for: "qfValidStart"
                          }, [
                            createTextVNode("有效期起 "),
                            createElementVNode("i", null, "*")
                          ], -1)),
                          withDirectives(createElementVNode("input", {
                            id: "qfValidStart",
                            "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.validStart) = $event)),
                            class: "qf-input is-full",
                            type: "date",
                            disabled: !canEdit.value,
                            onChange: onStartChange
                          }, null, 40, _hoisted_102), [
                            [vModelText, form.validStart]
                          ])
                        ]),
                        createElementVNode("div", null, [
                          _cache[53] || (_cache[53] = createElementVNode("label", {
                            class: "qf-label",
                            for: "qfValidEnd"
                          }, [
                            createTextVNode("有效期止 "),
                            createElementVNode("i", null, "*")
                          ], -1)),
                          withDirectives(createElementVNode("input", {
                            id: "qfValidEnd",
                            "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.validEnd) = $event)),
                            class: "qf-input is-full",
                            type: "date",
                            disabled: !canEdit.value
                          }, null, 8, _hoisted_103), [
                            [vModelText, form.validEnd]
                          ])
                        ])
                      ]),
                      createElementVNode("p", _hoisted_104, [
                        createTextVNode(" 跨度" + toDisplayString(spanText.value) + " ", 1),
                        createElementVNode("button", {
                          class: "qf-link",
                          type: "button",
                          disabled: !canEdit.value,
                          onClick: recalcSpan
                        }, "按 3 年重算止期", 8, _hoisted_105)
                      ]),
                      createElementVNode("ul", _hoisted_106, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                          return (openBlock(), createElementBlock("li", {
                            key: c.key,
                            class: normalizeClass(["qf-check", c.ok ? 'is-ok' : 'is-danger'])
                          }, [
                            createElementVNode("span", _hoisted_107, toDisplayString(c.ok ? '✓' : '×'), 1),
                            createElementVNode("span", null, toDisplayString(c.text), 1)
                          ], 2))
                        }), 128))
                      ]),
                      createElementVNode("div", _hoisted_108, [
                        createElementVNode("button", {
                          class: "qf-btn is-primary",
                          type: "button",
                          disabled: !formReady.value,
                          title: signHint.value,
                          onClick: openConfirm
                        }, toDisplayString(writing.value ? '签发中…' : (certRow.value.cert_id ? '签发' : '新建并签发')), 9, _hoisted_109),
                        createElementVNode("span", _hoisted_110, toDisplayString(signHint.value), 1)
                      ])
                    ])
                  ], 64))
        ], 512)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((confirmDlg.open) = $event)),
      title: "确认签发（不可回退）",
      width: "520px",
      "append-to-body": "",
      class: "qf-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "qf-btn is-ghost",
          type: "button",
          disabled: writing.value,
          onClick: _cache[11] || (_cache[11] = $event => (confirmDlg.open = false))
        }, "取消", 8, _hoisted_120),
        createElementVNode("button", {
          class: "qf-btn is-primary",
          type: "button",
          disabled: writing.value,
          onClick: doSign
        }, toDisplayString(writing.value ? '签发中…' : '确认签发'), 9, _hoisted_121)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_111, [
          createElementVNode("p", _hoisted_112, [
            _cache[54] || (_cache[54] = createTextVNode(" 该成绩 ", -1)),
            createElementVNode("b", null, toDisplayString(activeScoreNo.value), 1),
            _cache[55] || (_cache[55] = createTextVNode(" 的证书将", -1)),
            createElementVNode("b", null, toDisplayString(certRow.value.cert_id ? '由「待签发」转为「有效」' : '新建并置为「有效」'), 1),
            _cache[56] || (_cache[56] = createTextVNode("，状态不可回退，改状态只能走注销/复审流程。 ", -1))
          ]),
          createElementVNode("dl", _hoisted_113, [
            createElementVNode("div", _hoisted_114, [
              _cache[57] || (_cache[57] = createElementVNode("dt", null, "持证人", -1)),
              createElementVNode("dd", null, toDisplayString(form.holder), 1)
            ]),
            createElementVNode("div", _hoisted_115, [
              _cache[58] || (_cache[58] = createElementVNode("dt", null, "证书编号", -1)),
              createElementVNode("dd", null, toDisplayString(form.certNo), 1)
            ]),
            createElementVNode("div", _hoisted_116, [
              _cache[59] || (_cache[59] = createElementVNode("dt", null, "工种", -1)),
              createElementVNode("dd", null, toDisplayString(catNameOf(form.categoryId)), 1)
            ]),
            createElementVNode("div", _hoisted_117, [
              _cache[60] || (_cache[60] = createElementVNode("dt", null, "发证日期", -1)),
              createElementVNode("dd", null, toDisplayString(form.issueDate), 1)
            ]),
            createElementVNode("div", _hoisted_118, [
              _cache[61] || (_cache[61] = createElementVNode("dt", null, "有效期", -1)),
              createElementVNode("dd", null, toDisplayString(form.validStart) + " ~ " + toDisplayString(form.validEnd), 1)
            ]),
            createElementVNode("div", _hoisted_119, [
              _cache[62] || (_cache[62] = createElementVNode("dt", null, "签发人", -1)),
              createElementVNode("dd", null, toDisplayString(me.name || '当前登录人'), 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: failDlg.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((failDlg.open) = $event)),
      title: "本次签发失败原因",
      width: "90%",
      top: "6vh",
      "append-to-body": "",
      class: "qf-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "qf-btn is-ghost",
          type: "button",
          onClick: _cache[13] || (_cache[13] = $event => (failDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_122, [
          createElementVNode("p", _hoisted_123, "共 " + toDisplayString(session.fails.length) + " 条失败，逐条原因如下；处理后可重新签发，成功数与 `cert_no` 落库数一致。", 1),
          createElementVNode("table", _hoisted_124, [
            _cache[63] || (_cache[63] = createElementVNode("thead", null, [
              createElementVNode("tr", null, [
                createElementVNode("th", null, "成绩号"),
                createElementVNode("th", null, "证书编号"),
                createElementVNode("th", null, "失败原因"),
                createElementVNode("th", null, "时间")
              ])
            ], -1)),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(session.fails, (f, i) => {
                return (openBlock(), createElementBlock("tr", {
                  key: 'f' + i
                }, [
                  createElementVNode("td", null, toDisplayString(f.score_no), 1),
                  createElementVNode("td", null, toDisplayString(f.cert_no || '—'), 1),
                  createElementVNode("td", _hoisted_125, toDisplayString(f.reason), 1),
                  createElementVNode("td", null, toDisplayString(f.at), 1)
                ]))
              }), 128))
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "qf-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_126, [
          (formDlg.open && formDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: formDlg.key,
                path: formDlg.path,
                mode: formDlg.mode,
                id: formDlg.id,
                onSuccess: _cache[15] || (_cache[15] = $event => (formDlg.open = false)),
                onSwitchMode: _cache[16] || (_cache[16] = $event => (formDlg.open = false))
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9326946f"]]);

export { Page, Page as default };
