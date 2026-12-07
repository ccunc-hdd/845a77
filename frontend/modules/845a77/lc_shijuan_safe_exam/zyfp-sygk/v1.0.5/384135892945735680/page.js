const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, createCommentVNode, withKeys, withModifiers, createTextVNode, createStaticVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "zsk-top" };
const _hoisted_2 = { class: "zsk-id" };
const _hoisted_3 = { class: "zsk-sub" };
const _hoisted_4 = { class: "zsk-pick" };
const _hoisted_5 = { class: "zsk-opt" };
const _hoisted_6 = { class: "zsk-opt-side" };
const _hoisted_7 = ["title"];
const _hoisted_8 = { class: "zsk-ops" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "zsk-body" };
const _hoisted_11 = ["onKeydown"];
const _hoisted_12 = { class: "zsk-kpi-head" };
const _hoisted_13 = { class: "zsk-kpi-label" };
const _hoisted_14 = { class: "zsk-kpi-badge" };
const _hoisted_15 = { class: "zsk-kpi-num" };
const _hoisted_16 = { class: "zsk-kpi-hint" };
const _hoisted_17 = { class: "zsk-meta" };
const _hoisted_18 = { class: "zsk-meta-item" };
const _hoisted_19 = ["title"];
const _hoisted_20 = { class: "zsk-meta-item" };
const _hoisted_21 = { class: "zsk-meta-item" };
const _hoisted_22 = { class: "zsk-meta-item" };
const _hoisted_23 = { class: "zsk-meta-item" };
const _hoisted_24 = { class: "zsk-meta-item" };
const _hoisted_25 = {
  key: 1,
  class: "zsk-meta-item is-empty"
};
const _hoisted_26 = { class: "zsk-main" };
const _hoisted_27 = { class: "zsk-ring-card" };
const _hoisted_28 = { class: "zsk-card-head" };
const _hoisted_29 = {
  class: "zsk-seg",
  role: "group",
  "aria-label": "占比口径"
};
const _hoisted_30 = ["disabled"];
const _hoisted_31 = ["disabled"];
const _hoisted_32 = {
  key: 0,
  class: "zsk-ring-skeleton"
};
const _hoisted_33 = {
  key: 1,
  class: "zsk-ring-error"
};
const _hoisted_34 = {
  key: 2,
  class: "zsk-ring-empty"
};
const _hoisted_35 = { class: "zsk-empty-main" };
const _hoisted_36 = { class: "zsk-empty-sub" };
const _hoisted_37 = {
  key: 3,
  class: "zsk-ring-body"
};
const _hoisted_38 = { class: "zsk-ring-wrap" };
const _hoisted_39 = ["stroke", "stroke-width", "stroke-dasharray", "stroke-dashoffset", "onClick", "onMouseenter"];
const _hoisted_40 = { class: "zsk-ring-core" };
const _hoisted_41 = {
  key: 0,
  class: "zsk-ring-pop"
};
const _hoisted_42 = { class: "zsk-legend" };
const _hoisted_43 = ["onClick", "onKeydown"];
const _hoisted_44 = { class: "zsk-legend-name" };
const _hoisted_45 = { class: "zsk-legend-val" };
const _hoisted_46 = { class: "zsk-legend-pct" };
const _hoisted_47 = { class: "zsk-legend-sum" };
const _hoisted_48 = {
  key: 0,
  class: "zsk-legend-note"
};
const _hoisted_49 = { class: "zsk-table-card" };
const _hoisted_50 = { class: "zsk-card-head" };
const _hoisted_51 = { class: "zsk-count" };
const _hoisted_52 = {
  key: 0,
  class: "zsk-count-filter"
};
const _hoisted_53 = {
  key: 0,
  class: "zsk-chip"
};
const _hoisted_54 = { class: "zsk-tbl" };
const _hoisted_55 = { key: 0 };
const _hoisted_56 = ["onKeydown"];
const _hoisted_57 = { class: "is-left" };
const _hoisted_58 = { class: "zsk-partcell" };
const _hoisted_59 = { class: "zsk-partno" };
const _hoisted_60 = ["title"];
const _hoisted_61 = { class: "is-left" };
const _hoisted_62 = { class: "zsk-tag" };
const _hoisted_63 = ["title"];
const _hoisted_64 = { class: "is-none" };
const _hoisted_65 = { class: "is-none" };
const _hoisted_66 = { class: "zsk-acts" };
const _hoisted_67 = ["onClick"];
const _hoisted_68 = ["onClick"];
const _hoisted_69 = {
  key: 0,
  class: "zsk-subrow"
};
const _hoisted_70 = { colspan: "9" };
const _hoisted_71 = { class: "zsk-items" };
const _hoisted_72 = { class: "zsk-items-head" };
const _hoisted_73 = { class: "zsk-items-note" };
const _hoisted_74 = ["onClick"];
const _hoisted_75 = {
  key: 0,
  class: "zsk-items-state"
};
const _hoisted_76 = {
  key: 1,
  class: "zsk-items-state is-error"
};
const _hoisted_77 = ["onClick"];
const _hoisted_78 = {
  key: 2,
  class: "zsk-items-state"
};
const _hoisted_79 = {
  key: 3,
  class: "zsk-subtbl"
};
const _hoisted_80 = ["title"];
const _hoisted_81 = {
  key: 0,
  class: "zsk-tbl-skeleton"
};
const _hoisted_82 = {
  key: 1,
  class: "zsk-tbl-state"
};
const _hoisted_83 = {
  key: 2,
  class: "zsk-tbl-state"
};
const _hoisted_84 = { class: "zsk-empty-main" };
const _hoisted_85 = { class: "zsk-empty-sub" };
const _hoisted_86 = { class: "zsk-pager" };
const _hoisted_87 = { class: "zsk-pager-note" };
const _hoisted_88 = { class: "zsk-foot" };
const _hoisted_89 = { class: "zsk-foot-text" };
const _hoisted_90 = { class: "zsk-foot-time" };
const _hoisted_91 = {
  key: 0,
  class: "zsk-caliber"
};
const _hoisted_92 = { class: "zsk-dialog-body" };
const PER_PAGE = 10;
const BASE_MODEL = 'lc_shijuan_safe_exam';
const DETAIL_ROUTE = '/dynamic/lc_dajuan_safe_exam/wode-dajuan';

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


const PALETTE = ['#1B5FA8', '#7FB6E8', '#0B2A52', '#2E7BC4', '#5B6B82'];

const appId = (() => {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const PAPER_FORM_PATH = '/app/' + appId + '/dynamic/' + BASE_MODEL + '/form';

const pageRef = ref(null);
const tblRef = ref(null);

const sessions = reactive({ state: 'loading', items: [], error: '' });
const kpi = reactive({
  state: 'loading',
  paper_id: '',
  paper_no: '',
  paper_title: '',
  total_score: null,
  pass_score: null,
  duration_min: null,
  part_cnt: 0,
  qc_cnt: 0,
  ps_cnt: 0,
  q_cnt: 0,
  item_cnt: 0,
  item_score_sum: 0,
  metric_source: ''
});
const share = reactive({ state: 'loading', items: [], error: '' });
const parts = reactive({ state: 'loading', items: [], error: '' });

const sid = ref('');
const metric = ref('qc');
const tp = ref('');
const page = ref(1);
const openId = ref('');
const itemState = ref('');
const itemError = ref('');
const items = ref([]);
const hoverKey = ref('');
const focusIdx = ref(0);
const refreshing = ref(false);
const caliberOpen = ref(false);
const caliberTab = ref('qc');
const focusMode = ref(false);
const notice = ref('');
const noticeTone = ref('info');
const userId = ref('');
const userName = ref('');
const deptName = ref('');
const loadedAt = ref(0);
const nowTick = ref(Date.now());

const paperOpen = ref(false);
const paperFormId = ref('');
const paperTitle = ref('');

let kpiSeq = 0;
let shareSeq = 0;
let partSeq = 0;
let sessSeq = 0;
let tickTimer = null;
let noticeTimer = null;

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const firstOf = (res) => {
  const list = rowsOf(res);
  return list.length ? list[0] : null
};
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const numText = (value) => {
  if (value === null || value === undefined || value === '') return '—'
  const num = Number(value);
  if (Number.isNaN(num)) return String(value)
  return Number.isInteger(num) ? String(num) : String(Math.round(num * 100) / 100)
};
const pct = (ratio) => ((Number(ratio) || 0) * 100).toFixed(1) + '%';
const pad2 = (n) => String(n).padStart(2, '0');
const fmtClock = (value) => {
  const text = String(value || '');
  const hit = text.match(/^\d{4}-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return hit ? hit[1] + '-' + hit[2] + ' ' + hit[3] + ':' + hit[4] : text || '—'
};
const flash = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'info';
  if (noticeTimer) window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => { notice.value = ''; }, 3200);
};

const current = computed(() => sessions.items.find((item) => String(item.session_id) === String(sid.value)) || null);
const sessionOptions = computed(() => sessions.items);
const headSub = computed(() => {
  const who = userName.value || '本人';
  const dept = deptName.value ? ' · ' + deptName.value : '';
  return who + dept
});
const optionLabel = (item) => [item.session_no, fmtClock(item.session_start) + '~' + fmtClock(item.session_end), item.room_name].filter(Boolean).join(' · ');

const bound = computed(() => !!current.value && current.value.bind_source !== 'none' && !!current.value.paper_id);
const emptyText = computed(() => {
  if (!sessions.items.length) return '还没有可看概况的场次'
  if (!current.value) return '先选一个场次再看概况'
  if (!bound.value) return '该场次未绑定试卷'
  if (kpi.state === 'ready' && Number(kpi.qc_cnt) === 0) return '这张卷还没有大题'
  return '这个场次还没有可看的结构数据'
});
const emptySub = computed(() => {
  if (!sessions.items.length) return '报名通过并开考后这里才有数据，可去「我的考试计划」报名'
  if (!bound.value) return '请联系考试管理员给计划绑定试卷'
  if (kpi.state === 'ready' && Number(kpi.qc_cnt) === 0) return '去「试卷编排台」给这张卷加大题'
  return '换个场次，或点刷新重新取数'
});

const metricValue = computed(() => {
  const value = metric.value === 'ps' ? kpi.ps_cnt : kpi.qc_cnt;
  return numText(value)
});
const metricUnit = computed(() => (metric.value === 'ps' ? '分' : '题'));
const qtyHint = computed(() => {
  if (kpi.state !== 'ready') return '取数中…'
  const other = metric.value === 'ps' ? kpi.qc_cnt + ' 题' : numText(kpi.ps_cnt) + ' 分';
  return (metric.value === 'ps' ? '大题声明分值 · 题量 ' : '试卷声明题量 · 分值 ') + other
});

const winState = computed(() => {
  const item = current.value;
  if (!item) return 'none'
  const now = nowTick.value;
  const start = new Date(String(item.session_start || '').replace(' ', 'T')).getTime();
  const end = new Date(String(item.session_end || '').replace(' ', 'T')).getTime();
  if (!start || !end) return 'none'
  if (now < start) return 'wait'
  if (now > end) return 'done'
  return 'live'
});
const winTone = computed(() => ({ live: 'live', wait: 'wait', done: 'done', none: 'none' }[winState.value] || 'none'));
const winText = computed(() => {
  const item = current.value;
  if (!item) return '无场次'
  new Date(String(item.session_start || '').replace(' ', 'T')).getTime();
  const end = new Date(String(item.session_end || '').replace(' ', 'T')).getTime();
  if (winState.value === 'wait') return '待开考'
  if (winState.value === 'done') return '场次已结束'
  const left = Math.max(0, Math.round((end - nowTick.value) / 60000));
  return '窗内 · 剩 ' + left + ' 分钟' + (left > 0 ? '' : '（应以 ' + fmtClock(item.session_end) + ' 结束为准）')
});
const winTitle = computed(() => {
  const item = current.value;
  if (!item) return ''
  const raw = item.state_name ? 'M11 biz_state：' + item.state_name : 'M11 biz_state 未知';
  return raw + '；本页「考试窗」按 start_time~end_time 判定' + (item.state_name && winState.value !== 'none' && ((winState.value === 'live' && item.state_name !== '进行中') || (winState.value === 'done' && item.state_name !== '已结束') || (winState.value === 'wait' && item.state_name !== '待开考')) ? '（与 biz_state 不一致，以时间窗为准）' : '')
});

const arcs = computed(() => {
  const list = share.items;
  const total = list.reduce((sum, item) => sum + (Number(item.type_val) || 0), 0) || 1;
  const C = 2 * Math.PI * 80;
  let acc = 0;
  return list.map((item, idx) => {
    const val = Number(item.type_val) || 0;
    const ratio = Number(item.type_ratio) || (val / total);
    const dashLen = ratio * C;
    const seg = {
      key: String(item.question_type),
      name: item.type_name || '未分类',
      val,
      ratio,
      color: PALETTE[idx % PALETTE.length],
      dash: dashLen.toFixed(3) + ' ' + (C - dashLen).toFixed(3),
      offset: (-acc * C).toFixed(3)
    };
    acc += ratio;
    return seg
  })
});
const hoverSeg = computed(() => arcs.value.find((seg) => seg.key === hoverKey.value) || null);
const tpName = computed(() => {
  if (!tp.value) return ''
  const hit = share.items.find((item) => String(item.question_type) === String(tp.value));
  return hit ? hit.type_name || '未分类' : '未分类'
});
const weakHint = computed(() => {
  const weak = arcs.value.filter((seg) => seg.ratio > 0 && seg.ratio < 0.1);
  if (!weak.length) return ''
  return '占比 <10% 的题型（' + weak.map((seg) => seg.name).join('、') + '）按弱项标色；正确率 <60% 标黄待答卷口径上线'
});

const rows = computed(() => parts.items.filter((row) => row.row_kind === 'part'));
const partsTotal = computed(() => Number(kpi.part_cnt) || rows.value.length);
const pageRows = computed(() => {
  const start = (page.value - 1) * PER_PAGE;
  return rows.value.slice(start, start + PER_PAGE)
});
const pageCount = computed(() => Math.max(1, Math.ceil(rows.value.length / PER_PAGE)));
const weakestId = computed(() => {
  if (!rows.value.length) return ''
  const sorted = rows.value.slice().sort((a, b) => (Number(a.question_count) || 0) - (Number(b.question_count) || 0));
  return String(sorted[0].part_id)
});
const hasAnswer = computed(() => rows.value.some((row) => row.answered_cnt !== null && row.answered_cnt !== undefined));
const rateText = (value) => (value === null || value === undefined || value === '' ? '—' : (Number(value) * 100).toFixed(1) + '%');
const refText = (state) => {
  if (state === 'missing') return '试题条目缺失'
  if (state === 'unlinked') return '未关联题库'
  return '已关联题库'
};
const loadedText = computed(() => {
  if (!loadedAt.value) return ''
  const d = new Date(loadedAt.value);
  return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
});

const readQuery = () => {
  const params = new URLSearchParams(window.location.search);
  sid.value = params.get('sid') || '';
  metric.value = params.get('metric') === 'ps' ? 'ps' : 'qc';
  tp.value = params.get('tp') || '';
  page.value = Math.max(1, Number(params.get('pg') || 1));
  openId.value = params.get('open') || '';
};
const syncQuery = () => {
  const url = new URL(window.location.href);
  const setOrDrop = (key, value, drop) => {
    if (drop || value === null || value === undefined || value === '') url.searchParams.delete(key);
    else url.searchParams.set(key, String(value));
  };
  setOrDrop('sid', sid.value, false);
  setOrDrop('metric', metric.value, metric.value === 'qc');
  setOrDrop('tp', tp.value, false);
  setOrDrop('pg', page.value, page.value === 1);
  setOrDrop('open', openId.value, false);
  window.history.replaceState({}, '', url.toString());
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const data = payloadOf(res) || {};
    const user = data.user || data.userInfo || {};
    userId.value = String(user.userId || user.id || '1');
    userName.value = String(user.nickName || user.nick_name || user.userName || '');
    deptName.value = String(user.deptName || (user.dept && user.dept.deptName) || '');
  } catch (err) {
    userId.value = '1';
  }
};

const loadSessions = async (keepPick) => {
  const seq = ++sessSeq;
  sessions.state = 'loading';
  sessions.error = '';
  try {
    const res = await callService('kaoshi_alloc_overview_sessions', { userId: userId.value });
    if (seq !== sessSeq) return
    sessions.items = rowsOf(res);
    sessions.state = 'ready';
    if (!sessions.items.length) {
      sid.value = '';
      return
    }
    const picked = keepPick && sessions.items.some((item) => String(item.session_id) === String(sid.value));
    if (!picked) {
      const live = sessions.items.find((item) => item.win_state === 'live');
      const keepQuery = sessions.items.find((item) => String(item.session_id) === String(sid.value));
      const target = keepQuery || live || sessions.items[0];
      sid.value = String(target.session_id);
      if (!keepQuery) {
        tp.value = '';
        page.value = 1;
        openId.value = '';
      }
      syncQuery();
    }
  } catch (err) {
    if (seq !== sessSeq) return
    sessions.state = 'error';
    sessions.error = msgOf(err);
  }
};

const loadKpi = async () => {
  if (!bound.value) {
    kpi.state = 'empty';
    return
  }
  const seq = ++kpiSeq;
  kpi.state = 'loading';
  try {
    const res = await callService('kaoshi_alloc_overview_kpi', {
      sessionId: String(sid.value),
      paperId: String(current.value.paper_id),
      metric: metric.value,
      userId: userId.value
    });
    if (seq !== kpiSeq) return
    const row = firstOf(res);
    if (!row) {
      kpi.state = 'empty';
      return
    }
    Object.keys(kpi).forEach((key) => { if (key in row) kpi[key] = row[key]; });
    kpi.state = 'ready';
    loadedAt.value = Date.now();
  } catch (err) {
    if (seq !== kpiSeq) return
    kpi.state = 'error';
    flash('指标取数失败：' + msgOf(err), 'error');
  }
};

const loadShare = async () => {
  if (!bound.value) {
    share.state = 'empty';
    share.items = [];
    return
  }
  const seq = ++shareSeq;
  share.state = 'loading';
  share.error = '';
  try {
    const res = await callService('kaoshi_alloc_overview_type_share', {
      sessionId: String(sid.value),
      paperId: String(current.value.paper_id),
      metric: metric.value,
      userId: userId.value
    });
    if (seq !== shareSeq) return
    share.items = rowsOf(res);
    share.state = 'ready';
    if (tp.value && !share.items.some((item) => String(item.question_type) === String(tp.value))) {
      tp.value = '';
      syncQuery();
      flash('题型随换卷失效，已回退到全部题型', 'warn');
    }
    focusIdx.value = 0;
  } catch (err) {
    if (seq !== shareSeq) return
    share.state = 'error';
    share.error = msgOf(err);
  }
};

const loadParts = async () => {
  if (!bound.value) {
    parts.state = 'empty';
    parts.items = [];
    return
  }
  const seq = ++partSeq;
  parts.state = 'loading';
  parts.error = '';
  try {
    const res = await callService('kaoshi_alloc_overview_parts', {
      sessionId: String(sid.value),
      paperId: String(current.value.paper_id),
      metric: metric.value,
      tp: tp.value || '',
      partId: '',
      userId: userId.value
    });
    if (seq !== partSeq) return
    parts.items = rowsOf(res);
    parts.state = 'ready';
    if (page.value > pageCount.value) {
      page.value = 1;
      syncQuery();
    }
  } catch (err) {
    if (seq !== partSeq) return
    parts.state = 'error';
    parts.error = msgOf(err);
  }
};

const loadItems = async (row) => {
  const seq = ++partSeq;
  itemState.value = 'loading';
  itemError.value = '';
  items.value = [];
  try {
    const res = await callService('kaoshi_alloc_overview_parts', {
      sessionId: String(sid.value),
      paperId: String(current.value.paper_id),
      metric: metric.value,
      tp: '',
      partId: String(row.part_id),
      userId: userId.value
    });
    if (seq !== partSeq) return
    items.value = rowsOf(res).filter((item) => item.row_kind === 'item');
    itemState.value = 'ready';
  } catch (err) {
    if (seq !== partSeq) return
    itemState.value = 'error';
    itemError.value = msgOf(err);
  }
};

const reloadScoped = async () => {
  await Promise.all([loadKpi(), loadShare(), loadParts()]);
};

const reloadAll = async (manual) => {
  if (refreshing.value) return
  refreshing.value = true;
  try {
    await loadSessions(true);
    if (sessions.state === 'error') {
      flash('场次清单取数失败：' + (sessions.error || '服务异常'), 'error');
    } else if (bound.value) {
      await reloadScoped();
      if (manual) flash('已刷新 4 个区块', 'ok');
    } else {
      kpi.state = 'empty';
      share.state = 'empty';
      parts.state = 'empty';
      if (manual) flash('当前场次没有绑定试卷，指标与结构暂无数据', 'warn');
    }
  } finally {
    refreshing.value = false;
  }
};

const onSessionChange = async () => {
  metric.value = metric.value === 'ps' ? 'ps' : 'qc';
  tp.value = '';
  page.value = 1;
  openId.value = '';
  items.value = [];
  itemState.value = '';
  kpi.state = 'loading';
  share.state = 'loading';
  parts.state = 'loading';
  syncQuery();
  await reloadScoped();
};

const setMetric = async (next) => {
  if (paperOpen.value || metric.value === next) return
  metric.value = next;
  syncQuery();
  await Promise.all([loadKpi(), loadShare()]);
  if (rows.value.length) await loadParts();
};
const toggleMetric = () => setMetric(metric.value === 'qc' ? 'ps' : 'qc');

const pickType = (seg) => {
  if (!seg || !(Number(seg.val) > 0)) return
  tp.value = tp.value === seg.key ? '' : seg.key;
  page.value = 1;
  openId.value = '';
  syncQuery();
  loadParts();
};
const clearType = () => {
  tp.value = '';
  page.value = 1;
  syncQuery();
  loadParts();
};
const onRingKey = (event) => {
  if (!arcs.value.length) return
  const key = event.key;
  if (key === 'ArrowRight' || key === 'ArrowDown') {
    event.preventDefault();
    focusIdx.value = (focusIdx.value + 1) % arcs.value.length;
    hoverKey.value = arcs.value[focusIdx.value].key;
  } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
    event.preventDefault();
    focusIdx.value = (focusIdx.value - 1 + arcs.value.length) % arcs.value.length;
    hoverKey.value = arcs.value[focusIdx.value].key;
  } else if (key === 'Enter') {
    event.preventDefault();
    pickType(arcs.value[focusIdx.value]);
  } else if (key === 'Escape') {
    event.preventDefault();
    if (tp.value) clearType();
  }
};

const turnPage = (next) => {
  page.value = Math.max(1, Math.min(next, pageCount.value));
  if (tblRef.value) tblRef.value.scrollTop = 0;
  syncQuery();
};
const moveRow = (step) => {
  if (!pageRows.value.length) return
  const idx = openId.value ? pageRows.value.findIndex((row) => String(row.part_id) === openId.value) : -1;
  const next = Math.max(0, Math.min(pageRows.value.length - 1, (idx < 0 ? 0 : idx) + step));
  const row = pageRows.value[next];
  if (!row) return
  if (openId.value !== String(row.part_id)) toggleOpen(row);
};
const toggleOpen = (row) => {
  const key = String(row.part_id);
  if (openId.value === key) {
    openId.value = '';
    items.value = [];
    itemState.value = '';
  } else {
    openId.value = key;
    syncQuery();
    loadItems(row);
    return
  }
  syncQuery();
};

const registryHas = async (route) => {
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route } });
    const data = payloadOf(res) || {};
    return !!(data && (data.currentVersion || data.remoteUrl))
  } catch (err) {
    return false
  }
};
const viewDetail = async (row) => {
  const ok = await registryHas(DETAIL_ROUTE);
  if (!ok) {
    ElMessage.warning('答卷明细页还没上线，先在本题行内展开试题清单');
    if (openId.value !== String(row.part_id)) {
      openId.value = String(row.part_id);
      syncQuery();
      loadItems(row);
    }
    return
  }
  const qs = new URLSearchParams({
    partId: String(row.part_id),
    paperId: String(current.value.paper_id),
    sessionId: String(sid.value),
    mode: 'view'
  });
  window.location.assign('/app/' + appId + DETAIL_ROUTE + '?' + qs.toString());
};

const openPaper = () => {
  if (!current.value || !current.value.paper_id) return
  paperFormId.value = String(current.value.paper_id);
  paperTitle.value = '试卷 · ' + (current.value.paper_no || '') + (current.value.paper_title ? ' · ' + current.value.paper_title : '');
  paperOpen.value = true;
};

const toggleFull = async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
    return
  }
  const el = pageRef.value;
  if (el && el.requestFullscreen) {
    try {
      await el.requestFullscreen();
      return
    } catch (err) {
      /* 浏览器拒绝时退到页内专注 */
    }
  }
  focusMode.value = !focusMode.value;
};
const onFullChange = () => {
  focusMode.value = !!document.fullscreenElement;
};

onMounted(async () => {
  readQuery();
  await loadUser();
  await reloadAll(false);
  document.addEventListener('fullscreenchange', onFullChange);
  if (caliberOpen.value) caliberTab.value = 'qc';
  tickTimer = window.setInterval(() => { nowTick.value = Date.now(); }, 30000);
});

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFullChange);
  if (tickTimer) window.clearInterval(tickTimer);
  if (noticeTimer) window.clearTimeout(noticeTimer);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    ref_key: "pageRef",
    ref: pageRef,
    class: normalizeClass(["zsk-page", { 'is-focus': focusMode.value }]),
    "data-page-archetype": "A2"
  }, [
    createElementVNode("header", _hoisted_1, [
      createElementVNode("div", _hoisted_2, [
        _cache[17] || (_cache[17] = createElementVNode("h2", { class: "zsk-title" }, "资源使用概况", -1)),
        createElementVNode("p", _hoisted_3, [
          createElementVNode("span", null, toDisplayString(headSub.value), 1),
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "zsk-sub-dot" }, "·", -1)),
          _cache[16] || (_cache[16] = createElementVNode("span", null, "本人已通过报名的场次", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_4, [
        createVNode(_component_el_select, {
          modelValue: sid.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((sid).value = $event)),
          class: "zsk-select",
          size: "small",
          filterable: "",
          clearable: "",
          disabled: paperOpen.value || sessions.state === 'loading',
          placeholder: "选择要看的场次",
          onChange: onSessionChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(sessionOptions.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item.session_id,
                label: optionLabel(item),
                value: String(item.session_id)
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_5, toDisplayString(item.session_no), 1),
                  createElementVNode("span", _hoisted_6, toDisplayString(item.room_name || '未排考场'), 1)
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createElementVNode("span", {
          class: normalizeClass(["zsk-win", 'is-' + winTone.value]),
          title: winTitle.value
        }, toDisplayString(winText.value), 11, _hoisted_7)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("button", {
          class: "zsk-ico",
          type: "button",
          disabled: refreshing.value,
          title: "刷新四个区块",
          onClick: _cache[1] || (_cache[1] = $event => (reloadAll(true)))
        }, [
          _cache[18] || (_cache[18] = createElementVNode("svg", {
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            createElementVNode("path", {
              d: "M8 2.6a5.4 5.4 0 1 1-5.2 6.8",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round"
            }),
            createElementVNode("path", {
              d: "M2.4 2.2v3.6h3.6",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
          ], -1)),
          createElementVNode("span", null, toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_9),
        createElementVNode("button", {
          class: "zsk-ico",
          type: "button",
          title: "全屏专注",
          onClick: toggleFull
        }, [
          _cache[19] || (_cache[19] = createElementVNode("svg", {
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            createElementVNode("path", {
              d: "M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
          ], -1)),
          createElementVNode("span", null, toDisplayString(focusMode.value ? '退出' : '全屏'), 1)
        ])
      ])
    ]),
    (notice.value)
      ? (openBlock(), createElementBlock("p", {
          key: 0,
          class: normalizeClass(["zsk-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_10, [
      createElementVNode("section", {
        class: normalizeClass(["zsk-kpis", { 'is-loading': kpi.state === 'loading' }])
      }, [
        createElementVNode("div", {
          class: normalizeClass(["zsk-kpi is-qty", { 'is-picked': metric.value === 'qc', 'is-quiet': metric.value !== 'qc' }]),
          role: "button",
          tabindex: "0",
          title: "点此切换题量口径与分值口径",
          onClick: toggleMetric,
          onKeydown: withKeys(withModifiers(toggleMetric, ["prevent"]), ["enter"])
        }, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "zsk-kpi-edge" }, null, -1)),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("span", _hoisted_13, toDisplayString(metric.value === 'ps' ? '分值' : '题量'), 1),
            createElementVNode("span", _hoisted_14, toDisplayString(metric.value === 'qc' ? '按题量' : '按分值'), 1)
          ]),
          createElementVNode("strong", _hoisted_15, [
            (kpi.state === 'ready')
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createTextVNode(toDisplayString(metricValue.value), 1)
                ], 64))
              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode("—")
                ], 64)),
            createElementVNode("em", null, toDisplayString(metricUnit.value), 1)
          ]),
          createElementVNode("span", _hoisted_16, toDisplayString(qtyHint.value), 1)
        ], 42, _hoisted_11),
        _cache[21] || (_cache[21] = createStaticVNode("<div class=\"zsk-kpi is-answered\" data-v-716b6173><span class=\"zsk-kpi-edge\" data-v-716b6173></span><div class=\"zsk-kpi-head\" data-v-716b6173><span class=\"zsk-kpi-label\" data-v-716b6173>已答</span><span class=\"zsk-kpi-badge is-mute\" data-v-716b6173>口径待上线</span></div><strong class=\"zsk-kpi-num is-none\" data-v-716b6173>—<em data-v-716b6173>题</em></strong><span class=\"zsk-kpi-hint\" data-v-716b6173>答卷模型未上线<span class=\"zsk-tip\" data-v-716b6173>M13 lc_dajuan_safe_exam 未建，已答题数无源</span></span></div><div class=\"zsk-kpi is-rate\" data-v-716b6173><span class=\"zsk-kpi-edge\" data-v-716b6173></span><div class=\"zsk-kpi-head\" data-v-716b6173><span class=\"zsk-kpi-label\" data-v-716b6173>正确率</span><span class=\"zsk-kpi-badge is-mute\" data-v-716b6173>无源</span></div><strong class=\"zsk-kpi-num is-none\" data-v-716b6173>—<em data-v-716b6173>%</em></strong><span class=\"zsk-kpi-hint\" data-v-716b6173>判分结果未上线<span class=\"zsk-tip\" data-v-716b6173>M14 答卷明细 / M16 成绩模型未建，「正确率 &lt;60% 标黄」规则挂起，不放假色</span></span></div><div class=\"zsk-kpi is-score is-off\" title=\"成绩模型未上线，得分暂不可看\" data-v-716b6173><span class=\"zsk-kpi-edge\" data-v-716b6173></span><div class=\"zsk-kpi-head\" data-v-716b6173><span class=\"zsk-kpi-label\" data-v-716b6173>得分</span><span class=\"zsk-kpi-badge is-mute\" data-v-716b6173>待上线</span></div><strong class=\"zsk-kpi-num is-none\" data-v-716b6173>—<em data-v-716b6173>分</em></strong><span class=\"zsk-kpi-hint\" data-v-716b6173>成绩模型未上线<span class=\"zsk-tip\" data-v-716b6173>M16 lc_kaoshi_chengji_safe_exam 未建，得分列固定「—」</span></span></div>", 3))
      ], 2),
      createElementVNode("section", _hoisted_17, [
        (current.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createElementVNode("span", _hoisted_18, [
                _cache[22] || (_cache[22] = createElementVNode("i", null, "试卷", -1)),
                createTextVNode(toDisplayString(current.value.paper_no || '未绑卷'), 1),
                (current.value.paper_title)
                  ? (openBlock(), createElementBlock("b", {
                      key: 0,
                      class: "zsk-meta-name",
                      title: current.value.paper_title
                    }, toDisplayString(current.value.paper_title), 9, _hoisted_19))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("span", _hoisted_20, [
                _cache[23] || (_cache[23] = createElementVNode("i", null, "总分", -1)),
                createTextVNode(toDisplayString(numText(current.value.total_score)), 1)
              ]),
              createElementVNode("span", _hoisted_21, [
                _cache[24] || (_cache[24] = createElementVNode("i", null, "及格线", -1)),
                createTextVNode(toDisplayString(numText(current.value.pass_score)), 1)
              ]),
              createElementVNode("span", _hoisted_22, [
                _cache[25] || (_cache[25] = createElementVNode("i", null, "时长", -1)),
                createTextVNode(toDisplayString(current.value.duration_min ? current.value.duration_min + ' 分钟' : '—'), 1)
              ]),
              createElementVNode("span", _hoisted_23, [
                _cache[26] || (_cache[26] = createElementVNode("i", null, "大题", -1)),
                createTextVNode(toDisplayString(kpi.part_cnt) + " 个", 1)
              ]),
              createElementVNode("span", _hoisted_24, [
                _cache[27] || (_cache[27] = createElementVNode("i", null, "已入库试题", -1)),
                createTextVNode(toDisplayString(kpi.item_cnt) + " 条", 1)
              ])
            ], 64))
          : (openBlock(), createElementBlock("span", _hoisted_25, "还没有选中场次"))
      ]),
      createElementVNode("section", _hoisted_26, [
        createElementVNode("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            _cache[28] || (_cache[28] = createElementVNode("h3", { class: "zsk-card-title" }, "题型占比", -1)),
            createElementVNode("div", _hoisted_29, [
              createElementVNode("button", {
                type: "button",
                class: normalizeClass({ 'is-on': metric.value === 'qc' }),
                disabled: paperOpen.value,
                onClick: _cache[2] || (_cache[2] = $event => (setMetric('qc')))
              }, "按题量", 10, _hoisted_30),
              createElementVNode("button", {
                type: "button",
                class: normalizeClass({ 'is-on': metric.value === 'ps' }),
                disabled: paperOpen.value,
                onClick: _cache[3] || (_cache[3] = $event => (setMetric('ps')))
              }, "按分值", 10, _hoisted_31)
            ])
          ]),
          (share.state === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_32, [...(_cache[29] || (_cache[29] = [
                createElementVNode("span", { class: "zsk-sk-circle" }, null, -1),
                createElementVNode("span", { class: "zsk-sk-line" }, null, -1),
                createElementVNode("span", { class: "zsk-sk-line is-short" }, null, -1)
              ]))]))
            : (share.state === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_33, [
                  createElementVNode("p", null, toDisplayString(share.error || '题型结构取数失败'), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "zsk-retry",
                    onClick: _cache[4] || (_cache[4] = $event => (loadShare()))
                  }, "重试")
                ]))
              : (!share.items.length)
                ? (openBlock(), createElementBlock("div", _hoisted_34, [
                    _cache[30] || (_cache[30] = createElementVNode("span", {
                      class: "zsk-empty-ico",
                      "aria-hidden": "true"
                    }, "◎", -1)),
                    createElementVNode("p", _hoisted_35, toDisplayString(emptyText.value), 1),
                    createElementVNode("p", _hoisted_36, toDisplayString(emptySub.value), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "zsk-retry",
                      onClick: _cache[5] || (_cache[5] = $event => (loadShare()))
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_37, [
                    createElementVNode("div", _hoisted_38, [
                      (openBlock(), createElementBlock("svg", {
                        class: "zsk-ring",
                        viewBox: "0 0 200 200",
                        role: "img",
                        "aria-label": "题型占比环图，可用左右方向键切换题型，回车过滤",
                        "aria-describedby": 'zsk-ring-desc',
                        tabindex: "0",
                        onKeydown: onRingKey
                      }, [
                        _cache[31] || (_cache[31] = createElementVNode("circle", {
                          cx: "100",
                          cy: "100",
                          r: "80",
                          fill: "none",
                          stroke: "#EEF2F8",
                          "stroke-width": "24"
                        }, null, -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(arcs.value, (seg, idx) => {
                          return (openBlock(), createElementBlock("circle", {
                            key: seg.key,
                            class: normalizeClass(["zsk-arc", { 'is-sel': tp.value === seg.key, 'is-dim': tp.value && tp.value !== seg.key, 'is-focus': focusIdx.value === idx }]),
                            stroke: seg.color,
                            "stroke-width": tp.value === seg.key ? 28 : 24,
                            "stroke-dasharray": seg.dash,
                            "stroke-dashoffset": seg.offset,
                            cx: "100",
                            cy: "100",
                            r: "80",
                            fill: "none",
                            transform: "rotate(-90 100 100)",
                            onClick: $event => (pickType(seg)),
                            onMouseenter: $event => (hoverKey.value = seg.key),
                            onMouseleave: _cache[6] || (_cache[6] = $event => (hoverKey.value = ''))
                          }, null, 42, _hoisted_39))
                        }), 128))
                      ], 32)),
                      createElementVNode("div", _hoisted_40, [
                        createElementVNode("strong", null, toDisplayString(metricValue.value), 1),
                        createElementVNode("span", null, toDisplayString(metric.value === 'qc' ? '题 · 题量口径' : '分 · 分值口径'), 1)
                      ]),
                      (hoverSeg.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_41, [
                            createElementVNode("b", null, toDisplayString(hoverSeg.value.name), 1),
                            createElementVNode("span", null, toDisplayString(hoverSeg.value.val) + toDisplayString(metric.value === 'qc' ? ' 题' : ' 分') + " · " + toDisplayString(pct(hoverSeg.value.ratio)), 1)
                          ]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("ul", _hoisted_42, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(arcs.value, (seg, idx) => {
                        return (openBlock(), createElementBlock("li", {
                          key: 'lg-' + seg.key,
                          class: normalizeClass(["zsk-legend-row", { 'is-sel': tp.value === seg.key, 'is-off': seg.ratio <= 0, 'is-weak': seg.ratio > 0 && seg.ratio < 0.1 }]),
                          tabindex: 0,
                          role: "button",
                          onClick: $event => (pickType(seg)),
                          onKeydown: withKeys(withModifiers($event => (pickType(seg)), ["prevent"]), ["enter"])
                        }, [
                          createElementVNode("i", {
                            class: "zsk-dot",
                            style: normalizeStyle({ background: seg.color })
                          }, null, 4),
                          createElementVNode("span", _hoisted_44, toDisplayString(seg.name), 1),
                          createElementVNode("span", _hoisted_45, toDisplayString(seg.val) + toDisplayString(metric.value === 'qc' ? ' 题' : ' 分'), 1),
                          createElementVNode("span", _hoisted_46, toDisplayString(pct(seg.ratio)), 1)
                        ], 42, _hoisted_43))
                      }), 128)),
                      createElementVNode("li", _hoisted_47, [
                        _cache[32] || (_cache[32] = createElementVNode("span", null, "合计", -1)),
                        createElementVNode("span", null, toDisplayString(metricValue.value) + toDisplayString(metric.value === 'qc' ? ' 题' : ' 分'), 1)
                      ]),
                      (weakHint.value)
                        ? (openBlock(), createElementBlock("li", _hoisted_48, toDisplayString(weakHint.value), 1))
                        : createCommentVNode("", true)
                    ])
                  ])),
          _cache[33] || (_cache[33] = createElementVNode("p", {
            id: "zsk-ring-desc",
            class: "zsk-sr-only"
          }, "点扇形或图例按题型过滤下方大题明细，再点同一项取消过滤", -1))
        ]),
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            _cache[35] || (_cache[35] = createElementVNode("h3", { class: "zsk-card-title" }, "大题明细", -1)),
            createElementVNode("span", _hoisted_51, [
              createTextVNode("共 " + toDisplayString(partsTotal.value) + " 个大题", 1),
              (tp.value)
                ? (openBlock(), createElementBlock("span", _hoisted_52, " · 过滤后 " + toDisplayString(rows.value.length) + " 条", 1))
                : createCommentVNode("", true)
            ]),
            (tp.value)
              ? (openBlock(), createElementBlock("span", _hoisted_53, [
                  createTextVNode(" 题型：" + toDisplayString(tpName.value) + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "zsk-chip-x",
                    title: "取消题型过滤",
                    onClick: clearType
                  }, "×")
                ]))
              : createCommentVNode("", true),
            createVNode(_component_el_button, {
              class: "zsk-paper",
              size: "small",
              disabled: !current.value || !current.value.paper_id,
              onClick: openPaper
            }, {
              default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                createTextVNode("看试卷", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ]),
          createElementVNode("div", {
            ref_key: "tblRef",
            ref: tblRef,
            class: "zsk-tbl-wrap"
          }, [
            createElementVNode("table", _hoisted_54, [
              _cache[44] || (_cache[44] = createElementVNode("colgroup", null, [
                createElementVNode("col", { class: "is-col-part" }),
                createElementVNode("col", { class: "is-col-type" }),
                createElementVNode("col", { class: "is-col-num" }),
                createElementVNode("col", { class: "is-col-num" }),
                createElementVNode("col", { class: "is-col-mode" }),
                createElementVNode("col", { class: "is-col-num" }),
                createElementVNode("col", { class: "is-col-compact" }),
                createElementVNode("col", { class: "is-col-num" }),
                createElementVNode("col", { class: "is-col-act" })
              ], -1)),
              createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  _cache[36] || (_cache[36] = createElementVNode("th", { class: "is-left" }, "大题", -1)),
                  _cache[37] || (_cache[37] = createElementVNode("th", { class: "is-left" }, "题型", -1)),
                  createElementVNode("th", {
                    class: normalizeClass({ 'is-hot': metric.value === 'qc' })
                  }, "题量", 2),
                  createElementVNode("th", {
                    class: normalizeClass({ 'is-hot': metric.value === 'ps' })
                  }, "分值", 2),
                  _cache[38] || (_cache[38] = createElementVNode("th", { class: "is-left" }, "判分方式", -1)),
                  _cache[39] || (_cache[39] = createElementVNode("th", null, "已入库", -1)),
                  _cache[40] || (_cache[40] = createElementVNode("th", null, "已答", -1)),
                  _cache[41] || (_cache[41] = createElementVNode("th", null, "正确率", -1)),
                  _cache[42] || (_cache[42] = createElementVNode("th", null, "动作", -1))
                ])
              ]),
              (parts.state === 'ready' && pageRows.value.length)
                ? (openBlock(), createElementBlock("tbody", _hoisted_55, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                      return (openBlock(), createElementBlock(Fragment, {
                        key: 'r-' + row.part_id
                      }, [
                        createElementVNode("tr", {
                          class: normalizeClass(["zsk-row", { 'is-open': openId.value === String(row.part_id), 'is-weakest': weakestId.value === String(row.part_id) }]),
                          tabindex: 0,
                          onKeydown: [
                            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (moveRow(1)), ["prevent"]), ["down"])),
                            _cache[8] || (_cache[8] = withKeys(withModifiers($event => (moveRow(-1)), ["prevent"]), ["up"])),
                            withKeys(withModifiers($event => (toggleOpen(row)), ["prevent"]), ["enter"])
                          ]
                        }, [
                          createElementVNode("td", _hoisted_57, [
                            createElementVNode("div", _hoisted_58, [
                              createElementVNode("span", _hoisted_59, toDisplayString(row.part_no), 1),
                              createElementVNode("span", {
                                class: "zsk-parttitle",
                                title: row.part_title
                              }, toDisplayString(row.part_title), 9, _hoisted_60)
                            ])
                          ]),
                          createElementVNode("td", _hoisted_61, [
                            createElementVNode("span", _hoisted_62, toDisplayString(row.type_name), 1)
                          ]),
                          createElementVNode("td", {
                            class: normalizeClass({ 'is-hot': metric.value === 'qc' })
                          }, toDisplayString(row.question_count), 3),
                          createElementVNode("td", {
                            class: normalizeClass({ 'is-hot': metric.value === 'ps' })
                          }, toDisplayString(numText(row.part_score)), 3),
                          createElementVNode("td", {
                            class: "is-left zsk-cell-mode",
                            title: row.score_mode || ''
                          }, toDisplayString(row.score_mode || '—'), 9, _hoisted_63),
                          createElementVNode("td", null, toDisplayString(row.item_cnt), 1),
                          createElementVNode("td", _hoisted_64, toDisplayString(hasAnswer.value ? row.answered_cnt : '—'), 1),
                          createElementVNode("td", _hoisted_65, toDisplayString(hasAnswer.value ? rateText(row.correct_rate) : '—'), 1),
                          createElementVNode("td", _hoisted_66, [
                            createElementVNode("button", {
                              type: "button",
                              class: "zsk-act",
                              onClick: withModifiers($event => (viewDetail(row)), ["stop"])
                            }, "看明细", 8, _hoisted_67),
                            createElementVNode("button", {
                              type: "button",
                              class: "zsk-act is-plain",
                              onClick: withModifiers($event => (toggleOpen(row)), ["stop"])
                            }, toDisplayString(openId.value === String(row.part_id) ? '收起' : '展开试题'), 9, _hoisted_68)
                          ])
                        ], 42, _hoisted_56),
                        (openId.value === String(row.part_id))
                          ? (openBlock(), createElementBlock("tr", _hoisted_69, [
                              createElementVNode("td", _hoisted_70, [
                                createElementVNode("div", _hoisted_71, [
                                  createElementVNode("div", _hoisted_72, [
                                    createElementVNode("span", null, "第 " + toDisplayString(row.part_no) + " 大题试题清单", 1),
                                    createElementVNode("span", _hoisted_73, toDisplayString(row.item_cnt) + " 条已入库 / 声明题量 " + toDisplayString(row.question_count) + " 题", 1),
                                    createElementVNode("button", {
                                      type: "button",
                                      class: "zsk-act is-plain",
                                      onClick: $event => (toggleOpen(row))
                                    }, "收起", 8, _hoisted_74)
                                  ]),
                                  (itemState.value === 'loading')
                                    ? (openBlock(), createElementBlock("p", _hoisted_75, "试题清单加载中…"))
                                    : (itemState.value === 'error')
                                      ? (openBlock(), createElementBlock("p", _hoisted_76, [
                                          createTextVNode(toDisplayString(itemError.value) + " ", 1),
                                          createElementVNode("button", {
                                            type: "button",
                                            class: "zsk-retry",
                                            onClick: $event => (loadItems(row))
                                          }, "重试", 8, _hoisted_77)
                                        ]))
                                      : (!items.value.length)
                                        ? (openBlock(), createElementBlock("p", _hoisted_78, "该大题下还没有入库试题条目"))
                                        : (openBlock(), createElementBlock("table", _hoisted_79, [
                                            _cache[43] || (_cache[43] = createElementVNode("thead", null, [
                                              createElementVNode("tr", null, [
                                                createElementVNode("th", null, "序号"),
                                                createElementVNode("th", { class: "is-left" }, "试题条目"),
                                                createElementVNode("th", null, "分值"),
                                                createElementVNode("th", null, "必答"),
                                                createElementVNode("th", null, "引用状态")
                                              ])
                                            ], -1)),
                                            createElementVNode("tbody", null, [
                                              (openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (it) => {
                                                return (openBlock(), createElementBlock("tr", {
                                                  key: 'it-' + (it.item_id || it.order_no),
                                                  class: normalizeClass({ 'is-miss': it.item_state === 'missing' || it.item_state === 'unlinked' })
                                                }, [
                                                  createElementVNode("td", null, toDisplayString(it.order_no), 1),
                                                  createElementVNode("td", {
                                                    class: "is-left",
                                                    title: it.item_title
                                                  }, toDisplayString(it.item_title || '试题条目缺失'), 9, _hoisted_80),
                                                  createElementVNode("td", null, toDisplayString(numText(it.item_score)), 1),
                                                  createElementVNode("td", null, toDisplayString(Number(it.required_flag) === 1 ? '必答' : '选答'), 1),
                                                  createElementVNode("td", null, [
                                                    createElementVNode("span", {
                                                      class: normalizeClass(["zsk-ref", 'is-' + (it.item_state || 'ok')])
                                                    }, toDisplayString(refText(it.item_state)), 3)
                                                  ])
                                                ], 2))
                                              }), 128))
                                            ])
                                          ]))
                                ])
                              ])
                            ]))
                          : createCommentVNode("", true)
                      ], 64))
                    }), 128))
                  ]))
                : createCommentVNode("", true)
            ]),
            (parts.state === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_81, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                    return createElementVNode("span", {
                      key: 'sk-' + n,
                      class: "zsk-sk-row"
                    })
                  }), 64))
                ]))
              : (parts.state === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_82, [
                    createElementVNode("p", null, toDisplayString(parts.error || '大题明细取数失败'), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "zsk-retry",
                      onClick: _cache[9] || (_cache[9] = $event => (loadParts()))
                    }, "重试")
                  ]))
                : (!rows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_83, [
                      _cache[45] || (_cache[45] = createElementVNode("span", {
                        class: "zsk-empty-ico",
                        "aria-hidden": "true"
                      }, "▤", -1)),
                      createElementVNode("p", _hoisted_84, toDisplayString(tp.value ? '这个题型下没有大题' : emptyText.value), 1),
                      createElementVNode("p", _hoisted_85, toDisplayString(tp.value ? '取消题型过滤看全部大题' : emptySub.value), 1),
                      (tp.value)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            type: "button",
                            class: "zsk-retry",
                            onClick: clearType
                          }, "取消过滤"))
                        : (openBlock(), createElementBlock("button", {
                            key: 1,
                            type: "button",
                            class: "zsk-retry",
                            onClick: _cache[10] || (_cache[10] = $event => (loadParts()))
                          }, "刷新"))
                    ]))
                  : createCommentVNode("", true)
          ], 512),
          createElementVNode("div", _hoisted_86, [
            createElementVNode("span", _hoisted_87, "共 " + toDisplayString(partsTotal.value) + " 个大题 / 过滤后 " + toDisplayString(rows.value.length) + " 条", 1),
            createVNode(_component_el_pagination, {
              class: "zsk-pagination",
              small: "",
              background: "",
              "current-page": page.value,
              "page-size": PER_PAGE,
              total: rows.value.length,
              layout: rows.value.length > PER_PAGE ? 'total, prev, pager, next' : 'total',
              onCurrentChange: turnPage
            }, null, 8, ["current-page", "total", "layout"])
          ])
        ])
      ]),
      createElementVNode("footer", _hoisted_88, [
        _cache[63] || (_cache[63] = createElementVNode("span", {
          class: "zsk-foot-ico",
          "aria-hidden": "true"
        }, "i", -1)),
        createElementVNode("span", _hoisted_89, " 题量＝该卷 M07.question_count 合计 " + toDisplayString(kpi.qc_cnt || 0) + " / 已入库试题 M08 " + toDisplayString(kpi.item_cnt || 0) + " 条 / 答卷·成绩模型未上线，已答、正确率、得分固定「—」 ", 1),
        createElementVNode("span", _hoisted_90, "数据时间 " + toDisplayString(loadedText.value || '—'), 1),
        createElementVNode("button", {
          type: "button",
          class: "zsk-foot-more",
          onClick: _cache[11] || (_cache[11] = $event => (caliberOpen.value = !caliberOpen.value))
        }, toDisplayString(caliberOpen.value ? '收起口径' : '查看口径'), 1),
        (caliberOpen.value)
          ? (openBlock(), createElementBlock("div", _hoisted_91, [
              createVNode(_component_el_tabs, {
                modelValue: caliberTab.value,
                "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((caliberTab).value = $event)),
                class: "zsk-caliber-tabs"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_tab_pane, {
                    label: "题量口径",
                    name: "qc"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("p", null, [
                        createTextVNode("题量＝该卷 " + toDisplayString(kpi.part_cnt) + " 个大题的 ", 1),
                        _cache[46] || (_cache[46] = createElementVNode("b", null, "M07.question_count", -1)),
                        _cache[47] || (_cache[47] = createTextVNode(" 合计 ", -1)),
                        createElementVNode("b", null, toDisplayString(kpi.qc_cnt), 1),
                        _cache[48] || (_cache[48] = createTextVNode(" 题；环图占比同口径，扇形合计与 KPI 天然相等。", -1))
                      ]),
                      createElementVNode("p", null, "不拿 M08 已入库条数（" + toDisplayString(kpi.item_cnt) + " 条）反推题量，也不拿题量乘分值当总分。", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_tab_pane, {
                    label: "分值口径",
                    name: "ps"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("p", null, [
                        _cache[49] || (_cache[49] = createTextVNode("大题分值＝", -1)),
                        _cache[50] || (_cache[50] = createElementVNode("b", null, "M07.part_score", -1)),
                        _cache[51] || (_cache[51] = createTextVNode(" 合计 ", -1)),
                        createElementVNode("b", null, toDisplayString(kpi.ps_cnt), 1),
                        _cache[52] || (_cache[52] = createTextVNode(" 分，试卷声明总分 ", -1)),
                        createElementVNode("b", null, toDisplayString(numText(kpi.total_score)), 1),
                        _cache[53] || (_cache[53] = createTextVNode(" 分，二者不互推。", -1))
                      ]),
                      createElementVNode("p", null, [
                        _cache[54] || (_cache[54] = createTextVNode("试题 ", -1)),
                        _cache[55] || (_cache[55] = createElementVNode("b", null, "M08.item_score", -1)),
                        createTextVNode(" 合计 " + toDisplayString(numText(kpi.item_score_sum)) + " 分，同样不反推大题分值。", 1)
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_tab_pane, {
                    label: "试题条目",
                    name: "item"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("p", null, [
                        _cache[56] || (_cache[56] = createTextVNode("已入库试题＝", -1)),
                        _cache[57] || (_cache[57] = createElementVNode("b", null, "M08 lc_dati_shiti_safe_exam", -1)),
                        _cache[58] || (_cache[58] = createTextVNode(" 经关系行 ", -1)),
                        _cache[59] || (_cache[59] = createElementVNode("code", null, "items", -1)),
                        createTextVNode(" 挂在 " + toDisplayString(kpi.part_cnt) + " 个大题下，共 ", 1),
                        createElementVNode("b", null, toDisplayString(kpi.item_cnt), 1),
                        _cache[60] || (_cache[60] = createTextVNode(" 条。", -1))
                      ]),
                      _cache[61] || (_cache[61] = createElementVNode("p", null, "引用状态显示 M08.shiti_id 是否挂了题库条目；未挂的标「未关联题库」，条目缺失的标「试题条目缺失」，均按灰态计数、不参与推算。", -1))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              _cache[62] || (_cache[62] = createElementVNode("div", { class: "zsk-caliber-miss" }, " 缺表降级：M13 lc_dajuan_safe_exam / M14 lc_dajuan_mingxi_safe_exam / M16 lc_kaoshi_chengji_safe_exam / lc_shijuan_safe_exam_alloc 四表实测「模型不存在」，本页不建表、不造数。 ", -1))
            ]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: paperOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((paperOpen).value = $event)),
      title: paperTitle.value,
      width: "80%",
      class: "zsk-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          (paperOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: PAPER_FORM_PATH,
                mode: "view",
                id: paperFormId.value,
                onSuccess: _cache[13] || (_cache[13] = $event => (paperOpen.value = false))
              }, null, 8, ["id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-716b6173"]]);

export { Page, Page as default };
