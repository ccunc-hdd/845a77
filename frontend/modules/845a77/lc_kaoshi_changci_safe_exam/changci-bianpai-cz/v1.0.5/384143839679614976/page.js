const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, createCommentVNode, createTextVNode, withKeys, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "cz-top" };
const _hoisted_2 = { class: "cz-id" };
const _hoisted_3 = { class: "cz-sub" };
const _hoisted_4 = { class: "cz-pick" };
const _hoisted_5 = { class: "cz-opt-main" };
const _hoisted_6 = { class: "cz-opt-side" };
const _hoisted_7 = ["title"];
const _hoisted_8 = { class: "cz-ops" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = ["disabled"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "cz-tools" };
const _hoisted_14 = ["disabled", "title"];
const _hoisted_15 = ["disabled", "title"];
const _hoisted_16 = { class: "cz-gate-reason" };
const _hoisted_17 = { class: "cz-bar-side" };
const _hoisted_18 = { class: "cz-kpi is-sess" };
const _hoisted_19 = { class: "cz-kpi-num" };
const _hoisted_20 = { class: "cz-kpi-foot" };
const _hoisted_21 = ["onKeydown"];
const _hoisted_22 = { class: "cz-kpi-head" };
const _hoisted_23 = { class: "cz-kpi-badge" };
const _hoisted_24 = { class: "cz-kpi-foot" };
const _hoisted_25 = { class: "cz-kpi is-spare" };
const _hoisted_26 = { class: "cz-kpi-foot" };
const _hoisted_27 = { class: "cz-kpi is-inv" };
const _hoisted_28 = { class: "cz-gantt" };
const _hoisted_29 = { class: "cz-gantt-head" };
const _hoisted_30 = { class: "cz-days" };
const _hoisted_31 = { class: "cz-day-md" };
const _hoisted_32 = { class: "cz-day-wk" };
const _hoisted_33 = ["title"];
const _hoisted_34 = { class: "cz-axis-name" };
const _hoisted_35 = { class: "cz-axis-meta" };
const _hoisted_36 = ["onMousedown"];
const _hoisted_37 = ["data-sid", "title", "onMousedown", "onClick", "onKeydown"];
const _hoisted_38 = { class: "cz-bar-no" };
const _hoisted_39 = {
  key: 0,
  class: "cz-bar-flag"
};
const _hoisted_40 = {
  key: 1,
  class: "cz-skeleton"
};
const _hoisted_41 = {
  key: 2,
  class: "cz-row-state is-error"
};
const _hoisted_42 = {
  key: 0,
  class: "cz-empty"
};
const _hoisted_43 = { class: "cz-empty-main" };
const _hoisted_44 = { class: "cz-empty-sub" };
const _hoisted_45 = { class: "cz-ghost-text" };
const _hoisted_46 = { class: "cz-conf" };
const _hoisted_47 = { class: "cz-conf-head" };
const _hoisted_48 = { class: "cz-conf-meta" };
const _hoisted_49 = ["disabled"];
const _hoisted_50 = { class: "cz-conf-body" };
const _hoisted_51 = {
  key: 0,
  class: "cz-tbl"
};
const _hoisted_52 = { class: "is-room" };
const _hoisted_53 = { class: "cz-no" };
const _hoisted_54 = { class: "cz-plan" };
const _hoisted_55 = { class: "cz-time" };
const _hoisted_56 = { class: "cz-no" };
const _hoisted_57 = { class: "cz-plan" };
const _hoisted_58 = { class: "cz-time" };
const _hoisted_59 = { class: "is-num" };
const _hoisted_60 = { class: "is-num" };
const _hoisted_61 = { class: "is-act" };
const _hoisted_62 = ["onClick"];
const _hoisted_63 = {
  key: 1,
  class: "cz-conf-skeleton"
};
const _hoisted_64 = {
  key: 2,
  class: "cz-row-state is-error"
};
const _hoisted_65 = {
  key: 3,
  class: "cz-conf-empty"
};
const _hoisted_66 = { class: "cz-pager" };
const _hoisted_67 = { class: "cz-foot" };
const _hoisted_68 = { class: "cz-foot-main" };
const _hoisted_69 = { class: "cz-form" };
const _hoisted_70 = { class: "cz-field" };
const _hoisted_71 = { class: "cz-field" };
const _hoisted_72 = { class: "cz-field" };
const _hoisted_73 = { class: "cz-field" };
const _hoisted_74 = { class: "cz-field" };
const _hoisted_75 = { class: "cz-field" };
const _hoisted_76 = { class: "cz-form-tip" };
const _hoisted_77 = { class: "cz-form" };
const _hoisted_78 = { class: "cz-form-head" };
const _hoisted_79 = { class: "cz-no" };
const _hoisted_80 = { class: "cz-plan" };
const _hoisted_81 = { class: "cz-alloc" };
const _hoisted_82 = { class: "cz-field" };
const _hoisted_83 = { class: "cz-field" };
const _hoisted_84 = { class: "cz-field" };
const _hoisted_85 = { class: "cz-field" };
const _hoisted_86 = { class: "cz-field" };
const _hoisted_87 = { class: "cz-caliber" };
const PAGE_ID = 'changci-bianpai-cz';
const BASE_MODEL = 'lc_kaoshi_changci_safe_exam';
const PLAN_MODEL = 'lc_kaoshi_jihua_safe_exam';
const PUBLISH_ROUTE = '/dynamic/lc_kaoshi_jihua_safe_exam/jihua-fabu';
const PER_PAGE = 8;
const DAY_MS = 86400000;
const SLOT_MIN = 30;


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

const pageRef = ref(null);
const boardRef = ref(null);

const plans = reactive({ state: 'loading', items: [], error: '' });
const sess = reactive({ state: 'loading', items: [], error: '' });
const axis = reactive({ state: 'loading', items: [], error: '' });
const conflicts = reactive({ state: 'loading', items: [], error: '' });
const kpi = reactive({
  session_cnt: 0, room_cnt: 0, plan_cnt: 0, cap_sum: 0, alloc_sum: 0,
  spare: 0, short_cnt: 0, no_inv_cnt: 0, start_min: '', end_max: '', snapshot_time: ''
});

const scope = ref('all');
const w0 = ref('');
const page = ref(1);
const hl = ref('');
const focusMode = ref(false);
const refreshing = ref(false);
const gateBusy = ref(false);
const gatePass = ref(false);
const saving = ref(false);
const caliberOpen = ref(false);
const notice = ref('');
const noticeTone = ref('info');
const userName = ref('');
const deptName = ref('');
const userId = ref('');

const invigilators = ref([]);
const createOpen = ref(false);
const reschedOpen = ref(false);
const formOpen = ref(false);
const formId = ref('');
const formTitle = ref('');

const createForm = reactive({ title: '', roomName: '', startAt: '', endAt: '', capacity: 30, invigilator: '', sessionNo: '' });
const reschedForm = reactive({
  id: '', sessionNo: '', planNo: '', allocCount: 0, roomName: '',
  startAt: '', endAt: '', capacity: 0, invigilator: ''
});

const dragMode = ref('');
const dragRowIdx = ref(-1);
const dragBar = ref(null);
const ghost = reactive({ left: 0, top: 0, width: 0, height: 0, room: '', start: '', end: '' });
let dragStart = { x: 0, rowRects: [] };
let moveOffset = 0;
let dragX = 0;
let sessSeq = 0;
let confSeq = 0;
let kpiSeq = 0;
let axisSeq = 0;
let planSeq = 0;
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
const pad2 = (n) => String(n).padStart(2, '0');

const parseTs = (value) => {
  const text = String(value || '').replace(' ', 'T');
  if (!text) return null
  const d = new Date(text.length <= 10 ? text + 'T00:00:00' : text);
  return Number.isNaN(d.getTime()) ? null : d
};
const fmtDay = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const fmtMD = (value) => {
  const d = parseTs(value);
  return d ? pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) : '—'
};
const fmtFull = (value) => {
  const d = parseTs(value);
  return d ? fmtDay(d) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) : '—'
};
const todayStr = () => fmtDay(new Date());
const flash = (text, tone) => {
  notice.value = text;
  noticeTone.value = tone || 'info';
  if (noticeTimer) window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => { notice.value = ''; }, 3600);
};
const userLabel = (u) => (u.dept_name ? u.user_name + ' · ' + u.dept_name : u.user_name);

const planOptions = computed(() => plans.items);
const planLabel = (item) => item.plan_no + ' · ' + item.plan_title + ' · ' + item.session_cnt + ' 场';
const activePlan = computed(() => plans.items.find((p) => String(p.plan_id) === String(scope.value)) || null);

const shiftWindow = (dir) => {
  if (scope.value !== 'all') return
  const base = parseTs(w0.value + ' 00:00:00') || new Date();
  w0.value = fmtDay(new Date(base.getTime() + dir * 14 * DAY_MS));
  page.value = 1;
  hl.value = '';
  syncQuery();
  reloadAll(false);
};
const resetWindow = () => {
  if (scope.value !== 'all') {
    if (activePlan.value) w0.value = String(activePlan.value.start_min || '').slice(0, 10) || todayStr();
  } else {
    w0.value = fmtDay(new Date(Date.now() - 13 * DAY_MS));
  }
  page.value = 1;
  hl.value = '';
  syncQuery();
  reloadAll(false);
};

const windowDays = computed(() => {
  if (scope.value === 'all') return 14
  const plan = activePlan.value;
  if (!plan) return 14
  const from = String(plan.start_min || '').slice(0, 10);
  const to = String(plan.end_max || '').slice(0, 10);
  const a = parseTs(from + ' 00:00:00');
  const b = parseTs(to + ' 00:00:00');
  if (!a || !b) return 14
  const days = Math.round((b.getTime() - a.getTime()) / DAY_MS) + 1;
  return Math.max(1, Math.min(31, days))
});
const windowStart = computed(() => parseTs((w0.value || todayStr()) + ' 00:00:00') || new Date());
const windowEnd = computed(() => new Date(windowStart.value.getTime() + windowDays.value * DAY_MS));
const windowFrom = computed(() => fmtDay(windowStart.value) + ' 00:00');
const windowTo = computed(() => fmtDay(new Date(windowEnd.value.getTime() - 1)) + ' 24:00');
const wsParam = computed(() => fmtDay(windowStart.value) + ' 00:00:00');
const weParam = computed(() => fmtDay(new Date(windowEnd.value.getTime() - 1)) + ' 23:59:59');

const dayCols = computed(() => {
  const out = [];
  const today = fmtDay(new Date());
  for (let i = 0; i < windowDays.value; i += 1) {
    const d = new Date(windowStart.value.getTime() + i * DAY_MS);
    const key = fmtDay(d);
    out.push({
      key,
      md: pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()),
      wk: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()],
      isToday: key === today
    });
  }
  return out
});
const todayLeft = computed(() => {
  const now = new Date();
  const start = windowStart.value.getTime();
  const ratio = (now.getTime() - start) / (windowDays.value * DAY_MS);
  return Math.max(0, Math.min(100, ratio * 100))
});

const winTone = computed(() => (scope.value === 'all' ? 'all' : 'plan'));
const winText = computed(() => (scope.value === 'all' ? '近 14 天窗' : '计划窗 ' + windowDays.value + ' 天'));
const winTitle = computed(() => '窗口 ' + windowFrom.value + ' ～ ' + windowTo.value + '；取数按区间相交');
const rangeText = computed(() => (scope.value === 'all' ? '范围：全部计划 · ' + planOptions.value.length + ' 个候选' : '范围：' + (activePlan.value ? activePlan.value.plan_no : '单计划')));
const subText = computed(() => {
  const who = userName.value || '管理员';
  return deptName.value ? who + ' · ' + deptName.value : who
});

const rows = computed(() => {
  const list = axis.items.length ? axis.items : deriveRooms(sess.items);
  const out = [];
  const windowS = windowStart.value.getTime();
  const span = windowDays.value * DAY_MS;
  list.forEach((room) => {
    const bars = sess.items
      .filter((item) => String(item.room_name) === String(room.room_name))
      .map((item) => {
        const s = parseTs(item.start_time);
        const e = parseTs(item.end_time);
        if (!s || !e) return null
        const clippedS = Math.max(s.getTime(), windowS);
        const clippedE = Math.min(e.getTime(), windowS + span);
        const left = ((clippedS - windowS) / span) * 100;
        const width = Math.max(0.8, ((clippedE - clippedS) / span) * 100);
        const conflict = conflictIds.value.has(String(item.session_id));
        return {
          ...item,
          id: String(item.session_id),
          short: String(item.session_no || '').replace(/^TEST-/, ''),
          conflict,
          cross: s.getTime() < windowS || e.getTime() > windowS + span,
          lane: 0,
          style: { left: left + '%', width: width + '%', top: '0px' },
          title: [
            item.session_no, item.session_title, item.plan_no, item.plan_title,
            fmtFull(item.start_time) + '～' + fmtFull(item.end_time),
            '容量 ' + numText(item.capacity) + ' / 已分配 ' + numText(item.alloc_count),
            '监考人 ' + (item.invigilator_name || '未指定'),
            item.state_name
          ].filter(Boolean).join(' · ')
        }
      })
      .filter(Boolean)
      .sort((a, b) => (parseTs(a.start_time).getTime() - parseTs(b.start_time).getTime()) || String(a.id).localeCompare(String(b.id)));
    const laneEnds = [];
    bars.forEach((bar) => {
      const s = parseTs(bar.start_time).getTime();
      let lane = laneEnds.findIndex((end) => end <= s);
      if (lane < 0) {
        lane = laneEnds.length;
        laneEnds.push(0);
      }
      laneEnds[lane] = parseTs(bar.end_time).getTime();
      bar.lane = lane;
      bar.style.top = 7 + lane * 26 + 'px';
    });
    const height = Math.max(44, Math.max(1, laneEnds.length) * 26 + 14);
    const capSum = bars.reduce((sum, bar) => sum + Number(bar.capacity || 0), 0);
    const allocSum = bars.reduce((sum, bar) => sum + Number(bar.alloc_count || 0), 0);
    out.push({ ...room, session_cnt: bars.length, cap_sum: capSum, alloc_sum: allocSum, bars, height });
  });
  return out
});
const deriveRooms = (items) => {
  const seen = new Map();
  items.forEach((item) => {
    const name = String(item.room_name || '');
    if (!name || seen.has(name)) return
    seen.set(name, {
      room_name: name,
      room_order: Number(item.room_order) || 99,
      session_cnt: items.filter((x) => String(x.room_name) === name).length,
      cap_sum: items.filter((x) => String(x.room_name) === name).reduce((sum, x) => sum + Number(x.capacity || 0), 0),
      alloc_sum: items.filter((x) => String(x.room_name) === name).reduce((sum, x) => sum + Number(x.alloc_count || 0), 0)
    });
  });
  return Array.from(seen.values()).sort((a, b) => a.room_order - b.room_order)
};
const rooms = computed(() => rows.value.map((r) => ({ room_name: r.room_name })));

const conflictIds = computed(() => {
  const set = new Set();
  conflicts.items.forEach((pair) => {
    set.add(String(pair.a_id));
    set.add(String(pair.b_id));
  });
  return set
});
const conflictRows = computed(() => conflicts.items);
const pageRows = computed(() => {
  const start = (page.value - 1) * PER_PAGE;
  return conflicts.items.slice(start, start + PER_PAGE)
});
const sessState = computed(() => (axis.state === 'error' || sess.state === 'error' ? 'error' : (sess.state === 'loading' || axis.state === 'loading' ? 'loading' : 'ready')));
const confState = computed(() => conflicts.state);
const kpiState = computed(() => kpi.state || 'ready');

const emptyMain = computed(() => {
  if (plans.state === 'error') return '计划候选取数失败'
  if (!planOptions.value.length && plans.state === 'ready') return '还没有可编排的场次'
  return '这 ' + windowDays.value + ' 天没有场次，可拖空白新建'
});
const emptySub = computed(() => {
  if (plans.state === 'error') return '点「刷新」重试，或联系管理员检查数据服务'
  if (!planOptions.value.length) return '先去考试计划发布页建计划与场次'
  return '或切到有场次的窗口，检查计划是否已排场次'
});

const kpiFoot = (kind) => {
  return '覆盖 ' + numText(kpi.room_cnt) + ' 个考场 / ' + numText(kpi.plan_cnt) + ' 个计划'
};

const gateTone = computed(() => {
  if (scope.value === 'all') return 'muted'
  if (gatePass.value) return 'ok'
  if (conflictRows.value.length || Number(kpi.short_cnt) > 0) return 'warn'
  return 'ok'
});
const gateBadge = computed(() => {
  if (scope.value === 'all') return '待选计划'
  if (conflictRows.value.length) return '被拦截'
  if (Number(kpi.short_cnt) > 0) return '被拦截'
  return gatePass.value ? '可放行' : '可校验'
});
const gateReason = computed(() => {
  if (scope.value === 'all') return '收尾发布按计划核对，先选一个计划'
  if (conflictRows.value.length) return '还有 ' + conflictRows.value.length + ' 对冲突未清零'
  if (Number(kpi.short_cnt) > 0) return '有 ' + kpi.short_cnt + ' 场容量 < 已分配'
  return gatePass.value ? '冲突 0 且每场容量≥已分配，可回发布页' : '点「冲突清零」逐场核对后回发布页'
});
const gateTitle = computed(() => (scope.value === 'all' ? '先选一个计划再校验收尾' : '校验冲突与容量后回发布页'));

const calibText = computed(() => '窗口 ' + windowFrom.value + ' ～ ' + windowTo.value + ' · 场次 ' + numText(kpi.session_cnt) + ' · 冲突 ' + conflictRows.value.length + ' 对 · 数据截至 ' + (String(kpi.snapshot_time || '').slice(11, 16) || '—'));

const createTip = computed(() => {
  const f = createForm;
  if (!f.title.trim()) return '场次名称必填'
  if (!f.roomName) return '请选考场'
  if (!f.startAt || !f.endAt) return '请选开考与结束时间'
  if (parseTs(f.startAt) >= parseTs(f.endAt)) return '结束时间必须晚于开考时间'
  if (Number(f.capacity) <= 0) return '容量必须大于 0'
  if (!f.invigilator) return '监考人必选（存量数据未排人，新建必须补）'
  return '保存后写入 M11，并把场次挂到当前计划'
});
const createValid = computed(() => createTip.value.indexOf('保存后') === 0);

const reschedGap = computed(() => {
  const cap = Number(reschedForm.capacity || 0);
  const alloc = Number(reschedForm.allocCount || 0);
  return cap < alloc ? alloc - cap : 0
});
const reschedTip = computed(() => {
  const f = reschedForm;
  if (!f.roomName) return '请选考场'
  if (!f.startAt || !f.endAt) return '请选开考与结束时间'
  if (parseTs(f.startAt) >= parseTs(f.endAt)) return '结束时间必须晚于开考时间'
  if (Number(f.capacity) <= 0) return '容量必须大于 0'
  if (reschedGap.value > 0) return '容量 ' + numText(f.capacity) + ' < 已分配 ' + numText(f.allocCount) + '，差 ' + reschedGap.value + ' 个'
  if (!f.invigilator) return '监考人必选'
  return '保存后改 M11 的时间/考场/容量/监考人'
});
const reschedValid = computed(() => reschedTip.value.indexOf('保存后') === 0);

const readQuery = () => {
  const qs = new URLSearchParams(location.search);
  scope.value = qs.get('plan') || 'all';
  w0.value = qs.get('w0') || '';
  hl.value = qs.get('hl') || '';
  const pg = Number(qs.get('pg') || 1);
  page.value = Number.isFinite(pg) && pg > 0 ? pg : 1;
};
const syncQuery = () => {
  const qs = new URLSearchParams();
  if (scope.value !== 'all') qs.set('plan', scope.value);
  if (w0.value) qs.set('w0', w0.value);
  if (hl.value) qs.set('hl', hl.value);
  if (page.value > 1) qs.set('pg', String(page.value));
  const url = location.pathname + (qs.toString() ? '?' + qs.toString() : '');
  history.replaceState(null, '', url);
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const d = payloadOf(res) || {};
    const user = d.user || d.userInfo || {};
    userId.value = String(user.userId || user.id || '');
    userName.value = String(user.nickName || user.nick_name || user.userName || '');
    deptName.value = String(user.deptName || user.dept_name || '');
  } catch (err) {
    userId.value = '';
    userName.value = '';
    deptName.value = '';
  }
};

const loadPlans = async () => {
  const seq = ++planSeq;
  plans.state = 'loading';
  plans.error = '';
  try {
    const res = await callService('kaoshi_changci_plan_options', {});
    if (seq !== planSeq) return
    plans.items = rowsOf(res);
    plans.state = 'ready';
    if (scope.value !== 'all' && !plans.items.some((p) => String(p.plan_id) === String(scope.value))) {
      scope.value = 'all';
      flash('该计划已无场次，已切回全部计划', 'warn');
    }
    if (!w0.value) resetWindowDate();
  } catch (err) {
    if (seq !== planSeq) return
    plans.state = 'error';
    plans.error = msgOf(err);
  }
};
const resetWindowDate = () => {
  if (scope.value === 'all') {
    w0.value = fmtDay(new Date(Date.now() - 13 * DAY_MS));
  } else {
    const plan = activePlan.value;
    w0.value = plan && plan.start_min ? String(plan.start_min).slice(0, 10) : fmtDay(new Date());
  }
};

const loadAxis = async () => {
  const seq = ++axisSeq;
  axis.state = 'loading';
  try {
    const res = await callService('kaoshi_changci_room_list', {});
    if (seq !== axisSeq) return
    axis.items = rowsOf(res);
    axis.state = 'ready';
  } catch (err) {
    if (seq !== axisSeq) return
    axis.items = [];
    axis.state = 'error';
  }
};

const loadSessions = async () => {
  const seq = ++sessSeq;
  sess.state = 'loading';
  sess.error = '';
  try {
    const res = await callService('kaoshi_changci_gantt_sessions', { planId: scope.value === 'all' ? '' : scope.value, ws: wsParam.value, we: weParam.value });
    if (seq !== sessSeq) return
    sess.items = rowsOf(res);
    sess.state = 'ready';
  } catch (err) {
    if (seq !== sessSeq) return
    sess.state = 'error';
    sess.error = msgOf(err);
  }
};

const loadKpi = async () => {
  const seq = ++kpiSeq;
  kpi.state = 'loading';
  try {
    const res = await callService('kaoshi_changci_gantt_kpi', { planId: scope.value === 'all' ? '' : scope.value, ws: wsParam.value, we: weParam.value });
    if (seq !== kpiSeq) return
    const row = firstOf(res) || {};
    Object.keys(kpi).forEach((key) => {
      if (key === 'state') return
      kpi[key] = row[key] !== undefined && row[key] !== null ? row[key] : (typeof kpi[key] === 'number' ? 0 : '');
    });
    kpi.state = 'ready';
  } catch (err) {
    if (seq !== kpiSeq) return
    kpi.state = 'error';
  }
};

const loadConflicts = async () => {
  const seq = ++confSeq;
  conflicts.state = 'loading';
  conflicts.error = '';
  try {
    const res = await callService('kaoshi_changci_gantt_conflicts', { planId: scope.value === 'all' ? '' : scope.value, ws: wsParam.value, we: weParam.value });
    if (seq !== confSeq) return
    conflicts.items = rowsOf(res);
    conflicts.state = 'ready';
    const maxPage = Math.max(1, Math.ceil(conflicts.items.length / PER_PAGE));
    if (page.value > maxPage) {
      page.value = maxPage;
      syncQuery();
    }
  } catch (err) {
    if (seq !== confSeq) return
    conflicts.state = 'error';
    conflicts.error = msgOf(err);
  }
};

const loadInvigilators = async () => {
  try {
    const res = await callService('kaoshi_changci_invigilator_options', {});
    invigilators.value = rowsOf(res);
  } catch (err) {
    invigilators.value = [];
  }
};

const reloadAll = async (manual) => {
  if (manual) refreshing.value = true;
  gatePass.value = false;
  await Promise.all([loadAxis(), loadSessions(), loadKpi(), loadConflicts()]);
  if (manual) {
    refreshing.value = false;
    flash('已按最新数据刷新', 'info');
  }
};

const onScopeChange = () => {
  w0.value = '';
  page.value = 1;
  hl.value = '';
  gatePass.value = false;
  resetWindowDate();
  syncQuery();
  reloadAll(false);
};

const turnPage = (next) => {
  page.value = next;
  syncQuery();
};
const focusConflicts = () => {
  const el = document.querySelector('.cz-conf');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
};

const pickBar = (bar) => {
  hl.value = hl.value === bar.id ? '' : bar.id;
  syncQuery();
};
const locate = async (pair) => {
  const ids = [String(pair.a_id), String(pair.b_id)];
  const idx = conflictRows.value.findIndex((x) => String(x.a_id) === ids[0] && String(x.b_id) === ids[1]);
  if (idx >= 0) page.value = Math.floor(idx / PER_PAGE) + 1;
  hl.value = ids[0];
  syncQuery();
  await nextTick();
  const el = document.querySelector('.cz-bar[data-sid="' + ids[0] + '"]');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
};
const onBarKey = (ev, bar) => {
  if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    openResched(bar);
    return
  }
  if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
    ev.preventDefault();
    const dir = ev.key === 'ArrowLeft' ? -1 : 1;
    const base = reschedForm.id === bar.id && reschedForm.startAt ? parseTs(reschedForm.startAt) : parseTs(bar.start_time);
    const next = new Date(base.getTime() + dir * SLOT_MIN * 60000);
    reschedForm.id = bar.id;
    reschedForm.startAt = fmtDay(next) + ' ' + pad2(next.getHours()) + ':' + pad2(next.getMinutes()) + ':00';
    flash('已把待改期时刻前移到 ' + fmtMD(reschedForm.startAt) + '（Enter 打开改期）', 'info');
    hl.value = bar.id;
    syncQuery();
  }
  if (ev.key === 'Escape') {
    hl.value = '';
    syncQuery();
  }
};

const openCreateByButton = () => {
  if (!rooms.value.length) return
  const start = new Date();
  start.setMinutes(start.getMinutes() < 30 ? 30 : 0, 0, 0);
  if (start.getMinutes() === 0) start.setHours(start.getHours() + 1);
  openCreate(rooms.value[0].room_name, start, new Date(start.getTime() + 120 * 60000));
};
const openCreate = (roomName, start, end) => {
  createForm.title = '【编排】' + pad2(start.getMonth() + 1) + '-' + pad2(start.getDate()) + ' ' + roomName;
  createForm.roomName = roomName;
  createForm.startAt = fmtFullSec(start);
  createForm.endAt = fmtFullSec(end);
  createForm.capacity = 30;
  createForm.invigilator = '';
  createForm.sessionNo = nextSessionNo();
  createOpen.value = true;
};
const fmtFullSec = (d) => fmtDay(d) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':00';
const newRowId = () => String(Date.now()) + String(Math.floor(Math.random() * 900) + 100);
const nextSessionNo = () => {
  const d = new Date();
  return 'CZT-' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds()) + '-' + String(Math.floor(Math.random() * 900) + 100)
};

const formPath = '/app/' + appId + '/dynamic/' + BASE_MODEL + '/form';
const openForm = () => {
  if (!reschedForm.id) return
  formId.value = String(reschedForm.id);
  formTitle.value = '场次 · ' + (reschedForm.sessionNo || '');
  formOpen.value = true;
};
const openResched = (bar) => {
  reschedForm.id = bar.id;
  reschedForm.sessionNo = bar.session_no;
  reschedForm.planNo = bar.plan_no || '未挂计划';
  reschedForm.allocCount = Number(bar.alloc_count || 0);
  reschedForm.roomName = bar.room_name;
  reschedForm.startAt = fmtFullSec(parseTs(bar.start_time) || new Date());
  reschedForm.endAt = fmtFullSec(parseTs(bar.end_time) || new Date());
  reschedForm.capacity = Number(bar.capacity || 0);
  reschedForm.invigilator = bar.invigilator ? String(bar.invigilator) : '';
  reschedOpen.value = true;
};
const closeResched = () => {
  reschedOpen.value = false;
  reschedForm.id = '';
};

const submitCreate = async () => {
  if (!createValid.value) return
  saving.value = true;
  try {
    const res = await callService('kaoshi_changci_gantt_new_session', {
      rowId: newRowId(),
      sessionNo: createForm.sessionNo,
      title: createForm.title.trim(),
      startAt: createForm.startAt,
      endAt: createForm.endAt,
      roomName: createForm.roomName,
      capacity: Number(createForm.capacity),
      invigilator: Number(createForm.invigilator),
      summary: '编排台新建',
      userId: Number(userId.value || 0)
    });
    const affected = Number(payloadOf(res) || 0);
    if (!affected) {
      ElMessage.warning('未写入：容量需 >0、监考人必选、起止有序');
      return
    }
    const newNo = createForm.sessionNo;
    createOpen.value = false;
    await loadSessions();
    const created = sess.items.find((x) => String(x.session_no) === newNo);
    if (!created) {
      ElMessage.warning('场次已写入，但当前窗口看不到它，请切换窗口查看');
      return
    }
    const bound = await bindPlan(created.session_id);
    hl.value = String(created.session_id);
    syncQuery();
    await reloadAll(false);
    ElMessage({ type: bound ? 'success' : 'warning', message: bound ? '场次已新建并挂到计划' : '场次已新建，计划关系未绑定，请重试' });
  } catch (err) {
    ElMessage.error('新建失败：' + msgOf(err));
  } finally {
    saving.value = false;
  }
};

const bindPlan = async (sessionId) => {
  if (scope.value === 'all') return true
  try {
    const res = await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: PLAN_MODEL,
        mainId: Number(scope.value),
        fieldName: 'sessions',
        relateTable: BASE_MODEL,
        relateId: Number(sessionId)
      }
    });
    return res && (res.code === 200 || res.code === undefined)
  } catch (err) {
    return false
  }
};

const submitResched = async () => {
  if (!reschedValid.value) return
  saving.value = true;
  try {
    const res = await callService('kaoshi_changci_gantt_reschedule', {
      sessionId: reschedForm.id,
      startAt: reschedForm.startAt,
      endAt: reschedForm.endAt,
      roomName: reschedForm.roomName,
      capacity: Number(reschedForm.capacity),
      invigilator: Number(reschedForm.invigilator)
    });
    const affected = Number(payloadOf(res) || 0);
    if (!affected) {
      ElMessage.warning('未写入：容量不能低于已分配 ' + reschedForm.allocCount + ' 人，或监考人未选');
      reschedOpen.value = false;
      await reloadAll(false);
      return
    }
    hl.value = reschedForm.id;
    reschedOpen.value = false;
    syncQuery();
    await reloadAll(false);
    ElMessage.success('已改期换考场');
  } catch (err) {
    ElMessage.error('改期失败：' + msgOf(err));
  } finally {
    saving.value = false;
  }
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
const runGate = async () => {
  if (scope.value === 'all') {
    ElMessage.warning('先选一个计划再校验收尾');
    return
  }
  gateBusy.value = true;
  gatePass.value = false;
  await Promise.all([loadConflicts(), loadKpi()]);
  gateBusy.value = false;
  if (conflictRows.value.length) {
    page.value = 1;
    syncQuery();
    flash('还有 ' + conflictRows.value.length + ' 对冲突未清零，已列到冲突清单', 'warn');
    focusConflicts();
    return
  }
  if (Number(kpi.short_cnt) > 0) {
    flash('有 ' + kpi.short_cnt + ' 场容量 < 已分配，先扩容量或减人', 'warn');
    return
  }
  gatePass.value = true;
  const ok = await registryHas(PUBLISH_ROUTE);
  if (!ok) {
    flash('冲突 0 且容量达标，但「考试计划发布页」还没上线，校验结果已清零', 'info');
    return
  }
  location.assign('/app/' + appId + PUBLISH_ROUTE + '?planId=' + encodeURIComponent(scope.value));
};

const pxToMinutes = (px, width) => (width <= 0 ? 0 : (px / width) * windowDays.value * 1440);
const snapMin = (min) => Math.round(min / SLOT_MIN) * SLOT_MIN;
const bodyRectOf = () => (boardRef.value ? boardRef.value.getBoundingClientRect() : { left: 0, top: 0 });
const bodyScroll = () => (boardRef.value ? boardRef.value.scrollTop : 0);

const rowIndexOfY = (clientY) => {
  const rects = dragStart.rowRects || [];
  for (let i = 0; i < rects.length; i += 1) {
    if (clientY >= rects[i].top && clientY <= rects[i].bottom) return i
  }
  return -1
};
const captureRowRects = () => {
  const nodes = document.querySelectorAll('.cz-row');
  dragStart.rowRects = Array.from(nodes).map((node) => {
    const r = node.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, left: r.left, width: r.width, height: r.height }
  });
};
const onTrackDown = (ev, idx) => {
  if (ev.button !== 0) return
  if (scope.value === 'all') {
    flash('先选一个计划再新建场次：场次要挂到计划上才能发布', 'warn');
    return
  }
  const trackRect = ev.currentTarget.getBoundingClientRect();
  const b = bodyRectOf();
  dragMode.value = 'create';
  dragRowIdx.value = idx;
  dragBar.value = null;
  dragX = ev.clientX - trackRect.left;
  dragStart = { x: ev.clientX, y: ev.clientY, trackRect, rowRects: [] };
  captureRowRects();
  ghost.left = trackRect.left - b.left + dragX;
  ghost.top = ev.clientY - b.top + bodyScroll() - 12;
  ghost.width = 0;
  ghost.height = 24;
  ghost.room = rows.value[idx] ? rows.value[idx].room_name : '';
  ghost.start = '';
  ghost.end = '';
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup', onDragUp);
};
const onBarDown = (ev, bar, idx) => {
  if (ev.button !== 0 || bar.state_name === '已结束') return
  ev.preventDefault();
  const rect = ev.currentTarget.getBoundingClientRect();
  const trackRect = ev.currentTarget.parentElement.getBoundingClientRect();
  const b = bodyRectOf();
  dragMode.value = 'move';
  dragRowIdx.value = idx;
  dragBar.value = bar;
  moveOffset = ev.clientX - rect.left;
  dragX = rect.left - trackRect.left;
  dragStart = { x: ev.clientX, y: ev.clientY, trackRect, rowRects: [] };
  captureRowRects();
  ghost.left = trackRect.left - b.left + dragX;
  ghost.top = rect.top - b.top + bodyScroll();
  ghost.width = rect.width;
  ghost.height = rect.height;
  ghost.room = bar.room_name;
  ghost.start = fmtMD(bar.start_time);
  ghost.end = fmtMD(bar.end_time);
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup', onDragUp);
};
const onDragMove = (ev) => {
  if (!dragMode.value) return
  const b = bodyRectOf();
  const trackRect = dragStart.trackRect;
  const idx = rowIndexOfY(ev.clientY);
  if (idx >= 0) dragRowIdx.value = idx;
  dragX = ev.clientX - trackRect.left - (dragMode.value === 'move' ? moveOffset : 0);
  ghost.left = trackRect.left - b.left + Math.max(0, dragX);
  ghost.top = ev.clientY - b.top + bodyScroll() - (ghost.height || 24) / 2;
  const roomIdx = idx >= 0 ? idx : dragRowIdx.value;
  ghost.room = rows.value[roomIdx] ? rows.value[roomIdx].room_name : (dragBar.value ? dragBar.value.room_name : '');
  if (dragMode.value === 'create') {
    ghost.width = Math.max(0, ev.clientX - dragStart.x);
    const startMin = snapMin(pxToMinutes(dragStart.x - trackRect.left, trackRect.width));
    const endMin = startMin + Math.max(SLOT_MIN, snapMin(pxToMinutes(ghost.width, trackRect.width)));
    ghost.start = minToText(startMin);
    ghost.end = minToText(endMin);
  } else if (dragBar.value) {
    const startMin = snapMin(pxToMinutes(dragX, trackRect.width));
    ghost.start = minToText(startMin);
    ghost.end = minToText(startMin + Number(dragBar.value.duration_min || 0));
  }
};
const minToText = (min) => {
  const d = new Date(windowStart.value.getTime() + Math.round(min) * 60000);
  return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
};
const ghostStyle = computed(() => ({
  left: ghost.left + 'px',
  top: ghost.top + 'px',
  width: Math.max(6, ghost.width) + 'px',
  height: (ghost.height || 24) + 'px'
}));
const ghostText = computed(() => {
  if (dragMode.value === 'create') return (ghost.room || '考场') + ' · ' + (ghost.start || '--') + '～' + (ghost.end || '--')
  return (ghost.room || '') + ' · ' + (ghost.start || '') + '～' + (ghost.end || '')
});

const cleanupDrag = () => {
  document.removeEventListener('mousemove', onDragMove);
  document.removeEventListener('mouseup', onDragUp);
};
const onDragUp = (ev) => {
  cleanupDrag();
  if (dragMode.value === 'create') {
    const trackRect = dragStart.trackRect;
    const width = Math.max(0, ev.clientX - dragStart.x);
    const hit = rowIndexOfY(ev.clientY);
    const idx = hit >= 0 ? hit : dragRowIdx.value;
    dragMode.value = '';
    dragRowIdx.value = -1;
    if (idx < 0 || !rows.value[idx]) return
    const startMin = snapMin(pxToMinutes(dragStart.x - trackRect.left, trackRect.width));
    const rawMin = snapMin(pxToMinutes(width, trackRect.width));
    const durMin = rawMin < SLOT_MIN ? 120 : rawMin;
    const start = new Date(windowStart.value.getTime() + startMin * 60000);
    openCreate(rows.value[idx].room_name, start, new Date(start.getTime() + durMin * 60000));
    return
  }
  if (dragMode.value === 'move' && dragBar.value) {
    const bar = dragBar.value;
    const hit = rowIndexOfY(ev.clientY);
    const idx = hit >= 0 ? hit : dragRowIdx.value;
    const targetRoom = idx >= 0 && rows.value[idx] ? rows.value[idx].room_name : bar.room_name;
    const startMin = snapMin(pxToMinutes(dragX, dragStart.trackRect.width));
    const newStart = new Date(windowStart.value.getTime() + startMin * 60000);
    const oldStart = parseTs(bar.start_time);
    const durMs = (parseTs(bar.end_time).getTime() - oldStart.getTime()) || 7200000;
    const moved = Math.abs(newStart.getTime() - oldStart.getTime()) >= SLOT_MIN * 60000 || targetRoom !== bar.room_name;
    dragMode.value = '';
    dragRowIdx.value = -1;
    dragBar.value = null;
    if (!moved) {
      pickBar(bar);
      return
    }
    openResched(bar);
    reschedForm.roomName = targetRoom;
    reschedForm.startAt = fmtFullSec(newStart);
    reschedForm.endAt = fmtFullSec(new Date(newStart.getTime() + durMs));
  }
};
const onBoardLeave = () => {
  if (dragMode.value) return
};
const onDragEsc = (ev) => {
  if (ev.key !== 'Escape') return
  if (!dragMode.value) return
  cleanupDrag();
  dragMode.value = '';
  dragRowIdx.value = -1;
  dragBar.value = null;
};
const onFullChange = () => {
  focusMode.value = !!document.fullscreenElement;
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

onMounted(async () => {
  readQuery();
  await loadUser();
  await loadPlans();
  if (!w0.value) resetWindowDate();
  syncQuery();
  await Promise.all([loadAxis(), loadSessions(), loadKpi(), loadConflicts()]);
  await loadInvigilators();
  document.addEventListener('fullscreenchange', onFullChange);
  document.addEventListener('keydown', onDragEsc);
});
onBeforeUnmount(() => {
  cleanupDrag();
  if (noticeTimer) window.clearTimeout(noticeTimer);
  document.removeEventListener('fullscreenchange', onFullChange);
  document.removeEventListener('keydown', onDragEsc);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", {
    ref_key: "pageRef",
    ref: pageRef,
    class: normalizeClass(["cz-page", { 'is-focus': focusMode.value }]),
    "data-page-archetype": "A8",
    "data-page-id": PAGE_ID
  }, [
    createElementVNode("header", _hoisted_1, [
      createElementVNode("div", _hoisted_2, [
        _cache[25] || (_cache[25] = createElementVNode("h2", { class: "cz-title" }, "考场场次可视化编排台", -1)),
        createElementVNode("p", _hoisted_3, [
          createElementVNode("span", null, toDisplayString(subText.value), 1),
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "cz-dot" }, "·", -1)),
          _cache[24] || (_cache[24] = createElementVNode("span", null, "时间 × 考场，拖拽编排", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_4, [
        createVNode(_component_el_select, {
          modelValue: scope.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((scope).value = $event)),
          class: "cz-select",
          size: "small",
          filterable: "",
          disabled: dragMode.value === 'move' || createOpen.value || reschedOpen.value,
          placeholder: "选择计划范围",
          onChange: onScopeChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部计划（42）",
              value: "all"
            }, {
              default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                createElementVNode("span", { class: "cz-opt-main" }, "全部计划", -1),
                createElementVNode("span", { class: "cz-opt-side" }, "含场次的 42 个计划", -1)
              ]))]),
              _: 1
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(planOptions.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: String(item.plan_id),
                label: planLabel(item),
                value: String(item.plan_id)
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_5, toDisplayString(item.plan_no), 1),
                  createElementVNode("span", _hoisted_6, toDisplayString(item.session_cnt) + " 场 · " + toDisplayString(item.plan_title), 1)
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createElementVNode("span", {
          class: normalizeClass(["cz-win", 'is-' + winTone.value]),
          title: winTitle.value
        }, toDisplayString(winText.value), 11, _hoisted_7)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("button", {
          class: "cz-ico",
          type: "button",
          title: "前 14 天",
          disabled: _ctx.winBusy,
          onClick: _cache[1] || (_cache[1] = $event => (shiftWindow(-1)))
        }, "‹", 8, _hoisted_9),
        createElementVNode("button", {
          class: "cz-ico is-wide",
          type: "button",
          title: "回到今天",
          disabled: _ctx.winBusy,
          onClick: resetWindow
        }, "今天", 8, _hoisted_10),
        createElementVNode("button", {
          class: "cz-ico",
          type: "button",
          title: "后 14 天",
          disabled: _ctx.winBusy,
          onClick: _cache[2] || (_cache[2] = $event => (shiftWindow(1)))
        }, "›", 8, _hoisted_11),
        createElementVNode("button", {
          class: "cz-ico",
          type: "button",
          disabled: refreshing.value,
          title: "刷新四个区块",
          onClick: _cache[3] || (_cache[3] = $event => (reloadAll(true)))
        }, [
          _cache[27] || (_cache[27] = createElementVNode("svg", {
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
        ], 8, _hoisted_12),
        createElementVNode("button", {
          class: "cz-ico",
          type: "button",
          title: "全屏专注",
          onClick: toggleFull
        }, [
          _cache[28] || (_cache[28] = createElementVNode("svg", {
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
          class: normalizeClass(["cz-notice", 'is-' + noticeTone.value])
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("button", {
        class: "cz-btn is-primary",
        type: "button",
        disabled: gateBusy.value || scope.value === 'all',
        title: gateTitle.value,
        onClick: runGate
      }, [
        _cache[29] || (_cache[29] = createElementVNode("svg", {
          viewBox: "0 0 16 16",
          "aria-hidden": "true"
        }, [
          createElementVNode("path", {
            d: "M2.5 8.5l3.4 3.4 7-7.8",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        ], -1)),
        createElementVNode("span", null, toDisplayString(gateBusy.value ? '校验中' : '冲突清零'), 1)
      ], 8, _hoisted_14),
      createElementVNode("button", {
        class: "cz-btn",
        type: "button",
        disabled: rooms.value.length === 0 || scope.value === 'all',
        title: scope.value === 'all' ? '先选一个计划再新建场次' : '在空白时段新建场次',
        onClick: openCreateByButton
      }, [...(_cache[30] || (_cache[30] = [
        createElementVNode("svg", {
          viewBox: "0 0 16 16",
          "aria-hidden": "true"
        }, [
          createElementVNode("path", {
            d: "M8 3v10M3 8h10",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round"
          })
        ], -1),
        createElementVNode("span", null, "新建场次", -1)
      ]))], 8, _hoisted_15),
      createElementVNode("span", {
        class: normalizeClass(["cz-gate", 'is-' + gateTone.value])
      }, toDisplayString(gateBadge.value), 3),
      createElementVNode("span", _hoisted_16, toDisplayString(gateReason.value), 1),
      createElementVNode("span", _hoisted_17, toDisplayString(rangeText.value), 1)
    ]),
    createElementVNode("section", {
      class: normalizeClass(["cz-kpis", { 'is-loading': kpiState.value === 'loading' }])
    }, [
      createElementVNode("div", _hoisted_18, [
        _cache[32] || (_cache[32] = createElementVNode("span", { class: "cz-kpi-edge" }, null, -1)),
        _cache[33] || (_cache[33] = createElementVNode("div", { class: "cz-kpi-head" }, [
          createElementVNode("span", { class: "cz-kpi-label" }, "场次"),
          createElementVNode("span", { class: "cz-kpi-badge" }, "窗口内")
        ], -1)),
        createElementVNode("strong", _hoisted_19, [
          createTextVNode(toDisplayString(numText(kpi.session_cnt)), 1),
          _cache[31] || (_cache[31] = createElementVNode("em", null, "场", -1))
        ]),
        createElementVNode("span", _hoisted_20, toDisplayString(kpiFoot()), 1)
      ]),
      createElementVNode("div", {
        class: "cz-kpi is-conf",
        role: "button",
        tabindex: "0",
        title: "看冲突清单",
        onClick: focusConflicts,
        onKeydown: withKeys(withModifiers(focusConflicts, ["prevent"]), ["enter"])
      }, [
        _cache[36] || (_cache[36] = createElementVNode("span", { class: "cz-kpi-edge" }, null, -1)),
        createElementVNode("div", _hoisted_22, [
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "cz-kpi-label" }, "冲突对", -1)),
          createElementVNode("span", _hoisted_23, toDisplayString(conflictRows.value.length ? '需处理' : '已清零'), 1)
        ]),
        createElementVNode("strong", {
          class: normalizeClass(["cz-kpi-num", { 'is-danger': conflictRows.value.length > 0 }])
        }, [
          createTextVNode(toDisplayString(conflictRows.value.length), 1),
          _cache[35] || (_cache[35] = createElementVNode("em", null, "对", -1))
        ], 2),
        createElementVNode("span", _hoisted_24, toDisplayString(conflictRows.value.length ? '同考场时间重叠，点此定位' : '当前范围无同考场重叠'), 1)
      ], 40, _hoisted_21),
      createElementVNode("div", _hoisted_25, [
        _cache[38] || (_cache[38] = createElementVNode("span", { class: "cz-kpi-edge" }, null, -1)),
        _cache[39] || (_cache[39] = createElementVNode("div", { class: "cz-kpi-head" }, [
          createElementVNode("span", { class: "cz-kpi-label" }, "余量"),
          createElementVNode("span", { class: "cz-kpi-badge" }, "容量−已分配")
        ], -1)),
        createElementVNode("strong", {
          class: normalizeClass(["cz-kpi-num", { 'is-warn': Number(kpi.spare) <= 0 }])
        }, [
          createTextVNode(toDisplayString(numText(kpi.spare)), 1),
          _cache[37] || (_cache[37] = createElementVNode("em", null, "座", -1))
        ], 2),
        createElementVNode("span", _hoisted_26, "容量 " + toDisplayString(numText(kpi.cap_sum)) + " / 已分配 " + toDisplayString(numText(kpi.alloc_sum)), 1)
      ]),
      createElementVNode("div", _hoisted_27, [
        _cache[41] || (_cache[41] = createElementVNode("span", { class: "cz-kpi-edge" }, null, -1)),
        _cache[42] || (_cache[42] = createElementVNode("div", { class: "cz-kpi-head" }, [
          createElementVNode("span", { class: "cz-kpi-label" }, "缺监考人"),
          createElementVNode("span", { class: "cz-kpi-badge" }, "写库前需补")
        ], -1)),
        createElementVNode("strong", {
          class: normalizeClass(["cz-kpi-num", { 'is-warn': Number(kpi.no_inv_cnt) > 0 }])
        }, [
          createTextVNode(toDisplayString(numText(kpi.no_inv_cnt)), 1),
          _cache[40] || (_cache[40] = createElementVNode("em", null, "场", -1))
        ], 2),
        _cache[43] || (_cache[43] = createElementVNode("span", { class: "cz-kpi-foot" }, "新建/改期保存时必须选监考人", -1))
      ])
    ], 2),
    createElementVNode("section", _hoisted_28, [
      createElementVNode("header", _hoisted_29, [
        _cache[44] || (_cache[44] = createElementVNode("div", { class: "cz-axis-head" }, "考场 / 时间", -1)),
        createElementVNode("div", _hoisted_30, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(dayCols.value, (day) => {
            return (openBlock(), createElementBlock("div", {
              key: day.key,
              class: normalizeClass(["cz-day", { 'is-today': day.isToday }])
            }, [
              createElementVNode("span", _hoisted_31, toDisplayString(day.md), 1),
              createElementVNode("span", _hoisted_32, toDisplayString(day.wk), 1)
            ], 2))
          }), 128))
        ])
      ]),
      createElementVNode("div", {
        ref_key: "boardRef",
        ref: boardRef,
        class: "cz-gantt-body",
        onMouseleave: onBoardLeave
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row, idx) => {
          return (openBlock(), createElementBlock("div", {
            key: row.room_name,
            class: normalizeClass(["cz-row", { 'is-hot': dragMode.value === 'move' && dragRowIdx.value === idx }]),
            style: normalizeStyle({ height: row.height + 'px' })
          }, [
            createElementVNode("div", {
              class: "cz-axis",
              title: row.room_name + '：' + row.session_cnt + ' 场 / 容量 ' + row.cap_sum + ' / 已分配 ' + row.alloc_sum
            }, [
              createElementVNode("span", _hoisted_34, toDisplayString(row.room_name), 1),
              createElementVNode("span", _hoisted_35, toDisplayString(row.session_cnt) + " 场 · 容 " + toDisplayString(row.cap_sum) + " · 已分 " + toDisplayString(row.alloc_sum), 1)
            ], 8, _hoisted_33),
            createElementVNode("div", {
              class: normalizeClass(["cz-track", { 'is-loading': sessState.value === 'loading' }]),
              style: normalizeStyle({ '--cz-col': (100 / windowDays.value) + '%' }),
              onMousedown: withModifiers($event => (onTrackDown($event, idx)), ["self"])
            }, [
              (dayCols.value.length)
                ? (openBlock(), createElementBlock("span", {
                    key: 0,
                    class: "cz-today-line",
                    style: normalizeStyle({ left: todayLeft.value + '%' })
                  }, null, 4))
                : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(row.bars, (bar) => {
                return (openBlock(), createElementBlock("div", {
                  key: bar.id,
                  class: normalizeClass(["cz-bar", {
                'is-sel': hl.value === bar.id,
                'is-conflict': conflictIds.value.has(bar.id),
                'is-ended': bar.state_name === '已结束',
                'is-noinv': bar.no_invigilator === 1,
                'is-cross': bar.cross
              }]),
                  style: normalizeStyle(bar.style),
                  "data-sid": bar.id,
                  role: "button",
                  tabindex: "0",
                  title: bar.title,
                  onMousedown: withModifiers($event => (onBarDown($event, bar, idx)), ["stop"]),
                  onClick: withModifiers($event => (pickBar(bar)), ["stop"]),
                  onKeydown: $event => (onBarKey($event, bar))
                }, [
                  createElementVNode("span", _hoisted_38, toDisplayString(bar.short), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["cz-bar-spare", { 'is-warn': Number(bar.spare) <= 0 }])
                  }, toDisplayString(bar.spare), 3),
                  (bar.conflict)
                    ? (openBlock(), createElementBlock("span", _hoisted_39, "冲突"))
                    : createCommentVNode("", true)
                ], 46, _hoisted_37))
              }), 128)),
              (sessState.value === 'loading')
                ? (openBlock(), createElementBlock("div", _hoisted_40, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                      return createElementVNode("span", {
                        key: n,
                        class: "cz-skeleton-bar",
                        style: normalizeStyle({ left: (n * 18 - 10) + '%', width: '26%' })
                      }, null, 4)
                    }), 64))
                  ]))
                : (sessState.value === 'error')
                  ? (openBlock(), createElementBlock("div", _hoisted_41, [
                      _cache[45] || (_cache[45] = createElementVNode("span", null, "该行取数失败", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "cz-link",
                        onClick: loadSessions
                      }, "重试")
                    ]))
                  : createCommentVNode("", true)
            ], 46, _hoisted_36)
          ], 6))
        }), 128)),
        (!rows.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_42, [
              _cache[46] || (_cache[46] = createElementVNode("svg", {
                viewBox: "0 0 48 48",
                "aria-hidden": "true"
              }, [
                createElementVNode("rect", {
                  x: "6",
                  y: "10",
                  width: "36",
                  height: "30",
                  rx: "4",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.6"
                }),
                createElementVNode("path", {
                  d: "M6 20h36M16 10v30M32 10v30",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.2"
                })
              ], -1)),
              createElementVNode("p", _hoisted_43, toDisplayString(emptyMain.value), 1),
              createElementVNode("p", _hoisted_44, toDisplayString(emptySub.value), 1)
            ]))
          : createCommentVNode("", true),
        (dragMode.value === 'create')
          ? (openBlock(), createElementBlock("div", {
              key: 1,
              class: "cz-ghost",
              style: normalizeStyle(ghostStyle.value)
            }, [
              createElementVNode("span", _hoisted_45, toDisplayString(ghostText.value), 1)
            ], 4))
          : createCommentVNode("", true)
      ], 544)
    ]),
    createElementVNode("section", _hoisted_46, [
      createElementVNode("header", _hoisted_47, [
        _cache[47] || (_cache[47] = createElementVNode("h3", { class: "cz-conf-title" }, "同考场冲突清单", -1)),
        createElementVNode("span", _hoisted_48, "共 " + toDisplayString(conflictRows.value.length) + " 对 / 本页 " + toDisplayString(pageRows.value.length) + " 对", 1),
        createElementVNode("button", {
          type: "button",
          class: "cz-link",
          disabled: confState.value === 'loading',
          onClick: loadConflicts
        }, "刷新", 8, _hoisted_49)
      ]),
      createElementVNode("div", _hoisted_50, [
        (conflictRows.value.length)
          ? (openBlock(), createElementBlock("table", _hoisted_51, [
              _cache[49] || (_cache[49] = createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  createElementVNode("th", { class: "is-room" }, "考场"),
                  createElementVNode("th", null, "场次 A"),
                  createElementVNode("th", null, "场次 B"),
                  createElementVNode("th", { class: "is-num" }, "重叠"),
                  createElementVNode("th", { class: "is-num" }, "容量 / 已分配"),
                  createElementVNode("th", { class: "is-act" }, "动作")
                ])
              ], -1)),
              createElementVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (pair) => {
                  return (openBlock(), createElementBlock("tr", {
                    key: pair.a_id + '-' + pair.b_id,
                    class: normalizeClass({ 'is-sel': hl.value === String(pair.a_id) || hl.value === String(pair.b_id) })
                  }, [
                    createElementVNode("td", _hoisted_52, [
                      _cache[48] || (_cache[48] = createElementVNode("span", { class: "cz-room-dot" }, null, -1)),
                      createTextVNode(toDisplayString(pair.room_name), 1)
                    ]),
                    createElementVNode("td", null, [
                      createElementVNode("span", _hoisted_53, toDisplayString(pair.a_no), 1),
                      createElementVNode("span", _hoisted_54, toDisplayString(pair.a_plan_no || '未挂计划'), 1),
                      createElementVNode("span", _hoisted_55, toDisplayString(fmtMD(pair.a_start)) + "～" + toDisplayString(fmtMD(pair.a_end)), 1)
                    ]),
                    createElementVNode("td", null, [
                      createElementVNode("span", _hoisted_56, toDisplayString(pair.b_no), 1),
                      createElementVNode("span", _hoisted_57, toDisplayString(pair.b_plan_no || '未挂计划'), 1),
                      createElementVNode("span", _hoisted_58, toDisplayString(fmtMD(pair.b_start)) + "～" + toDisplayString(fmtMD(pair.b_end)), 1)
                    ]),
                    createElementVNode("td", _hoisted_59, toDisplayString(numText(pair.overlap_min)) + " 分", 1),
                    createElementVNode("td", _hoisted_60, toDisplayString(numText(pair.a_cap)) + "/" + toDisplayString(numText(pair.a_alloc)) + " · " + toDisplayString(numText(pair.b_cap)) + "/" + toDisplayString(numText(pair.b_alloc)), 1),
                    createElementVNode("td", _hoisted_61, [
                      createElementVNode("button", {
                        type: "button",
                        class: "cz-link",
                        onClick: $event => (locate(pair))
                      }, "定位", 8, _hoisted_62)
                    ])
                  ], 2))
                }), 128))
              ])
            ]))
          : (confState.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_63, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "cz-skeleton-line"
                  })
                }), 64))
              ]))
            : (confState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  _cache[50] || (_cache[50] = createElementVNode("span", null, "冲突清单取数失败", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "cz-link",
                    onClick: loadConflicts
                  }, "重试")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_65, [...(_cache[51] || (_cache[51] = [
                  createElementVNode("svg", {
                    viewBox: "0 0 40 40",
                    "aria-hidden": "true"
                  }, [
                    createElementVNode("circle", {
                      cx: "20",
                      cy: "20",
                      r: "15",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.6"
                    }),
                    createElementVNode("path", {
                      d: "M13 20.5l5 5 9-10",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.8",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    })
                  ], -1),
                  createElementVNode("span", null, "当前范围没有同考场重叠，收尾可点「冲突清零」", -1)
                ]))]))
      ]),
      createElementVNode("footer", _hoisted_66, [
        createVNode(_component_el_pagination, {
          small: "",
          background: "",
          layout: "total, prev, pager, next",
          total: conflictRows.value.length,
          "page-size": PER_PAGE,
          "current-page": page.value,
          onCurrentChange: turnPage
        }, null, 8, ["total", "current-page"])
      ])
    ]),
    createElementVNode("footer", _hoisted_67, [
      createElementVNode("span", _hoisted_68, toDisplayString(calibText.value), 1),
      createElementVNode("button", {
        type: "button",
        class: "cz-link",
        onClick: _cache[4] || (_cache[4] = $event => (caliberOpen.value = true))
      }, "查看口径")
    ]),
    createVNode(_component_el_dialog, {
      modelValue: createOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((createOpen).value = $event)),
      title: "新建场次",
      width: "560px",
      class: "cz-dialog",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[11] || (_cache[11] = $event => (createOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          disabled: !createValid.value,
          loading: saving.value,
          onClick: submitCreate
        }, {
          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
            createTextVNode("保存并落库", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_69, [
          createElementVNode("label", _hoisted_70, [
            _cache[52] || (_cache[52] = createElementVNode("span", { class: "cz-field-label" }, "场次名称", -1)),
            createVNode(_component_el_input, {
              modelValue: createForm.title,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((createForm.title) = $event)),
              size: "small",
              maxlength: "100",
              placeholder: "如：11-27 五号考场上午场"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_71, [
            _cache[53] || (_cache[53] = createElementVNode("span", { class: "cz-field-label" }, "考场", -1)),
            createVNode(_component_el_select, {
              modelValue: createForm.roomName,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((createForm.roomName) = $event)),
              size: "small",
              class: "cz-field-ctl"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(rooms.value, (room) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: room.room_name,
                    label: room.room_name,
                    value: room.room_name
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_72, [
            _cache[54] || (_cache[54] = createElementVNode("span", { class: "cz-field-label" }, "开考时间", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: createForm.startAt,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((createForm.startAt) = $event)),
              type: "datetime",
              size: "small",
              class: "cz-field-ctl",
              format: "YYYY-MM-DD HH:mm",
              "value-format": "YYYY-MM-DD HH:mm:ss"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_73, [
            _cache[55] || (_cache[55] = createElementVNode("span", { class: "cz-field-label" }, "结束时间", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: createForm.endAt,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((createForm.endAt) = $event)),
              type: "datetime",
              size: "small",
              class: "cz-field-ctl",
              format: "YYYY-MM-DD HH:mm",
              "value-format": "YYYY-MM-DD HH:mm:ss"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_74, [
            _cache[56] || (_cache[56] = createElementVNode("span", { class: "cz-field-label" }, "考场容量", -1)),
            createVNode(_component_el_input_number, {
              modelValue: createForm.capacity,
              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((createForm.capacity) = $event)),
              size: "small",
              min: 0,
              max: 9999,
              "controls-position": "right",
              class: "cz-field-ctl"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_75, [
            _cache[57] || (_cache[57] = createElementVNode("span", { class: "cz-field-label" }, "监考人", -1)),
            createVNode(_component_el_select, {
              modelValue: createForm.invigilator,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((createForm.invigilator) = $event)),
              size: "small",
              filterable: "",
              class: "cz-field-ctl",
              placeholder: "必选"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(invigilators.value, (u) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: String(u.user_id),
                    label: userLabel(u),
                    value: String(u.user_id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("p", _hoisted_76, toDisplayString(createTip.value), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: reschedOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((reschedOpen).value = $event)),
      title: "改期换考场",
      width: "560px",
      class: "cz-dialog",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: openForm
        }, {
          default: withCtx(() => [...(_cache[65] || (_cache[65] = [
            createTextVNode("看原表单", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          onClick: closeResched
        }, {
          default: withCtx(() => [...(_cache[66] || (_cache[66] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          disabled: !reschedValid.value,
          loading: saving.value,
          onClick: submitResched
        }, {
          default: withCtx(() => [...(_cache[67] || (_cache[67] = [
            createTextVNode("保存改期", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("p", _hoisted_78, [
            createElementVNode("span", _hoisted_79, toDisplayString(reschedForm.sessionNo), 1),
            createElementVNode("span", _hoisted_80, toDisplayString(reschedForm.planNo), 1),
            createElementVNode("span", _hoisted_81, "已分配 " + toDisplayString(reschedForm.allocCount) + " 人", 1)
          ]),
          createElementVNode("label", _hoisted_82, [
            _cache[60] || (_cache[60] = createElementVNode("span", { class: "cz-field-label" }, "考场", -1)),
            createVNode(_component_el_select, {
              modelValue: reschedForm.roomName,
              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((reschedForm.roomName) = $event)),
              size: "small",
              class: "cz-field-ctl"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(rooms.value, (room) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: room.room_name,
                    label: room.room_name,
                    value: room.room_name
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_83, [
            _cache[61] || (_cache[61] = createElementVNode("span", { class: "cz-field-label" }, "开考时间", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: reschedForm.startAt,
              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((reschedForm.startAt) = $event)),
              type: "datetime",
              size: "small",
              class: "cz-field-ctl",
              format: "YYYY-MM-DD HH:mm",
              "value-format": "YYYY-MM-DD HH:mm:ss"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_84, [
            _cache[62] || (_cache[62] = createElementVNode("span", { class: "cz-field-label" }, "结束时间", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: reschedForm.endAt,
              "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((reschedForm.endAt) = $event)),
              type: "datetime",
              size: "small",
              class: "cz-field-ctl",
              format: "YYYY-MM-DD HH:mm",
              "value-format": "YYYY-MM-DD HH:mm:ss"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_85, [
            _cache[63] || (_cache[63] = createElementVNode("span", { class: "cz-field-label" }, "考场容量", -1)),
            createVNode(_component_el_input_number, {
              modelValue: reschedForm.capacity,
              "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((reschedForm.capacity) = $event)),
              size: "small",
              min: 0,
              max: 9999,
              "controls-position": "right",
              class: "cz-field-ctl"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_86, [
            _cache[64] || (_cache[64] = createElementVNode("span", { class: "cz-field-label" }, "监考人", -1)),
            createVNode(_component_el_select, {
              modelValue: reschedForm.invigilator,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((reschedForm.invigilator) = $event)),
              size: "small",
              filterable: "",
              class: "cz-field-ctl",
              placeholder: "必选"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(invigilators.value, (u) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: String(u.user_id),
                    label: userLabel(u),
                    value: String(u.user_id)
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("p", {
            class: normalizeClass(["cz-form-tip", { 'is-danger': reschedGap.value > 0 }])
          }, toDisplayString(reschedTip.value), 3)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "cz-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath,
              mode: "view",
              id: formId.value,
              onSuccess: _cache[19] || (_cache[19] = $event => (formOpen.value = false))
            }, null, 8, ["id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: caliberOpen.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((caliberOpen).value = $event)),
      title: "口径与边界",
      width: "620px",
      class: "cz-dialog",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[21] || (_cache[21] = $event => (caliberOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[73] || (_cache[73] = [
            createTextVNode("知道了", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          createElementVNode("p", null, [
            _cache[68] || (_cache[68] = createElementVNode("b", null, "窗口", -1)),
            createTextVNode("：" + toDisplayString(windowFrom.value) + " ～ " + toDisplayString(windowTo.value) + "（" + toDisplayString(windowDays.value) + " 天）。取数用区间相交，起点在窗口前一日、终点落在窗内的场次也计入。", 1)
          ]),
          _cache[69] || (_cache[69] = createElementVNode("p", null, [
            createElementVNode("b", null, "冲突"),
            createTextVNode("：同 "),
            createElementVNode("code", null, "room_name"),
            createTextVNode(" 且时间区间相交即算一对（跨计划也算）；红色描边与清单条数同源，均取 "),
            createElementVNode("code", null, "kaoshi_changci_gantt_conflicts"),
            createTextVNode("。")
          ], -1)),
          _cache[70] || (_cache[70] = createElementVNode("p", null, [
            createElementVNode("b", null, "容量"),
            createTextVNode("："),
            createElementVNode("code", null, "capacity"),
            createTextVNode(" − "),
            createElementVNode("code", null, "alloc_count"),
            createTextVNode("；"),
            createElementVNode("code", null, "alloc_count"),
            createTextVNode(" 由报名与分配回写，本页不写。M11 无库级容量约束，容量校验由页面与服务 SQL 两处兜底。")
          ], -1)),
          _cache[71] || (_cache[71] = createElementVNode("p", null, [
            createElementVNode("b", null, "监考人"),
            createTextVNode("：存量为空（113/113），只标「缺监考人」不阻断冲突清零；新建与改期必须选人，服务端再校验一次。")
          ], -1)),
          _cache[72] || (_cache[72] = createElementVNode("p", null, [
            createElementVNode("b", null, "写范围"),
            createTextVNode("：只写 M11 的 "),
            createElementVNode("code", null, "start_time"),
            createTextVNode("/"),
            createElementVNode("code", null, "end_time"),
            createTextVNode("/"),
            createElementVNode("code", null, "room_name"),
            createTextVNode("/"),
            createElementVNode("code", null, "capacity"),
            createTextVNode("/"),
            createElementVNode("code", null, "invigilator"),
            createTextVNode(" 与新建行；计划归属写 "),
            createElementVNode("code", null, "sys_lc_data_relation"),
            createTextVNode(" 的 "),
            createElementVNode("code", null, "sessions"),
            createTextVNode(" 关系行。不写 M10/M12，不改状态。")
          ], -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f608e555"]]);

export { Page, Page as default };
