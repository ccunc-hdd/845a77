const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createCommentVNode, withDirectives, withKeys, vModelText, withModifiers, createVNode, withCtx, vModelSelect, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zsg-page",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "zsg-head" };
const _hoisted_3 = {
  class: "zsg-tiers",
  role: "tablist",
  "aria-label": "证书时效档位"
};
const _hoisted_4 = ["aria-selected", "title", "onClick"];
const _hoisted_5 = { class: "zsg-tier-num" };
const _hoisted_6 = { class: "zsg-tier-label" };
const _hoisted_7 = { class: "zsg-tier-pct" };
const _hoisted_8 = { class: "zsg-head-side" };
const _hoisted_9 = {
  class: "zsg-updated",
  title: "指标刷新时间"
};
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "zsg-body" };
const _hoisted_12 = {
  class: "zsg-soon",
  "aria-label": "最近到期与复审提醒"
};
const _hoisted_13 = { class: "zsg-soon-head" };
const _hoisted_14 = {
  key: 0,
  class: "zsg-soon-sub"
};
const _hoisted_15 = {
  key: 1,
  class: "zsg-soon-sub"
};
const _hoisted_16 = {
  key: 0,
  class: "zsg-inline is-loading"
};
const _hoisted_17 = {
  key: 1,
  class: "zsg-inline is-error"
};
const _hoisted_18 = {
  key: 2,
  class: "zsg-inline is-empty"
};
const _hoisted_19 = {
  key: 3,
  class: "zsg-soon-list"
};
const _hoisted_20 = ["title", "onClick"];
const _hoisted_21 = { class: "zsg-soon-no" };
const _hoisted_22 = { class: "zsg-soon-holder" };
const _hoisted_23 = { class: "zsg-soon-end" };
const _hoisted_24 = {
  class: "zsg-focus",
  "aria-label": "当前聚焦证书"
};
const _hoisted_25 = { class: "zsg-focus-id" };
const _hoisted_26 = { class: "zsg-focus-no" };
const _hoisted_27 = { class: "zsg-focus-holder" };
const _hoisted_28 = { class: "zsg-focus-meta" };
const _hoisted_29 = {
  key: 2,
  class: "zsg-focus-idx"
};
const _hoisted_30 = { class: "zsg-focus-nav" };
const _hoisted_31 = ["disabled"];
const _hoisted_32 = ["disabled"];
const _hoisted_33 = ["disabled"];
const _hoisted_34 = {
  class: "zsg-timeline",
  "aria-label": "证书生命周期时间轴"
};
const _hoisted_35 = {
  key: 0,
  class: "zsg-skel is-loading"
};
const _hoisted_36 = {
  key: 1,
  class: "zsg-inline is-error"
};
const _hoisted_37 = {
  key: 2,
  class: "zsg-inline is-empty"
};
const _hoisted_38 = {
  key: 3,
  class: "zsg-nodes"
};
const _hoisted_39 = { class: "zsg-rail" };
const _hoisted_40 = { class: "zsg-node-main" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = { class: "zsg-node-title" };
const _hoisted_43 = { class: "zsg-node-date" };
const _hoisted_44 = { class: "zsg-node-caret" };
const _hoisted_45 = {
  key: 0,
  class: "zsg-node-card"
};
const _hoisted_46 = { class: "zsg-fields" };
const _hoisted_47 = {
  key: 0,
  class: "zsg-node-acts"
};
const _hoisted_48 = ["disabled", "title", "onClick"];
const _hoisted_49 = {
  class: "zsg-score",
  "aria-label": "关联成绩"
};
const _hoisted_50 = { class: "zsg-score-head" };
const _hoisted_51 = ["disabled"];
const _hoisted_52 = {
  key: 0,
  class: "zsg-inline is-empty"
};
const _hoisted_53 = {
  key: 1,
  class: "zsg-inline is-empty"
};
const _hoisted_54 = {
  key: 2,
  class: "zsg-score-body"
};
const _hoisted_55 = { class: "zsg-score-name" };
const _hoisted_56 = { class: "zsg-score-num" };
const _hoisted_57 = { class: "zsg-score-state" };
const _hoisted_58 = {
  key: 0,
  class: "zsg-score-warn"
};
const _hoisted_59 = {
  class: "zsg-list",
  "aria-label": "本档证书名单"
};
const _hoisted_60 = { class: "zsg-list-head" };
const _hoisted_61 = { class: "zsg-list-title" };
const _hoisted_62 = { class: "zsg-search" };
const _hoisted_63 = ["disabled"];
const _hoisted_64 = {
  class: "zsg-table",
  role: "table",
  "aria-label": "档内证书"
};
const _hoisted_65 = {
  key: 0,
  class: "zsg-inline is-loading"
};
const _hoisted_66 = {
  key: 1,
  class: "zsg-inline is-error"
};
const _hoisted_67 = {
  key: 2,
  class: "zsg-inline is-empty"
};
const _hoisted_68 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_69 = ["title"];
const _hoisted_70 = ["title"];
const _hoisted_71 = ["title"];
const _hoisted_72 = { class: "zsg-list-foot" };
const _hoisted_73 = { class: "zsg-dialog-body" };
const _hoisted_74 = { class: "zsg-dialog-lead" };
const _hoisted_75 = { class: "zsg-dialog-fields" };
const _hoisted_76 = ["disabled"];
const _hoisted_77 = { class: "zsg-dialog-body" };
const _hoisted_78 = { class: "zsg-dialog-lead" };
const _hoisted_79 = { class: "zsg-dialog-fields" };
const _hoisted_80 = { class: "zsg-dialog-note" };
const _hoisted_81 = ["disabled"];
const _hoisted_82 = { class: "zsg-dialog-body" };
const _hoisted_83 = { class: "zsg-dialog-lead" };
const _hoisted_84 = { class: "zsg-dialog-count" };
const _hoisted_85 = ["disabled"];
const _hoisted_86 = { class: "zsg-dialog-body" };
const _hoisted_87 = { class: "zsg-dialog-lead" };
const _hoisted_88 = {
  key: 0,
  class: "zsg-dialog-note"
};
const _hoisted_89 = {
  key: 1,
  class: "zsg-dialog-note"
};
const _hoisted_90 = ["disabled"];
const _hoisted_91 = { class: "zsg-dialog-body" };
const _hoisted_92 = { class: "zsg-dialog-lead" };
const _hoisted_93 = { class: "zsg-dialog-note" };
const _hoisted_94 = { class: "zsg-form-body" };
const TBL_CERT = 'lc_zige_zhengshu_safe_exam';
const TBL_SCORE = 'lc_kaoshi_chengji_safe_exam';
const PAGE_SIZE = 12;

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
  metrics: 'chengji_cert_desk_metrics',
  list: 'chengji_cert_desk_cert_list',
  detail: 'chengji_cert_desk_cert_detail',
  soon: 'chengji_cert_desk_expire_soon'
};
const WRITE_KEYS = ['title', 'summary', 'category_id', 'attachment', 'cert_no', 'holder_name', 'issue_date',
  'valid_start', 'valid_end', 'biz_state', 'remind_date', 'review_result', 'cancel_reason',
  'user_id', 'dept_id', 'unit_id', 'audit_status', 'del_flag', 'score_id', 'issue_user'];

const tiers = [
  { key: '待签发', label: '待签发', metric: 'pending_cnt', tone: 'is-pending', hint: '成绩已录、待总监核签放行' },
  { key: '有效', label: '有效', metric: 'valid_cnt', tone: 'is-valid', hint: '有效期 30 天以上的有效证书' },
  { key: '临期', label: '30 天临期', metric: 'soon_cnt', tone: 'is-soon', hint: '到期日在 30 天内，优先登记复审' },
  { key: '已过期', label: '已过期', metric: 'expired_cnt', tone: 'is-expired', hint: '已过有效期，需复审或补发' },
  { key: '已注销', label: '已注销', metric: 'cancelled_cnt', tone: 'is-cancelled', hint: '已注销，只读' }
];
const TIER_ORDER = ['临期', '已过期', '待签发', '有效', '已注销'];

const callService = (code, body) =>
  request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && Array.isArray(d.list)) return d.list
  return []
};
const totalOf = (res) => {
  const d = payloadOf(res);
  if (d && typeof d.total === 'number') return d.total
  return rowsOf(res).length
};
const firstOf = (res) => rowsOf(res)[0] || null;
const msgOf = (err) => (err && (err.msg || err.message)) || '请求失败';

const safe = (v) => String(v === null || v === undefined ? '' : v);
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const pad2 = (n) => String(n).padStart(2, '0');
const dayStr = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const todayStr = () => dayStr(new Date());
const asDay = (v) => {
  const s = safe(v).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''
};
const shiftDay = (value, delta) => {
  const s = asDay(value);
  if (!s) return ''
  const d = new Date(s.replace(/-/g, '/'));
  d.setDate(d.getDate() + delta);
  return dayStr(d)
};
const clockOf = (v) => {
  const s = safe(v);
  if (!s) return ''
  return s.replace('T', ' ').slice(0, 16)
};

const busy = ref(false);
const writing = ref(false);
const tier = ref('有效');
const collapsed = reactive({});
const metrics = reactive({
  total_cnt: 0, pending_cnt: 0, valid_cnt: 0, soon_cnt: 0, expired_cnt: 0,
  cancelled_cnt: 0, soon_min_days: 0, no_attachment_cnt: 0, unreviewed_cnt: 0,
  review_due_cnt: 0, review_ng_cnt: 0, next_cert_no: '', next_end_date: '', refresh_at: ''
});
const list = reactive({ rows: [], total: 0, page: 1, pageSize: PAGE_SIZE, keyword: '', state: 'idle', err: '' });
const active = ref(null);
const detail = reactive({ row: null, state: 'idle', err: '' });
const soon = reactive({ rows: [], state: 'idle', err: '' });
const currentUser = ref({ id: '', name: '' });

const signDlg = reactive({ open: false, writing: false, cert_no: '', holder: '', from: '', to: '', issueDate: '', issuer: '' });
const reviewDlg = reactive({ open: false, writing: false, cert_no: '', holder: '', result: '合格', remindDate: '', validEnd: '', note: '' });
const cancelDlg = reactive({ open: false, writing: false, cert_no: '', holder: '', reason: '' });
const fileDlg = reactive({ open: false, cert_no: '', holder: '', url: '' });
const noteDlg = reactive({ open: false, title: '', lead: '', body: '' });
const formDlg = reactive({ open: false, title: '', path: '', mode: 'view', id: '', key: 0 });

let seqList = 0;
let seqDetail = 0;

const activeIndex = computed(() => {
  if (!active.value) return -1
  return list.rows.findIndex((r) => r.cert_id === active.value.cert_id)
});
const pctOf = (metric) => {
  const total = num(metrics.total_cnt);
  if (!total) return '—'
  return Math.round((num(metrics[metric]) / total) * 1000) / 10 + '%'
};
const stateLabel = (row) => {
  if (!row) return ''
  if (row.tier === '临期') return '临期'
  return row.state_name || row.tier
};
const tierTone = (key) => {
  if (key === '待签发') return 'is-pending'
  if (key === '已过期') return 'is-expired'
  if (key === '已注销') return 'is-cancelled'
  if (key === '临期') return 'is-soon'
  return 'is-valid'
};
const daysTone = (v) => {
  const d = num(v);
  if (d < 0) return 'is-expired'
  if (d <= 7) return 'is-expired'
  if (d <= 30) return 'is-soon'
  return 'is-valid'
};
const daysText = (v) => {
  const d = num(v);
  if (d < 0) return '已过期 ' + Math.abs(d) + ' 天'
  if (d === 0) return '今天到期'
  return '剩余 ' + d + ' 天'
};

const dateValid = computed(() => {
  const r = detail.row;
  if (!r) return false
  return !!(safe(r.cert_no) && safe(r.category_name) && asDay(r.valid_start) && asDay(r.valid_end))
});
const scoreOk = computed(() => {
  const r = detail.row;
  if (!r || !safe(r.score_id)) return false
  return String(r.score_pass_flag) === '1' && ['已发布', '已复核'].includes(safe(r.score_state_name))
});
const scoreWarn = computed(() => {
  const r = detail.row;
  if (!r) return ''
  if (!safe(r.score_id)) return '未关联成绩，不可发证'
  if (String(r.score_pass_flag) !== '1') return '成绩不合格不可发证'
  if (!['已发布', '已复核'].includes(safe(r.score_state_name))) return '关联成绩未发布，不可发证'
  return ''
});
const canSign = computed(() => !!detail.row && detail.row.state_name === '待签发' && dateValid.value && scoreOk.value);
const signHint = computed(() => {
  if (!detail.row) return '先选一张证书'
  if (detail.row.state_name !== '待签发') return '已' + detail.row.state_name + '，无需再核签'
  if (!dateValid.value) return '证书编号/工种/有效期起止不齐，不能核签'
  if (!scoreOk.value) return scoreWarn.value
  return '核签后状态转有效并记录签发人'
});

const nodes = computed(() => {
  const d = detail.row;
  if (!d) return []
  const days = num(d.days_left);
  const cancelled = d.state_name === '已注销';
  const signed = d.state_name !== '待签发';
  const started = !!asDay(d.valid_start) && asDay(d.valid_start) <= todayStr();
  const reviewed = !!safe(d.review_result) && d.review_result !== '未复审';
  const reviewNg = d.review_result === '不合格';
  const ended = ['已过期', '已注销'].includes(d.state_name) || days < 0;
  const nearEnd = days >= 0 && days <= 30;
  const fileReady = !!safe(d.attachment);

  const raw = [
    { key: 'issue', title: '签发', date: asDay(d.issue_date), done: signed, current: !signed },
    { key: 'start', title: '生效', date: asDay(d.valid_start), done: started, current: signed && !started },
    { key: 'review', title: '复审', date: asDay(d.remind_date), done: reviewed, current: !reviewed && nearEnd },
    { key: 'end', title: '到期', date: asDay(d.valid_end), done: cancelled || ended, current: !ended && nearEnd },
    { key: 'file', title: '证书文件', date: '', done: fileReady, current: false }
  ];
  let currentKey = '';
  for (const n of raw) {
    if (!n.done) { currentKey = n.key; break }
  }

  return raw.map((n) => {
    let state = n.done ? 'done' : (n.key === currentKey ? 'current' : 'todo');
    if (n.key === 'issue' && !signed) state = 'current';
    if (n.key === 'review' && reviewNg) state = 'current';
    let tag = state === 'done' ? '已完成' : (state === 'current' ? '当前节点' : '未到达');
    if (n.key === 'issue') tag = signed ? '已签发' : '待核签';
    if (n.key === 'review') tag = reviewNg ? '不合格' : (reviewed ? '已登记' : (nearEnd ? '待复审' : '未到复审期'));
    if (n.key === 'end') tag = cancelled ? '已注销' : (ended ? (days < 0 ? '已过期' : '已到期') : (nearEnd ? '临期' : '未到期'));
    if (n.key === 'file') tag = fileReady ? '已上传' : '待上传';
    const fields = [];
    const actions = [];
    let note = '';
    let noteTone = '';
    if (n.key === 'issue') {
      fields.push({ label: '发证日期', value: asDay(d.issue_date) || '未填' });
      fields.push({ label: '签发人', value: d.issuer_name || '待核签' });
      fields.push({ label: '证书编号', value: d.cert_no || '未填' });
      if (!signed) {
        actions.push({ key: 'sign', label: '核签放行', cls: 'is-primary', disabled: !canSign.value, hint: signHint.value, run: openSign });
      }
    } else if (n.key === 'start') {
      const used = started ? Math.max(0, diffDays(asDay(d.valid_start), todayStr())) : 0;
      fields.push({ label: '有效期起', value: asDay(d.valid_start) || '未填' });
      fields.push({ label: '已生效天数', value: started ? used + ' 天' : '待生效' });
      fields.push({ label: '工种', value: d.category_name || '未填' });
    } else if (n.key === 'review') {
      fields.push({ label: '复审提醒日', value: asDay(d.remind_date) || '未填' });
      fields.push({ label: '复审结果', value: d.review_result || '未登记', tone: reviewNg ? 'is-danger-text' : (reviewed ? 'is-success-text' : '') });
      fields.push({ label: '提醒状态', value: asDay(d.remind_date) && asDay(d.remind_date) <= todayStr() ? '已到提醒日' : '未到提醒日' });
      actions.push({
        key: 'review', label: '登记复审', cls: 'is-primary', disabled: cancelled,
        hint: cancelled ? '已注销证书不可登记复审' : '登记合格/不合格/未复审并写复审提醒日', run: openReview
      });
      note = reviewNg ? '复审不合格：保存后证书状态转「已过期」，需重新培训取证或补发。' : '';
      noteTone = 'is-danger-text';
    } else if (n.key === 'end') {
      fields.push({ label: '有效期止', value: asDay(d.valid_end) || '未填' });
      fields.push({ label: '剩余天数', value: daysText(d.days_left), tone: daysTone(d.days_left) });
      fields.push({ label: '注销原因', value: safe(d.cancel_reason) || '—' });
      actions.push({
        key: 'cancel', label: '注销证书', cls: 'is-danger', disabled: cancelled,
        hint: cancelled ? '本证书已注销' : '注销需填原因（≥5 字）', run: openCancel
      });
      actions.push({ key: 'reissue', label: '补发新证', cls: 'is-ghost', disabled: false, hint: '新建一条证书记录，保留原记录与编号', run: openReissue });
    } else if (n.key === 'file') {
      fields.push({ label: '附件', value: fileReady ? safe(d.attachment).split('/').pop() : '待上传' });
      fields.push({ label: '上传状态', value: fileReady ? '已上传' : '未上传，暂不可下载' });
      actions.push({
        key: 'file', label: fileReady ? '下载证书文件' : '待上传', cls: 'is-ghost',
        disabled: !fileReady, hint: fileReady ? '下载不改证书状态' : '附件为空，不生成链接', run: openFile
      });
    }
    return { key: n.key, title: n.title, date: n.date, tag, state, fields, actions, note, noteTone }
  })
});

function diffDays(from, to) {
  if (!from || !to) return 0
  const a = new Date(from.replace(/-/g, '/'));
  const b = new Date(to.replace(/-/g, '/'));
  return Math.round((b - a) / 86400000)
}

async function loadMetrics() {
  try {
    const res = await callService(SERVICE.metrics, {});
    const row = firstOf(res) || {};
    Object.keys(metrics).forEach((k) => {
      if (row[k] !== undefined) metrics[k] = row[k];
    });
  } catch (err) {
    ElMessage.warning('档位指标读取失败：' + msgOf(err));
  }
}

async function loadSoon() {
  soon.state = 'loading';
  try {
    const res = await callService(SERVICE.soon, { page: 1, perPage: 5 });
    soon.rows = rowsOf(res);
    soon.state = 'ready';
  } catch (err) {
    soon.state = 'error';
    soon.err = msgOf(err);
  }
}

async function loadUser() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const u = d.user || {};
    currentUser.value = { id: safe(u.id || u.userId), name: u.nickName || u.userName || '' };
  } catch (err) {
    currentUser.value = { id: '', name: '' };
  }
}

function defaultTier() {
  for (const key of TIER_ORDER) {
    const meta = tiers.find((t) => t.key === key);
    if (meta && num(metrics[meta.metric]) > 0) return key
  }
  return '有效'
}

function pickTier(key) {
  if (tier.value === key && list.state === 'ready') return
  tier.value = key;
  list.page = 1;
  list.keyword = '';
  loadList(true);
}

async function loadList(autoSelect) {
  const token = ++seqList;
  list.state = 'loading';
  try {
    const res = await callService(SERVICE.list, {
      pState: tier.value,
      pKeyword: list.keyword,
      page: list.page,
      perPage: list.pageSize
    });
    if (token !== seqList) return
    list.rows = rowsOf(res);
    list.total = totalOf(res);
    list.state = 'ready';
    if (autoSelect || !active.value || !list.rows.some((r) => active.value && r.cert_id === active.value.cert_id)) {
      if (list.rows.length) {
        selectRow(list.rows[0]);
      } else if (list.page > 1) {
        list.page = 1;
        loadList(true);
      } else {
        active.value = null;
        detail.row = null;
        detail.state = 'empty';
      }
    }
  } catch (err) {
    if (token !== seqList) return
    list.state = 'error';
    list.err = msgOf(err);
  }
}

async function selectRow(row) {
  if (!row) return
  active.value = row;
  await loadDetail(row.cert_id);
}

async function loadDetail(certId) {
  const token = ++seqDetail;
  detail.state = 'loading';
  try {
    const res = await callService(SERVICE.detail, { pCertId: certId });
    if (token !== seqDetail) return
    const row = firstOf(res);
    detail.row = row;
    detail.state = row ? 'ready' : 'empty';
  } catch (err) {
    if (token !== seqDetail) return
    detail.state = 'error';
    detail.err = msgOf(err);
  }
}

function reloadDetail() {
  if (active.value) loadDetail(active.value.cert_id);
}

function step(delta) {
  const next = list.rows[activeIndex.value + delta];
  if (next) selectRow(next);
}

function focusRow(i) {
  const row = list.rows[i];
  if (row) selectRow(row);
}

function searchList() {
  list.page = 1;
  loadList(true);
}

function clearSearch() {
  list.keyword = '';
  list.page = 1;
  loadList(true);
}

function goPage(page) {
  list.page = page;
  loadList(true);
}

function jumpTo(row) {
  tier.value = row.tier;
  list.keyword = '';
  list.page = 1;
  loadList(false).then(() => {
    const hit = list.rows.find((r) => r.cert_id === row.cert_id);
    if (hit) selectRow(hit);
    else if (row.cert_id) loadDetail(row.cert_id);
  });
}

function toggleNode(key) {
  collapsed[key] = !collapsed[key];
}

async function refreshAll() {
  busy.value = true;
  try {
    await loadMetrics();
    await loadSoon();
    await loadList(true);
  } finally {
    busy.value = false;
  }
}

async function refreshAfterWrite() {
  await loadMetrics();
  await loadSoon();
  const keep = active.value ? active.value.cert_id : '';
  await loadList(false);
  if (keep) {
    const hit = list.rows.find((r) => r.cert_id === keep);
    if (hit) await selectRow(hit);
    else await loadDetail(keep);
  }
}

async function fetchCertRow(id) {
  const res = await request({ url: '/lowCode/data/' + TBL_CERT + '/' + id, method: 'get' });
  return payloadOf(res) || {}
}

function buildBody(src, extra) {
  const body = {};
  WRITE_KEYS.forEach((k) => {
    if (src[k] !== undefined) body[k] = src[k];
  });
  Object.keys(extra || {}).forEach((k) => { body[k] = extra[k]; });
  return body
}

async function putCert(id, src, extra) {
  const res = await request({
    url: '/lowCode/data/' + TBL_CERT + '/' + id,
    method: 'put',
    data: buildBody(src, extra)
  });
  if (!res || (res.code !== undefined && res.code !== 200)) throw new Error(msgOf(res))
  return res
}

async function bindRelation(id, field, relateTable, relateId) {
  await request({
    url: '/lowCode/data/relations/bind',
    method: 'post',
    data: {
      mainTable: TBL_CERT,
      mainId: String(id),
      fieldName: field,
      relateTable,
      relateIds: [String(relateId)]
    }
  });
}

async function ensureRelations(id, scoreId, issuerId) {
  let fresh = null;
  try {
    fresh = firstOf(await callService(SERVICE.detail, { pCertId: id })) || {};
  } catch (err) {
    fresh = {};
  }
  if (scoreId && !safe(fresh.score_id)) {
    try {
      await bindRelation(id, 'score_id', TBL_SCORE, scoreId);
    } catch (err) {
      ElMessage.warning('状态已写入，关联成绩需重试恢复');
    }
  }
  if (issuerId && !safe(fresh.issuer_id)) {
    try {
      await bindRelation(id, 'issue_user', 'sys_user', issuerId);
    } catch (err) {
      ElMessage.warning('状态已写入，签发人关联需重试恢复');
    }
  }
}

function openSign() {
  const d = detail.row;
  if (!d || !canSign.value) {
    ElMessage.warning(signHint.value);
    return
  }
  signDlg.cert_no = d.cert_no;
  signDlg.holder = d.holder_name;
  signDlg.from = d.state_name;
  signDlg.to = '有效';
  signDlg.issueDate = todayStr();
  signDlg.issuer = currentUser.value.name || '当前登录人';
  signDlg.open = true;
}

async function doSign() {
  const d = detail.row;
  if (!d || signDlg.writing) return
  signDlg.writing = true;
  writing.value = true;
  try {
    const res = await callService(SERVICE.list, { pKeyword: d.cert_no, page: 1, perPage: 20 });
    const same = rowsOf(res).filter((r) => safe(r.cert_no) === safe(d.cert_no) && r.cert_id !== d.cert_id &&
      ['待签发', '有效', '临期'].includes(r.tier));
    if (same.length) {
      ElMessage.error('证书编号 ' + d.cert_no + ' 已被 ' + (same[0].holder_name || '另一张证书') + ' 占用，不能重复签发');
      return
    }
    const fresh = await fetchCertRow(d.cert_id);
    if (safe(fresh.biz_state) !== safe(d.state_id)) {
      ElMessage.warning('该证书状态已被他人变更，已重取最新数据');
      signDlg.open = false;
      await refreshAfterWrite();
      return
    }
    await putCert(d.cert_id, fresh, { biz_state: d.valid_state_id, issue_date: todayStr() });
    await ensureRelations(d.cert_id, d.score_id, currentUser.value.id);
    signDlg.open = false;
    ElMessage.success('核签完成：' + d.cert_no + ' 已转「有效」');
    await refreshAfterWrite();
  } catch (err) {
    ElMessage.error('核签失败：' + msgOf(err));
  } finally {
    signDlg.writing = false;
    writing.value = false;
  }
}

function openReview() {
  const d = detail.row;
  if (!d) return
  if (d.state_name === '已注销') {
    ElMessage.warning('已注销证书不可登记复审');
    return
  }
  reviewDlg.cert_no = d.cert_no;
  reviewDlg.holder = d.holder_name;
  reviewDlg.result = d.review_result === '合格' || d.review_result === '不合格' ? d.review_result : '合格';
  reviewDlg.validEnd = asDay(d.valid_end) || '—';
  reviewDlg.remindDate = reviewDlg.result === '不合格' ? todayStr() : (shiftDay(d.valid_end, -30) || todayStr());
  reviewDlg.note = '合格：写复审结果与下一提醒日（有效期止前 30 天）；不合格：状态转「已过期」并记当天为提醒日；未复审：只留痕不改状态。';
  reviewDlg.open = true;
}

async function doReview() {
  const d = detail.row;
  if (!d || reviewDlg.writing) return
  reviewDlg.writing = true;
  writing.value = true;
  try {
    const fresh = await fetchCertRow(d.cert_id);
    if (safe(fresh.biz_state) !== safe(d.state_id)) {
      ElMessage.warning('该证书状态已被他人变更，已重取最新数据');
      reviewDlg.open = false;
      await refreshAfterWrite();
      return
    }
    const extra = {
      review_result: reviewDlg.result,
      remind_date: reviewDlg.result === '不合格' ? todayStr() : (shiftDay(d.valid_end, -30) || todayStr())
    };
    if (reviewDlg.result === '不合格') extra.biz_state = d.expired_state_id;
    await putCert(d.cert_id, fresh, extra);
    await ensureRelations(d.cert_id, d.score_id, d.issuer_id);
    reviewDlg.open = false;
    ElMessage.success('复审结果已登记：' + reviewDlg.result);
    await refreshAfterWrite();
  } catch (err) {
    ElMessage.error('复审登记失败：' + msgOf(err));
  } finally {
    reviewDlg.writing = false;
    writing.value = false;
  }
}

function openCancel() {
  const d = detail.row;
  if (!d) return
  if (d.state_name === '已注销') {
    ElMessage.warning('本证书已注销，无需重复注销');
    return
  }
  cancelDlg.cert_no = d.cert_no;
  cancelDlg.holder = d.holder_name;
  cancelDlg.reason = '';
  cancelDlg.open = true;
}

async function doCancel() {
  const d = detail.row;
  if (!d || cancelDlg.writing) return
  const reason = cancelDlg.reason.trim();
  if (reason.length < 5) {
    ElMessage.warning('注销原因至少 5 个字');
    return
  }
  cancelDlg.writing = true;
  writing.value = true;
  try {
    const fresh = await fetchCertRow(d.cert_id);
    if (safe(fresh.biz_state) === safe(d.cancelled_state_id)) {
      ElMessage.info('该证书已注销，未重复写入');
      cancelDlg.open = false;
      await refreshAfterWrite();
      return
    }
    await putCert(d.cert_id, fresh, { biz_state: d.cancelled_state_id, cancel_reason: reason });
    await ensureRelations(d.cert_id, d.score_id, d.issuer_id);
    cancelDlg.open = false;
    ElMessage.success('证书已注销：' + d.cert_no);
    await refreshAfterWrite();
  } catch (err) {
    ElMessage.error('注销失败：' + msgOf(err));
  } finally {
    cancelDlg.writing = false;
    writing.value = false;
  }
}

function openReissue() {
  const d = detail.row;
  formDlg.title = '补发新证（原记录保留）';
  formDlg.path = '/app/' + appId + '/dynamic/' + TBL_CERT + '/form';
  formDlg.mode = 'add';
  formDlg.id = '';
  formDlg.key += 1;
  formDlg.open = true;
  if (d) ElMessage.info('补发请新建一条证书记录，原证书 ' + d.cert_no + ' 与状态不变');
}

function openScore() {
  const d = detail.row;
  if (!d || !d.score_id) return
  formDlg.title = '关联成绩（只读）';
  formDlg.path = '/app/' + appId + '/dynamic/' + TBL_SCORE + '/form';
  formDlg.mode = 'view';
  formDlg.id = d.score_id;
  formDlg.key += 1;
  formDlg.open = true;
}

function openLedger() {
  const d = detail.row;
  if (!d) return
  formDlg.title = '证书台账记录';
  formDlg.path = '/app/' + appId + '/dynamic/' + TBL_CERT + '/form';
  formDlg.mode = 'view';
  formDlg.id = d.cert_id;
  formDlg.key += 1;
  formDlg.open = true;
}

function onFormDone() {
  formDlg.open = false;
  refreshAfterWrite();
}

function openFile() {
  const d = detail.row;
  if (!d) return
  fileDlg.cert_no = d.cert_no;
  fileDlg.holder = d.holder_name;
  fileDlg.url = safe(d.attachment);
  fileDlg.open = true;
}

function downloadFile() {
  if (!fileDlg.url) return
  const a = document.createElement('a');
  a.href = fileDlg.url;
  a.download = fileDlg.url.split('/').pop() || fileDlg.cert_no;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  ElMessage.success('已开始下载证书文件（不改证书状态）');
}

onMounted(async () => {
  await loadUser();
  await loadMetrics();
  await loadSoon();
  tier.value = defaultTier();
  await loadList(true);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[20] || (_cache[20] = createStaticVNode("<div class=\"zsg-head-id\" data-v-8899dc1e><span class=\"zsg-stamp\" aria-hidden=\"true\" data-v-8899dc1e>证书</span><div class=\"zsg-head-text\" data-v-8899dc1e><h1 class=\"zsg-title\" data-v-8899dc1e>安全总监证书签发工作台</h1><p class=\"zsg-sub\" data-v-8899dc1e>五档位筹码条 → 证书生命周期时间轴 → 复审 / 核签 / 注销就地办理</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(tiers, (t) => {
          return createElementVNode("button", {
            key: t.key,
            type: "button",
            role: "tab",
            class: normalizeClass(["zsg-tier", [t.tone, { 'is-active': tier.value === t.key, 'is-empty': !num(metrics[t.metric]) }]]),
            "aria-selected": tier.value === t.key,
            title: t.hint,
            onClick: $event => (pickTier(t.key))
          }, [
            createElementVNode("b", _hoisted_5, toDisplayString(num(metrics[t.metric])), 1),
            createElementVNode("span", _hoisted_6, toDisplayString(t.label), 1),
            createElementVNode("span", _hoisted_7, toDisplayString(pctOf(t.metric)), 1)
          ], 10, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "更新 " + toDisplayString(clockOf(metrics.refresh_at)), 1),
        createElementVNode("button", {
          class: "zsg-btn is-ghost",
          type: "button",
          disabled: busy.value,
          onClick: refreshAll
        }, [
          _cache[19] || (_cache[19] = createElementVNode("span", {
            class: "zsg-btn-ico",
            "aria-hidden": "true"
          }, "⟳", -1)),
          createElementVNode("span", null, toDisplayString(busy.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_10)
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[21] || (_cache[21] = createElementVNode("h2", { class: "zsg-soon-title" }, "最近到期", -1)),
          (num(metrics.review_due_cnt) > 0)
            ? (openBlock(), createElementBlock("span", _hoisted_14, " 已过复审提醒日 " + toDisplayString(num(metrics.review_due_cnt)) + " 张，最先到期 " + toDisplayString(metrics.next_cert_no || '—'), 1))
            : (openBlock(), createElementBlock("span", _hoisted_15, "暂无已过复审提醒日的证书"))
        ]),
        (soon.state === 'loading')
          ? (openBlock(), createElementBlock("p", _hoisted_16, "加载中…"))
          : (soon.state === 'error')
            ? (openBlock(), createElementBlock("p", _hoisted_17, [
                _cache[22] || (_cache[22] = createTextVNode(" 最近到期读取失败", -1)),
                createElementVNode("button", {
                  class: "zsg-link",
                  type: "button",
                  onClick: loadSoon
                }, "重试")
              ]))
            : (!soon.rows.length)
              ? (openBlock(), createElementBlock("p", _hoisted_18, "没有未来到期的有效证书，先看「已过期」档"))
              : (openBlock(), createElementBlock("ul", _hoisted_19, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(soon.rows.slice(0, 3), (r) => {
                    return (openBlock(), createElementBlock("li", {
                      key: r.cert_id
                    }, [
                      createElementVNode("button", {
                        class: "zsg-soon-item",
                        type: "button",
                        title: r.holder_name + ' ' + r.cert_no,
                        onClick: $event => (jumpTo(r))
                      }, [
                        createElementVNode("span", _hoisted_21, toDisplayString(r.cert_no), 1),
                        createElementVNode("span", _hoisted_22, toDisplayString(r.holder_name) + " · " + toDisplayString(r.category_name), 1),
                        createElementVNode("span", _hoisted_23, toDisplayString(r.valid_end), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["zsg-days", daysTone(r.days_left)])
                        }, toDisplayString(daysText(r.days_left)), 3)
                      ], 8, _hoisted_20)
                    ]))
                  }), 128))
                ]))
      ]),
      createElementVNode("section", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          createElementVNode("h2", _hoisted_26, toDisplayString(active.value ? active.value.cert_no : '未选中证书'), 1),
          createElementVNode("p", _hoisted_27, [
            (active.value)
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createTextVNode(toDisplayString(active.value.holder_name) + " · " + toDisplayString(active.value.category_name) + " · " + toDisplayString(active.value.title), 1)
                ], 64))
              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode("从下面档内名单里选一张证书")
                ], 64))
          ])
        ]),
        createElementVNode("div", _hoisted_28, [
          (active.value)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["zsg-tag", tierTone(active.value.tier)])
              }, toDisplayString(stateLabel(active.value)), 3))
            : createCommentVNode("", true),
          (active.value)
            ? (openBlock(), createElementBlock("span", {
                key: 1,
                class: normalizeClass(["zsg-days", daysTone(active.value.days_left)])
              }, toDisplayString(daysText(active.value.days_left)), 3))
            : createCommentVNode("", true),
          (active.value)
            ? (openBlock(), createElementBlock("span", _hoisted_29, toDisplayString(activeIndex.value + 1) + " / " + toDisplayString(list.total), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_30, [
          createElementVNode("button", {
            class: "zsg-btn is-ghost",
            type: "button",
            disabled: activeIndex.value <= 0,
            title: "上一张证书（↑）",
            onClick: _cache[0] || (_cache[0] = $event => (step(-1)))
          }, "上一条", 8, _hoisted_31),
          createElementVNode("button", {
            class: "zsg-btn is-ghost",
            type: "button",
            disabled: activeIndex.value < 0 || activeIndex.value >= list.rows.length - 1,
            title: "下一张证书（↓）",
            onClick: _cache[1] || (_cache[1] = $event => (step(1)))
          }, "下一条", 8, _hoisted_32),
          createElementVNode("button", {
            class: "zsg-btn is-ghost",
            type: "button",
            disabled: !active.value,
            title: "查看证书原始台账记录",
            onClick: openLedger
          }, "台账记录", 8, _hoisted_33)
        ])
      ]),
      createElementVNode("section", _hoisted_34, [
        _cache[24] || (_cache[24] = createElementVNode("div", { class: "zsg-tl-head" }, [
          createElementVNode("h2", { class: "zsg-tl-title" }, "证书生命周期"),
          createElementVNode("span", { class: "zsg-tl-sub" }, "签发 → 生效 → 复审 → 到期 → 证书文件")
        ], -1)),
        (detail.state === 'loading')
          ? (openBlock(), createElementBlock("p", _hoisted_35, "正在读取证书节点…"))
          : (detail.state === 'error')
            ? (openBlock(), createElementBlock("p", _hoisted_36, [
                _cache[23] || (_cache[23] = createTextVNode(" 证书详情读取失败", -1)),
                createElementVNode("button", {
                  class: "zsg-link",
                  type: "button",
                  onClick: reloadDetail
                }, "重试")
              ]))
            : (!detail.row)
              ? (openBlock(), createElementBlock("p", _hoisted_37, "未选中证书，时间轴暂不显示；请在上方档内名单点一行"))
              : (openBlock(), createElementBlock("ol", _hoisted_38, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(nodes.value, (n) => {
                    return (openBlock(), createElementBlock("li", {
                      key: n.key,
                      class: normalizeClass(["zsg-node", 'is-' + n.state])
                    }, [
                      createElementVNode("div", _hoisted_39, [
                        createElementVNode("span", {
                          class: normalizeClass(["zsg-dot", 'is-' + n.state])
                        }, null, 2)
                      ]),
                      createElementVNode("div", _hoisted_40, [
                        createElementVNode("button", {
                          class: "zsg-node-head",
                          type: "button",
                          onClick: $event => (toggleNode(n.key))
                        }, [
                          createElementVNode("span", _hoisted_42, toDisplayString(n.title), 1),
                          createElementVNode("span", _hoisted_43, toDisplayString(n.date || '—'), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["zsg-node-tag", 'is-' + n.state])
                          }, toDisplayString(n.tag), 3),
                          createElementVNode("span", _hoisted_44, toDisplayString(collapsed[n.key] ? '展开' : '收起'), 1)
                        ], 8, _hoisted_41),
                        (!collapsed[n.key])
                          ? (openBlock(), createElementBlock("div", _hoisted_45, [
                              createElementVNode("dl", _hoisted_46, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(n.fields, (f) => {
                                  return (openBlock(), createElementBlock("div", {
                                    key: f.label,
                                    class: "zsg-field"
                                  }, [
                                    createElementVNode("dt", null, toDisplayString(f.label), 1),
                                    createElementVNode("dd", {
                                      class: normalizeClass(f.tone || '')
                                    }, toDisplayString(f.value), 3)
                                  ]))
                                }), 128))
                              ]),
                              (n.actions.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_47, [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(n.actions, (a) => {
                                      return (openBlock(), createElementBlock("button", {
                                        key: a.key,
                                        type: "button",
                                        class: normalizeClass(["zsg-btn", a.cls]),
                                        disabled: a.disabled || writing.value,
                                        title: a.hint || '',
                                        onClick: a.run
                                      }, toDisplayString(a.label), 11, _hoisted_48))
                                    }), 128))
                                  ]))
                                : createCommentVNode("", true),
                              (n.note)
                                ? (openBlock(), createElementBlock("p", {
                                    key: 1,
                                    class: normalizeClass(["zsg-node-note", n.noteTone])
                                  }, toDisplayString(n.note), 3))
                                : createCommentVNode("", true)
                            ]))
                          : createCommentVNode("", true)
                      ])
                    ], 2))
                  }), 128))
                ]))
      ]),
      createElementVNode("section", _hoisted_49, [
        createElementVNode("div", _hoisted_50, [
          _cache[25] || (_cache[25] = createElementVNode("h2", { class: "zsg-score-title" }, "关联成绩", -1)),
          createElementVNode("button", {
            class: "zsg-link",
            type: "button",
            disabled: !detail.row || !detail.row.score_id,
            onClick: openScore
          }, "查看成绩", 8, _hoisted_51)
        ]),
        (!detail.row)
          ? (openBlock(), createElementBlock("div", _hoisted_52, "未选中证书"))
          : (!detail.row.score_id)
            ? (openBlock(), createElementBlock("div", _hoisted_53, "本证书未关联成绩，核签已禁用"))
            : (openBlock(), createElementBlock("div", _hoisted_54, [
                createElementVNode("span", _hoisted_55, toDisplayString(detail.row.score_title || '成绩单'), 1),
                createElementVNode("span", _hoisted_56, toDisplayString(detail.row.score_total || '—') + " / 及格线 " + toDisplayString(detail.row.score_pass || '—'), 1),
                createElementVNode("span", {
                  class: normalizeClass(["zsg-tag", String(detail.row.score_pass_flag) === '1' ? 'is-valid' : 'is-expired'])
                }, toDisplayString(String(detail.row.score_pass_flag) === '1' ? '合格' : '不合格'), 3),
                createElementVNode("span", _hoisted_57, toDisplayString(detail.row.score_state_name || '—') + " · " + toDisplayString(clockOf(detail.row.score_publish_time) || '未发布'), 1),
                (!scoreOk.value)
                  ? (openBlock(), createElementBlock("span", _hoisted_58, toDisplayString(scoreWarn.value), 1))
                  : createCommentVNode("", true)
              ]))
      ]),
      createElementVNode("section", _hoisted_59, [
        createElementVNode("div", _hoisted_60, [
          createElementVNode("h2", _hoisted_61, [
            _cache[26] || (_cache[26] = createTextVNode("本档证书 ", -1)),
            createElementVNode("em", null, toDisplayString(list.total), 1)
          ]),
          createElementVNode("div", _hoisted_62, [
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((list.keyword) = $event)),
              class: "zsg-input",
              type: "search",
              placeholder: "证书编号 / 持证人 / 证书名称",
              onKeyup: withKeys(searchList, ["enter"])
            }, null, 544), [
              [vModelText, list.keyword]
            ]),
            createElementVNode("button", {
              class: "zsg-btn is-primary",
              type: "button",
              disabled: list.state === 'loading',
              onClick: searchList
            }, "查询", 8, _hoisted_63),
            createElementVNode("button", {
              class: "zsg-btn is-ghost",
              type: "button",
              onClick: clearSearch
            }, "清空")
          ])
        ]),
        createElementVNode("div", _hoisted_64, [
          _cache[29] || (_cache[29] = createElementVNode("div", {
            class: "zsg-tr zsg-tr-head",
            role: "row"
          }, [
            createElementVNode("span", null, "证书编号"),
            createElementVNode("span", null, "持证人"),
            createElementVNode("span", null, "工种"),
            createElementVNode("span", null, "有效期止"),
            createElementVNode("span", null, "剩余"),
            createElementVNode("span", null, "复审结果"),
            createElementVNode("span", null, "状态")
          ], -1)),
          (list.state === 'loading')
            ? (openBlock(), createElementBlock("p", _hoisted_65, "正在读取本档证书…"))
            : (list.state === 'error')
              ? (openBlock(), createElementBlock("p", _hoisted_66, [
                  _cache[27] || (_cache[27] = createTextVNode(" 名单读取失败", -1)),
                  createElementVNode("button", {
                    class: "zsg-link",
                    type: "button",
                    onClick: _cache[3] || (_cache[3] = $event => (loadList(true)))
                  }, "重试")
                ]))
              : (!list.rows.length)
                ? (openBlock(), createElementBlock("p", _hoisted_67, [
                    _cache[28] || (_cache[28] = createTextVNode(" 本档暂无证书 ", -1)),
                    createElementVNode("button", {
                      class: "zsg-link",
                      type: "button",
                      onClick: _cache[4] || (_cache[4] = $event => (pickTier('已过期')))
                    }, "切到已过期"),
                    createElementVNode("button", {
                      class: "zsg-link",
                      type: "button",
                      onClick: _cache[5] || (_cache[5] = $event => (loadList(true)))
                    }, "刷新")
                  ]))
                : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(list.rows, (r, i) => {
            return (openBlock(), createElementBlock("div", {
              key: r.cert_id,
              class: normalizeClass(["zsg-tr", { 'is-active': active.value && active.value.cert_id === r.cert_id }]),
              role: "row",
              tabindex: "0",
              "aria-selected": active.value && active.value.cert_id === r.cert_id,
              onClick: $event => (selectRow(r)),
              onKeydown: [
                withKeys(withModifiers($event => (selectRow(r)), ["prevent"]), ["enter"]),
                withKeys(withModifiers($event => (focusRow(i - 1)), ["prevent"]), ["up"]),
                withKeys(withModifiers($event => (focusRow(i + 1)), ["prevent"]), ["down"])
              ]
            }, [
              createElementVNode("span", {
                class: "zsg-cell-no",
                title: r.cert_no
              }, toDisplayString(r.cert_no), 9, _hoisted_69),
              createElementVNode("span", {
                title: r.holder_name
              }, toDisplayString(r.holder_name), 9, _hoisted_70),
              createElementVNode("span", {
                title: r.category_name
              }, toDisplayString(r.category_name), 9, _hoisted_71),
              createElementVNode("span", null, toDisplayString(r.valid_end), 1),
              createElementVNode("span", {
                class: normalizeClass(["zsg-days", daysTone(r.days_left)])
              }, toDisplayString(daysText(r.days_left)), 3),
              createElementVNode("span", {
                class: normalizeClass(r.review_result === '不合格' ? 'is-danger-text' : '')
              }, toDisplayString(r.review_result || '—'), 3),
              createElementVNode("span", {
                class: normalizeClass(["zsg-tag", tierTone(r.tier)])
              }, toDisplayString(stateLabel(r)), 3)
            ], 42, _hoisted_68))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_72, [
          createVNode(_component_el_pagination, {
            layout: "total, prev, pager, next",
            total: list.total,
            "page-size": list.pageSize,
            "current-page": list.page,
            background: "",
            small: "",
            onCurrentChange: goPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      _cache[30] || (_cache[30] = createElementVNode("details", { class: "zsg-legend" }, [
        createElementVNode("summary", null, "档位与时间轴口径"),
        createElementVNode("ul", null, [
          createElementVNode("li", null, "待签发＝证书状态「待签发」；30 天临期＝状态「有效」且到期日距今天 0～30 天，单列不计入有效档；有效＝状态「有效」且距今天 > 30 天。"),
          createElementVNode("li", null, "已过期＝状态「已过期」，或状态「有效」但到期日已过；已注销＝状态「已注销」，只读，动作全部禁用。"),
          createElementVNode("li", null, "时间轴节点按详情字段推导：签发看「待签发」是否已核、生效看有效期起、复审看复审结果与提醒日、到期看剩余天数、证书文件看附件是否上传。"),
          createElementVNode("li", null, "五档合计＝证书总数；计数一律取服务实算，不在前端累加。")
        ])
      ], -1))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: signDlg.open,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((signDlg.open) = $event)),
      title: "核签放行",
      width: "480px",
      top: "18vh",
      "append-to-body": "",
      class: "zsg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zsg-btn is-ghost",
          type: "button",
          onClick: _cache[6] || (_cache[6] = $event => (signDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "zsg-btn is-primary",
          type: "button",
          disabled: signDlg.writing,
          onClick: doSign
        }, toDisplayString(signDlg.writing ? '提交中…' : '确认核签'), 9, _hoisted_76)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_73, [
          createElementVNode("p", _hoisted_74, toDisplayString(signDlg.cert_no) + " · " + toDisplayString(signDlg.holder), 1),
          createElementVNode("dl", _hoisted_75, [
            createElementVNode("div", null, [
              _cache[31] || (_cache[31] = createElementVNode("dt", null, "当前状态", -1)),
              createElementVNode("dd", null, toDisplayString(signDlg.from), 1)
            ]),
            _cache[34] || (_cache[34] = createElementVNode("div", null, [
              createElementVNode("dt", null, "核签后状态"),
              createElementVNode("dd", { class: "is-info-text" }, "有效")
            ], -1)),
            createElementVNode("div", null, [
              _cache[32] || (_cache[32] = createElementVNode("dt", null, "发证日期", -1)),
              createElementVNode("dd", null, toDisplayString(signDlg.issueDate), 1)
            ]),
            createElementVNode("div", null, [
              _cache[33] || (_cache[33] = createElementVNode("dt", null, "签发人", -1)),
              createElementVNode("dd", null, toDisplayString(signDlg.issuer), 1)
            ])
          ]),
          _cache[35] || (_cache[35] = createElementVNode("p", { class: "zsg-dialog-note" }, "核签后证书状态转为「有效」并记录签发人与发证日期；同一证书编号不得重复签发。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: reviewDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((reviewDlg.open) = $event)),
      title: "登记复审",
      width: "520px",
      top: "16vh",
      "append-to-body": "",
      class: "zsg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zsg-btn is-ghost",
          type: "button",
          onClick: _cache[9] || (_cache[9] = $event => (reviewDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "zsg-btn is-primary",
          type: "button",
          disabled: reviewDlg.writing,
          onClick: doReview
        }, toDisplayString(reviewDlg.writing ? '提交中…' : '保存复审结果'), 9, _hoisted_81)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("p", _hoisted_78, toDisplayString(reviewDlg.cert_no) + " · " + toDisplayString(reviewDlg.holder), 1),
          _cache[39] || (_cache[39] = createElementVNode("label", { class: "zsg-field-label" }, "复审结果", -1)),
          withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((reviewDlg.result) = $event)),
            class: "zsg-input"
          }, [...(_cache[36] || (_cache[36] = [
            createElementVNode("option", { value: "合格" }, "合格", -1),
            createElementVNode("option", { value: "不合格" }, "不合格（证书转已过期）", -1),
            createElementVNode("option", { value: "未复审" }, "未复审（仅留痕）", -1)
          ]))], 512), [
            [vModelSelect, reviewDlg.result]
          ]),
          createElementVNode("dl", _hoisted_79, [
            createElementVNode("div", null, [
              _cache[37] || (_cache[37] = createElementVNode("dt", null, "复审提醒日", -1)),
              createElementVNode("dd", null, toDisplayString(reviewDlg.remindDate), 1)
            ]),
            createElementVNode("div", null, [
              _cache[38] || (_cache[38] = createElementVNode("dt", null, "有效期止", -1)),
              createElementVNode("dd", null, toDisplayString(reviewDlg.validEnd), 1)
            ])
          ]),
          createElementVNode("p", _hoisted_80, toDisplayString(reviewDlg.note), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: cancelDlg.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((cancelDlg.open) = $event)),
      title: "注销证书",
      width: "520px",
      top: "16vh",
      "append-to-body": "",
      class: "zsg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zsg-btn is-ghost",
          type: "button",
          onClick: _cache[12] || (_cache[12] = $event => (cancelDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "zsg-btn is-danger",
          type: "button",
          disabled: cancelDlg.writing || cancelDlg.reason.trim().length < 5,
          onClick: doCancel
        }, toDisplayString(cancelDlg.writing ? '提交中…' : '确认注销'), 9, _hoisted_85)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_82, [
          createElementVNode("p", _hoisted_83, toDisplayString(cancelDlg.cert_no) + " · " + toDisplayString(cancelDlg.holder), 1),
          _cache[40] || (_cache[40] = createElementVNode("label", { class: "zsg-field-label" }, "注销原因（必填，≥5 字）", -1)),
          withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((cancelDlg.reason) = $event)),
            class: "zsg-textarea",
            rows: "3",
            placeholder: "例如：持证人离职，证书按规定注销"
          }, null, 512), [
            [vModelText, cancelDlg.reason]
          ]),
          createElementVNode("p", _hoisted_84, toDisplayString(cancelDlg.reason.trim().length) + " / 5 字", 1),
          _cache[41] || (_cache[41] = createElementVNode("p", { class: "zsg-dialog-note" }, "注销后状态转「已注销」，本页改为只读；需要重新发证请走「补发新证」。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: fileDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((fileDlg.open) = $event)),
      title: "证书文件",
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      class: "zsg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zsg-btn is-ghost",
          type: "button",
          onClick: _cache[14] || (_cache[14] = $event => (fileDlg.open = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "zsg-btn is-primary",
          type: "button",
          disabled: !fileDlg.url,
          onClick: downloadFile
        }, "下载附件", 8, _hoisted_90)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_86, [
          createElementVNode("p", _hoisted_87, toDisplayString(fileDlg.cert_no) + " · " + toDisplayString(fileDlg.holder), 1),
          (fileDlg.url)
            ? (openBlock(), createElementBlock("p", _hoisted_88, "附件：" + toDisplayString(fileDlg.url), 1))
            : (openBlock(), createElementBlock("p", _hoisted_89, "该证书尚未上传附件（显示「待上传」），不生成任何下载链接。"))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: noteDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((noteDlg.open) = $event)),
      title: noteDlg.title,
      width: "520px",
      top: "18vh",
      "append-to-body": "",
      class: "zsg-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zsg-btn is-ghost",
          type: "button",
          onClick: _cache[16] || (_cache[16] = $event => (noteDlg.open = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_91, [
          createElementVNode("p", _hoisted_92, toDisplayString(noteDlg.lead), 1),
          createElementVNode("p", _hoisted_93, toDisplayString(noteDlg.body), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "zsg-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_94, [
          (formDlg.open)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: formDlg.key,
                path: formDlg.path,
                mode: formDlg.mode,
                id: formDlg.id || null,
                onSuccess: onFormDone,
                onSwitchMode: onFormDone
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8899dc1e"]]);

export { Page, Page as default };
