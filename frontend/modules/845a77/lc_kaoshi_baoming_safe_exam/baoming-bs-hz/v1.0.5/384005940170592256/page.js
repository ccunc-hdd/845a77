const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, withKeys, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "hz-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "hz-head" };
const _hoisted_3 = { class: "hz-head-id" };
const _hoisted_4 = { class: "hz-head-sub" };
const _hoisted_5 = {
  class: "hz-kpis",
  role: "group",
  "aria-label": "本班组报名汇总指标"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "hz-kpi-name" };
const _hoisted_8 = { class: "hz-kpi-num" };
const _hoisted_9 = { class: "hz-kpi-hint" };
const _hoisted_10 = { class: "hz-head-ops" };
const _hoisted_11 = { class: "hz-main" };
const _hoisted_12 = {
  class: "hz-col hz-col--left",
  "aria-label": "应报与已报按工种对照"
};
const _hoisted_13 = { class: "hz-col-head" };
const _hoisted_14 = { class: "hz-col-badge" };
const _hoisted_15 = { class: "hz-col-body" };
const _hoisted_16 = {
  key: 0,
  class: "hz-skeleton"
};
const _hoisted_17 = {
  key: 1,
  class: "hz-error"
};
const _hoisted_18 = { class: "hz-error-sub" };
const _hoisted_19 = {
  key: 2,
  class: "hz-empty"
};
const _hoisted_20 = {
  key: 3,
  class: "hz-wlist"
};
const _hoisted_21 = ["aria-pressed", "title", "onClick", "onKeydown"];
const _hoisted_22 = { class: "hz-wrow-top" };
const _hoisted_23 = { class: "hz-wrow-name" };
const _hoisted_24 = { class: "hz-wrow-plan" };
const _hoisted_25 = {
  key: 0,
  class: "hz-flag"
};
const _hoisted_26 = { class: "hz-bars" };
const _hoisted_27 = { class: "hz-bar hz-bar--should" };
const _hoisted_28 = { class: "hz-bar-text" };
const _hoisted_29 = { class: "hz-bar hz-bar--done" };
const _hoisted_30 = { class: "hz-bar-text" };
const _hoisted_31 = { class: "hz-wrow-foot" };
const _hoisted_32 = { class: "hz-rate" };
const _hoisted_33 = {
  key: 0,
  class: "hz-absent-tag"
};
const _hoisted_34 = {
  key: 1,
  class: "hz-done-tag"
};
const _hoisted_35 = {
  class: "hz-col hz-col--right",
  "aria-label": "与公司均值差异定位"
};
const _hoisted_36 = { class: "hz-col-head" };
const _hoisted_37 = { class: "hz-col-badge" };
const _hoisted_38 = { class: "hz-slider-row" };
const _hoisted_39 = { class: "hz-slider-read" };
const _hoisted_40 = ["disabled"];
const _hoisted_41 = { class: "hz-col-body" };
const _hoisted_42 = {
  key: 0,
  class: "hz-skeleton"
};
const _hoisted_43 = {
  key: 1,
  class: "hz-error"
};
const _hoisted_44 = { class: "hz-error-sub" };
const _hoisted_45 = {
  key: 2,
  class: "hz-empty"
};
const _hoisted_46 = {
  key: 3,
  class: "hz-empty"
};
const _hoisted_47 = { class: "hz-empty-sub" };
const _hoisted_48 = {
  key: 4,
  class: "hz-table-wrap"
};
const _hoisted_49 = { class: "hz-table" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = { class: "hz-td-work" };
const _hoisted_52 = { class: "hz-td-company" };
const _hoisted_53 = ["title"];
const _hoisted_54 = ["title"];
const _hoisted_55 = { class: "hz-td-op" };
const _hoisted_56 = ["onClick"];
const _hoisted_57 = {
  key: 5,
  class: "hz-pager"
};
const _hoisted_58 = { class: "hz-foot" };
const _hoisted_59 = { class: "hz-foot-time" };
const _hoisted_60 = {
  key: 1,
  class: "hz-rule"
};
const _hoisted_61 = { class: "hz-drawer-body" };
const _hoisted_62 = { class: "hz-drawer-tip" };
const _hoisted_63 = {
  key: 0,
  class: "hz-skeleton"
};
const _hoisted_64 = {
  key: 1,
  class: "hz-error"
};
const _hoisted_65 = { class: "hz-error-sub" };
const _hoisted_66 = {
  key: 2,
  class: "hz-empty hz-empty--sm"
};
const _hoisted_67 = {
  key: 3,
  class: "hz-table hz-table--drawer"
};
const _hoisted_68 = ["title"];
const _hoisted_69 = ["title"];
const _hoisted_70 = ["title"];
const PAGE_SIZE = 6;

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


const SERVICE = {
  metrics: 'kaoshi_team_summary_metrics',
  rows: 'kaoshi_team_summary_member_list',
  absent: 'kaoshi_team_summary_absent_list',
  company: 'kaoshi_team_summary_company_avg',
  options: 'kaoshi_team_summary_filter_options'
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
const msgOf = (e, fallback) => {
  const m = (e && (e.message || (e.response && e.response.data && e.response.data.msg))) || '';
  return m || fallback
};

const teamName = ref('');
const planState = ref('open');
const days = ref('30');
const teams = ref([]);
const rows = ref([]);
const metrics = ref({});
const threshold = ref(0);
const selectedWork = ref('');
const page = ref(1);
const showRule = ref(false);
const notice = ref('');
const noticeTone = ref('info');
const updatedAt = ref(0);
const refreshing = ref(false);
const stateMain = ref('loading');
const stateOptions = ref('loading');
const stateAbsent = ref('idle');
const errorMain = ref('');
const errorAbsent = ref('');
const drawerOpen = ref(false);
const drawerRow = ref({});
const absentRows = ref([]);
let seq = 0;
let noticeTimer = null;
let queryTimer = null;

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const round1 = (v) => Math.round(num(v) * 10) / 10;

const hitRows = computed(() => rows.value.filter((r) => isHit(r)));
const hitCount = computed(() => (isHitMode.value ? hitRows.value.length : rows.value.length));
const isHitMode = computed(() => threshold.value > 0);
const maxWork = computed(() => {
  if (!rows.value.length) return ''
  let best = rows.value[0];
  rows.value.forEach((r) => {
    if (Math.abs(num(r.diff_pp)) > Math.abs(num(best.diff_pp))) best = r;
  });
  return best.work_type
});
const maxShould = computed(() => {
  let m = 1;
  rows.value.forEach((r) => {
    if (num(r.should_cnt) > m) m = num(r.should_cnt);
  });
  return m
});
const minDiff = computed(() => {
  if (!rows.value.length) return 0
  let m = 999;
  rows.value.forEach((r) => {
    const d = Math.abs(num(r.diff_pp));
    if (d < m) m = d;
  });
  return round1(m)
});
const pagedRows = computed(() => {
  const list = hitRows.value;
  const start = (page.value - 1) * PAGE_SIZE;
  return list.slice(start, start + PAGE_SIZE)
});
const kpis = computed(() => {
  const m = metrics.value;
  const should = num(m.should_cnt);
  const reported = num(m.reported_cnt);
  const absent = num(m.absent_cnt);
  const pass = m.pass_rate === null || m.pass_rate === undefined ? null : num(m.pass_rate);
  const company = m.company_rate === null || m.company_rate === undefined ? null : num(m.company_rate);
  return [
    {
      key: 'should',
      label: '应报',
      value: should,
      tone: 'primary',
      hint: '已建报送行（含驳回/取消）',
      on: threshold.value === 0 && !!selectedWork.value
    },
    { key: 'reported', label: '已报', value: reported, tone: 'ok', hint: '待审＋已通过', on: false },
    {
      key: 'absent',
      label: '未报',
      value: absent,
      tone: absent > 0 ? 'danger' : 'mute',
      hint: absent > 0 ? '驳回＋取消，可下钻名单' : '窗口内无未报',
      on: false
    },
    {
      key: 'pass',
      label: '通过率',
      value: pass === null ? '—' : pass + '%',
      tone: 'info',
      hint: company === null ? '公司均值 —' : '公司均值 ' + company + '% · ' + signed(round1(pass - company)) + ' 点',
      on: threshold.value >= 5
    }
  ]
});
const subText = computed(() => {
  const m = metrics.value;
  const unit = teamName.value || '本班组';
  const win = (planState.value === 'open' ? '报名期' : '全部计划') + ' · ' + (days.value === '30' ? '近 30 天' : '全部时间');
  return unit + ' · ' + win + ' · ' + num(m.plan_cnt) + ' 个计划 · ' + num(m.work_type_cnt) + ' 个工种'
});
const updatedText = computed(() => {
  if (!updatedAt.value) return '数据尚未加载'
  const d = new Date(updatedAt.value);
  const p = (n) => String(n).padStart(2, '0');
  return '数据截至 ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
});
const drawerTitle = computed(() => '未报名单 · ' + (drawerRow.value.work_type || '') + ' · ' + (teamName.value || ''));

function signed(v) {
  const n = round1(v);
  if (n > 0) return '+' + n
  return String(n)
}
function diffText(row) {
  if (row.company_rate === null || row.company_rate === undefined) return '无对照'
  return signed(row.diff_pp) + ' 点'
}
function diffTone(row) {
  if (row.company_rate === null || row.company_rate === undefined) return 'hz-diff-mute'
  const d = num(row.diff_pp);
  if (d > 0) return 'hz-diff-up'
  if (d < 0) return 'hz-diff-down'
  return 'hz-diff-zero'
}
function rowTitle(row) {
  return (
    row.work_type +
    '：应报 ' +
    row.should_cnt +
    '、已报 ' +
    row.reported_cnt +
    '、未报 ' +
    row.absent_cnt +
    '；通过率 ' +
    row.pass_rate +
    '%，公司均值 ' +
    (row.company_rate === null ? '—' : row.company_rate + '%') +
    '，样本 ' +
    row.sample_cnt +
    ' 个班组'
  )
}
function isHit(row) {
  if (threshold.value <= 0) return true
  return Math.abs(num(row.diff_pp)) >= threshold.value
}
function barWidth(row, kind) {
  const base = Math.max(1, maxShould.value);
  const v = kind === 'should' ? num(row.should_cnt) : num(row.reported_cnt);
  return Math.max(3, Math.min(100, Math.round((v / base) * 100))) + '%'
}
function onKpi(key) {
  if (key === 'should' || key === 'reported') {
    threshold.value = 0;
    onThreshold(0);
    return
  }
  if (key === 'absent') {
    threshold.value = 0;
    onThreshold(0);
    const hit = rows.value.find((r) => num(r.absent_cnt) > 0);
    if (hit) {
      selectRow(hit);
      openDrawer(hit);
    } else {
      noticeTone.value = 'ok';
      notice.value = '本窗口内没有未报人员';
      autoNotice();
    }
    return
  }
  threshold.value = 5;
  onThreshold(5);
}

function readQuery() {
  let q = {};
  try {
    const url = new URL(window.location.href);
    url.searchParams.forEach((v, k) => {
      q[k] = v;
    });
    const hash = String(window.location.hash || '');
    const hi = hash.indexOf('?');
    if (hi >= 0) {
      const hp = new URLSearchParams(hash.slice(hi + 1));
      hp.forEach((v, k) => {
        q[k] = v;
      });
    }
  } catch (e) {
    q = {};
  }
  return q
}
function queueWriteQuery() {
  if (queryTimer) clearTimeout(queryTimer);
  queryTimer = setTimeout(writeQuery, 120);
}
function writeQuery() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('team', teamName.value || '');
    url.searchParams.set('win', planState.value);
    url.searchParams.set('range', days.value);
    url.searchParams.set('th', String(threshold.value));
    window.history.replaceState(null, '', url.toString());
  } catch (e) {
    /* query 写失败不影响页面 */
  }
}

function autoNotice() {
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.value = '';
  }, 4000);
}

async function loadOptions() {
  stateOptions.value = 'loading';
  try {
    const res = await callService(SERVICE.options, { planState: planState.value, days: days.value });
    const list = rowsOf(res);
    teams.value = list.map((t) => ({
      team_name: t.team_name,
      team_label: t.team_name + '（应报 ' + t.should_cnt + '）',
      should_cnt: t.should_cnt,
      reported_cnt: t.reported_cnt,
      plan_cnt: t.plan_cnt
    }));
    if (!teamName.value && teams.value.length) {
      teamName.value = teams.value[0].team_name;
      writeQuery();
    }
    stateOptions.value = 'ready';
  } catch (e) {
    stateOptions.value = 'error';
    teams.value = [{ team_name: teamName.value || '本班组', team_label: teamName.value || '本班组', should_cnt: 0, plan_cnt: 0 }];
  }
}

async function loadMetrics(my) {
  const res = await callService(SERVICE.metrics, params());
  if (my !== undefined && my !== seq) return
  const row = firstOf(res);
  if (row) metrics.value = row;
}

async function loadRows(my) {
  if (!rows.value.length) stateMain.value = 'loading';
  errorMain.value = '';
  try {
    const res = await callService(SERVICE.rows, params());
    if (my !== undefined && my !== seq) return
    rows.value = rowsOf(res).map((r) => ({
      work_type: r.work_type,
      should_cnt: r.should_cnt,
      reported_cnt: r.reported_cnt,
      absent_cnt: r.absent_cnt,
      pass_rate: r.pass_rate,
      company_rate: r.company_rate === undefined ? null : r.company_rate,
      sample_cnt: r.sample_cnt,
      diff_pp: r.diff_pp,
      plan_cnt: r.plan_cnt
    }));
    if (!selectedWork.value && rows.value.length) selectedWork.value = rows.value[0].work_type;
    if (selectedWork.value && !rows.value.some((r) => r.work_type === selectedWork.value)) {
      selectedWork.value = rows.value.length ? rows.value[0].work_type : '';
    }
    clampPage();
    stateMain.value = 'ready';
    updatedAt.value = Date.now();
  } catch (e) {
    if (my !== undefined && my !== seq) return
    errorMain.value = msgOf(e, '数据服务返回异常');
    if (rows.value.length) {
      stateMain.value = 'ready';
      noticeTone.value = 'error';
      notice.value = '对照数据可能已过期，可点「刷新」或在本栏重试';
    } else {
      stateMain.value = 'error';
    }
  }
}

function params() {
  return { teamName: teamName.value, planState: planState.value, days: days.value }
}

async function loadAll() {
  const my = ++seq;
  refreshing.value = true;
  notice.value = '';
  await Promise.all([
    loadRows(my),
    loadMetrics(my).catch((e) => {
      if (my !== seq) return
      errorMain.value = errorMain.value || msgOf(e, '指标服务返回异常');
      noticeTone.value = 'error';
      notice.value = '指标暂未更新，保留上次数字并标记可能已过期';
      autoNotice();
    })
  ]);
  if (my !== seq) return
  refreshing.value = false;
  if (stateMain.value === 'error') {
    noticeTone.value = 'error';
    notice.value = '数据加载失败，可只重试本栏或刷新';
  }
}

function reloadAll() {
  loadAll();
}

function onTeamChange() {
  selectedWork.value = '';
  page.value = 1;
  threshold.value = 0;
  drawerOpen.value = false;
  queueWriteQuery();
  loadAll();
}

async function onWindowChange() {
  page.value = 1;
  threshold.value = 0;
  selectedWork.value = '';
  queueWriteQuery();
  await loadOptions();
  await loadAll();
}

async function resetWindow() {
  planState.value = 'all';
  days.value = '0';
  page.value = 1;
  queueWriteQuery();
  await loadOptions();
  await loadAll();
}

function onThreshold(v) {
  threshold.value = Number(v) || 0;
  page.value = 1;
  queueWriteQuery();
}
function resetThreshold() {
  threshold.value = 0;
  page.value = 1;
  writeQuery();
}
function clampPage() {
  const maxPage = Math.max(1, Math.ceil(hitRows.value.length / PAGE_SIZE));
  if (page.value > maxPage) page.value = maxPage;
}
function onPage(p) {
  page.value = Number(p) || 1;
}
function selectRow(row) {
  if (!row || !row.work_type) return
  selectedWork.value = row.work_type;
}
function moveSel(step) {
  const list = hitRows.value;
  if (!list.length) return
  const i = list.findIndex((r) => r.work_type === selectedWork.value);
  const next = list[Math.min(list.length - 1, Math.max(0, (i < 0 ? 0 : i) + step))];
  if (next) selectRow(next);
}
async function openDrawer(row) {
  if (!row || !row.work_type) return
  drawerRow.value = row;
  drawerOpen.value = true;
  await loadAbsent();
}
async function loadAbsent() {
  stateAbsent.value = 'loading';
  errorAbsent.value = '';
  try {
    const res = await callService(SERVICE.absent, {
      teamName: teamName.value,
      workType: drawerRow.value.work_type,
      planState: planState.value,
      days: days.value
    });
    absentRows.value = rowsOf(res);
    stateAbsent.value = 'ready';
  } catch (e) {
    errorAbsent.value = msgOf(e, '名单服务返回异常');
    absentRows.value = [];
    stateAbsent.value = 'error';
  }
}

function onKey(ev) {
  if (!rows.value.length || drawerOpen.value) return
  const tag = String((ev.target && ev.target.tagName) || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.closest && ev.target.closest('.el-select'))) return
  if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
    const step = ev.key === 'ArrowRight' ? 1 : -1;
    threshold.value = Math.min(30, Math.max(0, threshold.value + step));
    onThreshold(threshold.value);
  }
}

onMounted(async () => {
  const q = readQuery();
  if (q.team) teamName.value = q.team;
  if (q.win === 'all' || q.win === 'open') planState.value = q.win;
  if (q.range === '0' || q.range === '30') days.value = q.range;
  if (q.th !== undefined) threshold.value = Math.min(30, Math.max(0, num(q.th)));
  await loadOptions();
  writeQuery();
  await loadAll();
  window.addEventListener('keydown', onKey);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey);
  if (noticeTimer) clearTimeout(noticeTimer);
  if (queryTimer) clearTimeout(queryTimer);
  seq += 1;
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[18] || (_cache[18] = createElementVNode("h2", { class: "hz-head-title" }, "我的报名汇总（本班组）", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(subText.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (kpi) => {
          return (openBlock(), createElementBlock("button", {
            key: 'kpi-' + kpi.key,
            class: normalizeClass(["hz-kpi", ['hz-kpi--' + kpi.tone, { 'is-on': kpi.on }]]),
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
          modelValue: teamName.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((teamName).value = $event)),
          class: "hz-pick hz-pick--team",
          size: "small",
          placeholder: "选择班组",
          disabled: teams.value.length < 2 || _ctx.loadingOptions,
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
        createVNode(_component_el_select, {
          modelValue: planState.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((planState).value = $event)),
          class: "hz-pick",
          size: "small",
          onChange: onWindowChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "报名期计划",
              value: "open"
            }),
            createVNode(_component_el_option, {
              label: "全部计划",
              value: "all"
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_select, {
          modelValue: days.value,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((days).value = $event)),
          class: "hz-pick",
          size: "small",
          onChange: onWindowChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "近 30 天",
              value: "30"
            }),
            createVNode(_component_el_option, {
              label: "全部时间",
              value: "0"
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          class: "hz-refresh",
          size: "small",
          loading: refreshing.value,
          disabled: refreshing.value,
          onClick: _cache[3] || (_cache[3] = $event => (reloadAll()))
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
          class: normalizeClass(["hz-notice", 'is-' + noticeTone.value]),
          role: "status"
        }, toDisplayString(notice.value), 3))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "hz-col-title" }, "应报 vs 已报 · 按工种", -1)),
          createElementVNode("span", _hoisted_14, toDisplayString(hitCount.value) + " / " + toDisplayString(rows.value.length) + " 个工种植中", 1)
        ]),
        createElementVNode("div", _hoisted_15, [
          (stateMain.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: 'sk-' + n,
                    class: "hz-skeleton-row"
                  })
                }), 64))
              ]))
            : (stateMain.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  _cache[21] || (_cache[21] = createElementVNode("span", { class: "hz-error-icon" }, "!", -1)),
                  _cache[22] || (_cache[22] = createElementVNode("p", { class: "hz-error-title" }, "工种对照没有取到数据", -1)),
                  createElementVNode("p", _hoisted_18, toDisplayString(errorMain.value || '服务暂时不可用，可只重试本栏'), 1),
                  createElementVNode("button", {
                    class: "hz-btn hz-btn--ghost",
                    onClick: _cache[4] || (_cache[4] = $event => (loadRows()))
                  }, "重试")
                ]))
              : (!rows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_19, [
                    _cache[23] || (_cache[23] = createElementVNode("span", { class: "hz-empty-icon" }, "◌", -1)),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "hz-empty-title" }, "该统计窗口内本班组还没有报送记录", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("p", { class: "hz-empty-sub" }, "换一个时间窗或切回本班组；如确未报送，去「班组长报名报送工作台」报送。", -1)),
                    createElementVNode("button", {
                      class: "hz-btn hz-btn--ghost",
                      onClick: _cache[5] || (_cache[5] = $event => (resetWindow()))
                    }, "清除窗口")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_20, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: 'w-' + row.work_type,
                        class: normalizeClass(["hz-wrow", {
                'is-sel': selectedWork.value === row.work_type,
                'is-dim': !isHit(row),
                'is-max': maxWork.value === row.work_type
              }]),
                        tabindex: "0",
                        role: "button",
                        "aria-pressed": selectedWork.value === row.work_type ? 'true' : 'false',
                        title: rowTitle(row),
                        onClick: $event => (selectRow(row)),
                        onKeydown: [
                          withKeys(withModifiers($event => (selectRow(row)), ["prevent"]), ["enter"]),
                          _cache[6] || (_cache[6] = withKeys(withModifiers($event => (moveSel(-1)), ["prevent"]), ["up"])),
                          _cache[7] || (_cache[7] = withKeys(withModifiers($event => (moveSel(1)), ["prevent"]), ["down"]))
                        ]
                      }, [
                        createElementVNode("div", _hoisted_22, [
                          createElementVNode("span", _hoisted_23, toDisplayString(row.work_type), 1),
                          createElementVNode("span", _hoisted_24, toDisplayString(row.plan_cnt) + " 个计划", 1),
                          (maxWork.value === row.work_type)
                            ? (openBlock(), createElementBlock("span", _hoisted_25, "差异最大"))
                            : createCommentVNode("", true),
                          createElementVNode("span", {
                            class: normalizeClass(["hz-wrow-diff", diffTone(row)])
                          }, toDisplayString(diffText(row)), 3)
                        ]),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("div", _hoisted_27, [
                            createElementVNode("span", {
                              class: "hz-bar-fill",
                              style: normalizeStyle({ width: barWidth(row, 'should') })
                            }, null, 4),
                            createElementVNode("span", _hoisted_28, "应报 " + toDisplayString(row.should_cnt), 1)
                          ]),
                          createElementVNode("div", _hoisted_29, [
                            createElementVNode("span", {
                              class: "hz-bar-fill",
                              style: normalizeStyle({ width: barWidth(row, 'done') })
                            }, null, 4),
                            createElementVNode("span", _hoisted_30, "已报 " + toDisplayString(row.reported_cnt), 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_31, [
                          createElementVNode("span", _hoisted_32, "通过率 " + toDisplayString(row.pass_rate) + "%", 1),
                          (Number(row.absent_cnt) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_33, "未报 " + toDisplayString(row.absent_cnt), 1))
                            : (openBlock(), createElementBlock("span", _hoisted_34, "无未报"))
                        ])
                      ], 42, _hoisted_21))
                    }), 128))
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_35, [
        createElementVNode("div", _hoisted_36, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "hz-col-title" }, "与公司均值差异", -1)),
          createElementVNode("span", _hoisted_37, toDisplayString(hitCount.value) + " 行命中", 1)
        ]),
        createElementVNode("div", _hoisted_38, [
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "hz-slider-label" }, "差异阈值", -1)),
          createVNode(_component_el_slider, {
            modelValue: threshold.value,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((threshold).value = $event)),
            class: "hz-slider",
            min: 0,
            max: 30,
            step: 1,
            "show-tooltip": false,
            disabled: !rows.value.length,
            onInput: onThreshold
          }, null, 8, ["modelValue", "disabled"]),
          createElementVNode("span", _hoisted_39, "｜差异｜≥ " + toDisplayString(threshold.value) + " 点", 1),
          createElementVNode("button", {
            class: "hz-link",
            disabled: threshold.value === 0,
            onClick: _cache[9] || (_cache[9] = $event => (resetThreshold()))
          }, "重置", 8, _hoisted_40)
        ]),
        createElementVNode("div", _hoisted_41, [
          (stateMain.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'skr-' + n,
                    class: "hz-skeleton-row"
                  })
                }), 64))
              ]))
            : (stateMain.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  _cache[28] || (_cache[28] = createElementVNode("span", { class: "hz-error-icon" }, "!", -1)),
                  _cache[29] || (_cache[29] = createElementVNode("p", { class: "hz-error-title" }, "差异表没有取到数据", -1)),
                  createElementVNode("p", _hoisted_44, toDisplayString(errorMain.value || '服务暂时不可用，可只重试本栏'), 1),
                  createElementVNode("button", {
                    class: "hz-btn hz-btn--ghost",
                    onClick: _cache[10] || (_cache[10] = $event => (loadRows()))
                  }, "重试")
                ]))
              : (!rows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_45, [
                    _cache[30] || (_cache[30] = createElementVNode("span", { class: "hz-empty-icon" }, "◌", -1)),
                    _cache[31] || (_cache[31] = createElementVNode("p", { class: "hz-empty-title" }, "该窗口内没有可对照的工种", -1)),
                    _cache[32] || (_cache[32] = createElementVNode("p", { class: "hz-empty-sub" }, "先确认本班组已有报送记录，或把时间窗切到「全部时间」。", -1)),
                    createElementVNode("button", {
                      class: "hz-btn hz-btn--ghost",
                      onClick: _cache[11] || (_cache[11] = $event => (resetWindow()))
                    }, "清除窗口")
                  ]))
                : (!pagedRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_46, [
                      _cache[33] || (_cache[33] = createElementVNode("span", { class: "hz-empty-icon" }, "◌", -1)),
                      _cache[34] || (_cache[34] = createElementVNode("p", { class: "hz-empty-title" }, "阈值过高，当前无命中", -1)),
                      createElementVNode("p", _hoisted_47, "把差异阈值调到 " + toDisplayString(minDiff.value) + " 点以下可看到全部 " + toDisplayString(rows.value.length) + " 个工种。", 1),
                      createElementVNode("button", {
                        class: "hz-btn hz-btn--ghost",
                        onClick: _cache[12] || (_cache[12] = $event => (resetThreshold()))
                      }, "重置阈值")
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_48, [
                      createElementVNode("table", _hoisted_49, [
                        _cache[35] || (_cache[35] = createElementVNode("colgroup", null, [
                          createElementVNode("col", { style: {"width":"13%"} }),
                          createElementVNode("col", { style: {"width":"8%"} }),
                          createElementVNode("col", { style: {"width":"8%"} }),
                          createElementVNode("col", { style: {"width":"8%"} }),
                          createElementVNode("col", { style: {"width":"10%"} }),
                          createElementVNode("col", { style: {"width":"29%"} }),
                          createElementVNode("col", { style: {"width":"13%"} }),
                          createElementVNode("col", { style: {"width":"11%"} })
                        ], -1)),
                        _cache[36] || (_cache[36] = createElementVNode("thead", null, [
                          createElementVNode("tr", null, [
                            createElementVNode("th", { class: "hz-th-work" }, "工种"),
                            createElementVNode("th", null, "应报"),
                            createElementVNode("th", null, "已报"),
                            createElementVNode("th", null, "未报"),
                            createElementVNode("th", null, "通过率"),
                            createElementVNode("th", null, "公司均值"),
                            createElementVNode("th", { title: "差异（百分点）" }, "差异"),
                            createElementVNode("th", { class: "hz-th-op" }, "名单")
                          ])
                        ], -1)),
                        createElementVNode("tbody", null, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(pagedRows.value, (row) => {
                            return (openBlock(), createElementBlock("tr", {
                              key: 'tr-' + row.work_type,
                              class: normalizeClass({ 'is-sel': selectedWork.value === row.work_type, 'is-dim': !isHit(row) }),
                              onClick: $event => (selectRow(row))
                            }, [
                              createElementVNode("td", _hoisted_51, toDisplayString(row.work_type), 1),
                              createElementVNode("td", null, toDisplayString(row.should_cnt), 1),
                              createElementVNode("td", null, toDisplayString(row.reported_cnt), 1),
                              createElementVNode("td", {
                                class: normalizeClass({ 'hz-num-danger': Number(row.absent_cnt) > 0 })
                              }, toDisplayString(row.absent_cnt), 3),
                              createElementVNode("td", null, toDisplayString(row.pass_rate) + "%", 1),
                              createElementVNode("td", _hoisted_52, [
                                createElementVNode("span", null, toDisplayString(row.company_rate === null ? '—' : row.company_rate + '%'), 1),
                                (Number(row.sample_cnt) < 5)
                                  ? (openBlock(), createElementBlock("span", {
                                      key: 0,
                                      class: "hz-sample-low",
                                      title: '样本 ' + row.sample_cnt + ' 个班组，不足 5 个，仅作参考'
                                    }, " 样本不足 ", 8, _hoisted_53))
                                  : (openBlock(), createElementBlock("span", {
                                      key: 1,
                                      class: "hz-sample-ok",
                                      title: '样本 ' + row.sample_cnt + ' 个班组'
                                    }, toDisplayString(row.sample_cnt) + " 组", 9, _hoisted_54))
                              ]),
                              createElementVNode("td", {
                                class: normalizeClass(diffTone(row))
                              }, toDisplayString(diffText(row)), 3),
                              createElementVNode("td", _hoisted_55, [
                                createElementVNode("button", {
                                  class: "hz-link hz-link--strong",
                                  onClick: withModifiers($event => (openDrawer(row)), ["stop"])
                                }, "看名单", 8, _hoisted_56)
                              ])
                            ], 10, _hoisted_50))
                          }), 128))
                        ])
                      ])
                    ])),
          (rows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_57, [
                createVNode(_component_el_pagination, {
                  "current-page": page.value,
                  "onUpdate:currentPage": _cache[13] || (_cache[13] = $event => ((page).value = $event)),
                  "page-size": PAGE_SIZE,
                  total: hitCount.value,
                  layout: "total, prev, pager, next",
                  small: "",
                  background: "",
                  onCurrentChange: onPage
                }, null, 8, ["current-page", "total"])
              ]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_58, [
      _cache[37] || (_cache[37] = createElementVNode("span", { class: "hz-foot-text" }, "口径：应报＝本班组该工种已建报送行（行即人，含驳回/取消）；公司均值＝5 个班组通过率均值，样本 <5 标「样本不足」。", -1)),
      createElementVNode("button", {
        class: "hz-link hz-foot-more",
        onClick: _cache[14] || (_cache[14] = $event => (showRule.value = !showRule.value))
      }, toDisplayString(showRule.value ? '收起口径' : '口径说明'), 1),
      createElementVNode("span", _hoisted_59, toDisplayString(updatedText.value), 1)
    ]),
    (showRule.value)
      ? (openBlock(), createElementBlock("div", _hoisted_60, " 未报＝已驳回＋已取消；差异（点）＝本班组通过率－公司同工种通过率均值；阈值只筛不写，随 URL query 保存； 本页零写库，名单只读，M12 无证件字段故不展示证件。 "))
      : createCommentVNode("", true),
    createVNode(_component_el_dialog, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((drawerOpen).value = $event)),
      class: "hz-drawer",
      width: "90%",
      top: "5vh",
      title: drawerTitle.value,
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "hz-btn hz-btn--ghost",
          onClick: _cache[16] || (_cache[16] = $event => (drawerOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_61, [
          createElementVNode("p", _hoisted_62, " 本名单只读：仅列本班组该工种的未报人员（已驳回 / 已取消），条数＝该工种差额 " + toDisplayString(drawerRow.value.absent_cnt) + "。 ", 1),
          (stateAbsent.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_63, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: 'ska-' + n,
                    class: "hz-skeleton-row"
                  })
                }), 64))
              ]))
            : (stateAbsent.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  _cache[38] || (_cache[38] = createElementVNode("span", { class: "hz-error-icon" }, "!", -1)),
                  _cache[39] || (_cache[39] = createElementVNode("p", { class: "hz-error-title" }, "名单没有取到", -1)),
                  createElementVNode("p", _hoisted_65, toDisplayString(errorAbsent.value || '可重试本名单，不影响双栏数据'), 1),
                  createElementVNode("button", {
                    class: "hz-btn hz-btn--ghost",
                    onClick: _cache[15] || (_cache[15] = $event => (loadAbsent()))
                  }, "重试")
                ]))
              : (!absentRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_66, [...(_cache[40] || (_cache[40] = [
                    createElementVNode("span", { class: "hz-empty-icon" }, "◌", -1),
                    createElementVNode("p", { class: "hz-empty-title" }, "该工种无未报人员", -1),
                    createElementVNode("p", { class: "hz-empty-sub" }, "该工种在本窗口内全部为待审或已通过。", -1)
                  ]))]))
                : (openBlock(), createElementBlock("table", _hoisted_67, [
                    _cache[41] || (_cache[41] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", null, "报名单"),
                        createElementVNode("th", null, "报名编号"),
                        createElementVNode("th", null, "工种"),
                        createElementVNode("th", null, "状态"),
                        createElementVNode("th", null, "驳回原因"),
                        createElementVNode("th", null, "提交时间"),
                        createElementVNode("th", null, "计划 / 场次")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(absentRows.value, (a, i) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: 'ab-' + i
                        }, [
                          createElementVNode("td", {
                            class: "hz-td-work",
                            title: a.title
                          }, toDisplayString(a.title), 9, _hoisted_68),
                          createElementVNode("td", null, toDisplayString(a.apply_no), 1),
                          createElementVNode("td", null, toDisplayString(a.work_type), 1),
                          createElementVNode("td", null, [
                            createElementVNode("span", {
                              class: normalizeClass(["hz-state-tag", a.state_name === '已驳回' ? 'is-reject' : 'is-cancel'])
                            }, toDisplayString(a.state_name), 3)
                          ]),
                          createElementVNode("td", {
                            class: "hz-td-reason",
                            title: a.reject_reason
                          }, toDisplayString(a.reject_reason || '—'), 9, _hoisted_69),
                          createElementVNode("td", null, toDisplayString(a.submit_time), 1),
                          createElementVNode("td", {
                            title: (a.plan_no || '') + ' / ' + (a.session_name || '')
                          }, toDisplayString(a.plan_no || '—') + " / " + toDisplayString(a.session_name || '未排场次'), 9, _hoisted_70)
                        ]))
                      }), 128))
                    ])
                  ]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8d65363d"]]);

export { Page, Page as default };
